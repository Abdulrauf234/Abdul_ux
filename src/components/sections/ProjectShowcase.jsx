import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  LayoutGrid,
  GalleryHorizontal,
  X,
  CheckCircle2,
} from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';
import { sanitizeExternalUrl } from '../../utils/sanitize';
import './ProjectShowcase.css';

export default function ProjectShowcase({ projects = [], scrollReveals = true }) {
  const publishedProjects = useMemo(
    () =>
      [...projects]
        .filter((p) => p.status !== 'Draft')
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99)),
    [projects]
  );

  const [viewMode, setViewMode] = useState('carousel'); // 'carousel' | 'grid'
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const trackRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const total = publishedProjects.length;

  const scrollToIndex = (idx) => {
    if (!total) return;
    const clamped = Math.max(0, Math.min(idx, total - 1));
    setActiveIndex(clamped);
    if (trackRef.current) {
      const card = trackRef.current.children[clamped];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      }
    }
  };

  const handleTrackScroll = () => {
    if (!trackRef.current || viewMode !== 'carousel') return;
    const { scrollLeft, firstElementChild } = trackRef.current;
    if (!firstElementChild) return;
    const cardWidth = firstElementChild.getBoundingClientRect().width + 20;
    if (cardWidth > 0) {
      const idx = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(idx, total - 1)));
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      scrollToIndex(diff > 0 ? activeIndex + 1 : activeIndex - 1);
    }
    touchStartX.current = null;
  };

  return (
    <section id="projects" className="section section--bordered">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="section-eyebrow">
              <span className="section-eyebrow__dot" />
              Selected Projects
            </span>
            <h2 className="section-title">
              Digital products built with <em>clarity &amp; intent.</em>
            </h2>
            <p className="section-subtitle">
              A focused showcase of web platforms, e-commerce concepts, brand experiences, and UI/UX systems.
            </p>
          </div>

          <div className="projects-controls">
            <div className="view-toggle" role="group" aria-label="Project layout mode">
              <button
                type="button"
                className={`view-toggle__btn ${viewMode === 'carousel' ? 'is-active' : ''}`}
                onClick={() => setViewMode('carousel')}
                title="Carousel view"
              >
                <GalleryHorizontal size={15} />
                <span>Slider</span>
              </button>
              <button
                type="button"
                className={`view-toggle__btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid view"
              >
                <LayoutGrid size={15} />
                <span>Grid</span>
              </button>
            </div>

            {viewMode === 'carousel' && total > 1 && (
              <div className="carousel-arrows">
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={() => scrollToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={() => scrollToIndex(activeIndex + 1)}
                  disabled={activeIndex >= total - 1}
                  aria-label="Next project"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          ref={trackRef}
          className={viewMode === 'carousel' ? 'projects-carousel' : 'projects-grid'}
          onScroll={handleTrackScroll}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {publishedProjects.map((project, index) => {
            const safeLive = sanitizeExternalUrl(project.liveUrl);
            const safeSource = sanitizeExternalUrl(project.sourceUrl);
            const animProps = scrollReveals
              ? {
                  initial: { opacity: 0, y: 18 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.15 },
                  transition: { duration: 0.5, delay: Math.min(index * 0.06, 0.25) },
                }
              : {};

            return (
              <motion.article key={project.id} className="project-card" {...animProps}>
                <div className="project-card__media">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="project-card__img"
                    />
                  ) : (
                    <div className="project-card__art-wrap">
                      <ProjectArtwork theme={project.artworkTheme} title={project.title} />
                    </div>
                  )}
                  <span className="project-card__badge">{project.category}</span>
                </div>

                <div className="project-card__body">
                  <div className="project-card__head">
                    <h3 className="project-card__title">{project.title}</h3>
                    {project.stageNote && (
                      <span className="project-card__stage">{project.stageNote}</span>
                    )}
                  </div>

                  <p className="project-card__desc">{project.shortDescription}</p>

                  <div className="project-card__tech">
                    {(project.technologies || []).map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__actions">
                    {safeLive ? (
                      <a
                        href={safeLive}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--primary btn--sm"
                      >
                        <span>View Project</span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn--primary btn--sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>View Project</span>
                        <ArrowUpRight size={14} />
                      </button>
                    )}

                    {safeSource && (
                      <a
                        href={safeSource}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--outline btn--sm"
                      >
                        <Code2 size={14} />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {viewMode === 'carousel' && total > 1 && (
          <div className="carousel-pagination" role="tablist" aria-label="Project slides">
            {publishedProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === idx}
                aria-label={`Go to ${p.title}`}
                className={`carousel-dot ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => scrollToIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Overview Modal (used when inspecting details or when no external URL is attached) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="proj-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-modal__header">
                <div>
                  <span className="tag tag--accent">{selectedProject.category}</span>
                  <h3 id="proj-modal-title" className="project-modal__title">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="project-modal__preview">
                {selectedProject.imageUrl ? (
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="project-modal__img"
                  />
                ) : (
                  <ProjectArtwork
                    theme={selectedProject.artworkTheme}
                    title={selectedProject.title}
                  />
                )}
              </div>

              <p className="project-modal__desc">{selectedProject.shortDescription}</p>

              {selectedProject.highlights?.length > 0 && (
                <div className="project-modal__highlights">
                  <h4>Key Highlights</h4>
                  <ul>
                    {selectedProject.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="project-modal__footer">
                <div className="project-card__tech">
                  {(selectedProject.technologies || []).map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
                {sanitizeExternalUrl(selectedProject.sourceUrl) && (
                  <a
                    href={sanitizeExternalUrl(selectedProject.sourceUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    <Code2 size={14} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
