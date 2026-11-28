import { useEffect, useRef, useState } from 'react';

/**
 * Observes an element with IntersectionObserver and returns true once it enters the viewport.
 * Disconnects immediately after first intersection so animations do not restart on re-scroll.
 */
export function useInViewOnce(options = {}) {
  const { threshold = 0.35, rootMargin = '0px' } = options;
  const elementRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = elementRef.current;
    if (!node || hasEntered) return;

    if (typeof IntersectionObserver === 'undefined') {
      const frame = requestAnimationFrame(() => setHasEntered(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [hasEntered, threshold, rootMargin]);

  return [elementRef, hasEntered];
}
