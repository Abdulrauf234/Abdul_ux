import React, { useEffect, useState } from 'react';
import { Save, Plus, Trash2, MailCheck, MailOpen, RotateCcw } from 'lucide-react';
import { cleanText, sanitizeExternalUrl } from '../../utils/sanitize';

/* ==========================================================================
   5. HERO, ABOUT & CONTACT EDITOR TAB
   ========================================================================== */
export function IdentityContentTab({
  hero,
  about,
  contact,
  onSaveHero,
  onSaveAbout,
  onSaveContact,
  notify,
}) {
  const [heroForm, setHeroForm] = useState(hero);
  const [aboutForm, setAboutForm] = useState({
    ...about,
    storyText: (about.storyParagraphs || []).join('\n\n'),
  });
  const [contactForm, setContactForm] = useState(contact);
  const [newInterest, setNewInterest] = useState({ label: '', note: '' });

  useEffect(() => {
    setHeroForm(hero);
  }, [hero]);

  useEffect(() => {
    setAboutForm({
      ...about,
      storyText: (about.storyParagraphs || []).join('\n\n'),
    });
  }, [about]);

  useEffect(() => {
    setContactForm(contact);
  }, [contact]);

  const saveHero = async (e) => {
    e.preventDefault();
    await onSaveHero(
      {
        ...heroForm,
        headline: cleanText(heroForm.headline, 120),
        intro: cleanText(heroForm.intro, 400),
        availabilityText: cleanText(heroForm.availabilityText, 120),
      },
      'Updated Hero section content'
    );
    notify('Hero content saved.');
  };

  const saveAbout = async (e) => {
    e.preventDefault();
    const paragraphs = aboutForm.storyText
      .split(/\n{2,}/)
      .map((p) => cleanText(p, 700))
      .filter(Boolean);

    await onSaveAbout(
      {
        eyebrow: cleanText(aboutForm.eyebrow, 80),
        headline: cleanText(aboutForm.headline, 140),
        storyParagraphs: paragraphs,
        philosophyQuote: cleanText(aboutForm.philosophyQuote, 260),
        philosophyAuthor: cleanText(aboutForm.philosophyAuthor, 80),
        interests: aboutForm.interests || [],
      },
      'Updated About Me section'
    );
    notify('About Me content saved.');
  };

  const addInterest = () => {
    if (!newInterest.label.trim()) return;
    setAboutForm((prev) => ({
      ...prev,
      interests: [
        ...(prev.interests || []),
        {
          id: `int-${Date.now()}`,
          label: cleanText(newInterest.label, 50),
          note: cleanText(newInterest.note, 200),
        },
      ],
    }));
    setNewInterest({ label: '', note: '' });
  };

  const saveContact = async (e) => {
    e.preventDefault();
    const cleanedSocials = (contactForm.socials || []).map((s) => ({
      ...s,
      platform: cleanText(s.platform, 40),
      url: sanitizeExternalUrl(s.url),
    }));
    await onSaveContact(
      {
        headline: cleanText(contactForm.headline, 120),
        subtext: cleanText(contactForm.subtext, 300),
        email: cleanText(contactForm.email, 120),
        location: cleanText(contactForm.location, 100),
        socials: cleanedSocials,
      },
      'Updated Contact details & social links'
    );
    notify('Contact & social links saved.');
  };

  return (
    <div>
      {/* Hero Form */}
      <form className="admin-panel" onSubmit={saveHero}>
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">Homepage Hero Content</h2>
          <button type="submit" className="btn btn--primary btn--sm">
            <Save size={14} />
            <span>Save Hero</span>
          </button>
        </div>

        <div className="admin-form-grid">
          <div className="form-field admin-form-full">
            <label>Headline</label>
            <input
              type="text"
              value={heroForm.headline}
              onChange={(e) => setHeroForm({ ...heroForm, headline: e.target.value })}
            />
          </div>
          <div className="form-field admin-form-full">
            <label>Introduction Copy</label>
            <textarea
              rows={3}
              value={heroForm.intro}
              onChange={(e) => setHeroForm({ ...heroForm, intro: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Availability Status Text</label>
            <input
              type="text"
              value={heroForm.availabilityText}
              onChange={(e) => setHeroForm({ ...heroForm, availabilityText: e.target.value })}
            />
          </div>
          <div className="form-field" style={{ justifyContent: 'flex-end' }}>
            <label className="admin-toggle-row">
              <span>Show Availability Badge</span>
              <input
                type="checkbox"
                checked={heroForm.availabilityActive !== false}
                onChange={(e) =>
                  setHeroForm({ ...heroForm, availabilityActive: e.target.checked })
                }
              />
            </label>
          </div>
          <div className="form-field">
            <label>Primary CTA Label</label>
            <input
              type="text"
              value={heroForm.primaryCtaLabel}
              onChange={(e) => setHeroForm({ ...heroForm, primaryCtaLabel: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Secondary CTA Label</label>
            <input
              type="text"
              value={heroForm.secondaryCtaLabel}
              onChange={(e) => setHeroForm({ ...heroForm, secondaryCtaLabel: e.target.value })}
            />
          </div>
        </div>
      </form>

      {/* About Me Form */}
      <form className="admin-panel" onSubmit={saveAbout}>
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">About Me Content</h2>
          <button type="submit" className="btn btn--primary btn--sm">
            <Save size={14} />
            <span>Save About</span>
          </button>
        </div>

        <div className="admin-form-grid">
          <div className="form-field">
            <label>Eyebrow</label>
            <input
              type="text"
              value={aboutForm.eyebrow}
              onChange={(e) => setAboutForm({ ...aboutForm, eyebrow: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Headline</label>
            <input
              type="text"
              value={aboutForm.headline}
              onChange={(e) => setAboutForm({ ...aboutForm, headline: e.target.value })}
            />
          </div>
          <div className="form-field admin-form-full">
            <label>Story Paragraphs (separate paragraphs with a blank line)</label>
            <textarea
              rows={6}
              value={aboutForm.storyText}
              onChange={(e) => setAboutForm({ ...aboutForm, storyText: e.target.value })}
            />
          </div>
          <div className="form-field admin-form-full">
            <label>Personal Philosophy Quote</label>
            <input
              type="text"
              value={aboutForm.philosophyQuote}
              onChange={(e) => setAboutForm({ ...aboutForm, philosophyQuote: e.target.value })}
            />
          </div>

          <div className="admin-form-full">
            <label style={{ fontWeight: 600, fontSize: '0.84rem', display: 'block', marginBottom: '0.5rem' }}>
              Interests ({aboutForm.interests?.length || 0})
            </label>
            <div className="admin-list" style={{ marginBottom: '0.75rem' }}>
              {(aboutForm.interests || []).map((intItem) => (
                <div key={intItem.id} className="admin-item-row">
                  <div className="admin-item-row__info">
                    <div className="admin-item-row__title">{intItem.label}</div>
                    <span className="admin-item-row__meta">{intItem.note}</span>
                  </div>
                  <button
                    type="button"
                    className="admin-icon-btn"
                    onClick={() =>
                      setAboutForm((prev) => ({
                        ...prev,
                        interests: prev.interests.filter((i) => i.id !== intItem.id),
                      }))
                    }
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="admin-form-grid">
              <div className="form-field">
                <input
                  type="text"
                  placeholder="New interest label (e.g., Photography)"
                  value={newInterest.label}
                  onChange={(e) => setNewInterest({ ...newInterest, label: e.target.value })}
                />
              </div>
              <div className="form-field" style={{ flexDirection: 'row', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Short note"
                  value={newInterest.note}
                  onChange={(e) => setNewInterest({ ...newInterest, note: e.target.value })}
                />
                <button type="button" className="btn btn--outline btn--sm" onClick={addInterest}>
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Contact & Socials Form */}
      <form className="admin-panel" onSubmit={saveContact}>
        <div className="admin-panel__head">
          <h2 className="admin-panel__title">Contact Information &amp; Social Links</h2>
          <button type="submit" className="btn btn--primary btn--sm">
            <Save size={14} />
            <span>Save Contact</span>
          </button>
        </div>

        <div className="admin-form-grid">
          <div className="form-field">
            <label>Contact Headline</label>
            <input
              type="text"
              value={contactForm.headline}
              onChange={(e) => setContactForm({ ...contactForm, headline: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Public Contact Email (optional)</label>
            <input
              type="email"
              placeholder="Leave blank if using form only"
              value={contactForm.email}
              onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Location Label (optional)</label>
            <input
              type="text"
              placeholder="e.g., Remote / Worldwide"
              value={contactForm.location}
              onChange={(e) => setContactForm({ ...contactForm, location: e.target.value })}
            />
          </div>
          <div className="form-field">
            <label>Subtext</label>
            <input
              type="text"
              value={contactForm.subtext}
              onChange={(e) => setContactForm({ ...contactForm, subtext: e.target.value })}
            />
          </div>

          <div className="admin-form-full">
            <label style={{ fontWeight: 600, fontSize: '0.84rem', display: 'block', marginBottom: '0.5rem' }}>
              Social Profiles (only profiles with valid https:// URLs appear publicly)
            </label>
            <div className="admin-list">
              {(contactForm.socials || []).map((soc, idx) => (
                <div key={soc.id} className="admin-item-row">
                  <div className="admin-form-grid" style={{ width: '100%', alignItems: 'center' }}>
                    <div className="form-field">
                      <input
                        type="text"
                        value={soc.platform}
                        onChange={(e) => {
                          const next = [...contactForm.socials];
                          next[idx] = { ...soc, platform: e.target.value };
                          setContactForm({ ...contactForm, socials: next });
                        }}
                      />
                    </div>
                    <div className="form-field" style={{ flexDirection: 'row', gap: '0.6rem', alignItems: 'center' }}>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={soc.url}
                        onChange={(e) => {
                          const next = [...contactForm.socials];
                          next[idx] = { ...soc, url: e.target.value };
                          setContactForm({ ...contactForm, socials: next });
                        }}
                      />
                      <input
                        type="checkbox"
                        checked={soc.enabled !== false}
                        onChange={(e) => {
                          const next = [...contactForm.socials];
                          next[idx] = { ...soc, enabled: e.target.checked };
                          setContactForm({ ...contactForm, socials: next });
                        }}
                        title="Enable link"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

/* ==========================================================================
   6. WEBSITE CUSTOMIZATION TAB
   ========================================================================== */
const ACCENT_PRESETS = ['#C8102E', '#B91C1C', '#DC2626', '#9F1239', '#E11D48'];

export function CustomizationTab({ siteSettings, onSave, onReset, notify }) {
  const [form, setForm] = useState(siteSettings);

  useEffect(() => {
    setForm(siteSettings);
  }, [siteSettings]);

  const handleSave = async (e) => {
    e.preventDefault();
    await onSave(form, 'Updated website theme, accent, navigation & section visibility');
    notify('Website customization applied live.');
  };

  const toggleSection = (key) => {
    setForm((prev) => ({
      ...prev,
      sectionsEnabled: {
        ...prev.sectionsEnabled,
        [key]: !prev.sectionsEnabled[key],
      },
    }));
  };

  const toggleAnim = (key) => {
    setForm((prev) => ({
      ...prev,
      animations: {
        ...prev.animations,
        [key]: !prev.animations[key],
      },
    }));
  };

  return (
    <form onSubmit={handleSave}>
      <div className="admin-panel">
        <div className="admin-panel__head">
          <div>
            <h2 className="admin-panel__title">Brand, Theme &amp; Crimson Accent</h2>
            <p className="admin-item-row__meta">
              Customize surface theme, crimson accent color, corner scale, and SEO metadata.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={async () => {
                await onReset();
                notify('Reset customization to defaults.');
              }}
            >
              <RotateCcw size={14} />
              <span>Reset Defaults</span>
            </button>
            <button type="submit" className="btn btn--primary btn--sm">
              <Save size={14} />
              <span>Apply Changes</span>
            </button>
          </div>
        </div>

        <div className="admin-form-grid">
          <div className="form-field">
            <label>Website Surface Theme</label>
            <select
              value={form.theme}
              onChange={(e) => setForm({ ...form, theme: e.target.value })}
            >
              <option value="classic-white">Classic Pure White (#FFFFFF)</option>
              <option value="warm-paper">Warm Editorial Paper (#FCFCFB)</option>
              <option value="crisp-editorial">Crisp Editorial Contrast</option>
            </select>
          </div>

          <div className="form-field">
            <label>Corner Radius Scale</label>
            <select
              value={form.borderRadiusScale}
              onChange={(e) => setForm({ ...form, borderRadiusScale: e.target.value })}
            >
              <option value="sharp">Sharp Architectural</option>
              <option value="balanced">Balanced Modern (Default)</option>
              <option value="soft">Soft Pill &amp; Rounded</option>
            </select>
          </div>

          <div className="form-field admin-form-full">
            <label>Crimson Accent Color ({form.accentColor})</label>
            <div className="admin-color-presets">
              {ACCENT_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  className={`admin-swatch ${
                    form.accentColor.toUpperCase() === hex.toUpperCase() ? 'is-selected' : ''
                  }`}
                  style={{ backgroundColor: hex }}
                  onClick={() => setForm({ ...form, accentColor: hex })}
                  aria-label={`Select accent ${hex}`}
                />
              ))}
              <input
                type="color"
                value={form.accentColor}
                onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                style={{ width: '48px', height: '34px', padding: '2px', cursor: 'pointer' }}
              />
            </div>
          </div>

          <div className="form-field">
            <label>Compact Navigation Brand</label>
            <input
              type="text"
              value={form.brandShort}
              onChange={(e) => setForm({ ...form, brandShort: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label>SEO Page Title</label>
            <input
              type="text"
              value={form.seoTitle}
              onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
            />
          </div>

          <div className="form-field admin-form-full">
            <label>SEO Meta Description</label>
            <textarea
              rows={2}
              value={form.seoDescription}
              onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Section Visibility & Animations */}
      <div className="admin-panel">
        <div className="admin-panel__head">
          <h3 className="admin-panel__title">Sections &amp; Animations Control</h3>
        </div>

        <div className="admin-form-grid">
          <div>
            <h4 style={{ fontSize: '0.86rem', marginBottom: '0.6rem', color: 'var(--ink-secondary)' }}>
              Enable / Disable Sections
            </h4>
            <div className="admin-list">
              {Object.entries(form.sectionsEnabled || {}).map(([key, val]) => (
                <label key={key} className="admin-toggle-row">
                  <span style={{ textTransform: 'capitalize' }}>{key}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(val)}
                    onChange={() => toggleSection(key)}
                  />
                </label>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '0.86rem', marginBottom: '0.6rem', color: 'var(--ink-secondary)' }}>
              Motion &amp; Visual Effects
            </h4>
            <div className="admin-list">
              {[
                ['loadingScreen', 'Initial ABDUL_DX Loading Screen'],
                ['heroFloatingShapes', 'Hero Floating Geometric Shapes'],
                ['rubiksCube', "3D Wireframe Rubik's Cube"],
                ['scrollReveals', 'Section Scroll Reveal Transitions'],
              ].map(([key, label]) => (
                <label key={key} className="admin-toggle-row">
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={form.animations?.[key] !== false}
                    onChange={() => toggleAnim(key)}
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Content */}
      <div className="admin-panel">
        <div className="admin-panel__head">
          <h3 className="admin-panel__title">Navigation Bar Items</h3>
        </div>
        <div className="admin-list">
          {(form.navigation || []).map((navItem, idx) => (
            <div key={navItem.id} className="admin-item-row">
              <span className="tag">#{navItem.id}</span>
              <input
                type="text"
                value={navItem.label}
                onChange={(e) => {
                  const next = [...form.navigation];
                  next[idx] = { ...navItem, label: e.target.value };
                  setForm({ ...form, navigation: next });
                }}
                style={{ maxWidth: '220px', padding: '0.45rem 0.7rem', border: '1px solid var(--border-medium)', borderRadius: '8px' }}
              />
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem' }}>
                <input
                  type="checkbox"
                  checked={navItem.enabled !== false}
                  onChange={(e) => {
                    const next = [...form.navigation];
                    next[idx] = { ...navItem, enabled: e.target.checked };
                    setForm({ ...form, navigation: next });
                  }}
                />
                <span>Visible</span>
              </label>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}

/* ==========================================================================
   7. POLICIES & COOKIE CONSENT TAB
   ========================================================================== */
export function PoliciesManagerTab({ policies, onSave, notify }) {
  const [form, setForm] = useState(policies);

  useEffect(() => {
    setForm(policies);
  }, [policies]);

  const handleSave = async (e) => {
    e.preventDefault();
    await onSave(form, 'Updated Privacy Policy, Cookie Policy & Consent configuration');
    notify('Policies and cookie consent settings saved.');
  };

  const updateCat = (catKey, field, val) => {
    setForm((prev) => ({
      ...prev,
      cookieConfig: {
        ...prev.cookieConfig,
        categories: {
          ...prev.cookieConfig.categories,
          [catKey]: {
            ...prev.cookieConfig.categories[catKey],
            [field]: val,
          },
        },
      },
    }));
  };

  return (
    <form onSubmit={handleSave}>
      <div className="admin-panel">
        <div className="admin-panel__head">
          <div>
            <h2 className="admin-panel__title">Privacy &amp; Cookie Policies</h2>
            <p className="admin-item-row__meta">
              Edit legal disclosures and configure GDPR/privacy-compliant cookie categories.
            </p>
          </div>
          <button type="submit" className="btn btn--primary btn--sm">
            <Save size={14} />
            <span>Save Policies</span>
          </button>
        </div>

        <div className="admin-form-grid">
          <div className="form-field admin-form-full">
            <label className="admin-toggle-row">
              <span>Enable Cookie Consent Banner for New Visitors</span>
              <input
                type="checkbox"
                checked={form.cookieConfig?.bannerEnabled !== false}
                onChange={(e) =>
                  setForm({
                    ...form,
                    cookieConfig: { ...form.cookieConfig, bannerEnabled: e.target.checked },
                  })
                }
              />
            </label>
          </div>

          <div className="form-field">
            <label>Banner Title</label>
            <input
              type="text"
              value={form.cookieConfig?.bannerTitle || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  cookieConfig: { ...form.cookieConfig, bannerTitle: e.target.value },
                })
              }
            />
          </div>

          <div className="form-field">
            <label>Banner Summary Message</label>
            <input
              type="text"
              value={form.cookieConfig?.bannerMessage || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  cookieConfig: { ...form.cookieConfig, bannerMessage: e.target.value },
                })
              }
            />
          </div>

          <div className="form-field admin-form-full">
            <label>Privacy Policy Text</label>
            <textarea
              rows={8}
              value={form.privacyPolicy}
              onChange={(e) => setForm({ ...form, privacyPolicy: e.target.value })}
            />
          </div>

          <div className="form-field admin-form-full">
            <label>Cookie Policy Text</label>
            <textarea
              rows={7}
              value={form.cookiePolicy}
              onChange={(e) => setForm({ ...form, cookiePolicy: e.target.value })}
            />
          </div>

          <div className="admin-form-full">
            <h4 style={{ fontSize: '0.9rem', marginBottom: '0.6rem' }}>Cookie Categories</h4>
            <div className="admin-list">
              {['necessary', 'analytics', 'optional'].map((catKey) => {
                const cat = form.cookieConfig?.categories?.[catKey] || {};
                return (
                  <div key={catKey} className="admin-item-row">
                    <div className="admin-form-grid" style={{ width: '100%' }}>
                      <div className="form-field">
                        <label>{catKey.toUpperCase()} Label</label>
                        <input
                          type="text"
                          value={cat.label || ''}
                          onChange={(e) => updateCat(catKey, 'label', e.target.value)}
                        />
                      </div>
                      <div className="form-field">
                        <label>Description</label>
                        <input
                          type="text"
                          value={cat.description || ''}
                          onChange={(e) => updateCat(catKey, 'description', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

/* ==========================================================================
   8. CONTACT MESSAGES INBOX TAB
   ========================================================================== */
export function InboxTab({ messages, onMarkRead, onDelete }) {
  return (
    <div className="admin-panel">
      <div className="admin-panel__head">
        <div>
          <h2 className="admin-panel__title">Contact Form Inbox ({messages.length})</h2>
          <p className="admin-item-row__meta">
            Inquiries submitted through the portfolio contact section.
          </p>
        </div>
      </div>

      {messages.length === 0 ? (
        <p className="admin-item-row__meta">No messages received yet.</p>
      ) : (
        <div className="admin-list">
          {messages.map((msg) => (
            <div key={msg.id} className="admin-item-row" style={{ alignItems: 'flex-start' }}>
              <div className="admin-item-row__info">
                <div className="admin-item-row__title">
                  <span>{msg.subject}</span>
                  {!msg.read && <span className="tag tag--accent">Unread</span>}
                </div>
                <span className="admin-item-row__meta">
                  From: <strong>{msg.name}</strong> ({msg.email}) •{' '}
                  {msg.createdAt ? new Date(msg.createdAt).toLocaleString() : 'Recent'}
                </span>
                <p style={{ marginTop: '0.5rem', fontSize: '0.88rem', lineHeight: 1.55 }}>
                  {msg.message}
                </p>
              </div>
              <div className="admin-item-row__actions">
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() => onMarkRead(msg.id, !msg.read)}
                  title={msg.read ? 'Mark as unread' : 'Mark as read'}
                >
                  {msg.read ? <MailOpen size={15} /> : <MailCheck size={15} />}
                </button>
                <button
                  type="button"
                  className="admin-icon-btn"
                  onClick={() => onDelete(msg.id)}
                  title="Delete message"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
