import React from 'react';
import { comparisonPoints } from '../data/agencyData';
import { Check, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** Clean comparison table contrasting NexGrid Digital against traditional agencies and template builders. */
export const ComparisonMatrix: React.FC = () => {
  return (
    <section id="why-us" className="py-18 lg:py-24 border-b border-[#D6E6F2] bg-[#F4F9FD]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="max-w-2xl space-y-3 mb-12"
        >
          <div className="text-xs font-semibold text-[#0369A1]">Why NexGrid</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1C2E] [text-wrap:balance]">
            How we compare to typical alternatives.
          </h2>
          <p className="text-base text-[#3C556B]">
            Direct engineering, honest pricing, and full ownership without layers of overhead.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="overflow-x-auto rounded-2xl border border-[#D6E6F2] bg-[#FFFFFF]"
        >
          <table className="w-full min-w-[660px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D6E6F2] text-xs font-semibold text-[#5A7388]">
                <th className="py-4 px-5 w-1/5">Factor</th>
                <th className="py-4 px-5 w-1/3 bg-[#EAF4FB]/70 text-[#075985]">
                  NexGrid Digital
                </th>
                <th className="py-4 px-5 w-1/4">Traditional Agency</th>
                <th className="py-4 px-5 w-1/5">Template Builders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAF4FB]">
              {comparisonPoints.map((point) => (
                <tr key={point.feature} className="hover:bg-[#FAFCFE] transition-colors">
                  <td className="py-4 px-5 font-semibold text-[#0B1C2E]">
                    {point.feature}
                  </td>
                  <td className="py-4 px-5 bg-[#EAF4FB]/45 text-[#0B1C2E] font-medium">
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                      <span>{point.nexgrid}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-xs text-[#3C556B]">
                    <div className="flex items-start gap-2">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#94B8D4]" />
                      <span>{point.traditionalAgency}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-xs text-[#3C556B]">
                    <div className="flex items-start gap-2">
                      <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#94B8D4]" />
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
