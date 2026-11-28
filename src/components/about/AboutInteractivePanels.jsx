import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Compass,
  Code2,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Globe2,
  ArrowRight
} from 'lucide-react';

const BLUEPRINT_METRICS = [
  { value: '10+', label: 'Core Services' },
  { value: '6', label: 'Featured Builds' },
  { value: '8', label: 'Industries Served' },
  { value: '100%', label: 'Client Code Ownership' }
];

const METHODOLOGY_STAGES = [
  {
    id: 'discover',
    step: '01',
    title: 'Discovery & Scope Clarity',
    headline: 'Understand workflows before writing a single line of code',
    summary:
      'Every project begins with a focused review of your business operations, target users, constraints, and technical priorities—never copy-pasted templates.',
    deliverables: [
      'Functional requirement breakdown & user flows',
      'Practical stack & architecture recommendation',
      'Clear milestone timeline & transparent estimate'
    ],
    icon: Compass
  },
  {
    id: 'architect',
    step: '02',
    title: 'Design & System Architecture',
    headline: 'Readable interfaces paired with structured data & APIs',
    summary:
      'We design responsive UI systems alongside clean database schemas and API contracts so frontends, backends, and integrations fit together without friction.',
    deliverables: [
      'Component-based UI & responsive layouts',
      'Clean relational models & API design',
      'Early staging preview link for fast feedback'
    ],
    icon: Code2
  },
  {
    id: 'engineer',
    step: '03',
    title: 'Iterative Build & Verification',
    headline: 'Predictable sprints with direct engineering visibility',
    summary:
      'Build cycles run in structured milestones with shared repository access, lint and bundle verification, cross-device responsive checks, and founder demos.',
    deliverables: [
      'Shared Git repository & milestone check-ins',
      'Automated build, lint & browser QA verification',
      'SEO metadata, Core Web Vitals & accessibility checks'
    ],
    icon: Rocket
  },
  {
    id: 'support',
    step: '04',
    title: 'Launch, Ownership & Care',
    headline: '100% client IP transfer backed by reliable ongoing support',
    summary:
      'You receive full ownership of source code, domains, and cloud accounts on launch, with optional monthly maintenance, SEO care, and infrastructure retainers.',
    deliverables: [
      'Complete repository & cloud account handover',
      'Production SSL, DNS & monitoring configuration',
      'Ongoing updates, backups & feature enhancements'
    ],
    icon: ShieldCheck
  }
];

export function AboutHeroBlueprint() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-2xl bg-[#0B1830] text-white p-6 sm:p-7 shadow-md border border-slate-800"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 w-48 h-48 rounded-full bg-[#2563EB]/25 blur-2xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 mb-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#60A5FA]">
          <Globe2 className="w-3.5 h-3.5" />
          <span>West Bengal, India &middot; Global Delivery</span>
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Founder-Led</span>
        </span>
      </div>

      <h2 className="relative z-10 font-display text-xl font-extrabold text-white mb-2">
        Engineering &amp; Consultancy Snapshot
      </h2>
      <p className="relative z-10 text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
        Direct collaboration with founders, structured remote milestones, and zero outsourcing layers.
      </p>

      <div className="relative z-10 grid grid-cols-2 gap-3 mb-5">
        {BLUEPRINT_METRICS.map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-white/[0.06] border border-white/10 p-3.5 hover:border-[#60A5FA]/40 transition-colors"
          >
            <div className="font-display text-2xl font-extrabold text-[#60A5FA]">
              {item.value}
            </div>
            <div className="text-xs font-medium text-slate-200 mt-0.5">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
        <span className="text-slate-300">Direct code &amp; architecture accountability</span>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 font-semibold text-[#60A5FA] hover:text-white transition-colors"
        >
          <span>Our Work</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function DeliveryMethodologyExplorer() {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(METHODOLOGY_STAGES[0].id);

  const activeStage =
    METHODOLOGY_STAGES.find((s) => s.id === activeId) || METHODOLOGY_STAGES[0];
  const ActiveIcon = activeStage.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Interactive Stage Selector */}
      <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="SynXcloud Consultancy Services delivery stages">
        {METHODOLOGY_STAGES.map((stage) => {
          const isSelected = stage.id === activeId;
          const StageIcon = stage.icon;

          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(stage.id)}
              className={`w-full text-left rounded-xl border p-4 sm:p-5 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-sm'
                  : 'bg-white text-[#182438] border-slate-200 hover:border-[#2563EB]/50'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isSelected
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F6F8FB] text-[#2563EB] border border-slate-200'
                  }`}
                >
                  <StageIcon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isSelected ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                    }`}
                  >
                    Phase {stage.step}
                  </div>
                  <div className="font-display text-base font-bold truncate">
                    {stage.title}
                  </div>
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 flex-shrink-0 transition-transform ${
                  isSelected ? 'text-[#60A5FA] translate-x-0.5' : 'text-[#64748B]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Stage Detail Panel */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-9 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <ActiveIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                  Phase {activeStage.step} · {activeStage.title}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#142B4A]">
                  {activeStage.headline}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed mb-6">
              {activeStage.summary}
            </p>

            <div className="rounded-xl bg-[#F6F8FB] border border-slate-200/80 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#142B4A]">
                Key Deliverables &amp; Client Visibility
              </div>
              <ul className="space-y-2.5">
                {activeStage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#182438]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
