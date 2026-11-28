import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'fadeUp'
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    variant === 'clip'
      ? { opacity: 0, clipPath: 'inset(7% 0% 0% 0%)', y: 10 }
      : { opacity: 0, y: 14 };

  const animateIn =
    variant === 'clip'
      ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', y: 0 }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animateIn}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
