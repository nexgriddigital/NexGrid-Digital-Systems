import React, { useState } from 'react';
import { portfolioProjects } from '../data/agencyData';
import { PortfolioFilter, ProjectWork } from '../types';
import { ArrowRight, CheckCircle2, ShieldCheck, Eye, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface OurWorkSectionProps {
  /** Pre-fills the contact form with a reference to the selected case study. */
  onOpenContactWithProject?: (projectName: string) => void;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/** Filterable portfolio showcase with interactive case-study inspection modals. */
export const OurWorkSection: React.FC<OurWorkSectionProps> = ({
  onOpenContactWithProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectWork | null>(null);

  const filteredProjects =
    activeCategory === 'all'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeCategory);

  const categories: { id: PortfolioFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Projects', count: portfolioProjects.length },
    { id: 'marketing', label: 'Corporate & Marketing', count: 1 },
    { id: 'ecommerce', label: 'E-Commerce Stores', count: 1 },
    { id: 'webapp', label: 'Client Portals & Web Apps', count: 1 },
    { id: 'redesign', label: 'Speed Redesigns', count: 1 },
  ];

  return (
    <section id="work" className="py-20 lg:py-28 border-b border-[#3A3E45] bg-brushed-metal relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-3xl space-y-4 mb-12"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
            Our Work &amp; Case Studies
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-metallic-silver leading-[1.15] [text-wrap:balance]">
            Real Results. Proven Performance. Work We&apos;ve Built.
          </h2>
          <p className="text-base sm:text-lg text-[#C8CCD1] leading-relaxed">
            From lightning-fast corporate websites to high-converting online stores, automated customer portals, and full speed overhauls.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#3A3E45] mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#FFFFFF] text-[#141619] shadow-xs'
                  : 'bg-[#23262B] text-[#C8CCD1] border border-[#3A3E45] hover:border-[#C8CCD1] hover:text-[#FFFFFF]'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] font-mono-code tabular-nums ${
                  activeCategory === cat.id ? 'text-[#141619]/70' : 'text-[#9BA1A8]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Animated Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                className="rounded-2xl border border-[#3A3E45] bg-[#23262B] hover:border-[#C8CCD1]/60 transition-colors flex flex-col justify-between overflow-hidden group shadow-lg shadow-black/25"
              >
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[#F5F6F7] uppercase tracking-wider">
                      {project.categoryLabel}
                    </span>
                    {project.highlightBadge && (
                      <>
                        <span aria-hidden="true" className="text-[#3A3E45]">·</span>
                        <span className="text-[#C8CCD1] font-medium">
                          {project.highlightBadge}
                        </span>
                      </>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F6F7] group-hover:text-[#FFFFFF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C8CCD1] mt-1 font-medium">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#C8CCD1] leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-[#3A3E45]">
                    {project.metrics.map((m, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-[#141619] border border-[#3A3E45] text-center sm:text-left">
                        <div className="text-sm font-extrabold text-[#FFFFFF] font-mono-code tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-[10px] text-[#C8CCD1] truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-[11px] text-[#9BA1A8] font-mono-code">
                    {project.techStack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        {idx > 0 && <span aria-hidden="true" className="text-[#3A3E45]">/</span>}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="p-4 sm:p-5 bg-[#1B1E23] border-t border-[#3A3E45] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-bold text-[#F5F6F7] hover:text-[#FFFFFF] flex items-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#C8CCD1]" />
                    <span>Case Study Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenContactWithProject) {
                        onOpenContactWithProject(project.title);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C8CCD1] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    <span>Request Similar Project</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Guarantee Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#23262B] border border-[#3A3E45] text-[#F5F6F7] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-black/30"
        >
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C8CCD1] flex items-center justify-center sm:justify-start gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#FFFFFF]" />
              <span>Full Code &amp; Asset Ownership Guaranteed</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F6F7]">
              Ready to build a high-performance website for your business?
            </h3>
            <p className="text-xs sm:text-sm text-[#C8CCD1]">
              Get an itemized quote with an exact launch timeline within 4 business hours.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#estimator"
              className="px-5 py-2.5 text-xs font-bold text-[#F5F6F7] bg-[#141619] border border-[#3A3E45] hover:border-[#C8CCD1] rounded-lg transition-colors whitespace-nowrap"
            >
              Calculate Quote
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 text-xs font-bold text-[#141619] bg-[#FFFFFF] hover:bg-[#F5F6F7] rounded-lg transition-colors shadow-xs whitespace-nowrap"
            >
              Request Consultation
            </a>
          </div>
        </motion.div>
      </div>

      {/* Animated Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-2xl rounded-2xl bg-[#23262B] border border-[#3A3E45] shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[92vh] text-[#F5F6F7]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close dialog"
                className="absolute top-4 right-4 h-8 w-8 rounded-lg flex items-center justify-center text-[#C8CCD1] hover:text-[#FFFFFF] hover:bg-[#3A3E45]/60 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-2 mb-6 pr-8">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#F5F6F7] uppercase tracking-wider">
                    {selectedProject.categoryLabel}
                  </span>
                  {selectedProject.highlightBadge && (
                    <>
                      <span aria-hidden="true" className="text-[#3A3E45]">·</span>
                      <span className="text-[#C8CCD1] font-medium">
                        {selectedProject.highlightBadge}
                      </span>
                    </>
                  )}
                </div>
                <h3 id="case-study-modal-title" className="font-display text-2xl font-bold text-[#FFFFFF]">
                  {selectedProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C8CCD1] font-medium">
                  {selectedProject.headline}
                </p>
              </div>

              {selectedProject.featuredQuote && (
                <div className="mb-6 p-4 rounded-xl bg-[#141619] border border-[#3A3E45] text-xs sm:text-sm text-[#F5F6F7] italic">
                  &ldquo;{selectedProject.featuredQuote}&rdquo;
                </div>
              )}

              <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedProject.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#141619] border border-[#3A3E45] text-center">
                    <div className="text-lg font-extrabold text-[#FFFFFF] font-mono-code tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-[10px] text-[#C8CCD1] mt-0.5 font-medium">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 text-xs sm:text-sm text-[#C8CCD1] leading-relaxed">
                <h4 className="font-bold text-[#F5F6F7] text-sm">
                  Project Overview &amp; Engineering Solution
                </h4>
                <p>{selectedProject.description}</p>
              </div>

              <div className="space-y-3 mb-6">
                <h4 className="font-bold text-[#F5F6F7] text-sm">
                  Key Deliverables &amp; Inclusions:
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#C8CCD1]">
                  {selectedProject.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 bg-[#141619] p-2.5 rounded-lg border border-[#3A3E45]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-bold text-[#F5F6F7] text-xs mb-2">
                  Technology &amp; Infrastructure Used:
                </h4>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C8CCD1] font-mono-code">
                  {selectedProject.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      {idx > 0 && <span aria-hidden="true" className="text-[#3A3E45]">·</span>}
                      <span>{tech}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#3A3E45] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-xs font-medium text-[#C8CCD1] hover:text-[#FFFFFF] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    if (onOpenContactWithProject) {
                      onOpenContactWithProject(title);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#FFFFFF] text-[#141619] text-xs font-bold hover:bg-[#F5F6F7] transition-colors shadow-xs cursor-pointer"
                >
                  <span>Request a Project Like This</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
