import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Globe2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema
} from '../utils/seoSchemas';
import FAQSection from '../components/common/FAQSection';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import { globalOverviewData, locationsData } from '../data/locationsData';
import { industriesData } from '../data/industriesData';
import { globalDeliveryFaqs } from '../data/siteContent';

export default function GlobalPage() {
  const globalSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Global Delivery Model', path: '/global' }
    ]),
    buildItemListSchema(
      'Global Markets Served Remotely by SynXcloud Consultancy Services',
      locationsData.map((loc) => ({ name: loc.country, path: `/locations/${loc.slug}` }))
    ),
    buildFaqSchema(globalDeliveryFaqs)
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title={globalOverviewData.seoTitle}
        description={globalOverviewData.metaDescription}
        canonicalPath="/global"
        keywords="offshore software consultancy India, remote engineering partner USA UK Canada Australia UAE, global software development"
        schema={globalSchema}
      />

      {/* Hero */}
      <section className="bg-[#0B1830] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                <Globe2 className="w-4 h-4" />
                <span>Remote Global Partnerships &middot; Based in West Bengal, India</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.13]">
                {globalOverviewData.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {globalOverviewData.subtitle}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
                <Link to="/contact" className="btn-accent w-full sm:w-auto justify-center">
                  <span>Discuss an International Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-3 rounded-lg border border-white/25 text-white hover:bg-white/10 font-semibold text-sm transition-colors"
                >
                  <span>Explore Our Work</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Collaboration Pillars */}
      <section className="py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                How Remote Delivery Works
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                Structured collaboration across time zones
              </h2>
            </div>
          </Reveal>

          <MobileAutoCarousel
            items={globalOverviewData.pillars}
            keyExtractor={(p) => p.title}
            itemWidthClass="w-[270px]"
            ariaLabel="Remote delivery pillars carousel"
            speed={46}
            renderItem={(pillar) => (
              <div className="h-full p-5 rounded-xl border border-slate-200 hover:border-[#2563EB] bg-white shadow-sm transition-colors">
                <h3 className="font-display text-lg font-bold text-[#142B4A] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed line-clamp-4">
                  {pillar.desc}
                </p>
              </div>
            )}
          />

          <div className="hidden md:grid md:grid-cols-2 gap-6">
            {globalOverviewData.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <div className="h-full p-7 rounded-xl border border-slate-200 hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 bg-white transition-all duration-200">
                  <h3 className="font-display text-xl font-bold text-[#142B4A] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Client Onboarding & Engagement Models */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          <div>
            <Reveal>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] mb-6 sm:mb-8">
                International Client Onboarding
              </h2>
            </Reveal>

            <MobileAutoCarousel
              items={globalOverviewData.onboardingSteps}
              keyExtractor={(s) => s.step}
              itemWidthClass="w-[250px]"
              ariaLabel="Onboarding steps carousel"
              speed={44}
              renderItem={(s) => (
                <div className="h-full p-5 rounded-xl bg-white border border-slate-200 border-t-2 border-t-[#2563EB]">
                  <span className="text-xs font-bold text-[#2563EB]">Step {s.step}</span>
                  <h3 className="font-display text-base font-bold text-[#142B4A] mt-1 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed line-clamp-3">{s.desc}</p>
                </div>
              )}
            />

            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {globalOverviewData.onboardingSteps.map((s, idx) => (
                <Reveal key={s.step} delay={idx * 0.05}>
                  <div className="h-full border-t-2 border-[#2563EB] pt-4 hover:translate-y-[-2px] transition-transform">
                    <span className="text-xs font-bold text-[#2563EB]">Step {s.step}</span>
                    <h3 className="font-display text-lg font-bold text-[#142B4A] mt-1 mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{s.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] mb-6 sm:mb-8">
                Flexible Engagement Models
              </h2>
            </Reveal>

            <MobileAutoCarousel
              items={globalOverviewData.engagementModels}
              keyExtractor={(m) => m.title}
              itemWidthClass="w-[270px]"
              ariaLabel="Engagement models carousel"
              speed={46}
              renderItem={(model) => (
                <div className="h-full bg-white border border-slate-200 hover:border-[#2563EB] rounded-xl p-5 shadow-sm transition-colors">
                  <h3 className="font-display text-base font-bold text-[#142B4A] mb-1.5">
                    {model.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#2563EB] mb-2.5">{model.bestFor}</p>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed line-clamp-4">{model.details}</p>
                </div>
              )}
            />

            <div className="hidden md:grid md:grid-cols-3 gap-6">
              {globalOverviewData.engagementModels.map((model, idx) => (
                <Reveal key={model.title} delay={idx * 0.05}>
                  <div className="h-full bg-white border border-slate-200 hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 rounded-xl p-6 transition-all duration-200">
                    <h3 className="font-display text-lg font-bold text-[#142B4A] mb-2">
                      {model.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#2563EB] mb-3">{model.bestFor}</p>
                    <p className="text-sm text-[#64748B] leading-relaxed">{model.details}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Markets Directory */}
      <section className="py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Markets Served Remotely
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                Regional guides &amp; time-zone alignment
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-2">
                SynXcloud Consultancy Services operates from West Bengal, India and partners remotely with clients across these markets—with no local physical branch claims.
              </p>
            </div>
          </Reveal>

          <MobileAutoCarousel
            items={locationsData}
            keyExtractor={(l) => l.slug}
            itemWidthClass="w-[270px]"
            ariaLabel="Regional markets directory carousel"
            speed={46}
            showControls
            hintText="Swipe or tap any market guide"
            renderItem={(loc, _idx, isDup) => (
              <Link
                to={`/locations/${loc.slug}`}
                tabIndex={isDup ? -1 : undefined}
                className="h-full p-5 rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] transition-colors flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="text-xs font-semibold text-[#2563EB]">{loc.regionLabel}</span>
                  <h3 className="font-display text-lg font-bold text-[#142B4A] mt-1 mb-2">
                    {loc.country}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed line-clamp-3 mb-4">
                    {loc.timezoneDetails}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#142B4A] inline-flex items-center gap-1">
                  Read regional guide <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )}
          />

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locationsData.map((loc, idx) => (
              <Reveal key={loc.slug} delay={idx * 0.04}>
                <Link
                  to={`/locations/${loc.slug}`}
                  className="group h-full p-6 rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold text-[#2563EB]">{loc.regionLabel}</span>
                    <h3 className="font-display text-xl font-bold text-[#142B4A] group-hover:text-[#2563EB] mt-1 mb-2 transition-colors">
                      {loc.country}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed line-clamp-3 mb-4">
                      {loc.timezoneDetails}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#142B4A] inline-flex items-center gap-1">
                    Read regional guide <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="text-sm text-[#64748B] mt-7 sm:mt-8">
            We also support remote engagements across <strong>Singapore</strong>, <strong>Germany</strong>, and additional European and Asia-Pacific regions.
          </p>
        </div>
      </section>

      <FAQSection
        eyebrow="Global Collaboration FAQ"
        title="Questions from International Partners"
        subtitle="How our engineering team in West Bengal collaborates smoothly across global time zones, sprint workflows, and contracts."
        items={globalDeliveryFaqs}
        imageSrc="/service-ai-cloud-faq-illustration.jpg"
        imageAlt="Illustration of a global systems architect coordinating cloud and workflow delivery"
        ctaTitle="Planning an international engagement?"
        ctaSubtitle="Book a discovery call suited to your local time zone."
        ctaLabel="Schedule Consultation"
        ctaTo="/contact"
      />

      {/* Industries strip */}
      <section className="bg-[#F6F8FB] py-12 sm:py-14">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
                Industries supported globally
              </h2>
              <div className="flex flex-wrap gap-2">
                {industriesData.map((ind) => (
                  <Link
                    key={ind.slug}
                    to={`/industries/${ind.slug}`}
                    className="text-xs font-medium px-3 py-1.5 rounded-md bg-white border border-slate-200 text-[#182438] hover:border-[#2563EB] transition-colors"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center flex-shrink-0">
              <span>Start a Global Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
