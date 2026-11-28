import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Layers,
  Cpu,
  ShieldCheck
} from 'lucide-react';

export default function IndustrySolutionWorkbench({ industry }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const solutions = industry?.solutions || [];
  const currentSolution = solutions[activeIndex] || solutions[0];

  if (!currentSolution) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Solution Module Selector */}
      <div
        className="lg:col-span-5 space-y-3"
        role="tablist"
        aria-label={`${industry.name} solution modules`}
      >
        {solutions.map((sol, idx) => {
          const isSelected = idx === activeIndex;
          const stepNum = `0${idx + 1}`;

          return (
            <button
              key={sol.title}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={`w-full text-left rounded-2xl border p-5 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                isSelected
                  ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-sm'
                  : 'bg-white text-[#182438] border-slate-200/90 hover:border-[#2563EB]/50'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-display text-xs font-extrabold flex-shrink-0 ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F6F8FB] text-[#2563EB] border border-slate-200'
                  }`}
                >
                  {stepNum}
                </span>
                <div>
                  <h3
                    className={`font-display text-base sm:text-lg font-bold leading-snug ${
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
                className={`w-4 h-4 flex-shrink-0 mt-1.5 ${
                  isSelected ? 'text-[#60A5FA]' : 'text-[#64748B]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Active Solution Blueprint Detail */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSolution.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-1.5">
                Solution Blueprint · Module 0{activeIndex + 1}
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#142B4A]">
                {currentSolution.title}
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mt-2">
                {currentSolution.desc}
              </p>
            </div>

            {currentSolution.deliverables && (
              <div className="rounded-xl bg-[#F6F8FB] border border-slate-200/80 p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                  What We Build in This Module
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentSolution.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#182438]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommended Technical Stack */}
            {industry.architectureLayers && (
              <div className="rounded-xl bg-[#0B1830] text-white p-5 space-y-4">
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#60A5FA]">
                  Typical {industry.name} Technical Stack
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                  <div className="rounded-lg bg-white/[0.06] border border-white/10 p-3">
                    <div className="flex items-center gap-1.5 font-semibold text-[#60A5FA] mb-1">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Interface</span>
                    </div>
                    <p className="text-slate-200 leading-relaxed">
                      {industry.architectureLayers.interface}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/[0.06] border border-white/10 p-3">
                    <div className="flex items-center gap-1.5 font-semibold text-[#60A5FA] mb-1">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>Logic &amp; API</span>
                    </div>
                    <p className="text-slate-200 leading-relaxed">
                      {industry.architectureLayers.backend}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white/[0.06] border border-white/10 p-3">
                    <div className="flex items-center gap-1.5 font-semibold text-[#60A5FA] mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Cloud &amp; Data</span>
                    </div>
                    <p className="text-slate-200 leading-relaxed">
                      {industry.architectureLayers.infrastructure}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#64748B]">
                Scoped custom to your operational requirements
              </span>
              <Link
                to={`/contact?service=${industry.relatedServices?.[0] || 'custom-software-development'}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                <span>Scope this for your team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
