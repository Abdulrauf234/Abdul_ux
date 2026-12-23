import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import FloatingShapes from './FloatingShapes';
import RubiksCube3D from './RubiksCube3D';
import './HeroSection.css';

export default function HeroSection({ hero, siteSettings }) {
  const animations = siteSettings?.animations || {};

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero">
      <FloatingShapes enabled={animations.heroFloatingShapes !== false} />

      <div className="container hero__grid">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Availability + Identity Row */}
          <div className="hero__top-meta">
            {hero.availabilityActive !== false && (
              <div className="hero__status">
                <span className="hero__status-dot" aria-hidden="true" />
                <span>{hero.availabilityText}</span>
              </div>
            )}
          </div>

          <div className="hero__identity">
            <span className="hero__identity-name">{siteSettings.fullName}</span>
            <span className="hero__identity-sep" aria-hidden="true">/</span>
            <span className="hero__identity-code">{siteSettings.brandShort}</span>
          </div>

          <h1 className="hero__headline">
            {(hero.headline || '').trim().split(/\s+/).slice(0, -2).join(' ')}{' '}
            <span className="hero__headline-accent">
              {(hero.headline || '').trim().split(/\s+/).slice(-2).join(' ')}
            </span>
          </h1>

          <p className="hero__intro">{hero.intro}</p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollTo('projects')}
            >
              <span>{hero.primaryCtaLabel || 'Explore My Work'}</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => scrollTo('contact')}
            >
              <span>{hero.secondaryCtaLabel || "Let's Connect"}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__cube-frame">
            <div className="hero__cube-meta hero__cube-meta--top">
              <span>{siteSettings.brandShort}</span>
              <span>3D // PERSPECTIVE</span>
            </div>
            <RubiksCube3D enabled={animations.rubiksCube !== false} />
            <div className="hero__cube-meta hero__cube-meta--bottom">
              <span>CODE • DESIGN • AI</span>
              <span className="hero__cube-pulse">INTERACTIVE</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
