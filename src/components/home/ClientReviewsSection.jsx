import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal';
import { GoogleIcon } from '../common/SocialIcons';
import { brandConfig } from '../../data/siteContent';
import { clientReviewsData, reviewsConfig } from '../../data/reviewsData';

const REVIEW_INTERVAL_MS = 6000;

export default function ClientReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || clientReviewsData.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % clientReviewsData.length);
    }, REVIEW_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + clientReviewsData.length) % clientReviewsData.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % clientReviewsData.length);
  };

  const activeReview = clientReviewsData[activeIndex];

  return (
    <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              Client Reviews &amp; Feedback
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight">
              What clients value about partnering with us
            </h2>
            {reviewsConfig.isSamplePlaceholder && (
              <p className="text-xs text-[#64748B] mt-2">
                {reviewsConfig.sectionNote}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={brandConfig.socials.googleReview}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-xs text-xs font-semibold text-[#142B4A] transition-all group"
            >
              <GoogleIcon size={16} />
              <span>Review us on Google</span>
              <span className="text-amber-500 font-bold">★★★★★</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-[#142B4A] hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-[#142B4A] hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          </div>
        </Reveal>

        {/* Main Interactive Review Slider */}
        <Reveal delay={0.08}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="bg-white border border-slate-200 hover:border-[#2563EB]/40 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-sm relative overflow-hidden transition-colors duration-200"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-amber-500" aria-label={`${activeReview.rating} out of 5 stars`}>
                    {Array.from({ length: activeReview.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE]/80 text-[#2563EB]">
                    {activeReview.serviceUsed}
                  </span>
                </div>

                <Quote className="w-8 h-8 sm:w-9 sm:h-9 text-[#2563EB]/25" aria-hidden="true" />

                <blockquote className="font-display text-lg sm:text-2xl lg:text-[1.6rem] font-bold text-[#142B4A] leading-snug max-w-4xl">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-base sm:text-lg font-bold text-[#142B4A]">
                      {activeReview.reviewerLabel}
                    </div>
                    <div className="text-xs sm:text-sm text-[#64748B] mt-0.5">
                      {activeReview.companyLabel}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4">
                    {/* Dot / Progress Indicators */}
                    <div className="flex items-center gap-2">
                      {clientReviewsData.map((rev, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={rev.id}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`View review ${idx + 1}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              isActive ? 'w-7 bg-[#2563EB]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Start your project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {!isPaused && (
              <motion.span
                key={`rev-progress-${activeIndex}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: REVIEW_INTERVAL_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
                className="absolute bottom-0 left-0 right-0 h-1 bg-[#2563EB]"
              />
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
