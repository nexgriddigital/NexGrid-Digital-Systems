import React, { useState, useCallback } from 'react';
import { portfolioProjects } from '../data/agencyData';
import { PortfolioFilter, ProjectWork } from '../types';
import { ArrowRight, Check, X, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEscapeKey } from '../hooks/useEscapeKey';

interface OurWorkSectionProps {
  /** Pre-fills the contact form with a reference to the selected case study. */
  onOpenContactWithProject?: (projectName: string) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Filterable case-study showcase featuring generated high-resolution previews and an accessible detail modal. */
export const OurWorkSection: React.FC<OurWorkSectionProps> = ({
  onOpenContactWithProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const closeProjectModal = useCallback(() => setSelectedProject(null), []);
  useEscapeKey(Boolean(selectedProject), closeProjectModal);

  const filteredProjects =
    activeCategory === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const categories: { id: PortfolioFilter; label: string }[] = [
    { id: 'all', label: 'All Work' },
    { id: 'marketing', label: 'Corporate' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'webapp', label: 'Web Portals' },
    { id: 'redesign', label: 'Redesigns' },
  ];

  return (
    <section id="work" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-2xl space-y-3"
          >
            <div className="text-xs font-semibold text-[#0369A1]">Selected work</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
              Measurable outcomes across websites, stores, and portals.
            </h2>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F9FD] p-1 self-start lg:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-[#FFFFFF] text-[#0369A1] shadow-xs'
                    : 'text-[#5A7388] hover:text-[#0B1C2E]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with real local 4:3 visuals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, delay: index * 0.04, ease: EASE_OUT }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF] transition-colors hover:border-[#7AC4EA]"
              >
                {/* 4:3 Preview Image with Resilient CSS Fallback */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EAF4FB] text-left"
                >
                  {failedImages[project.id] ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-linear-to-br from-[#EAF4FB] to-[#D6E6F2] text-[#0369A1]">
                      <Layers className="h-8 w-8" />
                      <span className="font-display text-sm font-semibold text-[#0B1C2E]">{project.title}</span>
                    </div>
                  ) : (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </button>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A7388]">
                      <span className="font-semibold text-[#0369A1]">{project.categoryLabel}</span>
                      {project.highlightBadge && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.highlightBadge}</span>
                        </>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1C2E]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#3C556B]">{project.subtitle}</p>
                    </div>

                    {/* Flat hairline-divided metrics row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#EAF4FB] py-3.5">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-mono-code text-sm font-semibold text-[#0B1C2E] tabular-nums">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#5A7388] truncate">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="cursor-pointer text-xs font-semibold text-[#0B1C2E] hover:text-[#0369A1]"
                    >
                      Read case study
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenContactWithProject?.(project.title)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0369A1] hover:text-[#075985]"
                    >
                      <span>Build something similar</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Clean CTA Band */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-2xl border border-[#CBE0F0] bg-[#F4F9FD] p-6 sm:p-8"
        >
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-[#0B1C2E]">
              Want results like these for your business?
            </h3>
            <p className="text-sm text-[#3C556B]">
              Get a clear itemized quote and launch schedule within 4 business hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#estimator"
              className="rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#075985] hover:border-[#0284C7] whitespace-nowrap"
            >
              Estimate Price
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-[#0369A1] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#075985] whitespace-nowrap"
            >
              Start a Project
            </a>
          </div>
        </motion.div>
      </div>

      {/* Case Study Detail Modal with Escape & Backdrop dismissal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeProjectModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1C2E]/45 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF] text-[#0B1C2E] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeProjectModal}
                aria-label="Close case study"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF]/92 text-[#0B1C2E] shadow-sm hover:bg-[#EAF4FB] hover:text-[#0369A1]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAF4FB]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A7388]">
                    <span className="font-semibold text-[#0369A1]">{selectedProject.categoryLabel}</span>
                    {selectedProject.highlightBadge && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{selectedProject.highlightBadge}</span>
                      </>
                    )}
                  </div>
                  <h3 id="case-study-modal-title" className="font-display text-2xl font-bold text-[#0B1C2E]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#3C556B]">{selectedProject.headline}</p>
                </div>

                {selectedProject.featuredQuote && (
                  <blockquote className="rounded-xl bg-[#F4F9FD] p-4 text-sm text-[#0B1C2E]">
                    <p className="italic">&ldquo;{selectedProject.featuredQuote}&rdquo;</p>
                    {selectedProject.quoteAuthor && (
                      <footer className="mt-2 text-xs font-medium text-[#5A7388]">
                        — {selectedProject.quoteAuthor}
                      </footer>
                    )}
                  </blockquote>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#EAF4FB] py-4">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono-code text-lg font-semibold text-[#0369A1] tabular-nums">
                        {m.value}
                      </div>
                      <div className="text-xs text-[#5A7388]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-[#3C556B]">
                  {selectedProject.description}
                </p>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-semibold text-[#0B1C2E]">Deliverables</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#3C556B]">
                    {selectedProject.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono-code text-[#5A7388]">
                  {selectedProject.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      {idx > 0 && <span aria-hidden="true">/</span>}
                      <span>{tech}</span>
                    </React.Fragment>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAF4FB] pt-5">
                  <button
                    type="button"
                    onClick={closeProjectModal}
                    className="cursor-pointer px-4 py-2 text-xs font-medium text-[#5A7388] hover:text-[#0B1C2E]"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      closeProjectModal();
                      onOpenContactWithProject?.(title);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0369A1] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#075985]"
                  >
                    <span>Request a Similar Build</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
