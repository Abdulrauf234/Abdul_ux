import React from 'react';

/**
 * Handcrafted editorial SVG/UI preview compositions for projects without uploaded screenshots.
 * Never fakes external URLs — visually represents each project's real concept.
 */
export default function ProjectArtwork({ theme, title }) {
  switch (theme) {
    case 'code-library':
      return (
        <div className="proj-art proj-art--code" aria-hidden="true">
          <div className="proj-art__chrome">
            <span /><span /><span />
            <div className="proj-art__chrome-label">e-code-library / snippets</div>
          </div>
          <div className="proj-art__split">
            <div className="proj-art__sidebar">
              <div className="proj-art__line proj-art__line--accent" />
              <div className="proj-art__line" />
              <div className="proj-art__line proj-art__line--short" />
              <div className="proj-art__line" />
            </div>
            <div className="proj-art__codebox">
              <code>
                <span className="tok-accent">export</span> <span className="tok-dim">function</span> useVault() &#123;
                <br />
                &nbsp;&nbsp;<span className="tok-dim">return</span> resources.<span className="tok-accent">filter</span>(clean);
                <br />
                &#125;
              </code>
              <div className="proj-art__pills">
                <span>Hooks</span>
                <span>CSS Grid</span>
                <span>Algorithms</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'e-store':
      return (
        <div className="proj-art proj-art--store" aria-hidden="true">
          <div className="proj-art__store-top">
            <span className="proj-art__store-brand">E—STORE</span>
            <span className="proj-art__store-bag">BAG (02)</span>
          </div>
          <div className="proj-art__store-grid">
            <div className="proj-art__store-card">
              <div className="proj-art__store-swatch" />
              <div className="proj-art__line proj-art__line--short" />
              <div className="proj-art__line proj-art__line--accent" />
            </div>
            <div className="proj-art__store-card">
              <div className="proj-art__store-swatch proj-art__store-swatch--crimson" />
              <div className="proj-art__line proj-art__line--short" />
              <div className="proj-art__line" />
            </div>
            <div className="proj-art__store-card">
              <div className="proj-art__store-swatch" />
              <div className="proj-art__line proj-art__line--short" />
              <div className="proj-art__line" />
            </div>
          </div>
        </div>
      );

    case 'modern-modest':
      return (
        <div className="proj-art proj-art--fashion" aria-hidden="true">
          <div className="proj-art__fashion-frame">
            <div className="proj-art__fashion-col">
              <span className="proj-art__fashion-kicker">LOOKBOOK // 01</span>
              <span className="proj-art__fashion-title">Modern &amp; Modest</span>
              <span className="proj-art__fashion-sub">Tailored Silhouette • Minimal Form</span>
            </div>
            <div className="proj-art__fashion-arch">
              <div className="proj-art__fashion-arch-inner" />
            </div>
          </div>
        </div>
      );

    case 'ux-portfolio':
    default:
      return (
        <div className="proj-art proj-art--ux" aria-hidden="true">
          <div className="proj-art__ux-grid">
            <div className="proj-art__ux-wire">
              <div className="proj-art__ux-circle" />
              <div className="proj-art__line" />
              <div className="proj-art__line proj-art__line--short" />
            </div>
            <div className="proj-art__ux-spec">
              <span className="proj-art__ux-badge">UX / SYSTEM</span>
              <span className="proj-art__ux-title">{title || 'Case Study'}</span>
              <div className="proj-art__ux-bars">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      );
  }
}
