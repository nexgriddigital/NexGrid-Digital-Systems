import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_LOGO_PATH } from '../data/agencyData';

interface NavbarProps {
  /** Scrolls smoothly to the contact and inquiry form. */
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#estimator' },
  { label: 'FAQs', href: '#faqs' },
] as const;

/**
 * Clean three-zone top navigation bar with seamlessly blended phoenix emblem,
 * single-line text links, and one focused primary CTA.
 */
export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#D6E6F2] bg-[#FFFFFF]/92 text-[#0B1C2E] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark & Blended Phoenix Emblem */}
        <a
          href="#top"
          className="group flex items-center gap-2 font-display text-lg font-bold tracking-tight text-[#0B1C2E] whitespace-nowrap shrink-0"
        >
          <img
            src={BRAND_LOGO_PATH}
            alt="NexGrid Digital Logo"
            className="logo-blend h-9 w-9 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span>NexGrid Digital</span>
        </a>

        {/* Zone 2: Five concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3C556B]">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="group relative cursor-pointer py-1 transition-colors hover:text-[#0369A1] whitespace-nowrap shrink-0"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[1.5px] origin-left scale-x-0 bg-[#0284C7] transition-transform duration-200 group-hover:scale-x-100"
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: One primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#0369A1] px-4 py-2 text-xs font-semibold text-[#FFFFFF] shadow-xs transition-all hover:bg-[#075985] active:scale-95 whitespace-nowrap shrink-0"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D6E6F2] bg-[#FFFFFF] text-[#0B1C2E] hover:border-[#0284C7] hover:text-[#0369A1]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-b border-[#D6E6F2] bg-[#FFFFFF] px-4 py-4 space-y-1 shadow-lg shadow-sky-950/5"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#3C556B] hover:bg-[#F4F9FD] hover:text-[#0369A1]"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#EAF4FB]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full cursor-pointer rounded-lg bg-[#0369A1] py-2.5 text-center text-sm font-semibold text-[#FFFFFF] hover:bg-[#075985]"
              >
                Get a Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
