import { motion, useReducedMotion } from 'framer-motion';
import { brandConfig } from '../../data/siteContent';
import { WhatsAppIcon } from './SocialIcons';

export default function WhatsAppFloatButton() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.a
      href={brandConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat directly with SynXcloud Consultancy Services on WhatsApp"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white ring-2 ring-white shadow-[0_10px_28px_-4px_rgba(37,211,102,0.58)] hover:shadow-[0_14px_34px_-4px_rgba(22,163,74,0.7)] hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142B4A] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon size={26} className="w-6 h-6 sm:w-7 sm:h-7 transition-transform duration-200 group-hover:scale-105" />

      {/* Subtle hover-only label */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#142B4A] px-3 py-1.5 text-xs font-semibold text-white shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
      >
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
