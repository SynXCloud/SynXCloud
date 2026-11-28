import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema
} from '../utils/seoSchemas';
import ServiceIcon from '../components/common/ServiceIcon';
import FAQSection from '../components/common/FAQSection';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import { industriesData, industriesHubFaqs } from '../data/industriesData';

function IndustryShowcaseCard({ industry, isDuplicate = false, isMobileSlide = false }) {
  const imageBlock = (
    <Link
      to={`/industries/${industry.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="block aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100"
    >
      <img
        src={industry.heroImage}
        alt={industry.heroImageAlt}
        loading={isMobileSlide ? 'eager' : 'lazy'}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </Link>
  );

  return (
    <article className="h-full group rounded-2xl border border-slate-200/90 hover:border-[#2563EB] bg-white overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div>
        {isMobileSlide ? imageBlock : <Reveal variant="clip">{imageBlock}</Reveal>}

        <div className={isMobileSlide ? 'p-5' : 'p-6 sm:p-7'}>
          <div className="flex items-center justify-between gap-3 mb-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <ServiceIcon name={industry.iconName} className="w-4 h-4" />
              <span>{industry.name}</span>
            </div>
          </div>

          <h2 className="font-display text-lg sm:text-2xl font-bold text-[#142B4A] mb-2">
            <Link
              to={`/industries/${industry.slug}`}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-[#2563EB] transition-colors"
            >
              {industry.headline}
            </Link>
          </h2>

          <p className={`text-sm text-[#64748B] leading-relaxed mb-4 ${isMobileSlide ? 'line-clamp-3' : 'mb-5'}`}>
            {industry.summary}
          </p>

          <div className="space-y-2 border-t border-slate-100 pt-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              Key Solution Modules
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(isMobileSlide ? industry.solutions.slice(0, 2) : industry.solutions).map((sol) => (
                <span
                  key={sol.title}
                  className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md bg-[#F6F8FB] text-[#182438] border border-slate-200/80"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#2563EB] flex-shrink-0" />
                  <span className="truncate max-w-[180px]">{sol.title}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-7 py-3.5 sm:py-4 bg-[#F6F8FB]/70 border-t border-slate-100 flex items-center justify-between">
        <Link
          to={`/industries/${industry.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
        >
          <span>Explore {industry.name}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to={`/contact?service=${industry.relatedServices?.[0] || 'custom-software-development'}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="text-xs font-semibold text-[#64748B] hover:text-[#142B4A]"
        >
          Request Quote
        </Link>
      </div>
    </article>
  );
}

export default function IndustriesPage() {
  const industriesSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' }
    ]),
    buildItemListSchema(
      'Industries Served by SynXcloud Consultancy Services',
      industriesData.map((ind) => ({ name: ind.name, path: `/industries/${ind.slug}` }))
    ),
    buildFaqSchema(industriesHubFaqs)
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Industries We Serve"
        description="Explore how SynXcloud Consultancy Services delivers web platforms, custom software, and automation across healthcare, education, retail, hospitality, real estate, logistics, financial services, and startups."
        canonicalPath="/industries"
        keywords="healthcare software, retail ecommerce platforms, edtech development, logistics software, real estate web platforms, startup MVP development"
        schema={industriesSchema}
      />

      {/* Two-Column Industries Hero */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Industries We Serve
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.13]">
                Practical software tailored to how your sector works
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
                Different industries bring distinct customer expectations, operational workflows, and usability requirements. Explore how we help teams across eight core sectors eliminate manual bottlenecks and build trustworthy digital platforms.
              </p>
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center">
                  <span>Discuss Your Industry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/projects" className="btn-secondary w-full sm:w-auto justify-center">
                  <span>View Showcase Builds</span>
                </Link>
              </div>
            </Reveal>

            {/* Right Quick-Navigation Industry Directory Card */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0B1830] text-white p-5 sm:p-6 shadow-md border border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>8 Core Sectors</span>
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300">
                    Tailored Architectures
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  Jump straight into any sector blueprint to view workflows, recommended technical stack, and example builds:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {industriesData.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries/${ind.slug}`}
                      className="flex items-center gap-2 rounded-lg bg-white/[0.06] border border-white/10 px-3 py-2 text-xs font-semibold text-slate-100 hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
                    >
                      <ServiceIcon name={ind.iconName} className="w-3.5 h-3.5 text-[#60A5FA] flex-shrink-0" />
                      <span className="truncate">{ind.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industry Showcase: Mobile Auto-Moving Strip & Desktop Grid */}
      <section className="py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MobileAutoCarousel
            items={industriesData}
            keyExtractor={(ind) => ind.slug}
            itemWidthClass="w-[292px]"
            ariaLabel="Industries showcase carousel"
            speed={48}
            showControls
            hintText="Swipe or tap any sector"
            renderItem={(ind, _idx, isDup) => (
              <IndustryShowcaseCard industry={ind} isDuplicate={isDup} isMobileSlide />
            )}
          />

          <div className="hidden md:grid md:grid-cols-2 gap-7">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.slug} delay={idx * 0.04}>
                <IndustryShowcaseCard industry={industry} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        eyebrow="Industry Delivery FAQ"
        title="Questions About Customizing Software for Your Sector"
        subtitle="How SynXcloud Consultancy Services tailors portals, booking flows, integrations, and security rules to match industry needs."
        items={industriesHubFaqs}
        imageSrc="/service-tech-faq-illustration.jpg"
        imageAlt="Illustration of an engineer designing sector-tailored software workflows"
      />

      <section className="bg-[#142B4A] text-white py-14">
        <Reveal>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
                Operating in a specialized industry?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Tell us about your workflows and we will outline a tailored digital approach.
              </p>
            </div>
            <Link to="/contact" className="btn-accent w-full sm:w-auto justify-center flex-shrink-0">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
