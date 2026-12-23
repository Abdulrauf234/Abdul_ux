import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  orderBy,
  query,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
} from 'firebase/auth';
import { DEFAULT_CONTENT } from '../data/defaultContent';
import {
  auth,
  db,
  isFirebaseConfigured,
  isAllowedAdminEmail,
} from '../lib/firebase';
import { deriveAccentTokens, cleanText } from '../utils/sanitize';

const STORAGE_CONTENT_KEY = 'abdul_dx_portfolio_content_v1';
const STORAGE_ACTIVITY_KEY = 'abdul_dx_admin_activity_v1';
const STORAGE_MESSAGES_KEY = 'abdul_dx_contact_messages_v1';
const STORAGE_CONSENT_KEY = 'abdul_dx_cookie_consent_v1';
const STORAGE_LOCAL_ADMIN_KEY = 'abdul_dx_local_preview_admin';

const SECTION_KEYS = Object.keys(DEFAULT_CONTENT);

const PortfolioContext = createContext(null);

function loadLocalContent() {
  try {
    const raw = localStorage.getItem(STORAGE_CONTENT_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      siteSettings: {
        ...DEFAULT_CONTENT.siteSettings,
        ...(parsed.siteSettings || {}),
        animations: {
          ...DEFAULT_CONTENT.siteSettings.animations,
          ...(parsed.siteSettings?.animations || {}),
        },
        sectionsEnabled: {
          ...DEFAULT_CONTENT.siteSettings.sectionsEnabled,
          ...(parsed.siteSettings?.sectionsEnabled || {}),
        },
      },
      policies: {
        ...DEFAULT_CONTENT.policies,
        ...(parsed.policies || {}),
        cookieConfig: {
          ...DEFAULT_CONTENT.policies.cookieConfig,
          ...(parsed.policies?.cookieConfig || {}),
        },
      },
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

export function PortfolioProvider({ children }) {
  const [content, setContent] = useState(() => loadLocalContent());
  const [contentLoading, setContentLoading] = useState(isFirebaseConfigured);
  const [dbStatusError, setDbStatusError] = useState('');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);
  const [localPreviewAdmin, setLocalPreviewAdmin] = useState(() => {
    if (isFirebaseConfigured) return false;
    return sessionStorage.getItem(STORAGE_LOCAL_ADMIN_KEY) === 'true';
  });

  const [activityLog, setActivityLog] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ACTIVITY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [contactMessages, setContactMessages] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MESSAGES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [cookieConsent, setCookieConsent] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CONSENT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  // Sync design tokens & document metadata whenever siteSettings updates
  useEffect(() => {
    const settings = content.siteSettings || DEFAULT_CONTENT.siteSettings;
    const root = document.documentElement;
    const { accent, hover, soft, border } = deriveAccentTokens(settings.accentColor);

    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-hover', hover);
    root.style.setProperty('--accent-soft', soft);
    root.style.setProperty('--accent-border', border);

    if (settings.theme && settings.theme !== 'classic-white') {
      root.setAttribute('data-theme', settings.theme);
    } else {
      root.removeAttribute('data-theme');
    }

    const radiusMap = {
      sharp: { sm: '4px', md: '8px', lg: '12px', xl: '16px' },
      balanced: { sm: '8px', md: '14px', lg: '20px', xl: '28px' },
      soft: { sm: '12px', md: '18px', lg: '26px', xl: '34px' },
    };
    const r = radiusMap[settings.borderRadiusScale] || radiusMap.balanced;
    root.style.setProperty('--radius-sm', r.sm);
    root.style.setProperty('--radius-md', r.md);
    root.style.setProperty('--radius-lg', r.lg);
    root.style.setProperty('--radius-xl', r.xl);

    if (settings.seoTitle) {
      document.title = settings.seoTitle;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && settings.seoDescription) {
      metaDesc.setAttribute('content', settings.seoDescription);
    }
  }, [content.siteSettings]);

  // Listen to Firebase Auth when configured
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser && !isAllowedAdminEmail(fbUser.email)) {
        await signOut(auth);
        setUser(null);
      } else {
        setUser(fbUser);
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // Load public portfolio content from Firestore when configured
  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setContentLoading(false);
      return;
    }
    let active = true;
    async function fetchPortfolio() {
      try {
        const snap = await getDocs(collection(db, 'portfolio'));
        if (!active) return;
        if (!snap.empty) {
          const merged = { ...DEFAULT_CONTENT };
          snap.forEach((docSnap) => {
            const key = docSnap.id;
            const payload = docSnap.data();
            if (SECTION_KEYS.includes(key) && payload?.value !== undefined) {
              merged[key] = payload.value;
            }
          });
          setContent(merged);
        }
        setDbStatusError('');
      } catch (err) {
        const msg = err?.message || '';
        const code = err?.code || '';
        if (code === 'not-found' || msg.includes('does not exist')) {
          setDbStatusError(
            'Cloud Firestore database "(default)" has not been created yet for this Firebase project. Create it in Firebase Console → Build → Firestore Database.'
          );
        } else if (code === 'permission-denied') {
          setDbStatusError(
            'Firestore read permission denied. Deploy firestore.rules in Firebase Console → Firestore Database → Rules.'
          );
        }
        console.warn('Firestore public read fallback to defaults:', msg);
      } finally {
        if (active) setContentLoading(false);
      }
    }
    fetchPortfolio();
    return () => {
      active = false;
    };
  }, []);

  const isAdminAuthenticated = isFirebaseConfigured ? Boolean(user) : localPreviewAdmin;

  const logActivity = useCallback(
    async (action, detail) => {
      const entry = {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        action: cleanText(action, 80),
        detail: cleanText(detail, 180),
        actor: isFirebaseConfigured
          ? auth?.currentUser?.email || 'Admin'
          : 'Local Preview Admin',
        timestamp: new Date().toISOString(),
      };

      setActivityLog((prev) => {
        const next = [entry, ...prev].slice(0, 40);
        if (!isFirebaseConfigured) {
          localStorage.setItem(STORAGE_ACTIVITY_KEY, JSON.stringify(next));
        }
        return next;
      });

      if (isFirebaseConfigured && db && auth?.currentUser) {
        try {
          await addDoc(collection(db, 'adminActivity'), {
            ...entry,
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          console.warn('Could not write activity log:', err?.message);
        }
      }
    },
    []
  );

  const loadAdminData = useCallback(async () => {
    if (!isFirebaseConfigured || !db || !auth?.currentUser) return;
    try {
      const [msgSnap, actSnap] = await Promise.all([
        getDocs(query(collection(db, 'contactMessages'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'adminActivity'), orderBy('createdAt', 'desc'), limit(40))),
      ]);

      const msgs = [];
      msgSnap.forEach((d) => msgs.push({ id: d.id, ...d.data() }));
      setContactMessages(msgs);

      const acts = [];
      actSnap.forEach((d) => acts.push({ id: d.id, ...d.data() }));
      setActivityLog(acts);
    } catch (err) {
      console.warn('Failed to load admin collections:', err?.message);
    }
  }, []);

  const updateSection = useCallback(
    async (sectionKey, nextValue, activitySummary) => {
      if (!SECTION_KEYS.includes(sectionKey)) {
        throw new Error(`Invalid section key: ${sectionKey}`);
      }

      if (isFirebaseConfigured) {
        if (!auth?.currentUser || !isAllowedAdminEmail(auth.currentUser.email)) {
          throw new Error('Unauthorized: Admin authentication required.');
        }
        await setDoc(doc(db, 'portfolio', sectionKey), {
          value: nextValue,
          updatedAt: serverTimestamp(),
          updatedBy: auth.currentUser.email || auth.currentUser.uid,
        });
      }

      setContent((prev) => {
        const updated = { ...prev, [sectionKey]: nextValue };
        if (!isFirebaseConfigured) {
          localStorage.setItem(STORAGE_CONTENT_KEY, JSON.stringify(updated));
        }
        return updated;
      });

      await logActivity(`Updated ${sectionKey}`, activitySummary || `Modified ${sectionKey}`);
    },
    [logActivity]
  );

  const seedAllToFirestore = useCallback(async () => {
    if (!isFirebaseConfigured || !db) {
      throw new Error('Firebase is not configured.');
    }
    if (!auth?.currentUser) {
      throw new Error('You must be signed in to sync with Firestore.');
    }
    await Promise.all(
      SECTION_KEYS.map((key) =>
        setDoc(doc(db, 'portfolio', key), {
          value: content[key],
          updatedAt: serverTimestamp(),
          updatedBy: auth.currentUser.email || auth.currentUser.uid,
        })
      )
    );
    await logActivity('Synced defaults', 'Initialized all portfolio sections in Firestore');
    return { syncedCount: SECTION_KEYS.length };
  }, [content, logActivity]);

  const resetSectionToDefault = useCallback(
    async (sectionKey) => {
      if (!SECTION_KEYS.includes(sectionKey)) return;
      await updateSection(
        sectionKey,
        DEFAULT_CONTENT[sectionKey],
        `Reset ${sectionKey} to default content`
      );
    },
    [updateSection]
  );

  const submitContactMessage = useCallback(async ({ name, email, subject, message }) => {
    const cleanPayload = {
      name: cleanText(name, 100),
      email: cleanText(email, 160),
      subject: cleanText(subject, 150),
      message: cleanText(message, 3000),
      read: false,
    };

    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, 'contactMessages'), {
        ...cleanPayload,
        createdAt: new Date().toISOString(),
      });
      return;
    }

    const localEntry = {
      id: `msg-${Date.now()}`,
      ...cleanPayload,
      createdAt: new Date().toISOString(),
    };
    setContactMessages((prev) => {
      const next = [localEntry, ...prev];
      localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const markMessageRead = useCallback(async (id, read) => {
    if (isFirebaseConfigured && db && auth?.currentUser) {
      await updateDoc(doc(db, 'contactMessages', id), { read: Boolean(read) });
    }
    setContactMessages((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, read: Boolean(read) } : m));
      if (!isFirebaseConfigured) {
        localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(next));
      }
      return next;
    });
  }, []);

  const deleteContactMessage = useCallback(
    async (id) => {
      if (isFirebaseConfigured && db && auth?.currentUser) {
        await deleteDoc(doc(db, 'contactMessages', id));
      }
      setContactMessages((prev) => {
        const next = prev.filter((m) => m.id !== id);
        if (!isFirebaseConfigured) {
          localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(next));
        }
        return next;
      });
      await logActivity('Deleted message', `Removed contact inquiry ${id}`);
    },
    [logActivity]
  );

  const signInAdmin = useCallback(async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase is not configured.');
    }
    if (!isAllowedAdminEmail(email)) {
      throw new Error('This email address is not authorized for admin access.');
    }
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!isAllowedAdminEmail(cred.user.email)) {
      await signOut(auth);
      throw new Error('This account is not authorized for admin access.');
    }
    return cred.user;
  }, []);

  const signInLocalPreview = useCallback(() => {
    if (isFirebaseConfigured) return;
    sessionStorage.setItem(STORAGE_LOCAL_ADMIN_KEY, 'true');
    setLocalPreviewAdmin(true);
  }, []);

  const signOutAdmin = useCallback(async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    sessionStorage.removeItem(STORAGE_LOCAL_ADMIN_KEY);
    setLocalPreviewAdmin(false);
  }, []);

  const sendAdminVerificationEmail = useCallback(async () => {
    if (!isFirebaseConfigured || !auth?.currentUser) {
      throw new Error('Sign in with Firebase first.');
    }
    await sendEmailVerification(auth.currentUser);
  }, []);

  const saveCookieConsent = useCallback((prefs) => {
    const record = {
      necessary: true,
      analytics: Boolean(prefs.analytics),
      optional: Boolean(prefs.optional),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_CONSENT_KEY, JSON.stringify(record));
    setCookieConsent(record);
    setCookieModalOpen(false);
  }, []);

  const value = {
    content,
    contentLoading,
    dbStatusError,
    isFirebaseConfigured,
    user,
    authLoading,
    isAdminAuthenticated,
    localPreviewAdmin,
    activityLog,
    contactMessages,
    cookieConsent,
    cookieModalOpen,
    setCookieModalOpen,
    privacyModalOpen,
    setPrivacyModalOpen,
    saveCookieConsent,
    updateSection,
    resetSectionToDefault,
    seedAllToFirestore,
    loadAdminData,
    submitContactMessage,
    markMessageRead,
    deleteContactMessage,
    signInAdmin,
    signInLocalPreview,
    signOutAdmin,
    sendAdminVerificationEmail,
    logActivity,
  };

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
