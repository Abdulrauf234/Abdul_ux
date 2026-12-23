import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import './OngoingSection.css';

const STATUS_CLASS = {
  Planning: 'status--planning',
  'In Development': 'status--dev',
  Testing: 'status--testing',
  Completed: 'status--done',
};

export default function OngoingSection({ ongoingProjects = [], scrollReveals = true }) {
  return (
    <section id="ongoing" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span className="section-eyebrow__dot" />
            In The Lab
          </span>
          <h2 className="section-title">
            Ongoing projects <em>currently evolving.</em>
          </h2>
          <p className="section-subtitle">
            Experiments, active builds, and prototypes currently in progress — updated transparently as milestones move forward.
          </p>
        </div>

        <div className="ongoing-grid">
          {ongoingProjects.map((proj, idx) => {
            const statusClass = STATUS_CLASS[proj.status] || 'status--dev';
            const animProps = scrollReveals
              ? {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.18 },
                  transition: { duration: 0.45, delay: Math.min(idx * 0.06, 0.24) },
                }
              : {};

            return (
              <motion.article key={proj.id} className="ongoing-card" {...animProps}>
                <div className="ongoing-card__preview">
                  {proj.imageUrl ? (
                    <img
                      src={proj.imageUrl}
                      alt={proj.name}
                      loading="lazy"
                      className="ongoing-card__img"
                    />
                  ) : (
                    <div className="ongoing-card__wire" aria-hidden="true">
                      <span className="ongoing-card__wire-label">
                        {proj.previewLabel || 'ACTIVE BUILD'}
                      </span>
                      <div className="ongoing-card__wire-bars">
                        <span />
                        <span />
                      </div>
                    </div>
                  )}
                  <span className={`ongoing-status ${statusClass}`}>
                    <span className="ongoing-status__dot" />
                    {proj.status}
                  </span>
                </div>

                <div className="ongoing-card__body">
                  <div className="ongoing-card__date">
                    <Calendar size={13} />
                    <span>Updated {proj.lastUpdated}</span>
                  </div>

                  <h3 className="ongoing-card__title">{proj.name}</h3>
                  <p className="ongoing-card__desc">{proj.description}</p>

                  {proj.showProgress && typeof proj.progress === 'number' && (
                    <div className="ongoing-progress">
                      <div className="ongoing-progress__row">
                        <span>Build Progress</span>
                        <span>{Math.min(100, Math.max(0, proj.progress))}%</span>
                      </div>
                      <div className="ongoing-progress__track">
                        <div
                          className="ongoing-progress__fill"
                          style={{ width: `${Math.min(100, Math.max(0, proj.progress))}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="ongoing-card__stack">
                    {(proj.stack || []).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
