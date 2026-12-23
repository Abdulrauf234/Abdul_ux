import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { sanitizeExternalUrl } from '../../utils/sanitize';
import './InsightsSection.css';

export default function InsightsSection({ insights = [], scrollReveals = true }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readingItem, setReadingItem] = useState(null);

  useEffect(() => {
    if (!readingItem) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setReadingItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingItem]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(insights.map((i) => i.category).filter(Boolean)));
    return ['All', ...unique];
  }, [insights]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return insights;
    return insights.filter((i) => i.category === selectedCategory);
  }, [insights, selectedCategory]);

  return (
    <section id="insights" className="section section--bordered">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" />
              Inspiration &amp; Insights
            </span>
            <h2 className="section-title">
              Curiosity <em>fuels creation.</em>
            </h2>
            <p className="section-subtitle">
              A curated digital magazine of daily discoveries, Pinterest &amp; Dribbble references, intriguing technologies, and design observations.
            </p>
          </div>
        </div>

        <div className="insights-filters" role="tablist" aria-label="Filter insights by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`insights-filter ${selectedCategory === cat ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="insights-magazine">
          {filtered.map((item, idx) => {
            const safeUrl = sanitizeExternalUrl(item.externalUrl);
            const isLead = idx === 0 && selectedCategory === 'All';
            const animProps = scrollReveals
              ? {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.15 },
                  transition: { duration: 0.45, delay: Math.min(idx * 0.05, 0.25) },
                }
              : {};

            return (
              <motion.article
                key={item.id}
                className={`insight-card ${isLead ? 'insight-card--lead' : ''}`}
                {...animProps}
              >
                <div className={`insight-card__visual insight-card__visual--${item.accentTone || 'neutral'}`}>
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="insight-card__img"
                    />
                  ) : (
                    <div className="insight-card__editorial-art" aria-hidden="true">
                      <span className="insight-card__issue">
                        ISSUE // {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="insight-card__motif" />
                    </div>
                  )}
                  <span className="insight-card__cat">{item.category}</span>
                </div>

                <div className="insight-card__content">
                  <div className="insight-card__meta">
                    <span>{item.source || 'Journal'}</span>
                    <span aria-hidden="true">•</span>
                    <time dateTime={item.date}>{item.date}</time>
                  </div>

                  <h3 className="insight-card__title">{item.title}</h3>
                  <p className="insight-card__excerpt">{item.excerpt}</p>

                  <div className="insight-card__footer">
                    <button
                      type="button"
                      className="insight-card__read"
                      onClick={() => setReadingItem(item)}
                    >
                      <BookOpen size={14} />
                      <span>Read Note</span>
                    </button>

                    {safeUrl && (
                      <a
                        href={safeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="insight-card__ext"
                      >
                        <span>Visit Source</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {readingItem && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReadingItem(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="insight-modal-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal__header">
                <div>
                  <span className="tag tag--accent">{readingItem.category}</span>
                  <h3 id="insight-modal-title" className="project-modal__title">
                    {readingItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setReadingItem(null)}
                  aria-label="Close insight note"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="insight-card__meta">
                <span>{readingItem.source}</span>
                <span>•</span>
                <time dateTime={readingItem.date}>{readingItem.date}</time>
              </div>
              <p className="project-modal__desc">{readingItem.excerpt}</p>
              {sanitizeExternalUrl(readingItem.externalUrl) && (
                <div className="project-modal__footer">
                  <a
                    href={sanitizeExternalUrl(readingItem.externalUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    <span>Open External Resource</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
