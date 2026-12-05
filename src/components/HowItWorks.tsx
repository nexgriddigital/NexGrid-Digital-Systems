import React from 'react';
import { clientSteps, clientGuarantees } from '../data/agencyData';
import { CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/** Three-step delivery timeline paired with core NexGrid client guarantees. */
export const HowItWorks: React.FC = () => {
  return (
    <section id="process" className="py-16 lg:py-24 border-b border-[#3A3E45] bg-[#181B1F] overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-2xl space-y-3 mb-12"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
            Simple 3-Step Process
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F5F6F7] [text-wrap:balance]">
            How we work together, from idea to launch.
          </h2>
          <p className="text-base text-[#C8CCD1]">
            No confusion, no endless meetings, no technical headaches. A streamlined, predictable process designed to respect your time and budget.
          </p>
        </motion.div>

        {/* Three Delivery Phases */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {clientSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
              className="rounded-xl border border-[#3A3E45] bg-[#23262B] p-6 sm:p-7 flex flex-col justify-between shadow-lg shadow-black/20 hover:border-[#C8CCD1]/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-metallic-silver">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-[#C8CCD1] flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#C8CCD1]" />
                    {step.timing}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F5F6F7]">
                  {step.title}
                </h3>

                <p className="text-sm text-[#C8CCD1] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Guarantees Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT_EXPO }}
          className="mt-12 rounded-xl border border-[#3A3E45] bg-[#23262B] p-6 sm:p-8"
        >
          <div className="text-xs font-semibold text-[#C8CCD1] uppercase tracking-wider mb-4">
            Our Commitments to Every Client
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clientGuarantees.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-sm text-[#F5F6F7]">
                  <CheckCircle2 className="h-4 w-4 text-[#FFFFFF] shrink-0" />
                  <span>{item.title}</span>
                </div>
                <p className="text-xs text-[#C8CCD1] leading-relaxed pl-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
