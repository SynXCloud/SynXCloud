import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Server,
  ShieldAlert,
  ShoppingCart,
  Sparkles
} from 'lucide-react';

const ROTATION_MS = 5500;

const SHOWCASE_ITEMS = [
  {
    slug: 'stylekart',
    name: 'StyleKart',
    subtitle: 'Fashion E-Commerce Platform',
    badge: 'E-Commerce Platform',
    screen: '/projects/stylekart-screen.jpg',
    Icon: ShoppingCart
  },
  {
    slug: 'titan-gym',
    name: 'Titan Gym',
    subtitle: 'Gym Management Platform',
    badge: 'Fitness & Web Platform',
    screen: '/projects/titan-gym-screen.jpg',
    Icon: Dumbbell
  },
  {
    slug: 'secure-backup-lan',
    name: 'Secure LAN',
    subtitle: 'Network Management Solution',
    badge: 'Network & CRM Solution',
    screen: '/projects/secure-backup-lan-screen.jpg',
    Icon: Server
  },
  {
    slug: 'safe-alert',
    name: 'Safe Alert',
    subtitle: 'Safety & Alert Platform',
    badge: 'Mobile Safety App',
    screen: '/projects/safe-alert-screen.jpg',
    Icon: ShieldAlert
  },
  {
    slug: 'tryimposter',
    name: 'Imposter',
    subtitle: 'AI & Automation Project',
    badge: 'AI & Automation',
    screen: '/projects/tryimposter-screen.jpg',
    Icon: Sparkles
  }
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const springTiltX = useSpring(rawTiltX, { stiffness: 160, damping: 24, mass: 0.5 });
  const springTiltY = useSpring(rawTiltY, { stiffness: 160, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointer = () => setIsFinePointer(mq.matches);
    const raf = requestAnimationFrame(syncPointer);
    mq.addEventListener?.('change', syncPointer);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener?.('change', syncPointer);
    };
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, ROTATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleSelect = (idx) => {
    if (idx === activeIndex) return;
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
  };

  const handlePointerMove = (e) => {
    if (!isFinePointer || prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 3.2);
    rawTiltX.set(-ny * 2.2);
  };

  const handlePointerLeave = () => {
    setIsPaused(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const current = SHOWCASE_ITEMS[activeIndex];
  const nextItem = SHOWCASE_ITEMS[(activeIndex + 1) % SHOWCASE_ITEMS.length];
  const BadgeIcon = current.Icon;

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full max-w-[700px] mx-auto pt-8 pb-3 sm:pt-12 sm:pb-4 lg:pt-8 select-none"
    >
      {/* Preload next project screenshot cleanly without layout impact */}
      <img
        src={nextItem.screen}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="hidden"
      />

      {/* Soft Ambient Studio Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 sm:-inset-6 rounded-full bg-[radial-gradient(ellipse_at_60%_45%,rgba(59,130,246,0.16),rgba(6,182,212,0.07)_50%,transparent_75%)] blur-2xl"
      />

      {/* Abstract Blue & Cyan Gradient Background Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 sm:right-4 top-8 sm:top-6 w-[44%] h-[46%] sm:h-[62%] rounded-[20px] sm:rounded-[28px] bg-gradient-to-br from-[#38BDF8]/75 via-[#3B82F6]/85 to-[#1D4ED8]/90 shadow-[0_20px_50px_-15px_rgba(37,99,235,0.34)] -rotate-[4deg]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-2 sm:left-4 bottom-28 sm:bottom-20 w-[26%] h-[27%] sm:h-[38%] rounded-2xl sm:rounded-3xl bg-gradient-to-tr from-[#2563EB]/85 to-[#38BDF8]/75 shadow-[0_14px_35px_-10px_rgba(37,99,235,0.28)]"
      />

      {/* Single Dynamic Floating Category Pill + Directional Arrow */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-[5%] sm:left-[10%] md:left-[13%] z-30 flex items-center gap-2 sm:gap-3"
      >
        <Link
          to={`/projects/${current.slug}`}
          className="inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.16)] hover:border-[#2563EB]/45 hover:shadow-[0_14px_34px_-8px_rgba(37,99,235,0.22)] transition-all duration-200 min-w-[168px] sm:min-w-[188px]"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#E0F2FE] border border-[#BFDBFE]/80 text-[#2563EB] flex items-center justify-center flex-shrink-0">
            <BadgeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={current.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
              className="text-[11px] sm:text-[13px] font-bold text-[#142B4A] leading-tight pr-1 block"
            >
              {current.badge}
              <span className="block text-[10px] sm:text-[11px] font-semibold text-[#64748B]">
                Featured Case Study
              </span>
            </motion.span>
          </AnimatePresence>
        </Link>

        {/* Subtle Curved Directional Arrow pointing toward screen */}
        <svg
          aria-hidden="true"
          viewBox="0 0 44 40"
          fill="none"
          className="w-7 h-6 sm:w-10 sm:h-9 text-[#142B4A]/70 translate-y-2.5 sm:translate-y-4 flex-shrink-0"
        >
          <path
            d="M4 8C19 7 30 15 36 31"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M29 27.5L36.5 32.5L40.5 24"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Fixed 3D Silver Laptop Mockup with Subtle Floating + Mouse Parallax */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mt-8 sm:mt-10 px-1 sm:px-5"
      >
        <motion.div
          animate={
            !prefersReduced && isFinePointer
              ? { y: [0, -3.5, 0] }
              : { y: 0 }
          }
          transition={
            !prefersReduced && isFinePointer
              ? { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
              : undefined
          }
        >
          <motion.div
            style={
              isFinePointer && !prefersReduced
                ? { rotateX: springTiltX, rotateY: springTiltY, transformPerspective: 1600 }
                : undefined
            }
          >
            {/* Unified Angled 3D Silver Laptop Hardware Assembly */}
            <div
              className="relative mx-auto w-[96%] sm:w-[95%] [transform:perspective(1600px)_rotateY(-4deg)] lg:[transform:perspective(1600px)_rotateY(-7deg)]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Angled Display Lid + Machined Silver Bezel */}
              <div
                className="relative mx-auto w-[93%] origin-bottom [transform:rotateX(2deg)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Outer Brushed Silver Aluminum Lid Shell */}
                <div className="p-[2.5px] sm:p-[3px] pr-[4px] sm:pr-[5px] rounded-t-[16px] sm:rounded-t-[20px] rounded-b-[4px] bg-gradient-to-br from-[#FFFFFF] via-[#CBD5E1] to-[#94A3B8] shadow-[0_24px_50px_-14px_rgba(15,23,42,0.34),0_8px_20px_-8px_rgba(37,99,235,0.18)]">
                  {/* Dark Anodized Inner Bezel */}
                  <div className="relative rounded-t-[14px] sm:rounded-t-[17px] rounded-b-[3px] bg-[#0A0F1A] pt-[10px] sm:pt-[13px] px-[8px] sm:px-[11px] pb-[10px] sm:pb-[13px] ring-1 ring-white/10">
                    {/* Webcam Dot */}
                    <div
                      aria-hidden="true"
                      className="absolute top-[4px] sm:top-[5px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#1E293B] flex items-center justify-center ring-1 ring-slate-700/70"
                    >
                      <span className="w-[2px] h-[2px] rounded-full bg-[#38BDF8]/70" />
                    </div>

                    {/* Interactive Full-Bleed Screen Viewport */}
                    <Link
                      to={`/projects/${current.slug}`}
                      aria-label={`Inspect ${current.name} — ${current.subtitle}`}
                      className="relative block rounded-[4px] overflow-hidden bg-[#0F172A] aspect-[16/9] shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.img
                          key={current.slug}
                          src={current.screen}
                          alt={`${current.name} — ${current.subtitle}`}
                          width={1440}
                          height={810}
                          decoding="async"
                          fetchPriority="high"
                          initial={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, x: direction > 0 ? 18 : -18 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, x: direction > 0 ? -18 : 18 }
                          }
                          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                          className="w-full h-full object-cover object-top block"
                        />
                      </AnimatePresence>

                      {/* Subtle Studio Glass Specular Reflection */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.12]"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Machined Silver Aluminum Lower Chassis / Base Deck */}
              <div className="relative z-30 w-full -mt-[2px]">
                {/* Dark Hinge Recess Bar */}
                <div
                  aria-hidden="true"
                  className="mx-auto w-[72%] h-[3px] bg-gradient-to-b from-[#0F172A] to-[#334155] rounded-b-sm"
                />

                {/* Tapered Metallic Aluminum Deck */}
                <div className="relative h-[12px] sm:h-[15px] rounded-t-[4px] rounded-b-[14px] bg-gradient-to-b from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8] border-t border-white/95 shadow-[0_14px_28px_-6px_rgba(15,23,42,0.32)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="mx-auto w-14 sm:w-20 h-[4px] sm:h-[5px] rounded-b-full bg-gradient-to-b from-[#64748B]/45 to-[#E2E8F0] border-x border-b border-slate-400/30"
                  />
                </div>

                {/* Subtle Underside Rubber Foot Hints */}
                <div
                  aria-hidden="true"
                  className="flex justify-between px-8 sm:px-12"
                >
                  <span className="w-7 sm:w-9 h-[2.5px] rounded-b-full bg-slate-600/50" />
                  <span className="w-7 sm:w-9 h-[2.5px] rounded-b-full bg-slate-600/50" />
                </div>
              </div>

              {/* Natural Ground Contact Shadow */}
              <div
                aria-hidden="true"
                className="mx-auto w-[92%] h-5 -mt-1 bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.24)_0%,rgba(37,99,235,0.10)_42%,transparent_74%)] blur-[4px]"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Interactive Showcase Bar: Active Project Details + Touch-Friendly Switcher */}
      <div className="relative z-30 mt-3 mx-auto max-w-full sm:max-w-[92%] bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.10)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
        <div className="min-w-0 flex items-center justify-between sm:justify-start gap-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.24 }}
              className="min-w-0"
            >
              <Link
                to={`/projects/${current.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#142B4A] hover:text-[#2563EB] transition-colors truncate"
              >
                <span>{current.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#2563EB] flex-shrink-0" />
              </Link>
              <div className="text-xs text-[#64748B] truncate">
                {current.subtitle}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Pagination Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <div
            className="flex items-center gap-1.5"
            role="tablist"
            aria-label="Featured portfolio showcases"
          >
            {SHOWCASE_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${item.name} — ${item.subtitle}`}
                  onClick={() => handleSelect(idx)}
                  className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-full cursor-pointer"
                >
                  <span
                    className={`relative block h-2 rounded-full overflow-hidden transition-all duration-300 ${
                      isActive ? 'w-7 bg-[#CBD5E1]' : 'w-2 bg-slate-300 hover:bg-[#60A5FA]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        key={`prog-${activeIndex}-${isPaused ? 'p' : 'r'}`}
                        initial={{ scaleX: isPaused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          isPaused
                            ? { duration: 0.15 }
                            : { duration: ROTATION_MS / 1000, ease: 'linear' }
                        }
                        style={{ transformOrigin: 'left' }}
                        className="absolute inset-0 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 pl-1 border-l border-slate-200">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous featured project"
              className="w-7 h-7 rounded-lg border border-slate-200 bg-white text-[#142B4A] hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next featured project"
              className="w-7 h-7 rounded-lg border border-slate-200 bg-white text-[#142B4A] hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
