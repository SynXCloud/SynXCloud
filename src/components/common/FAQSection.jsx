import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FAQAccordion from './FAQAccordion';
import Reveal from './Reveal';

/**
 * Reusable two-column illustrated FAQ section matching the Homepage FAQ layout.
 */
export default function FAQSection({
  id,
  eyebrow = 'Frequently Asked Questions',
  title = 'Frequently Asked Questions',
  subtitle = 'Clear answers on how we scope, communicate, build, and support websites and custom software for global clients.',
  items = [],
  accordionKey,
  imageSrc = '/faq-illustration.jpg',
  imageAlt = 'Illustration of a SynXcloud Consultancy Services specialist reviewing frequently asked questions',
  ctaTitle = 'Still have a specific question?',
  ctaSubtitle = 'Speak directly with our team about your project.',
  ctaLabel = 'Ask Our Team',
  ctaTo = '/contact',
  sectionClassName = 'bg-white py-16 sm:py-22'
}) {
  if (!items.length) return null;

  return (
    <section id={id} className={sectionClassName}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-sm sm:text-base text-[#64748B] mt-3 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="group rounded-2xl bg-[#F6F8FB] border border-slate-200/80 hover:border-[#2563EB]/40 p-6 sm:p-8 space-y-6 transition-all duration-200 hover:shadow-md">
              <img
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                className="w-full max-w-sm mx-auto h-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.02]"
              />

              <div className="pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-display text-sm font-bold text-[#142B4A]">
                    {ctaTitle}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {ctaSubtitle}
                  </div>
                </div>
                <Link
                  to={ctaTo}
                  className="btn-primary text-xs px-4 py-2.5 flex-shrink-0 justify-center"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <FAQAccordion key={accordionKey} items={items} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
