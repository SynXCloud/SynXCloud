import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import ServiceIcon from '../common/ServiceIcon';
import MobileAutoCarousel from '../common/MobileAutoCarousel';

/**
 * Manual horizontal snap-peek deck for mobile Core Services so users swipe at their own pace.
 */
export function MobileSnapServices({ services }) {
  const scrollerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const cardStep = el.firstElementChild.getBoundingClientRect().width + 14;
    if (cardStep > 0) {
      const idx = Math.round(el.scrollLeft / cardStep);
      setActiveIndex(Math.max(0, Math.min(services.length - 1, idx)));
    }
  };

  const scrollToIdx = (idx) => {
    const el = scrollerRef.current;
    if (!el || !el.firstElementChild) return;
    const target = Math.max(0, Math.min(services.length - 1, idx));
    const cardStep = el.firstElementChild.getBoundingClientRect().width + 14;
    el.scrollTo({ left: target * cardStep, behavior: 'smooth' });
    setActiveIndex(target);
  };

  return (
    <div className="md:hidden">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex gap-3.5 overflow-x-auto overscroll-x-contain snap-x snap-mandatory -mx-4 px-4 py-1 touch-auto"
        aria-label="Core services swipe deck"
      >
        {services.map((service) => (
          <div key={service.slug} className="w-[82vw] max-w-[305px] snap-center flex-shrink-0">
            <div className="h-full p-5 rounded-xl border border-slate-200 hover:border-[#2563EB] bg-white shadow-sm flex flex-col justify-between transition-colors">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE]/80 text-[#2563EB] flex items-center justify-center mb-4">
                  <ServiceIcon name={service.iconName} className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#142B4A] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed mb-5 line-clamp-3">
                  {service.heroSubtitle}
                </p>
              </div>
              <Link
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]"
              >
                <span>Explore service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {services.map((s, idx) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => scrollToIdx(idx)}
              aria-label={`Show ${s.shortTitle}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-6 bg-[#2563EB]' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToIdx(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous service"
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-[#142B4A] disabled:opacity-40 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIdx(activeIndex + 1)}
            disabled={activeIndex === services.length - 1}
            aria-label="Next service"
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-[#142B4A] disabled:opacity-40 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive auto-cycling numbered spotlight card for mobile text highlights
 * (Why Choose SynXcloud Consultancy Services & How We Partner), breaking marquee monotony.
 */
export function MobileSpotlightTabs({
  items,
  badgeType = 'number',
  cardBgClass = 'bg-white',
  autoAdvanceMs = 4500
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, autoAdvanceMs);
    return () => clearInterval(timer);
  }, [isPaused, items.length, autoAdvanceMs]);

  const current = items[activeIdx];

  return (
    <div
      className="md:hidden space-y-3"
      onTouchStart={() => setIsPaused(true)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setIsPaused(true);
              }}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-xs'
                  : 'bg-white text-[#142B4A] border-slate-200 hover:border-[#2563EB]'
              }`}
            >
              <span>0{idx + 1}</span>
              <span className="max-w-[130px] truncate font-medium">
                {item.title.split(' ').slice(0, 2).join(' ')}
              </span>
            </button>
          );
        })}
      </div>

      <div className={`rounded-xl border border-[#2563EB]/30 ${cardBgClass} p-5 shadow-xs min-h-[156px] flex flex-col justify-between`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              {badgeType === 'check' ? (
                <div className="w-8 h-8 rounded-full bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </div>
              ) : (
                <span className="inline-flex items-center justify-center text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-[#2563EB] border border-blue-100">
                  0{activeIdx + 1}
                </span>
              )}
              <span className="text-[11px] font-semibold text-[#64748B]">
                0{activeIdx + 1} / 0{items.length}
              </span>
            </div>

            <h3 className="font-display text-base font-bold text-[#142B4A] mb-1.5">
              {current.title}
            </h3>
            <p className="text-sm text-[#64748B] leading-relaxed">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Interactive 2-column mobile sector switcher + instant spotlight detail card.
 */
export function MobileIndustrySelector({ industries }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = industries[selectedIdx];

  return (
    <div className="md:hidden space-y-3.5">
      <div className="grid grid-cols-2 gap-2.5">
        {industries.map((industry, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={industry.slug}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                isSelected
                  ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-sm'
                  : 'bg-[#F6F8FB] text-[#142B4A] border-slate-200 hover:border-[#2563EB]'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isSelected ? 'bg-white/15 text-[#60A5FA]' : 'bg-white text-[#2563EB] border border-slate-200/80'
                }`}
              >
                <ServiceIcon name={industry.iconName} className="w-3.5 h-3.5" />
              </span>
              <span className="font-display text-xs font-bold leading-tight">
                {industry.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#2563EB]/30 bg-white p-4 shadow-xs">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h3 className="font-display text-base font-bold text-[#142B4A]">
                {active.name}
              </h3>
              <Link
                to={`/industries/${active.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] flex-shrink-0"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              {active.summary}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function TechMarqueeCard({ cap }) {
  return (
    <div className="h-full rounded-xl bg-white/[0.04] border border-white/15 p-4">
      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#60A5FA] mb-2.5">
        {cap.group}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {cap.items.map((item) => (
          <span
            key={item}
            className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/15 text-slate-200"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Counter-flowing double marquee for Technologies & Capabilities on mobile:
 * top row glides right-to-left while bottom row glides left-to-right.
 */
export function MobileTechCounterMarquee({ capabilities }) {
  const splitIdx = Math.ceil(capabilities.length / 2);
  const rowOne = capabilities.slice(0, splitIdx);
  const rowTwo = capabilities.slice(splitIdx);

  return (
    <div className="md:hidden space-y-3.5">
      <MobileAutoCarousel
        items={rowOne}
        keyExtractor={(cap) => cap.group}
        itemWidthClass="w-[265px]"
        ariaLabel="Frontend, backend and mobile capabilities"
        speed={40}
        direction="rtl"
        variant="dark"
        renderItem={(cap) => <TechMarqueeCard cap={cap} />}
      />

      <MobileAutoCarousel
        items={rowTwo}
        keyExtractor={(cap) => cap.group}
        itemWidthClass="w-[265px]"
        ariaLabel="Databases, AI, cloud and SEO capabilities"
        speed={36}
        direction="ltr"
        variant="dark"
        showControls
        hintText="Dual-flow stack · Swipe either row"
        renderItem={(cap) => <TechMarqueeCard cap={cap} />}
      />
    </div>
  );
}
