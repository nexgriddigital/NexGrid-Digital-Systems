import React, { useState, useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRAND_LOGO_PATH, studioProofStats } from '../data/agencyData';
import { getCMSContent, CMSContent } from '../services/cmsService';

interface HeroProps {
  /** Scrolls smoothly to the interactive project estimator. */
  onOpenEstimator: () => void;
  /** Scrolls smoothly to the contact and inquiry form. */
  onOpenContact: () => void;
}

type HeroPackageKey = 'marketing' | 'ecommerce' | 'webapp';

interface HeroPackageConfig {
  name: string;
  priceFrom: string;
  usdHint: string;
  timeline: string;
  idealFor: string;
  highlights: string[];
}

const HERO_PACKAGES: Record<HeroPackageKey, HeroPackageConfig> = {
  marketing: {
    name: 'Business Website',
    priceFrom: 'From ETB 35,000',
    usdHint: '~$280 USD',
    timeline: '2–3 weeks',
    idealFor: 'Consultancies, clinics, agencies, and growing businesses.',
    highlights: [
      'Mobile-first design verified across phones and tablets',
      'Sub-second page load speeds and search-ready structure',
      'Easy content editor to update text and photos anytime',
      'Inquiry forms routed straight to email and Telegram',
    ],
  },
  ecommerce: {
    name: 'E-Commerce Store',
    priceFrom: 'From ETB 75,000',
    usdHint: '~$600 USD',
    timeline: '3–5 weeks',
    idealFor: 'Retail brands, boutiques, and direct-to-consumer shops.',
    highlights: [
      'Telebirr, Chapa, CBE Birr, and Stripe card checkouts',
      'Fast slide-out cart drawer and streamlined mobile flow',
      'Organized product catalog with variants and high-res images',
      'Automated order confirmation receipts with zero agency cuts',
    ],
  },
  webapp: {
    name: 'Custom Web Portal',
    priceFrom: 'From ETB 90,000',
    usdHint: '~$720 USD',
    timeline: '4–6 weeks',
    idealFor: 'Teams replacing email threads and spreadsheets with web tools.',
    highlights: [
      'Secure sign-in with personalized client dashboards',
      'File uploads, invoice history, and downloadable PDFs',
      'Self-serve booking and milestone approval workflows',
      'Modern React architecture connected to your tools',
    ],
  },
};

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Above-the-fold hero pairing the glacial phoenix identity with an interactive scope preview and proof strip. */
export const Hero: React.FC<HeroProps> = ({ onOpenEstimator, onOpenContact }) => {
  const [selectedPackage, setSelectedPackage] = useState<HeroPackageKey>('marketing');
  const [cmsContent, setCmsContent] = useState<CMSContent>(getCMSContent());

  useEffect(() => {
    const handleCmsUpdate = (e: CustomEvent<CMSContent>) => {
      if (e.detail) {
        setCmsContent(e.detail);
      }
    };
    window.addEventListener('nexgrid_cms_update', handleCmsUpdate as EventListener);
    return () => {
      window.removeEventListener('nexgrid_cms_update', handleCmsUpdate as EventListener);
    };
  }, []);

  const currentPkg = HERO_PACKAGES[selectedPackage];

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#D6E6F2] bg-glacial-hero pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-glacial-grid opacity-60" />

      {/* Optional Announcement Strip managed inside the Admin CMS */}
      {cmsContent.announcementActive && cmsContent.announcementText && (
        <div className="relative z-10 mb-8 -mt-6 border-y border-[#D6E6F2] bg-[#EAF4FB]/90 px-4 py-2 text-center text-xs font-medium text-[#075985]">
          {cmsContent.announcementText}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Crisp Editorial Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0369A1]">
              <span>Addis Ababa &amp; Worldwide</span>
              <span aria-hidden="true" className="text-[#94B8D4]">·</span>
              <span>Fixed-Price Builds</span>
              <span aria-hidden="true" className="text-[#94B8D4]">·</span>
              <span>Direct Engineer Access</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#0B1C2E] leading-[1.08] [text-wrap:balance]">
              {cmsContent.heroHeadline || 'Fast, crisp websites built to win clients.'}
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#3C556B]">
              {cmsContent.heroSubtitle ||
                'NexGrid Digital designs and engineers custom business websites, online stores, and web apps with fixed quotes, plain language, and 100% full code ownership.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0369A1] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-sm shadow-sky-900/15 transition-all hover:bg-[#075985] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>{cmsContent.ctaButtonText || 'Calculate Project Price'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#0369A1] hover:text-[#075985] underline underline-offset-4 decoration-[#94B8D4] hover:decoration-[#0369A1] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a Free Quote</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Phoenix Brand Visual + Clean Flat Package Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
            className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF] p-6 sm:p-7 shadow-xl shadow-sky-900/6"
          >
            {/* Subtle Phoenix Header Lockup */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#EAF4FB]">
              <div className="space-y-0.5">
                <div className="text-xs font-medium text-[#5A7388]">Select build type</div>
                <div className="font-display text-lg font-bold text-[#0B1C2E]">Package Overview</div>
              </div>
              <img
                src={BRAND_LOGO_PATH}
                alt="NexGrid Digital crystalline blue phoenix emblem"
                className="logo-blend h-14 w-14 shrink-0 object-contain"
              />
            </div>

            {/* Interactive Segmented Control */}
            <div className="mt-5 grid grid-cols-3 gap-1 rounded-lg bg-[#F4F9FD] p-1">
              {(
                [
                  { id: 'marketing', label: 'Website' },
                  { id: 'ecommerce', label: 'Store' },
                  { id: 'webapp', label: 'Portal' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedPackage(tab.id)}
                  className={`cursor-pointer rounded-md py-2 px-2 text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedPackage === tab.id
                      ? 'bg-[#FFFFFF] text-[#0369A1] shadow-xs'
                      : 'text-[#5A7388] hover:text-[#0B1C2E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Selected Package Details (flat, separated by hairlines—no nested boxes) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPackage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="mt-5 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-[#0B1C2E]">{currentPkg.name}</h2>
                    <span className="font-mono-code text-xs font-medium text-[#5A7388] whitespace-nowrap">
                      {currentPkg.timeline}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#5A7388]">{currentPkg.idealFor}</p>

                  <div className="mt-4 flex items-baseline gap-2 pb-4 border-b border-[#EAF4FB]">
                    <span className="font-mono-code text-2xl font-semibold text-[#0369A1] tabular-nums">
                      {currentPkg.priceFrom}
                    </span>
                    <span className="font-mono-code text-xs text-[#5A7388] tabular-nums">
                      ({currentPkg.usdHint})
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs text-[#3C556B]">
                    {currentPkg.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#CBE0F0] bg-[#F4F9FD] px-4 py-2.5 text-xs font-semibold text-[#075985] hover:border-[#0284C7] hover:bg-[#EAF4FB]"
                >
                  <span>Customize Exact Estimate</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Studio Proof Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#D6E6F2] pt-8"
        >
          {studioProofStats.map((stat) => (
            <div key={stat.label} className="space-y-0.5">
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B1C2E] tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-[#5A7388]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
