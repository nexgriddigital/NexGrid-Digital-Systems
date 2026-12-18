import React from 'react';
import { capabilityServices } from '../data/agencyData';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CapabilitiesBentoProps {
  /** Routes a chosen service card directly to the matching estimator preset. */
  onSelectServiceForEstimate: (serviceId: string) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Asymmetric bento grid presenting the four core studio services with editorial numbering. */
export const CapabilitiesBento: React.FC<CapabilitiesBentoProps> = ({
  onSelectServiceForEstimate,
}) => {
  return (
    <section id="services" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#F4F9FD]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="max-w-2xl space-y-3 mb-12"
        >
          <div className="text-xs font-semibold text-[#0369A1]">What we build</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
            Tailored web systems built around real business goals.
          </h2>
          <p className="text-base leading-relaxed text-[#3C556B]">
            No recycled templates or bloated plugins. Every site and web app is designed and coded around how your customers discover, trust, and buy from you.
          </p>
        </motion.div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {capabilityServices.map((service, index) => {
            const isWide = index === 0 || index === 3;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT }}
                className={`${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                } rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#7AC4EA]`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#5A7388]">
                    <span className="font-mono-code font-semibold text-[#0369A1]">
                      {service.number}.
                    </span>
                    <span className="font-mono-code tabular-nums">{service.typicalTimeline}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1C2E]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#075985]">
                      {service.headline}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#3C556B]">
                    {service.description}
                  </p>

                  <ul className={`pt-2 grid grid-cols-1 ${isWide ? 'sm:grid-cols-2' : ''} gap-x-6 gap-y-2 text-xs text-[#3C556B]`}>
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#EAF4FB] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#5A7388]">{service.impactMetric}</span>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForEstimate(service.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0369A1] hover:text-[#075985] whitespace-nowrap"
                  >
                    <span>Estimate price</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
