import React from 'react';
import { motion } from 'framer-motion';
import TechIcon from '../common/TechIcon';
import './WorkstationsSection.css';

export default function WorkstationsSection({ workstations = [], scrollReveals = true }) {
  return (
    <section id="workstations" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span className="section-eyebrow__dot" />
            Workstations &amp; Applications
          </span>
          <h2 className="section-title">
            The digital workbench <em>behind every build.</em>
          </h2>
          <p className="section-subtitle">
            Each application plays a distinct role in my workflow — from code architecture and AI ideation to vector graphics and motion edits.
          </p>
        </div>

        <div className="workstations-grid">
          {workstations.map((tool, idx) => {
            const animProps = scrollReveals
              ? {
                  initial: { opacity: 0, y: 14 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.15 },
                  transition: { duration: 0.4, delay: Math.min(idx * 0.04, 0.28) },
                }
              : {};

            return (
              <motion.article key={tool.id} className="ws-card" {...animProps}>
                <div className="ws-card__logo">
                  <TechIcon iconKey={tool.iconKey} size={24} />
                </div>
                <div className="ws-card__content">
                  <div className="ws-card__head">
                    <h3 className="ws-card__name">{tool.name}</h3>
                    <span className="ws-card__role">{tool.role}</span>
                  </div>
                  <p className="ws-card__desc">{tool.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
