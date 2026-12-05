import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface LoadingScreenProps {
  /** Invoked once the intro sequence finishes so the parent can unmount the overlay. */
  onComplete: () => void;
}

/**
 * Full-screen branded intro loader showcasing the NexGrid Digital emblem and name
 * on a brushed-metal backdrop before revealing the main landing page.
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const durationMs = prefersReducedMotion ? 220 : 1350;
    const timer = window.setTimeout(onComplete, durationMs);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      role="status"
      aria-label="Loading NexGrid Digital"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: prefersReducedMotion ? 1 : 1.02,
        transition: { duration: prefersReducedMotion ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-brushed-metal px-6 text-[#F5F6F7]"
    >
      {/* Subtle architectural circuit grid & chamfered corners */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-56 w-56 border-r border-b border-[#3A3E45]/40 bg-[#23262B]/65 [clip-path:polygon(0_0,100%_0,0_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 bg-[#23262B]/60 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        {/* Branded Logo Frame with subtle metallic sheen sweep */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-64 sm:w-72 overflow-hidden rounded-2xl border border-[#3A3E45] bg-[#141619] shadow-2xl shadow-black/70"
        >
          <img
            src="/assets/aistudio/IMG_2344_09c9261d.JPG"
            alt="NexGrid Digital Logo"
            className="block aspect-video w-full object-cover"
          />

          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '140%' }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/15 to-transparent"
            />
          )}
        </motion.div>

        {/* Brand Title & Studio Descriptor */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.5, delay: prefersReducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 space-y-1.5"
        >
          <div className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.14em] text-metallic-silver uppercase">
            NexGrid Digital
          </div>
          <div className="font-mono-code text-[11px] font-medium tracking-[0.28em] text-[#C8CCD1] uppercase">
            Web Engineering Studio
          </div>
        </motion.div>

        {/* Precision Silver Progress Bar (compositor scaleX only) */}
        <div
          aria-hidden="true"
          className="mt-6 h-[3px] w-48 overflow-hidden rounded-full bg-[#23262B] ring-1 ring-[#3A3E45]/70"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 1.05,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="h-full w-full origin-left bg-linear-to-r from-[#3A3E45] via-[#C8CCD1] to-[#FFFFFF]"
          />
        </div>
      </div>
    </motion.div>
  );
};
