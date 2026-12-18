import React, { useState, useEffect } from 'react';
import { formatEstimatePrice, pricingPresets } from '../data/agencyData';
import {
  ConsultationEstimate,
  EstimateCurrency,
  EstimatorAddons,
  EstimatorState,
  PageScope,
  ProjectCategory,
} from '../types';
import { ArrowRight, Check, Copy } from 'lucide-react';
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

const PROJECT_TYPE_OPTIONS: { id: ProjectCategory; name: string; baseEtb: number }[] = [
  { id: 'marketing', name: 'Business Website', baseEtb: 37000 },
  { id: 'ecommerce', name: 'E-Commerce Store', baseEtb: 75000 },
  { id: 'webapp', name: 'Client Portal / App', baseEtb: 98000 },
  { id: 'redesign', name: 'Website Redesign', baseEtb: 27000 },
];

const PAGE_SCOPE_OPTIONS: { id: PageScope; label: string; desc: string }[] = [
  { id: 'starter', label: 'Starter', desc: '1–5 pages' },
  { id: 'medium', label: 'Standard', desc: '6–12 pages' },
  { id: 'enterprise', label: 'Expanded', desc: '15+ pages' },
];

const ADDON_OPTIONS: {
  key: keyof EstimatorAddons;
  title: string;
  desc: string;
  costEtb: number | null;
  costLabel?: string;
}[] = [
  {
    key: 'cms',
    title: 'Easy Content Editor (CMS)',
    desc: 'Edit text, photos, and publish blog articles without code',
    costEtb: 9000,
    costLabel: 'Included on Marketing',
  },
  {
    key: 'advancedSeo',
    title: 'Google SEO & Local Search Setup',
    desc: 'Schema markup, sitemap, and Search Console indexing',
    costEtb: 7000,
  },
  {
    key: 'apiIntegrations',
    title: 'Payment Gateway (Telebirr / Chapa / Cards)',
    desc: 'Telebirr, Chapa, CBE Birr, or international card checkout',
    costEtb: 14000,
  },
  {
    key: 'authPortal',
    title: 'Client Login / Member Portal',
    desc: 'Secure dashboard for customer self-serve access',
    costEtb: 22000,
  },
  {
    key: 'expressDelivery',
    title: 'Priority Fast-Track Launch',
    desc: 'Accelerated delivery with dedicated sprint capacity',
    costEtb: 12000,
  },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Interactive ETB/USD pricing and delivery-timeline calculator for custom web builds. */
export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  preselectedType,
  onOpenConsultationModal,
  onApplyEstimateToContact,
}) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [state, setState] = useState<EstimatorState>({
    projectType: preselectedType ?? 'marketing',
    pageScope: 'medium',
    currency: 'ETB',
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

  // Calculate fixed ETB total and estimated schedule from current selections
  const baseConfig = pricingPresets[state.projectType];
  let calculatedEtb = baseConfig.basePriceEtb;
  let estimatedDays = baseConfig.baseDays;

  if (state.pageScope === 'starter') {
    calculatedEtb -= 8000;
    estimatedDays -= 4;
  } else if (state.pageScope === 'enterprise') {
    calculatedEtb += 20000;
    estimatedDays += 10;
  }

  if (state.addons.cms && state.projectType !== 'marketing') calculatedEtb += 9000;
  if (state.addons.authPortal) {
    calculatedEtb += 22000;
    estimatedDays += 7;
  }
  if (state.addons.advancedSeo) calculatedEtb += 7000;
  if (state.addons.apiIntegrations) {
    calculatedEtb += 14000;
    estimatedDays += 5;
  }
  if (state.addons.expressDelivery) {
    calculatedEtb += 12000;
    estimatedDays = Math.max(14, Math.round(estimatedDays * 0.7));
  }

  const timelineWeeks = Math.ceil(estimatedDays / 7);
  const formattedTotal = formatEstimatePrice(calculatedEtb, state.currency);

  const getActiveAddonsList = (): string[] =>
    [
      state.addons.cms ? 'Easy Content Editor (CMS)' : null,
      state.addons.advancedSeo ? 'Google SEO & Local Search Setup' : null,
      state.addons.apiIntegrations ? 'Payment Gateway (Telebirr / Chapa / Cards)' : null,
      state.addons.authPortal ? 'Client Login / Member Portal' : null,
      state.addons.expressDelivery ? 'Priority Fast-Track Launch' : null,
    ].filter((item): item is string => Boolean(item));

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
      estimatedPrice: formattedTotal,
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

    onApplyEstimateToContact?.({
      projectType: baseConfig.title,
      estimatedBudget: formattedTotal,
      targetTimeline: `${timelineWeeks} weeks`,
      scopeSummary: `${baseConfig.title} (${scopeLabel}) with ${activeAddonsList.join(', ') || 'standard inclusions'}`,
    });
  };

  const handleCopyQuote = async () => {
    const activeAddonsList = getActiveAddonsList().join(', ') || 'Standard inclusions';
    const scopeLabel = getScopeLabel();

    const textToCopy = `NexGrid Digital Project Estimate:
- Project Type: ${baseConfig.title}
- Scope Level: ${scopeLabel}
- Selected Features: ${activeAddonsList}
- Estimated Total: ${formattedTotal} (Fixed Quote Guarantee)
- Timeline: ~${timelineWeeks} wks
- Inclusions: 100% Code Ownership, Mobile Testing, Sub-second Speed, 30-Day Warranty.
Contact: nexgriddigital@gmail.com`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    window.setTimeout(() => setCopyStatus('idle'), 2400);
  };

  return (
    <section id="estimator" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Currency Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="max-w-2xl space-y-3"
          >
            <div className="text-xs font-semibold text-[#0369A1]">Transparent pricing</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
              Instant project cost estimator.
            </h2>
            <p className="text-base text-[#3C556B]">
              Pick your build type, size, and features for a clear fixed-price estimate in Ethiopian Birr or US Dollars.
            </p>
          </motion.div>

          {/* ETB / USD Switcher */}
          <div
            role="group"
            aria-label="Select quote currency"
            className="inline-flex self-start sm:self-auto rounded-lg bg-[#F4F9FD] p-1 border border-[#D6E6F2]"
          >
            {(['ETB', 'USD'] as EstimateCurrency[]).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setState((prev) => ({ ...prev, currency: curr }))}
                className={`cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-mono-code font-semibold transition-all whitespace-nowrap ${
                  state.currency === curr
                    ? 'bg-[#FFFFFF] text-[#0369A1] shadow-xs'
                    : 'text-[#5A7388] hover:text-[#0B1C2E]'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#0B1C2E]">1. Choose your project type</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPE_OPTIONS.map((item) => {
                  const isSelected = state.projectType === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, projectType: item.id }))}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-[#0284C7] bg-[#F4F9FD] ring-1 ring-[#0284C7]/25'
                          : 'border-[#D6E6F2] bg-[#FFFFFF] hover:border-[#7AC4EA]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#0B1C2E]">{item.name}</div>
                      <div className="mt-0.5 font-mono-code text-xs text-[#5A7388] tabular-nums">
                        From {formatEstimatePrice(item.baseEtb, state.currency)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3 pt-2 border-t border-[#EAF4FB]">
              <div className="text-xs font-semibold text-[#0B1C2E]">2. Estimated size &amp; pages</div>
              <div className="grid grid-cols-3 gap-3">
                {PAGE_SCOPE_OPTIONS.map((scale) => {
                  const isSelected = state.pageScope === scale.id;
                  return (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setState((prev) => ({ ...prev, pageScope: scale.id }))}
                      className={`cursor-pointer rounded-xl border p-3.5 text-center transition-all ${
                        isSelected
                          ? 'border-[#0284C7] bg-[#F4F9FD] ring-1 ring-[#0284C7]/25'
                          : 'border-[#D6E6F2] bg-[#FFFFFF] hover:border-[#7AC4EA]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#0B1C2E]">{scale.label}</div>
                      <div className="mt-0.5 text-xs text-[#5A7388]">{scale.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-2.5 pt-2 border-t border-[#EAF4FB]">
              <div className="text-xs font-semibold text-[#0B1C2E]">3. Optional features &amp; add-ons</div>
              <div className="divide-y divide-[#EAF4FB] rounded-xl border border-[#D6E6F2] bg-[#FFFFFF]">
                {ADDON_OPTIONS.map((addon) => {
                  const isChecked = state.addons[addon.key];
                  const displayCost =
                    addon.key === 'cms' && state.projectType === 'marketing'
                      ? addon.costLabel
                      : addon.costEtb
                      ? `+${formatEstimatePrice(addon.costEtb, state.currency)}`
                      : '';
                  return (
                    <label
                      key={addon.key}
                      className={`flex cursor-pointer items-start justify-between gap-4 p-4 transition-colors first:rounded-t-xl last:rounded-b-xl ${
                        isChecked ? 'bg-[#F4F9FD]' : 'hover:bg-[#FAFCFE]'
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
                          className="mt-0.5 h-4 w-4 cursor-pointer rounded accent-[#0369A1]"
                        />
                        <div>
                          <div className="text-sm font-semibold text-[#0B1C2E]">{addon.title}</div>
                          <div className="text-xs text-[#5A7388]">{addon.desc}</div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono-code text-xs font-medium text-[#075985] tabular-nums whitespace-nowrap">
                        {displayCost}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Estimate Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#CBE0F0] bg-[#F4F9FD] p-6 sm:p-7 space-y-6">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#0369A1]">Estimated summary</div>
                <h3 className="font-display text-xl font-bold text-[#0B1C2E]">
                  {baseConfig.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#3C556B]">
                  {baseConfig.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-y border-[#D6E6F2] py-5">
                <div>
                  <div className="text-xs text-[#5A7388]">Fixed Estimate</div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={formattedTotal}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="mt-0.5 font-mono-code text-2xl sm:text-3xl font-semibold text-[#0369A1] tabular-nums"
                    >
                      {formattedTotal}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div>
                  <div className="text-xs text-[#5A7388]">Estimated Launch</div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={timelineWeeks}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="mt-0.5 font-mono-code text-2xl sm:text-3xl font-semibold text-[#0B1C2E] tabular-nums"
                    >
                      ~{timelineWeeks} wks
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-[#3C556B]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                  <span>100% source code &amp; domain ownership</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                  <span>Sub-second speed optimization &amp; mobile QA</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                  <span>30-day post-launch warranty &amp; handoff guide</span>
                </li>
              </ul>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleApply}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0369A1] px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all hover:bg-[#075985] active:scale-[0.98]"
                >
                  <span>Book Consultation with Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyQuote}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#CBE0F0] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#0B1C2E] hover:border-[#0284C7] hover:text-[#0369A1]"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span className="text-emerald-700">Quote copied to clipboard</span>
                    </>
                  ) : copyStatus === 'failed' ? (
                    <span className="text-rose-700">Clipboard unavailable — use booking button</span>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#5A7388]" />
                      <span>Copy estimate summary</span>
                    </>
                  )}
                </button>
              </div>
              {state.currency === 'USD' && (
                <p className="text-center text-[11px] text-[#5A7388]">
                  USD conversion is approximate (ETB 125 ≈ $1 USD). Exact rate locked on your proposal.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
