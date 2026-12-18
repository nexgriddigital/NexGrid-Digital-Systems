import React, { useState } from 'react';
import { agencyFaqs } from '../data/agencyData';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Expandable FAQ accordion addressing pricing, timelines, payments, and code ownership. */
export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#FFFFFF]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="space-y-3 mb-12 text-center sm:text-left"
        >
          <div className="text-xs font-semibold text-[#0369A1]">Frequently asked questions</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
            Straightforward answers before we start.
          </h2>
        </motion.div>

        <div className="divide-y divide-[#D6E6F2] border-y border-[#D6E6F2]">
          {agencyFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left group"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#0B1C2E] group-hover:text-[#0369A1] transition-colors">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen
                        ? 'bg-[#0369A1] text-[#FFFFFF]'
                        : 'bg-[#F4F9FD] text-[#3C556B] group-hover:bg-[#EAF4FB] group-hover:text-[#0369A1]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className="mt-3 pr-10 text-sm leading-relaxed text-[#3C556B]"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
