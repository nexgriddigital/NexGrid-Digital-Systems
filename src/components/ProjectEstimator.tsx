import React, { useState, useEffect } from 'react';
import { pricingPresets } from '../data/agencyData';
import {
  ConsultationEstimate,
  EstimatorAddons,
  EstimatorState,
  PageScope,
  ProjectCategory,
} from '../types';
import { ArrowRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface ProjectEstimatorProps {
  /** Optional category pre-selected when jumping from a service card. */
  preselectedType?: ProjectCategory;
  /** Opens the consultation modal pre-populated with the computed estimate. */
  onOpenConsultationModal: (estimate: ConsultationEstimate) => void;
  /** Pre-populates the contact inquiry form with the calculated estimate details. */
  onApplyEstimateToContact?: (data: {
    projectType: string;
    estimatedBudget: string;
    targetTimeline: string;
    scopeSummary: string;
  }) => void;
}

const PROJECT_TYPE_OPTIONS: { id: ProjectCategory; name: string; price: string }[] = [
  { id: 'marketing', name: 'Business Website', price: 'From ETB 37,000' },
  { id: 'ecommerce', name: 'E-Commerce Store', price: 'From ETB 75,000' },
  { id: 'webapp', name: 'Client Portal / App', price: 'From ETB 98,000' },
  { id: 'redesign', name: 'Website Redesign', price: 'From ETB 27,000' },
];

const PAGE_SCOPE_OPTIONS: { id: PageScope; label: string; desc: string }[] = [
  { id: 'starter', label: 'Starter', desc: '1–5 key pages' },
  { id: 'medium', label: 'Standard', desc: '6–12 pages' },
  { id: 'enterprise', label: 'Expanded', desc: '15+ pages' },
];

const ADDON_OPTIONS: {
  key: keyof EstimatorAddons;
  title: string;
  desc: string;
  cost: string;
}[] = [
  {
    key: 'cms',
    title: 'Easy Content Editor (CMS)',
    desc: 'Edit copy, photos, and publish blog articles without code',
    cost: 'Included in Marketing',
  },
  {
    key: 'advancedSeo',
    title: 'Google SEO & Local Search Setup',
    desc: 'Schema markup, sitemap, and Google Search Console indexing',
    cost: '+ETB 7,000',
  },
  {
    key: 'apiIntegrations',
    title: 'Payment Gateway (Telebirr / Chapa / Cards)',
    desc: 'Telebirr, Chapa, CBE Birr, or card checkout integration',
    cost: '+ETB 14,000',
  },
  {
    key: 'authPortal',
    title: 'Client Login / Member Portal',
    desc: 'Secure dashboard for customer self-serve access',
    cost: '+ETB 22,000',
  },
  {
    key: 'expressDelivery',
    title: 'Priority Fast-Track Launch',
    desc: 'Accelerated turnaround with dedicated sprint resources',
    cost: '+ETB 12,000',
  },
];

/** Interactive ETB pricing and launch-timeline calculator for custom web builds. */
export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  preselectedType,
  onOpenConsultationModal,
  onApplyEstimateToContact,
}) => {
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<EstimatorState>({
    projectType: preselectedType ?? 'marketing',
    pageScope: 'medium',
    addons: {
      cms: true,
      authPortal: false,
      advancedSeo: true,
      apiIntegrations: false,
      expressDelivery: false,
    },
  });

  useEffect(() => {
    if (preselectedType) {
      setState((prev) => ({ ...prev, projectType: preselectedType }));
    }
  }, [preselectedType]);

  // Calculate fixed ETB pricing and estimated weeks from selected parameters
  const baseConfig = pricingPresets[state.projectType];
  let calculatedPrice = baseConfig.basePrice;
  let estimatedDays = baseConfig.baseDays;

  if (state.pageScope === 'starter') {
    calculatedPrice -= 8000;
    estimatedDays -= 4;
  } else if (state.pageScope === 'enterprise') {
    calculatedPrice += 20000;
    estimatedDays += 10;
  }

  if (state.addons.cms && state.projectType !== 'marketing') calculatedPrice += 9000;
  if (state.addons.authPortal) {
    calculatedPrice += 22000;
    estimatedDays += 7;
  }
  if (state.addons.advancedSeo) calculatedPrice += 7000;
  if (state.addons.apiIntegrations) {
    calculatedPrice += 14000;
    estimatedDays += 5;
  }
  if (state.addons.expressDelivery) {
    calculatedPrice += 12000;
    estimatedDays = Math.max(14, Math.round(estimatedDays * 0.7));
  }

  const timelineWeeks = Math.ceil(estimatedDays / 7);

  const getActiveAddonsList = (): string[] => {
    return [
      state.addons.cms ? 'Easy Content Editor (CMS)' : null,
      state.addons.advancedSeo ? 'Google SEO & Local Search Setup' : null,
      state.addons.apiIntegrations ? 'Payment Gateway (Telebirr / Chapa / Cards)' : null,
      state.addons.authPortal ? 'Client Login / Member Portal' : null,
      state.addons.expressDelivery ? 'Priority Fast-Track Launch' : null,
    ].filter((item): item is string => Boolean(item));
  };

  const getScopeLabel = (): string => {
    if (state.pageScope === 'starter') return 'Starter (1–5 pages)';
    if (state.pageScope === 'medium') return 'Standard (6–12 pages)';
    return 'Expanded (15+ pages)';
  };

  const handleApply = () => {
    const activeAddonsList = getActiveAddonsList();
    const scopeLabel = getScopeLabel();

    const estimate: ConsultationEstimate = {
      projectType: baseConfig.title,
      scopeLevel: scopeLabel,
      estimatedPrice: `ETB ${calculatedPrice.toLocaleString()}`,
      estimatedWeeks: `~${timelineWeeks} wks`,
      addonsList: activeAddonsList,
      inclusions: [
        '100% full code & account ownership',
        'Sub-second page load optimization',
        'Responsive testing on phones & laptops',
        '30-day post-launch warranty & training',
      ],
    };

    onOpenConsultationModal(estimate);

    if (onApplyEstimateToContact) {
      onApplyEstimateToContact({
        projectType: baseConfig.title,
        estimatedBudget: `ETB ${calculatedPrice.toLocaleString()}`,
        targetTimeline: `${timelineWeeks} weeks`,
        scopeSummary: `${baseConfig.title} (${scopeLabel}) with ${activeAddonsList.join(', ') || 'standard inclusions'}`,
      });
    }
  };

  const handleCopyQuote = async () => {
    const activeAddonsList = getActiveAddonsList().join(', ') || 'Standard inclusions';
    const scopeLabel = getScopeLabel();

    const textToCopy = `NexGrid Project Cost Estimate:
- Project Type: ${baseConfig.title}
- Scope Level: ${scopeLabel}
- Features & Add-ons: ${activeAddonsList}
- Estimated Total: ETB ${calculatedPrice.toLocaleString()} (Fixed Price Guarantee)
- Timeline to Launch: ~${timelineWeeks} wks (From kickoff sprint)
- Inclusions: 100% Code Ownership, Mobile Testing, Sub-second Speed, 30-Day Warranty.
Consultation: nexgriddigital@gmail.com`;

    try {
      await navigator.clipboard.writeText(textToCopy);
    } finally {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="estimator" className="py-16 lg:py-24 border-b border-[#3A3E45] bg-[#141619]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3 mb-10"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
            Transparent Pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-metallic-silver [text-wrap:balance]">
            Instant project cost estimator.
          </h2>
          <p className="text-base text-[#C8CCD1]">
            No guessing games or vague &ldquo;it depends&rdquo; answers. Select your project specifications below for a transparent, real-world estimate in seconds.
          </p>
        </motion.div>

        {/* Two-Column Calculator Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Project Type */}
            <div className="rounded-xl border border-[#3A3E45] bg-[#23262B] p-5 sm:p-6 space-y-3 shadow-lg shadow-black/20">
              <div className="text-xs font-semibold text-[#C8CCD1] uppercase tracking-wider">
                Step 1: Choose Your Project Type
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPE_OPTIONS.map((item) => {
                  const isSelected = state.projectType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, projectType: item.id }))}
                      className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#FFFFFF] bg-[#141619] text-[#FFFFFF] font-semibold ring-1 ring-[#FFFFFF]/40'
                          : 'border-[#3A3E45] bg-[#1A1D22] text-[#C8CCD1] hover:border-[#C8CCD1] hover:text-[#F5F6F7]'
                      }`}
                    >
                      <div className="font-semibold text-sm text-[#F5F6F7]">{item.name}</div>
                      <div className="text-xs text-[#C8CCD1] font-mono-code tabular-nums mt-0.5">{item.price}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale & Pages */}
            <div className="rounded-xl border border-[#3A3E45] bg-[#23262B] p-5 sm:p-6 space-y-3 shadow-lg shadow-black/20">
              <div className="text-xs font-semibold text-[#C8CCD1] uppercase tracking-wider">
                Step 2: Estimated Size &amp; Pages
              </div>
              <div className="grid grid-cols-3 gap-3">
                {PAGE_SCOPE_OPTIONS.map((scale) => {
                  const isSelected = state.pageScope === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, pageScope: scale.id }))}
                      className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#FFFFFF] bg-[#141619] text-[#FFFFFF] font-semibold ring-1 ring-[#FFFFFF]/40'
                          : 'border-[#3A3E45] bg-[#1A1D22] text-[#C8CCD1] hover:border-[#C8CCD1] hover:text-[#F5F6F7]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#F5F6F7]">{scale.label}</div>
                      <div className="text-xs text-[#C8CCD1] mt-0.5">{scale.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Optional Features */}
            <div className="rounded-xl border border-[#3A3E45] bg-[#23262B] p-5 sm:p-6 space-y-3 shadow-lg shadow-black/20">
              <div className="text-xs font-semibold text-[#C8CCD1] uppercase tracking-wider">
                Step 3: Helpful Features &amp; Add-ons
              </div>
              <div className="space-y-2">
                {ADDON_OPTIONS.map((addon) => {
                  const isChecked = state.addons[addon.key];
                  return (
                    <label
                      key={addon.key}
                      className={`flex items-start justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                        isChecked
                          ? 'border-[#C8CCD1] bg-[#141619]'
                          : 'border-[#3A3E45] bg-[#1A1D22] hover:border-[#C8CCD1]/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) =>
                            setState((prev) => ({
                              ...prev,
                              addons: { ...prev.addons, [addon.key]: e.target.checked },
                            }))
                          }
                          className="mt-0.5 h-4 w-4 rounded accent-[#FFFFFF] border-[#3A3E45] bg-[#141619] cursor-pointer"
                        />
                        <div>
                          <div className="text-sm font-semibold text-[#F5F6F7]">
                            {addon.title}
                          </div>
                          <div className="text-xs text-[#C8CCD1]">
                            {addon.desc}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-semibold font-mono-code text-[#F5F6F7] shrink-0 ml-2">
                        {addon.cost}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Live Estimate Summary Column */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="rounded-2xl border border-[#3A3E45] bg-[#23262B] p-6 sm:p-7 shadow-2xl shadow-black/40 space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
                  Estimated Summary
                </div>
                <h3 className="font-display text-xl font-extrabold text-[#FFFFFF]">
                  {baseConfig.title}
                </h3>
                <p className="text-xs text-[#C8CCD1] leading-relaxed">
                  {baseConfig.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#3A3E45]">
                <div>
                  <div className="text-xs text-[#C8CCD1]">Estimated Total</div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={calculatedPrice}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="text-3xl font-extrabold text-[#FFFFFF] font-mono-code tabular-nums mt-0.5"
                    >
                      ETB {calculatedPrice.toLocaleString()}
                    </motion.div>
                  </AnimatePresence>
                  <div className="text-[11px] text-[#C8CCD1] font-medium mt-0.5">
                    Fixed price guarantee
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#C8CCD1]">Timeline to Launch</div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={timelineWeeks}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="text-3xl font-extrabold text-[#FFFFFF] font-mono-code tabular-nums mt-0.5"
                    >
                      ~{timelineWeeks} wks
                    </motion.div>
                  </AnimatePresence>
                  <div className="text-[11px] text-[#C8CCD1] mt-0.5">
                    From kickoff sprint
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#F5F6F7]">
                  Every NexGrid build includes:
                </div>
                <ul className="space-y-1.5 text-xs text-[#C8CCD1]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0" />
                    <span>100% full code &amp; account ownership</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0" />
                    <span>Sub-second page load optimization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0" />
                    <span>Responsive testing on phones &amp; laptops</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0" />
                    <span>30-day post-launch warranty &amp; training</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleApply}
                  className="w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-[#141619] bg-[#FFFFFF] hover:bg-[#F5F6F7] active:scale-95 rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer border border-[#FFFFFF]"
                >
                  <span>Use this quote for consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-[#F5F6F7] hover:text-[#FFFFFF] bg-[#141619] hover:bg-[#1B1E23] rounded-lg transition-all border border-[#3A3E45] hover:border-[#C8CCD1] flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Estimate Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#C8CCD1]" />
                      <span>Copy Estimate Summary</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-center text-[11px] text-[#C8CCD1]">
                No obligation. We reply within 4 hours with recommendations.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
