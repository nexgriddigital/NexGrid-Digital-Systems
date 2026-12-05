import React from 'react';
import { capabilityServices } from '../data/agencyData';
import { CheckCircle2, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

interface CapabilitiesBentoProps {
  /** Routes a chosen service card directly to the matching estimator preset. */
  onSelectServiceForEstimate: (serviceId: string) => void;
}

/** Four-card services overview detailing deliverables, timelines, and direct estimate actions. */
export const CapabilitiesBento: React.FC<CapabilitiesBentoProps> = ({
  onSelectServiceForEstimate,
}) => {
  return (
    <section id="services" className="py-16 lg:py-24 border-b border-[#3A3E45] bg-[#181B1F] overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl space-y-3 mb-12"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
            What We Do
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F6F7] [text-wrap:balance]">
            Tailored digital solutions, built around your business goals.
          </h2>
          <p className="text-base text-[#C8CCD1]">
            Every business is unique. We do not force cookie-cutter templates. We design and engineer websites and digital tools that solve your exact operational and sales challenges.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {capabilityServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
              className="rounded-xl border border-[#3A3E45] bg-[#23262B] p-6 sm:p-8 flex flex-col justify-between hover:border-[#C8CCD1]/60 transition-colors shadow-lg shadow-black/20"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-code font-semibold text-[#C8CCD1]">
                    {service.number}
                  </span>
                  <span className="text-xs font-medium text-[#C8CCD1] flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#C8CCD1]" />
                    {service.typicalTimeline}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F6F7]">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-[#C8CCD1] mt-1">
                    {service.headline}
                  </p>
                </div>

                <p className="text-sm text-[#C8CCD1] leading-relaxed">
                  {service.description}
                </p>

                <div className="pt-2 space-y-2">
                  <div className="text-xs font-semibold text-[#F5F6F7]">
                    What is included:
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#C8CCD1]">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#FFFFFF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 text-xs text-[#C8CCD1] border-t border-[#3A3E45]">
                  <span className="font-semibold text-[#F5F6F7]">Ideal for: </span>
                  {service.idealFor}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#3A3E45] flex items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="font-medium text-[#C8CCD1]">{service.impactMetric}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceForEstimate(service.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF] hover:text-[#C8CCD1] cursor-pointer whitespace-nowrap"
                >
                  <span>Estimate price</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
