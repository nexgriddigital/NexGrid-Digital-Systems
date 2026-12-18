import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BRAND_LOGO_PATH } from '../data/agencyData';

interface LoadingScreenProps {
  /** Invoked once the intro sequence finishes so the parent can unmount the overlay. */
  onComplete: () => void;
}

/**
 * Crisp pure-white branded loading screen featuring the crystalline blue phoenix
 * rising softly above the NexGrid Digital wordmark and a glacial-blue progress bar.
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const durationMs = prefersReducedMotion ? 200 : 1250;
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
        scale: prefersReducedMotion ? 1 : 1.015,
        transition: { duration: prefersReducedMotion ? 0.14 : 0.4, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-glacial-hero px-6 text-[#0B1C2E]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-glacial-grid opacity-70" />

      <div className="relative z-10 flex w-full max-w-xs flex-col items-center text-center">
        {/* Crystalline Blue Phoenix Mark blended seamlessly onto the white canvas */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-44 w-44 items-center justify-center"
        >
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-4 rounded-full bg-sky-200/35 blur-2xl"
            />
          )}
          <img
            src={BRAND_LOGO_PATH}
            alt="NexGrid Digital Phoenix Logo"
            className="logo-blend relative z-10 h-full w-full object-contain"
          />
        </motion.div>

        {/* Brand Wordmark */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.45, delay: prefersReducedMotion ? 0 : 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 space-y-1"
        >
          <div className="font-display text-3xl font-bold tracking-tight text-[#0B1C2E]">
            NexGrid <span className="text-glacial-gradient">Digital</span>
          </div>
          <p className="text-xs font-medium tracking-wide text-[#5A7388]">
            Modern Web Engineering Studio
          </p>
        </motion.div>

        {/* Glacial-Blue Hairline Progress Indicator */}
        <div
          aria-hidden="true"
          className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-[#E0F2FE]"
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.95,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="h-full w-full origin-left bg-linear-to-r from-[#075985] via-[#0EA5E9] to-[#66CCFF]"
          />
        </div>
      </div>
    </motion.div>
  );
};
