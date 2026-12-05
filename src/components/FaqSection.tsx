import React, { useState } from 'react';
import { agencyFaqs } from '../data/agencyData';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/** Expandable frequently asked questions accordion covering cost, schedule, and ownership. */
export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faqs" className="py-16 lg:py-24 border-b border-[#3A3E45] bg-[#141619]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="space-y-3 mb-12 text-center sm:text-left"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#C8CCD1]">
            Frequently Asked Questions
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F6F7] tracking-tight [text-wrap:balance]">
            Clear, honest answers.
          </h2>
          <p className="text-base text-[#C8CCD1]">
            Everything you need to know about pricing, timelines, ownership, and maintenance.
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="divide-y divide-[#3A3E45] border-t border-b border-[#3A3E45]">
          {agencyFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between text-left gap-4 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8CCD1]"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[#F5F6F7] group-hover:text-[#FFFFFF] transition-colors">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className={`h-7 w-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#FFFFFF] text-[#141619] border-[#FFFFFF]'
                        : 'border-[#3A3E45] bg-[#23262B] text-[#C8CCD1] group-hover:text-[#FFFFFF] group-hover:border-[#C8CCD1]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="mt-3.5 pr-8 text-sm text-[#C8CCD1] leading-relaxed"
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
