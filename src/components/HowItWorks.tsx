import React from 'react';
import { clientSteps, clientGuarantees } from '../data/agencyData';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Three-step delivery workflow paired with NexGrid's core client guarantees. */
export const HowItWorks: React.FC = () => {
  return (
    <section id="process" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#F4F9FD]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="max-w-2xl space-y-3 mb-12"
        >
          <div className="text-xs font-semibold text-[#0369A1]">How it works</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
            Three clear steps from first call to launch day.
          </h2>
          <p className="text-base leading-relaxed text-[#3C556B]">
            A calm, predictable build rhythm with weekly previews and zero surprise invoices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: EASE_OUT }}
              className="rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF] p-6 sm:p-7 space-y-3"
            >
              <div className="flex items-center justify-between text-xs text-[#5A7388]">
                <span className="font-display text-2xl font-bold text-glacial-gradient tabular-nums">
                  {step.number}
                </span>
                <span className="font-mono-code">{step.timing}</span>
              </div>

              <h3 className="font-display text-lg font-bold text-[#0B1C2E]">
                {step.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#3C556B]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Hairline-separated Guarantees Row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#D6E6F2] pt-10"
        >
          {clientGuarantees.map((item) => (
            <div key={item.title} className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0B1C2E]">
                <Check className="h-4 w-4 shrink-0 text-[#0284C7]" />
                <span>{item.title}</span>
              </div>
              <p className="pl-6 text-xs leading-relaxed text-[#3C556B]">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
