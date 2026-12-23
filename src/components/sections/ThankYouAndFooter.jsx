import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Lock } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import { usePortfolio } from '../../context/PortfolioContext';
import { sanitizeExternalUrl } from '../../utils/sanitize';
import './ThankYouAndFooter.css';

export function ThankYouSection({ enabled = true }) {
  if (!enabled) return null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="section section--bordered thankyou-section">
      <div className="container thankyou-box">
        <div className="thankyou-emblem" aria-hidden="true">
          <span className="thankyou-emblem__ring" />
          <span className="thankyou-emblem__core" />
        </div>

        <h2 className="thankyou-title">
          Thank you for exploring my little corner of the internet.
        </h2>
        <p className="thankyou-sub">
          Keep creating. Keep exploring. Keep building.
        </p>

        <button type="button" className="btn btn--outline" onClick={scrollToTop}>
          <span>Return to Top</span>
          <ArrowUp size={16} />
        </button>
      </div>
    </section>
  );
}

export function PortfolioFooter({ siteSettings, navigation = [], contact }) {
  const { setCookieModalOpen, setPrivacyModalOpen } = usePortfolio();
  const currentYear = new Date().getFullYear();

  const visibleLinks = navigation.filter((n) => n.enabled !== false);
  const configuredSocials = (contact?.socials || []).filter(
    (s) => s.enabled !== false && sanitizeExternalUrl(s.url)
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <BrandMark label={siteSettings.brandShort} size="md" />
            <p className="footer-name">{siteSettings.fullName}</p>
            <p className="footer-tagline">“Building ideas into digital experiences.”</p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <span className="footer-col__label">Navigation</span>
              <ul className="footer-links">
                {visibleLinks.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {configuredSocials.length > 0 && (
              <div className="footer-col">
                <span className="footer-col__label">Connect</span>
                <ul className="footer-links">
                  {configuredSocials.map((soc) => (
                    <li key={soc.id}>
                      <a
                        href={sanitizeExternalUrl(soc.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-ext-link"
                      >
                        <span>{soc.platform}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="footer-col">
              <span className="footer-col__label">Legal &amp; Controls</span>
              <ul className="footer-links">
                <li>
                  <button type="button" onClick={() => setPrivacyModalOpen(true)}>
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setCookieModalOpen(true)}>
                    Cookie Preferences
                  </button>
                </li>
                <li>
                  <Link to="/admin" className="footer-admin-link">
                    <Lock size={12} />
                    <span>Admin</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {currentYear} {siteSettings.fullName}. All rights reserved.
          </p>

          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
