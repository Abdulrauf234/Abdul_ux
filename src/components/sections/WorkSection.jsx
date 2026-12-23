import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  PenTool,
  Smartphone,
  Sparkles,
  Film,
  Compass,
  Layers,
  Handshake,
  Terminal,
  Cpu,
} from 'lucide-react';
import './WorkSection.css';

const ICON_MAP = {
  Code2,
  PenTool,
  Smartphone,
  Sparkles,
  Film,
  Compass,
  Layers,
  Handshake,
  Terminal,
  Cpu,
};

export default function WorkSection({ workAreas = [], scrollReveals = true }) {
  return (
    <section id="work" className="section section--bordered">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <span className="section-eyebrow__dot" />
            What I Do
          </span>
          <h2 className="section-title">
            Multidisciplinary craft across <em>code, design &amp; motion.</em>
          </h2>
          <p className="section-subtitle">
            Combining engineering structure, visual identity, and modern AI exploration to turn raw concepts into cohesive digital products.
          </p>
        </div>

        <div className="work-grid">
          {workAreas.map((area, index) => {
            const Icon = ICON_MAP[area.icon] || Code2;
            const cardProps = scrollReveals
              ? {
                  initial: { opacity: 0, y: 16 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.45, delay: Math.min(index * 0.04, 0.28) },
                }
              : {};

            return (
              <motion.article key={area.id} className="work-card" {...cardProps}>
                <div className="work-card__top">
                  <span className="work-card__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="work-card__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="work-card__title">{area.title}</h3>
                <p className="work-card__desc">{area.description}</p>

                {area.tag && <span className="work-card__tag">{area.tag}</span>}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
