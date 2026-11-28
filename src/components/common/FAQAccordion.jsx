import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;
        const num = String(idx + 1).padStart(2, '0');

        return (
          <div
            key={item.q}
            className={`rounded-xl border transition-colors duration-200 ${
              isOpen
                ? 'border-[#2563EB]/40 bg-[#F6F8FB]/80 shadow-xs'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full py-4 sm:py-5 px-5 sm:px-6 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="flex items-start gap-3.5">
                  <span
                    className={`font-display text-xs font-extrabold mt-1 flex-shrink-0 ${
                      isOpen ? 'text-[#2563EB]' : 'text-[#64748B]'
                    }`}
                  >
                    {num}
                  </span>
                  <span className="font-display text-base sm:text-[17px] font-bold text-[#142B4A] leading-snug">
                    {item.q}
                  </span>
                </span>

                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F6F8FB] text-[#142B4A] border border-slate-200'
                  }`}
                >
                  {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 pl-12 sm:pl-14 text-sm sm:text-[15px] text-[#64748B] leading-relaxed">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
