import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Reusable mobile-only (< 768px) continuous horizontal carousel.
 * Supports right-to-left ('rtl') or left-to-right ('ltr') motion and pauses
 * cleanly when off-screen, hovered, or touched.
 */
export default function MobileAutoCarousel({
  items,
  keyExtractor,
  renderItem,
  itemWidthClass = 'w-[280px]',
  ariaLabel = 'Interactive horizontal showcase',
  speed = 48,
  direction = 'rtl',
  showControls = false,
  hintText = 'Swipe or tap to explore',
  variant = 'light'
}) {
  const trackRef = useRef(null);
  const scrollPosRef = useRef(0);
  const ltrInitRef = useRef(false);
  const resumeTimerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    ltrInitRef.current = false;
  }, [direction, items.length]);

  useEffect(() => {
    if (isPaused || isInteracting || !isVisible) return;

    let rafId = null;
    let lastTime = null;

    const elInit = trackRef.current;
    if (elInit) {
      scrollPosRef.current = elInit.scrollLeft;
    }

    const step = (now) => {
      const el = trackRef.current;
      if (!el) return;

      if (window.innerWidth < 768 && el.scrollWidth > el.clientWidth) {
        const halfWidth = el.scrollWidth / 2;

        if (direction === 'ltr' && !ltrInitRef.current) {
          scrollPosRef.current = el.scrollLeft > 1 ? el.scrollLeft : halfWidth;
          el.scrollLeft = scrollPosRef.current;
          ltrInitRef.current = true;
        }

        if (lastTime !== null) {
          const dt = Math.min((now - lastTime) / 1000, 0.05);
          if (direction === 'ltr') {
            scrollPosRef.current -= speed * dt;
            if (scrollPosRef.current <= 0) {
              scrollPosRef.current += halfWidth;
            }
          } else {
            scrollPosRef.current += speed * dt;
            if (scrollPosRef.current >= halfWidth) {
              scrollPosRef.current -= halfWidth;
            }
          }
          el.scrollLeft = scrollPosRef.current;
        }
        lastTime = now;
      } else {
        lastTime = null;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isPaused, isInteracting, isVisible, speed, direction]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleInteractionStart = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsInteracting(true);
  };

  const handleInteractionEnd = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 2000);
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') {
      handleInteractionStart();
    }
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse') {
      handleInteractionEnd();
    }
  };

  const isDark = variant === 'dark';

  return (
    <div className="md:hidden">
      <div
        ref={trackRef}
        onTouchStart={handleInteractionStart}
        onTouchEnd={handleInteractionEnd}
        onTouchCancel={handleInteractionEnd}
        onPointerDown={handleInteractionStart}
        onPointerUp={handleInteractionEnd}
        onPointerCancel={handleInteractionEnd}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="no-scrollbar flex gap-4 overflow-x-auto overscroll-x-contain -mx-4 px-4 py-1 touch-auto"
        aria-label={ariaLabel}
      >
        {items.map((item, idx) => (
          <div key={keyExtractor(item, idx)} className={`${itemWidthClass} flex-shrink-0`}>
            {renderItem(item, idx, false)}
          </div>
        ))}
        {items.map((item, idx) => (
          <div
            key={`${keyExtractor(item, idx)}-loop`}
            aria-hidden="true"
            className={`${itemWidthClass} flex-shrink-0`}
          >
            {renderItem(item, idx, true)}
          </div>
        ))}
      </div>

      {showControls && (
        <div className="mt-3.5 flex items-center justify-between gap-3">
          <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-[#64748B]'}`}>
            {hintText}
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? `Resume ${ariaLabel}` : `Pause ${ariaLabel}`}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
              isDark
                ? 'border-white/20 bg-white/5 text-white hover:border-[#60A5FA]'
                : 'border-slate-200 bg-white text-[#142B4A] hover:border-[#2563EB]'
            }`}
          >
            {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
