import React from 'react';
import { comparisonPoints } from '../data/agencyData';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

/** Side-by-side comparison table contrasting NexGrid with traditional agencies and templates. */
export const ComparisonMatrix: React.FC = () => {
  return (
    <section id="why-us" className="py-16 lg:py-24 border-b border-[#3A3E45] bg-[#181B1F] overflow-hidden">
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
            Why NexGrid
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F5F6F7] tracking-tight [text-wrap:balance]">
            How we compare to typical alternatives.
          </h2>
          <p className="text-base text-[#C8CCD1]">
            We built NexGrid to be the web partner we would want to hire: direct communication, transparent pricing, and zero corporate runaround.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="overflow-x-auto rounded-xl border border-[#3A3E45] bg-[#23262B] shadow-xl shadow-black/25"
        >
          <table className="w-full min-w-[650px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#3A3E45] text-xs font-semibold uppercase tracking-wider text-[#C8CCD1] bg-[#1A1D22]">
                <th className="py-4 px-5 w-1/4">Key Factors</th>
                <th className="py-4 px-5 w-1/3 bg-[#2B2F36] text-[#FFFFFF] font-bold border-l border-r border-[#3A3E45]">
                  NexGrid
                </th>
                <th className="py-4 px-5 w-1/5 text-[#C8CCD1]">Traditional Agency</th>
                <th className="py-4 px-5 w-1/5 text-[#C8CCD1]">Cheap Site Templates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3A3E45]">
              {comparisonPoints.map((point) => (
                <tr key={point.feature} className="hover:bg-[#2A2E34]/60 transition-colors">
                  <td className="py-4 px-5 font-semibold text-[#F5F6F7]">
                    {point.feature}
                  </td>
                  <td className="py-4 px-5 bg-[#2B2F36]/75 border-l border-r border-[#3A3E45] text-[#F5F6F7] font-medium">
                    <div className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-[#FFFFFF] shrink-0 mt-0.5" />
                      <span>{point.nexgrid}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-[#C8CCD1] text-xs">
                    <div className="flex items-start gap-2">
                      <X className="h-3.5 w-3.5 text-[#9BA1A8] shrink-0 mt-0.5" />
                      <span>{point.traditionalAgency}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-[#C8CCD1] text-xs">
                    <div className="flex items-start gap-2">
                      <X className="h-3.5 w-3.5 text-[#9BA1A8] shrink-0 mt-0.5" />
                      <span>{point.cheapTemplates}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};
