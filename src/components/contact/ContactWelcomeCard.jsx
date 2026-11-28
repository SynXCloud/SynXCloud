import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const GREETING_MESSAGES = [
  'Namaste! Welcome to SynXcloud Consultancy Services.',
  'Tell us about your website, app, or automation idea.',
  'Direct founder-led technical consultation within 1 business day.'
];

export default function ContactWelcomeCard({
  selectedService,
  selectedPackage,
  statusBadge = 'Client Consultation Desk',
  badgeLabel = 'Namaste',
  imageSrc = '/contact-welcome-host.png',
  imageAlt = 'Friendly SynXcloud Consultancy Services client coordinator welcoming visitors with a Namaste greeting',
  greetings = GREETING_MESSAGES,
  customGreeting,
  footerText = 'Global Remote Delivery · IST Desk',
  ctaHref = '#enquiry-form',
  ctaLabel = 'Fill brief'
}) {
  const shouldReduceMotion = useReducedMotion();
  const [msgIndex, setMsgIndex] = useState(0);
  const [bowCount, setBowCount] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % greetings.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [greetings.length]);

  const contextGreeting = customGreeting
    ? customGreeting
    : selectedPackage
      ? `Namaste! Ready to discuss your ${selectedPackage} package.`
      : selectedService
        ? `Namaste! Let's scope your ${selectedService.replace(/-/g, ' ')} project.`
        : greetings[msgIndex];

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => setBowCount((c) => c + 1)}
      className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white shadow-sm cursor-pointer group"
      title="SynXcloud Consultancy Services Client Concierge"
    >
      {/* Top Status & Greeting Pill */}
      <div className="relative z-10 px-5 pt-5 pb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 px-3 py-1 text-[11px] font-semibold text-[#142B4A] shadow-xs">
          <span className="relative flex h-2 w-2">
            {!shouldReduceMotion && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          {statusBadge}
        </span>

        <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB]/10 text-[#2563EB] px-2.5 py-1 text-[11px] font-bold">
          <Sparkles className="w-3 h-3" />
          <span>{badgeLabel}</span>
        </span>
      </div>

      {/* Realistic Animated Portrait Stage */}
      <div className="relative mx-auto px-4 pt-1 flex justify-center items-end overflow-hidden h-[245px] sm:h-[260px]">
        {/* Ambient Studio Pulse Rings */}
        <motion.div
          aria-hidden="true"
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [0.96, 1.05, 0.96], opacity: [0.45, 0.7, 0.45] }
          }
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-4 w-56 h-56 rounded-full bg-gradient-to-tr from-[#2563EB]/14 via-[#60A5FA]/15 to-transparent blur-[1px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-6 w-44 h-44 rounded-full border border-[#2563EB]/15"
        />

        {/* Animated Namaste Welcome Subject */}
        <motion.div
          key={bowCount}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0.85, y: 14, scale: 0.97, rotate: 0 }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  y: [0, -4, 0],
                  scale: [1, 1.016, 1],
                  rotate: [0, 0.65, -0.35, 0]
                }
          }
          transition={{
            opacity: { duration: 0.4 },
            y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' }
          }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -3 }}
          style={{ transformOrigin: 'bottom center' }}
          className="relative z-10 h-full flex items-end justify-center"
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(20,43,74,0.14)] select-none"
          />
        </motion.div>

        {/* Bottom Feather Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent z-20"
        />
      </div>

      {/* Live Speech Bubble Footer */}
      <div className="relative z-20 bg-white border-t border-slate-100 px-5 py-4 space-y-2.5">
        <div className="min-h-[40px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={contextGreeting}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-sm font-semibold text-[#142B4A] leading-snug"
            >
              &ldquo;{contextGreeting}&rdquo;
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>{footerText}</span>
          </span>
          <a
            href={ctaHref}
            onClick={(e) => e.stopPropagation()}
            className="text-[11px] font-semibold text-[#2563EB] hover:underline"
          >
            {ctaLabel} &rarr;
          </a>
        </div>
      </div>
    </motion.div>
  );
}
