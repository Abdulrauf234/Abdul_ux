import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  FlaskConical,
  Wrench,
  UserCheck,
  Palette,
  ShieldCheck,
  Inbox,
  LogOut,
  ExternalLink,
  CloudUpload,
  Lock,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import BrandMark from '../../components/common/BrandMark';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  ProjectsManagerTab,
  InsightsManagerTab,
  OngoingManagerTab,
  SkillsAndWorkTab,
} from './AdminContentTabs';
import {
  IdentityContentTab,
  CustomizationTab,
  PoliciesManagerTab,
  InboxTab,
} from './AdminSettingsTabs';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const {
    content,
    dbStatusError,
    isFirebaseConfigured,
    user,
    authLoading,
    isAdminAuthenticated,
    activityLog,
    contactMessages,
    updateSection,
    resetSectionToDefault,
    seedAllToFirestore,
    loadAdminData,
    markMessageRead,
    deleteContactMessage,
    signInAdmin,
    signInLocalPreview,
    signOutAdmin,
    sendAdminVerificationEmail,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState('overview');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const notify = (text, isError = false) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ text, isError });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleSyncAll = async () => {
    if (syncing) return;
    setSyncing(true);
    try {
      const result = await seedAllToFirestore();
      notify(
        `Sync complete! ${result?.syncedCount || 'All'} portfolio sections saved to Firestore and working.`
      );
    } catch (err) {
      const code = err?.code || '';
      const msg = err?.message || '';
      if (code === 'not-found' || msg.includes('does not exist')) {
        notify(
          'Firestore database "(default)" does not exist yet in Firebase Console. Create it under Build → Firestore Database first.',
          true
        );
      } else if (code === 'permission-denied' || msg.includes('Missing or insufficient permissions')) {
        notify(
          'Firestore denied write access (permission-denied). Deploy firestore.rules and ensure your admin email is verified.',
          true
        );
      } else {
        notify(msg || 'Failed to sync sections to Firestore.', true);
      }
    } finally {
      setSyncing(false);
    }
  };

  const safeUpdateSection = async (sectionKey, val, note) => {
    try {
      await updateSection(sectionKey, val, note);
    } catch (err) {
      notify(err?.message || `Failed to save ${sectionKey}.`, true);
      throw err;
    }
  };

  useEffect(() => {
    if (isAdminAuthenticated && isFirebaseConfigured) {
      loadAdminData();
    }
  }, [isAdminAuthenticated, isFirebaseConfigured, loadAdminData]);

  const formatAuthError = (err) => {
    const code = err?.code || '';
    if (code === 'auth/network-request-failed') {
      return 'Network request to Firebase Auth failed (auth/network-request-failed). Check your internet/VPN connection, disable any ad-blocker or privacy shield blocking identitytoolkit.googleapis.com, and retry.';
    }
    if (code === 'auth/configuration-not-found' || err?.message?.includes('CONFIGURATION_NOT_FOUND')) {
      return 'Firebase Authentication is not enabled yet for this project. In Firebase Console → Authentication → Get Started, enable the Email/Password provider.';
    }
    if (code === 'auth/unauthorized-domain') {
      return 'This domain is not authorized for Firebase Auth. Add your hosting domain in Firebase Console → Authentication → Settings → Authorized domains.';
    }
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Invalid email or password. Ensure this user exists in Firebase Console → Authentication → Users.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Too many failed sign-in attempts. Wait a moment and try again.';
    }
    if (code === 'auth/operation-not-allowed') {
      return 'Email/Password sign-in is disabled. Enable it in Firebase Console → Authentication → Sign-in method.';
    }
    return err?.message || 'Authentication failed.';
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginBusy(true);
    try {
      await signInAdmin(loginEmail, loginPassword);
    } catch (err) {
      setLoginError(formatAuthError(err));
    } finally {
      setLoginBusy(false);
    }
  };

  if (authLoading) {
    return (
      <div className="admin-auth-page">
        <div className="admin-auth-card">
          <BrandMark label={content.siteSettings.brandShort} size="md" />
          <p className="admin-auth-card__sub">Verifying session...</p>
        </div>
      </div>
    );
  }

  // Protected Admin Gate
  if (!isAdminAuthenticated) {
    return (
      <div className="admin-auth-page">
        <div className="admin-auth-card">
          <div className="admin-auth-card__top">
            <BrandMark label={content.siteSettings.brandShort} size="md" />
            <span className="tag tag--accent">
              <Lock size={12} />
              <span>Admin Gate</span>
            </span>
          </div>

          <div>
            <h1 className="admin-auth-card__title">Portfolio Administration</h1>
            <p className="admin-auth-card__sub">
              Sign in to manage projects, discoveries, ongoing builds, customization, and privacy policies for{' '}
              <strong>{content.siteSettings.fullName}</strong>.
            </p>
          </div>

          {isFirebaseConfigured ? (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="form-field">
                <label htmlFor="admin-email">Admin Email</label>
                <input
                  id="admin-email"
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@domain.com"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
              {loginError && (
                <div className="contact-alert contact-alert--error">
                  <AlertCircle size={16} />
                  <span>{loginError}</span>
                </div>
              )}
              <button type="submit" className="btn btn--primary" disabled={loginBusy}>
                {loginBusy ? 'Authenticating...' : 'Sign In with Firebase'}
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="admin-notice-box">
                <strong>Firebase Environment Not Configured</strong>
                <p style={{ marginTop: '0.35rem' }}>
                  To enable production Firebase Authentication, Cloud Firestore, and Storage, copy{' '}
                  <code>.env.example</code> to <code>.env</code> and add your Firebase Web App keys, then deploy{' '}
                  <code>firestore.rules</code> &amp; <code>storage.rules</code>.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={signInLocalPreview}
              >
                Enter Local Preview Mode
              </button>
              <p className="admin-item-row__meta">
                Local Preview Mode persists edits in browser storage for immediate testing without a live Firebase project.
              </p>
            </div>
          )}

          <Link to="/" className="btn btn--ghost btn--sm" style={{ alignSelf: 'flex-start' }}>
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  // Dashboard Metrics
  const publishedCount = content.projects.filter((p) => p.status !== 'Draft').length;
  const draftCount = content.projects.filter((p) => p.status === 'Draft').length;
  const ongoingCount = content.ongoingProjects.length;
  const totalEntries =
    content.projects.length +
    content.insights.length +
    content.ongoingProjects.length +
    content.workAreas.length +
    content.workstations.length;
  const unreadMessages = contactMessages.filter((m) => !m.read).length;

  const navTabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'insights', label: 'Insights', icon: Sparkles },
    { id: 'ongoing', label: 'Ongoing Builds', icon: FlaskConical },
    { id: 'skills', label: 'Work & Skills', icon: Wrench },
    { id: 'identity', label: 'Hero, About & Contact', icon: UserCheck },
    { id: 'customize', label: 'Customization', icon: Palette },
    { id: 'policies', label: 'Policies & Cookies', icon: ShieldCheck },
    { id: 'inbox', label: 'Inbox', icon: Inbox, badge: unreadMessages || null },
  ];

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <BrandMark label={content.siteSettings.brandShort} size="md" />
          <span className="tag tag--accent">CMS</span>
        </div>

        <nav className="admin-nav" aria-label="Admin sections">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                className={`admin-nav__btn ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="admin-nav__btn-left">
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </span>
                {tab.badge ? <span className="admin-nav__badge">{tab.badge}</span> : null}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-mode-pill">
            {isFirebaseConfigured
              ? `Firebase: ${user?.email || 'Authenticated'}`
              : 'Mode: Local Preview'}
          </div>
          <Link to="/" className="btn btn--outline btn--sm">
            <ExternalLink size={14} />
            <span>View Live Site</span>
          </Link>
          <button type="button" className="btn btn--ghost btn--sm" onClick={signOutAdmin}>
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <h1>{navTabs.find((t) => t.id === activeTab)?.label || 'Dashboard'}</h1>
            <p>
              Managing portfolio for <strong>{content.siteSettings.fullName}</strong>
            </p>
          </div>
          {isFirebaseConfigured && (
            <button
              type="button"
              className="btn btn--outline btn--sm"
              disabled={syncing}
              onClick={handleSyncAll}
            >
              <CloudUpload size={15} />
              <span>{syncing ? 'Syncing to Firestore...' : 'Sync All to Firestore'}</span>
            </button>
          )}
        </div>

        {isFirebaseConfigured && user && !user.emailVerified && (
          <div
            className="contact-alert contact-alert--error"
            style={{ marginBottom: '1.25rem', justifyContent: 'space-between', flexWrap: 'wrap' }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={18} />
              <span>
                Your admin email ({user.email}) is not verified yet. Firestore &amp; Storage rules
                require a verified email to write changes.
              </span>
            </span>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={async () => {
                try {
                  await sendAdminVerificationEmail();
                  notify(`Verification email sent to ${user.email}. Check your inbox, then sign out and back in.`);
                } catch (err) {
                  notify(err?.message || 'Could not send verification email.', true);
                }
              }}
            >
              Send Verification Email
            </button>
          </div>
        )}

        {dbStatusError && (
          <div className="contact-alert contact-alert--error" style={{ marginBottom: '1.25rem' }}>
            <AlertCircle size={18} />
            <span>{dbStatusError}</span>
          </div>
        )}

        {activeTab === 'overview' && (
          <div>
            <div className="admin-stats">
              <div className="admin-stat-card">
                <div className="admin-stat-card__label">Published Projects</div>
                <div className="admin-stat-card__value">{publishedCount}</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-card__label">Draft Projects</div>
                <div className="admin-stat-card__value">{draftCount}</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-card__label">Ongoing Projects</div>
                <div className="admin-stat-card__value">{ongoingCount}</div>
              </div>
              <div className="admin-stat-card">
                <div className="admin-stat-card__label">Total Content Entries</div>
                <div className="admin-stat-card__value">{totalEntries}</div>
              </div>
            </div>

            <div className="admin-panel">
              <div className="admin-panel__head">
                <h2 className="admin-panel__title">Recent Administrative Activity</h2>
                <span className="tag">{activityLog.length} events</span>
              </div>

              {activityLog.length === 0 ? (
                <p className="admin-item-row__meta">
                  No administrative edits recorded in this session yet. Any content or theme change will appear here.
                </p>
              ) : (
                <div className="admin-list">
                  {activityLog.slice(0, 12).map((act) => (
                    <div key={act.id} className="admin-item-row">
                      <div className="admin-item-row__info">
                        <div className="admin-item-row__title">
                          <span>{act.action}</span>
                          <span className="tag">{act.actor}</span>
                        </div>
                        <span className="admin-item-row__meta">{act.detail}</span>
                      </div>
                      <span className="admin-item-row__meta">
                        {act.timestamp ? new Date(act.timestamp).toLocaleString() : 'Just now'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <ProjectsManagerTab
            projects={content.projects}
            onSave={(val, note) => safeUpdateSection('projects', val, note)}
            notify={notify}
          />
        )}

        {activeTab === 'insights' && (
          <InsightsManagerTab
            insights={content.insights}
            onSave={(val, note) => safeUpdateSection('insights', val, note)}
            notify={notify}
          />
        )}

        {activeTab === 'ongoing' && (
          <OngoingManagerTab
            ongoingProjects={content.ongoingProjects}
            onSave={(val, note) => safeUpdateSection('ongoingProjects', val, note)}
            notify={notify}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsAndWorkTab
            workAreas={content.workAreas}
            knowHow={content.knowHow}
            workstations={content.workstations}
            onSaveWork={(val, note) => safeUpdateSection('workAreas', val, note)}
            onSaveKnowHow={(val, note) => safeUpdateSection('knowHow', val, note)}
            onSaveWorkstations={(val, note) => safeUpdateSection('workstations', val, note)}
            notify={notify}
          />
        )}

        {activeTab === 'identity' && (
          <IdentityContentTab
            hero={content.hero}
            about={content.about}
            contact={content.contact}
            onSaveHero={(val, note) => safeUpdateSection('hero', val, note)}
            onSaveAbout={(val, note) => safeUpdateSection('about', val, note)}
            onSaveContact={(val, note) => safeUpdateSection('contact', val, note)}
            notify={notify}
          />
        )}

        {activeTab === 'customize' && (
          <CustomizationTab
            siteSettings={content.siteSettings}
            onSave={(val, note) => safeUpdateSection('siteSettings', val, note)}
            onReset={async () => {
              try {
                await resetSectionToDefault('siteSettings');
              } catch (err) {
                notify(err?.message || 'Failed to reset customization.', true);
                throw err;
              }
            }}
            notify={notify}
          />
        )}

        {activeTab === 'policies' && (
          <PoliciesManagerTab
            policies={content.policies}
            onSave={(val, note) => safeUpdateSection('policies', val, note)}
            notify={notify}
          />
        )}

        {activeTab === 'inbox' && (
          <InboxTab
            messages={contactMessages}
            onMarkRead={markMessageRead}
            onDelete={deleteContactMessage}
          />
        )}
      </main>

      {toast && (
        <div
          className={`admin-toast ${toast.isError ? 'admin-toast--error' : 'admin-toast--success'}`}
          role="status"
          aria-live="polite"
        >
          {toast.isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.text}</span>
          <button
            type="button"
            className="admin-toast__close"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
