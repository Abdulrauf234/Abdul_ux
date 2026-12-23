import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, Shield, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import './CookieAndPolicyModals.css';

export default function CookieAndPolicyModals() {
  const {
    content,
    cookieConsent,
    saveCookieConsent,
    cookieModalOpen,
    setCookieModalOpen,
    privacyModalOpen,
    setPrivacyModalOpen,
  } = usePortfolio();

  const policies = content.policies || {};
  const cookieConfig = policies.cookieConfig || {};
  const cats = cookieConfig.categories || {};

  const [prefs, setPrefs] = useState({
    analytics: Boolean(cookieConsent?.analytics ?? cats.analytics?.enabledByDefault),
    optional: Boolean(cookieConsent?.optional ?? cats.optional?.enabledByDefault),
  });
  const [policyTab, setPolicyTab] = useState('privacy'); // 'privacy' | 'cookie'

  useEffect(() => {
    if (cookieConsent) {
      setPrefs({
        analytics: Boolean(cookieConsent.analytics),
        optional: Boolean(cookieConsent.optional),
      });
    }
  }, [cookieConsent]);

  useEffect(() => {
    if (!cookieModalOpen && !privacyModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setCookieModalOpen(false);
        setPrivacyModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cookieModalOpen, privacyModalOpen, setCookieModalOpen, setPrivacyModalOpen]);

  const showBanner = cookieConfig.bannerEnabled !== false && !cookieConsent && !cookieModalOpen;

  return (
    <>
      {/* Non-intrusive Cookie Consent Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.aside
            className="cookie-banner"
            role="dialog"
            aria-label="Cookie consent"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cookie-banner__head">
              <Cookie size={16} />
              <strong>{cookieConfig.bannerTitle || 'Cookie & Privacy Preferences'}</strong>
            </div>
            <p className="cookie-banner__text">
              {cookieConfig.bannerMessage ||
                'This site uses essential storage and optional categories only with your consent.'}
            </p>
            <div className="cookie-banner__actions">
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => saveCookieConsent({ analytics: true, optional: true })}
              >
                Accept All
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => saveCookieConsent({ analytics: false, optional: false })}
              >
                Essential Only
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setCookieModalOpen(true)}
              >
                Customize
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Cookie Preferences Modal */}
      <AnimatePresence>
        {cookieModalOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCookieModalOpen(false)}
          >
            <motion.div
              className="policy-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-modal-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal__header">
                <div className="policy-modal__title-wrap">
                  <Cookie size={18} />
                  <h3 id="cookie-modal-title">Cookie Preferences</h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setCookieModalOpen(false)}
                  aria-label="Close cookie preferences"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="policy-modal__intro">
                Choose which storage categories you allow on {content.siteSettings?.fullName}’s portfolio.
              </p>

              <div className="cookie-cat-list">
                <div className="cookie-cat-item">
                  <div>
                    <strong>{cats.necessary?.label || 'Necessary'}</strong>
                    <p>{cats.necessary?.description}</p>
                  </div>
                  <span className="tag tag--accent">Always Active</span>
                </div>

                <label className="cookie-cat-item cookie-cat-item--interactive">
                  <div>
                    <strong>{cats.analytics?.label || 'Analytics'}</strong>
                    <p>{cats.analytics?.description}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.analytics}
                    onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                  />
                </label>

                <label className="cookie-cat-item cookie-cat-item--interactive">
                  <div>
                    <strong>{cats.optional?.label || 'Optional'}</strong>
                    <p>{cats.optional?.description}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.optional}
                    onChange={(e) => setPrefs((p) => ({ ...p, optional: e.target.checked }))}
                  />
                </label>
              </div>

              <div className="policy-modal__actions">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => saveCookieConsent({ analytics: false, optional: false })}
                >
                  Reject Optional
                </button>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => saveCookieConsent(prefs)}
                >
                  Save Preferences
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy & Cookie Policy Reader Modal */}
      <AnimatePresence>
        {privacyModalOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyModalOpen(false)}
          >
            <motion.div
              className="policy-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="privacy-modal-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal__header">
                <div className="policy-modal__title-wrap">
                  <Shield size={18} />
                  <h3 id="privacy-modal-title">Policies &amp; Transparency</h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setPrivacyModalOpen(false)}
                  aria-label="Close policies"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="policy-tabs">
                <button
                  type="button"
                  className={`insights-filter ${policyTab === 'privacy' ? 'is-active' : ''}`}
                  onClick={() => setPolicyTab('privacy')}
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  className={`insights-filter ${policyTab === 'cookie' ? 'is-active' : ''}`}
                  onClick={() => setPolicyTab('cookie')}
                >
                  Cookie Policy
                </button>
              </div>

              <div className="policy-body">
                {policyTab === 'privacy' ? policies.privacyPolicy : policies.cookiePolicy}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
