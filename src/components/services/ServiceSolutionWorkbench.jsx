import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

export default function ServiceSolutionWorkbench({ service }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const solutions = service?.solutions || [];
  const activeSol = solutions[activeIndex] || solutions[0];

  if (!activeSol) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Interactive Solution Modules */}
      <div
        className="lg:col-span-5 space-y-3"
        role="tablist"
        aria-label={`${service.shortTitle} delivery modules`}
      >
        {solutions.map((sol, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={sol.title}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                isSelected
                  ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-sm'
                  : 'bg-white text-[#182438] border-slate-200/90 hover:border-[#2563EB]/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-display text-xs font-extrabold flex-shrink-0 ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F6F8FB] text-[#2563EB] border border-slate-200'
                  }`}
                >
                  0{idx + 1}
                </span>
                <div>
                  <h3
                    className={`font-display text-sm sm:text-base font-bold leading-snug ${
                      isSelected ? 'text-white' : 'text-[#142B4A]'
                    }`}
                  >
                    {sol.title}
                  </h3>
                  <p
                    className={`text-xs mt-1 line-clamp-2 ${
                      isSelected ? 'text-slate-300' : 'text-[#64748B]'
                    }`}
                  >
                    {sol.desc}
                  </p>
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 flex-shrink-0 mt-1 ${
                  isSelected ? 'text-[#60A5FA]' : 'text-[#64748B]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Selected Solution Detail Card */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSol.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                <Layers className="w-3.5 h-3.5" />
                <span>Solution Pillar 0{activeIndex + 1}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#142B4A]">
                {activeSol.title}
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-2">
                {activeSol.desc}
              </p>
            </div>

            <div className="rounded-xl bg-[#F6F8FB] border border-slate-200/80 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                Core Engineering Standards Included
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {service.capabilities.slice(0, 4).map((cap) => (
                  <div
                    key={cap}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#182438]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#0B1830] text-white p-5">
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#60A5FA] mb-3">
                Primary Stack &amp; Tools
              </div>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md bg-white/10 border border-white/15 text-xs font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64748B]">
                100% source code ownership &middot; Transparent milestone pricing
              </span>
              <Link
                to={`/contact?service=${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                <span>Request {service.shortTitle} Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
