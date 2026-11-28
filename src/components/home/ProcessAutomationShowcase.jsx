import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { developmentProcess } from '../../data/siteContent';

const STEP_DELIVERABLES = [
  ['Stakeholder goals & constraints', 'User journey mapping', 'Technical feasibility review'],
  ['Clear milestone roadmap', 'Architecture & database plan', 'Transparent scope & estimate'],
  ['Information architecture & wireframes', 'Responsive component design', 'Accessibility & contrast checks'],
  ['Modular frontend & backend code', 'API & integration workflows', 'Version-controlled sprint demos'],
  ['Cross-device responsiveness tests', 'Form validation & security checks', 'Performance & Core Web Vitals pass'],
  ['Production cloud & SSL setup', 'Search indexing & sitemap checks', 'Ongoing updates & support channel']
];

const STEP_INTERVAL_MS = 4500;

export default function ProcessAutomationShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % developmentProcess.length);
    }, STEP_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const activeStage = developmentProcess[activeIdx];
  const deliverables = STEP_DELIVERABLES[activeIdx] || [];

  return (
    <div
      className="space-y-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Interactive Step Selector Strip */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 flex-1">
          {developmentProcess.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative overflow-hidden text-left p-3.5 rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-sm'
                    : 'bg-white text-[#182438] border-slate-200 hover:border-[#2563EB]'
                }`}
              >
                <div
                  className={`text-[11px] font-bold mb-1 ${
                    isActive ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                  }`}
                >
                  Step {stage.step}
                </div>
                <div className="font-display text-sm font-bold leading-snug">
                  {stage.title}
                </div>
                {isActive && !paused && (
                  <motion.span
                    key={`step-bar-${activeIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: STEP_INTERVAL_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#60A5FA]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume process walkthrough' : 'Pause process walkthrough'}
          className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#64748B] hover:text-[#142B4A] cursor-pointer"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          <span>{paused ? 'Play' : 'Auto'}</span>
        </button>
      </div>

      {/* Animated Active Stage Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Phase {activeStage.step} of 06
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                {activeStage.title}
              </h3>
              <p className="text-base text-[#64748B] leading-relaxed">
                {activeStage.description}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F6F8FB] border border-slate-200 rounded-lg p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                Key Outputs in This Phase
              </div>
              <ul className="space-y-2.5">
                {deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#182438]">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  <span>Start Discovery With Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
