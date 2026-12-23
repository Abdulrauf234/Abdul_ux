import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import './AboutSection.css';

export default function AboutSection({ about, siteSettings, scrollReveals = true }) {
  const interests = about?.interests || [];
  const [activeInterestId, setActiveInterestId] = useState(interests[0]?.id || '');

  const activeInterest =
    interests.find((i) => i.id === activeInterestId) || interests[0] || null;

  const motionProps = scrollReveals
    ? {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      }
    : {};

  return (
    <section id="about" className="section section--bordered">
      <div className="container">
        <motion.div className="about-grid" {...motionProps}>
          {/* Editorial Story Column */}
          <div className="about-editorial">
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" />
              {about.eyebrow || `About ${siteSettings.fullName}`}
            </span>

            <h2 className="section-title">{about.headline}</h2>

            <div className="about-story">
              {(about.storyParagraphs || []).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {about.philosophyQuote && (
              <blockquote className="about-quote">
                <p>“{about.philosophyQuote}”</p>
                <footer>— {about.philosophyAuthor || siteSettings.fullName}</footer>
              </blockquote>
            )}
          </div>

          {/* Interactive Personality & Strategy Column */}
          <div className="about-visual-col">
            {/* Editorial Visual Card with Chess & Geometry Illustration */}
            <div className="about-portrait-card">
              <div className="about-portrait-card__head">
                <span className="about-portrait-card__id">{siteSettings.fullName}</span>
                <span className="about-portrait-card__tag">{siteSettings.brandShort}</span>
              </div>

              <div className="about-chess-stage" aria-hidden="true">
                <svg viewBox="0 0 280 150" fill="none" className="about-chess-svg">
                  {/* Minimal 6x3 strategic board lines */}
                  <g stroke="rgba(17,17,19,0.09)" strokeWidth="1">
                    <line x1="20" y1="30" x2="260" y2="30" />
                    <line x1="20" y1="70" x2="260" y2="70" />
                    <line x1="20" y1="110" x2="260" y2="110" />
                    <line x1="60" y1="12" x2="60" y2="138" />
                    <line x1="100" y1="12" x2="100" y2="138" />
                    <line x1="140" y1="12" x2="140" y2="138" />
                    <line x1="180" y1="12" x2="180" y2="138" />
                    <line x1="220" y1="12" x2="220" y2="138" />
                  </g>
                  {/* L-shape tactical knight move path in crimson */}
                  <path
                    d="M100 110 L100 30 L180 30"
                    stroke="var(--accent)"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                  <circle cx="100" cy="110" r="5" fill="#FFFFFF" stroke="var(--ink-primary)" strokeWidth="2" />
                  <circle cx="180" cy="30" r="6" fill="var(--accent)" />
                  {/* Minimal Chess Knight Silhouette */}
                  <path
                    d="M180 58 C172 58 167 64 167 72 L162 79 L167 83 L172 80 C172 88 165 95 165 104 L196 104 C196 90 193 74 186 64 L188 57 L180 58 Z"
                    fill="#FFFFFF"
                    stroke="#111113"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <rect x="160" y="104" width="40" height="6" rx="2" fill="#111113" />
                </svg>
                <div className="about-chess-caption">
                  <span>STRATEGY • CURIOSITY • CRAFT</span>
                </div>
              </div>

              {/* Interactive Interests Explorer */}
              <div className="about-interests">
                <div className="about-interests__label">
                  <Sparkles size={14} />
                  <span>Interests &amp; Creative Fuel</span>
                </div>

                <div className="about-interests__pills" role="tablist" aria-label="Personal interests">
                  {interests.map((item) => {
                    const isActive = activeInterest?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`interest-pill ${isActive ? 'is-active' : ''}`}
                        onClick={() => setActiveInterestId(item.id)}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {activeInterest && (
                  <div className="about-interests__note" role="tabpanel">
                    <strong>{activeInterest.label}:</strong> {activeInterest.note}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
