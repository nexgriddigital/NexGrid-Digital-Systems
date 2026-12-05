import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  /** Scrolls smoothly to the contact and inquiry form. */
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'How It Works', href: '#process' },
  { label: 'Pricing Calculator', href: '#estimator' },
  { label: 'Why NexGrid', href: '#why-us' },
  { label: 'FAQs', href: '#faqs' },
] as const;

/** Sticky top navigation bar featuring the NexGrid Digital mark and section shortcuts. */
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
    <header className="sticky top-0 z-40 w-full border-b border-[#3A3E45] bg-[#141619]/95 text-[#F5F6F7] shadow-lg shadow-black/25 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Brand Mark & Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 font-display text-lg sm:text-xl font-bold tracking-tight text-[#F5F6F7] whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-9 w-16 items-center justify-center overflow-hidden rounded-md border border-[#3A3E45] bg-[#141619] shadow-xs shrink-0">
            <img
              src="/assets/aistudio/IMG_2344_09c9261d.JPG"
              alt="NexGrid Digital Logo"
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </span>
          <span className="flex items-baseline gap-1.5">
            <span className="text-metallic-silver">NexGrid</span>
            <span className="text-[11px] font-mono-code font-semibold tracking-[0.2em] text-[#C8CCD1] uppercase">
              Digital
            </span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#C8CCD1]">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="cursor-pointer py-1 transition-colors hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[#C8CCD1] whitespace-nowrap shrink-0"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#141619] shadow-sm transition-all hover:bg-[#F5F6F7] active:scale-95 whitespace-nowrap shrink-0"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#3A3E45] bg-[#23262B] text-[#F5F6F7] hover:border-[#C8CCD1]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-b border-[#3A3E45] bg-[#141619] px-4 py-4 space-y-2 shadow-xl"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="block w-full cursor-pointer py-2.5 text-left text-sm font-medium text-[#C8CCD1] hover:text-[#FFFFFF]"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#3A3E45] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full cursor-pointer rounded-lg bg-[#FFFFFF] py-2.5 text-center text-sm font-bold text-[#141619] hover:bg-[#F5F6F7]"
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
