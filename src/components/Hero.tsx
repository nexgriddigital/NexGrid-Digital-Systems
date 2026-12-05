import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Zap,
  Layers,
  ShoppingBag,
  Globe,
  Sparkles,
  LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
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
  icon: LucideIcon;
  priceFrom: string;
  timeline: string;
  idealFor: string;
  highlights: string[];
}

const HERO_PACKAGES: Record<HeroPackageKey, HeroPackageConfig> = {
  marketing: {
    name: 'Business Website',
    icon: Globe,
    priceFrom: 'From ETB 35,000',
    timeline: '2 to 3 weeks',
    idealFor: 'Professional services, consultancies, local practices, and emerging companies.',
    highlights: [
      'Mobile-first responsive design tested on all devices',
      'Sub-second page load times (Lighthouse 95+ score)',
      'Google SEO structure so clients find you locally',
      'Intuitive CMS to update text, photos, and team anytime',
      'Direct inquiry forms connected to your email or WhatsApp',
    ],
  },
  ecommerce: {
    name: 'E-Commerce Store',
    icon: ShoppingBag,
    priceFrom: 'From ETB 75,000',
    timeline: '3 to 5 weeks',
    idealFor: 'Retail brands, boutiques, product sellers, and wholesale distributors.',
    highlights: [
      'Integrated local payments (Telebirr, Chapa, CBE Birr & Cards)',
      'Frictionless slide-out cart & 1-tap mobile checkout',
      'Organized product catalog with variations and high-res gallery',
      'Automated order confirmation emails to you and your buyers',
      'Zero ongoing transaction cuts taken by our agency',
    ],
  },
  webapp: {
    name: 'Custom Web Portal',
    icon: Layers,
    priceFrom: 'From ETB 90,000',
    timeline: '4 to 6 weeks',
    idealFor: 'Businesses needing client logins, intake workflows, or self-serve dashboards.',
    highlights: [
      'Secure user authentication with personal client dashboards',
      'Automated file sharing, document generation, and intake forms',
      'Modern React & Node architecture built to scale',
      'Connected with your existing email and workflow tools',
      'Rock-solid database security and encrypted data handling',
    ],
  },
};

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/** Above-the-fold hero section with live CMS copy and an interactive build-type preview card. */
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
  const IconComponent = currentPkg.icon;

  return (
    <section id="top" className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden border-b border-[#3A3E45] bg-brushed-metal">
      {/* Subtle geometric corner accents and circuit-grid line detailing */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-circuit-grid opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 bg-[#23262B]/65 [clip-path:polygon(0_0,100%_0,0_100%)] border-r border-b border-[#3A3E45]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 bg-[#23262B]/60 [clip-path:polygon(100%_0,100%_100%,0_100%)]"
      />

      {/* Dynamic Announcement Banner managed via CMS */}
      {cmsContent.announcementActive && cmsContent.announcementText && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="relative z-10 mb-8 -mt-4 bg-[#23262B]/95 border-y border-[#3A3E45] px-4 py-2.5 text-center text-xs font-semibold text-[#F5F6F7] flex items-center justify-center gap-2"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C8CCD1] shrink-0" />
          <span>{cmsContent.announcementText}</span>
        </motion.div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
              <span>Web Development Studio</span>
              <span aria-hidden="true" className="text-[#3A3E45]">·</span>
              <span>Fixed Pricing</span>
              <span aria-hidden="true" className="text-[#3A3E45]">·</span>
              <span>Fast 2–4 Wk Launch</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-metallic-silver leading-[1.12] [text-wrap:balance]">
              {cmsContent.heroHeadline || 'We build fast, modern websites for growing businesses.'}
            </h1>

            <p className="text-base sm:text-lg text-[#C8CCD1] leading-relaxed max-w-xl">
              {cmsContent.heroSubtitle ||
                'NexGrid is a modern web studio. We design and develop custom business websites, online stores, and web apps with guaranteed fixed quotes, zero tech jargon, and 100% full code ownership.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#141619] bg-[#FFFFFF] hover:bg-[#F5F6F7] active:scale-95 rounded-lg shadow-sm transition-all cursor-pointer border border-[#FFFFFF] whitespace-nowrap shrink-0"
              >
                <span>{cmsContent.ctaButtonText || 'Calculate Your Project Price'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#F5F6F7] bg-[#23262B] border border-[#3A3E45] hover:border-[#C8CCD1] hover:bg-[#2A2E34] rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Get a Free Quote</span>
              </button>
            </div>

            <div className="pt-4 border-t border-[#3A3E45] flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-medium text-[#C8CCD1]">
              <span className="flex items-center gap-1.5 text-[#F5F6F7]">
                <Clock className="h-3.5 w-3.5 text-[#C8CCD1]" />
                2–4 week average delivery
              </span>
              <span aria-hidden="true" className="text-[#3A3E45]">·</span>
              <span className="flex items-center gap-1.5 text-[#F5F6F7]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C8CCD1]" />
                Guaranteed fixed quote
              </span>
              <span aria-hidden="true" className="text-[#3A3E45]">·</span>
              <span className="flex items-center gap-1.5 text-[#F5F6F7]">
                <Zap className="h-3.5 w-3.5 text-[#C8CCD1]" />
                100% code &amp; domain ownership
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Package Scope Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#3A3E45] bg-[#23262B] p-5 sm:p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#3A3E45] gap-2">
                <span className="text-xs font-semibold text-[#F5F6F7]">
                  Open for New Projects
                </span>
                <span className="text-[11px] font-mono-code font-medium text-[#C8CCD1]">
                  Fixed Pricing
                </span>
              </div>

              <div className="pt-4 space-y-4">
                <div>
                  <div className="text-[11px] font-semibold text-[#C8CCD1] uppercase tracking-wider mb-2">
                    What are you looking to build?
                  </div>
                  <div className="grid grid-cols-3 gap-1 bg-[#141619] p-1 rounded-lg border border-[#3A3E45] text-xs">
                    {(
                      [
                        { id: 'marketing', label: 'Website' },
                        { id: 'ecommerce', label: 'Online Store' },
                        { id: 'webapp', label: 'Web Portal' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedPackage(tab.id)}
                        className={`py-1.5 px-2 rounded-md font-medium text-center transition-all cursor-pointer whitespace-nowrap ${
                          selectedPackage === tab.id
                            ? 'bg-[#FFFFFF] text-[#141619] font-semibold shadow-xs'
                            : 'text-[#C8CCD1] hover:text-[#FFFFFF]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animated Package Details Panel */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedPackage}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="rounded-xl bg-[#141619] border border-[#3A3E45] p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-[#23262B] text-[#F5F6F7] flex items-center justify-center shrink-0 border border-[#3A3E45]">
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#F5F6F7]">
                            {currentPkg.name}
                          </div>
                          <div className="text-xs text-[#C8CCD1]">
                            {currentPkg.idealFor}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-[#3A3E45]">
                      <div className="p-2.5 rounded-lg bg-[#23262B] border border-[#3A3E45]">
                        <div className="text-[10px] text-[#C8CCD1]">Starting Price</div>
                        <div className="text-sm font-bold text-[#FFFFFF] font-mono-code tabular-nums mt-0.5">
                          {currentPkg.priceFrom}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#23262B] border border-[#3A3E45]">
                        <div className="text-[10px] text-[#C8CCD1]">Typical Delivery</div>
                        <div className="text-sm font-bold text-[#F5F6F7] font-mono-code tabular-nums mt-0.5">
                          {currentPkg.timeline}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="text-xs font-semibold text-[#F5F6F7]">
                        Included in every build:
                      </div>
                      <ul className="space-y-1 text-xs text-[#C8CCD1]">
                        {currentPkg.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#C8CCD1] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="p-3 rounded-lg bg-[#141619]/70 border border-[#3A3E45] text-[11px] text-[#C8CCD1] space-y-1">
                  <div className="font-semibold text-[#F5F6F7] flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#FFFFFF]" />
                    <span>NexGrid Startup Promise</span>
                  </div>
                  <p>
                    Fixed price quote before start · Free 30-day post-launch warranty · 100% full code and account transfer on completion.
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenEstimator}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-[#F5F6F7] bg-[#141619] border border-[#3A3E45] hover:border-[#FFFFFF] hover:text-[#FFFFFF] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Customize &amp; Calculate Exact Estimate</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
