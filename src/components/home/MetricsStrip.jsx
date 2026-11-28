import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { projectsData } from '../../data/projectsData';
import { industriesData } from '../../data/industriesData';
import { useInViewOnce } from '../../hooks/useInViewOnce';
import CountUp from '../common/CountUp';

const SPOTLIGHT_MS = 3500;

export default function MetricsStrip() {
  const [sectionRef, hasEnteredView] = useInViewOnce({ threshold: 0.05 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dynamicStats = [
    {
      value: servicesData.length,
      suffix: '+',
      label: 'Core Services',
      detail: 'Web, Software, Mobile, AI & Cloud',
      to: '/services'
    },
    {
      value: projectsData.length,
      suffix: '',
      label: 'Featured Builds & Demos',
      detail: 'Live prototypes & selected platforms',
      to: '/projects'
    },
    {
      value: industriesData.length,
      suffix: '',
      label: 'Industries Served',
      detail: 'Healthcare, Retail, Startups & more',
      to: '/industries'
    },
    {
      value: 100,
      suffix: '%',
      label: 'Client Code Ownership',
      detail: 'Full repository & IP handover',
      to: '/about'
    }
  ];

  useEffect(() => {
    if (isPaused || !hasEnteredView) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dynamicStats.length);
    }, SPOTLIGHT_MS);
    return () => clearInterval(timer);
  }, [isPaused, hasEnteredView, dynamicStats.length]);

  return (
    <section
      ref={sectionRef}
      aria-label="Key consultancy highlights"
      className="bg-[#0B1830] text-white border-y border-slate-800 py-10 sm:py-12"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {dynamicStats.map((stat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={stat.label}>
                <Link
                  to={stat.to}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`h-full relative overflow-hidden block rounded-xl p-4 sm:p-6 border transition-all duration-200 group ${
                    isActive
                      ? 'bg-white/[0.06] border-[#60A5FA]/50 shadow-sm'
                      : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#60A5FA] leading-none">
                      <CountUp
                        target={stat.value}
                        suffix={stat.suffix}
                        start={hasEnteredView}
                        duration={1800}
                      />
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                        isActive
                          ? 'text-[#60A5FA] translate-x-0.5 -translate-y-0.5'
                          : 'text-slate-500 group-hover:text-slate-300'
                      }`}
                    />
                  </div>

                  <div className="font-display text-[13px] sm:text-base font-bold text-white leading-snug">
                    {stat.label}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-400 mt-1 line-clamp-1">
                    {stat.detail}
                  </div>

                  {isActive && !isPaused && (
                    <motion.span
                      key={`metric-progress-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SPOTLIGHT_MS / 1000, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#60A5FA]"
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
