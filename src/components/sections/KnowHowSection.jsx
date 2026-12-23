import React from 'react';
import { motion } from 'framer-motion';
import TechIcon from '../common/TechIcon';
import './KnowHowSection.css';

export default function KnowHowSection({ knowHow = [], scrollReveals = true }) {
  return (
    <section id="know-how" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span className="section-eyebrow__dot" />
            Know-How
          </span>
          <h2 className="section-title">
            Tools, languages &amp; <em>creative capabilities.</em>
          </h2>
          <p className="section-subtitle">
            Technologies and applications I actively build and design with across web engineering, AI workflows, graphic design, and video editing.
          </p>
        </div>

        <div className="knowhow-grid">
          {knowHow.map((group, idx) => {
            const animProps = scrollReveals
              ? {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.45, delay: Math.min(idx * 0.06, 0.24) },
                }
              : {};

            return (
              <motion.div key={group.category} className="knowhow-card" {...animProps}>
                <div className="knowhow-card__head">
                  <span className="knowhow-card__cat">{group.category}</span>
                  <span className="knowhow-card__count">
                    {String(group.items?.length || 0).padStart(2, '0')}
                  </span>
                </div>
                {group.description && (
                  <p className="knowhow-card__desc">{group.description}</p>
                )}

                <ul className="knowhow-list">
                  {(group.items || []).map((item) => (
                    <li key={item.id} className="knowhow-item">
                      <span className="knowhow-item__icon">
                        <TechIcon iconKey={item.iconKey} size={20} />
                      </span>
                      <span className="knowhow-item__name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
