import { memo, useEffect, useRef, useState } from 'react';

/**
 * Smooth easeOutQuart curve: decelerates naturally as counters approach their final value.
 */
function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

const CountUp = memo(function CountUp({
  target,
  suffix = '',
  start = false,
  duration = 1800,
  className = ''
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    if (!start || hasCompletedRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let frameId = null;
    let startTime = null;

    const tick = (now) => {
      if (prefersReduced) {
        setDisplayValue(target);
        hasCompletedRef.current = true;
        return;
      }

      if (startTime === null) {
        startTime = now;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const nextValue =
        progress >= 1 ? target : Math.min(target, Math.floor(eased * target));

      setDisplayValue((prev) => (nextValue > prev ? nextValue : prev));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
        hasCompletedRef.current = true;
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [start, target, duration]);

  return (
    <span
      className={`inline-flex items-baseline tabular-nums ${className}`}
      aria-label={`${target}${suffix}`}
    >
      <span aria-hidden="true">{displayValue}</span>
      {suffix ? <span aria-hidden="true">{suffix}</span> : null}
    </span>
  );
});

export default CountUp;
