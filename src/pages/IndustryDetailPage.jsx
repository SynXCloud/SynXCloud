import { useParams, Link } from 'react-router-dom';
import { ArrowRight, AlertCircle, CheckCircle2, ArrowUpRight, Layers } from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  buildBreadcrumbSchema,
  buildFaqSchema
} from '../utils/seoSchemas';
import ServiceIcon from '../components/common/ServiceIcon';
import FAQSection from '../components/common/FAQSection';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import IndustrySolutionWorkbench from '../components/industries/IndustrySolutionWorkbench';
import NotFoundPage from './NotFoundPage';
import { industriesData } from '../data/industriesData';
import { servicesData } from '../data/servicesData';
import { projectsData } from '../data/projectsData';

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = industriesData.find((i) => i.slug === slug);

  if (!industry) {
    return <NotFoundPage />;
  }

  const matchingServices = industry.relatedServices
    .map((sSlug) => servicesData.find((s) => s.slug === sSlug))
    .filter(Boolean);
  const matchingProject = projectsData.find((p) => p.slug === industry.relatedProjectSlug);

  const schema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Industries', path: '/industries' },
      { name: industry.name, path: `/industries/${industry.slug}` }
    ]),
    ...(industry.faqs ? [buildFaqSchema(industry.faqs)] : [])
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title={industry.seoTitle}
        description={industry.metaDescription}
        canonicalPath={`/industries/${industry.slug}`}
        ogImage={industry.heroImage}
        keywords={`${industry.name} software development, ${industry.headline}, SynXcloud Consultancy Services`}
        schema={schema}
      />

      {/* Two-Column Sector Hero with Visual Showcase */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-[#64748B] mb-6 flex items-center gap-2"
          >
            <Link to="/" className="hover:text-[#142B4A]">
              Home
            </Link>
            <span>/</span>
            <Link to="/industries" className="hover:text-[#142B4A]">
              Industries
            </Link>
            <span>/</span>
            <span className="text-[#142B4A] font-semibold">{industry.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                <ServiceIcon name={industry.iconName} className="w-4 h-4" />
                <span>{industry.name} Solutions</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.13]">
                {industry.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                {industry.summary}
              </p>

              {industry.sectorHighlights && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {industry.sectorHighlights.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200/90 px-3 py-1.5 text-xs font-semibold text-[#142B4A]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={`/contact?service=${industry.relatedServices?.[0] || 'custom-software-development'}`}
                  className="btn-primary"
                >
                  <span>Discuss Your {industry.name} Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#sector-workbench" className="btn-secondary">
                  <span>Explore Solution Modules</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm">
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={industry.heroImage}
                    alt={industry.heroImageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-4 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#142B4A]">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{industry.name} Digital Architecture</span>
                  </span>
                  {matchingProject && (
                    <Link
                      to={`/projects/${matchingProject.slug}`}
                      className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                    >
                      <span>See {matchingProject.title} build</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Challenges Grid */}
      <section className="py-14 sm:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              Sector Bottlenecks We Solve
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
              Common challenges facing {industry.name.toLowerCase()} teams
            </h2>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              industry.challenges.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-5`}
          >
            {industry.challenges.map((ch, idx) => (
              <div
                key={ch}
                className="rounded-xl bg-[#F6F8FB] border border-slate-200/90 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2563EB]">0{idx + 1}</span>
                  <AlertCircle className="w-4 h-4 text-[#2563EB]" />
                </div>
                <p className="text-sm text-[#182438] font-medium leading-relaxed">{ch}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Sector Solution Workbench */}
      <section id="sector-workbench" className="py-16 sm:py-20 bg-[#F6F8FB] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              Interactive Solution Blueprint
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#142B4A]">
              How technology supports {industry.name.toLowerCase()} operations
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Select a module below to inspect its exact deliverables and recommended technical stack.
            </p>
          </div>

          <IndustrySolutionWorkbench key={industry.slug} industry={industry} />
        </div>
      </section>

      {/* Relevant Services & Matching Showcase Build */}
      <section className="py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-6">
                Relevant Services for {industry.name}
              </h2>
            </Reveal>

            {matchingServices.length > 1 && (
              <MobileAutoCarousel
                key={industry.slug}
                items={matchingServices}
                keyExtractor={(svc) => svc.slug}
                ariaLabel={`Relevant services for ${industry.name}`}
                itemWidthClass="w-[270px]"
                renderItem={(svc, _idx, isDup) => (
                  <RelevantServiceCard svc={svc} tabIndex={isDup ? -1 : undefined} />
                )}
              />
            )}

            <div className={matchingServices.length > 1 ? 'hidden md:grid md:grid-cols-3 gap-4' : 'grid grid-cols-1 sm:grid-cols-3 gap-4'}>
              {matchingServices.map((svc, idx) => (
                <Reveal key={svc.slug} delay={idx * 75} className="h-full">
                  <RelevantServiceCard svc={svc} />
                </Reveal>
              ))}
            </div>
          </div>

          {matchingProject && (
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-6">
                  Related Showcase Build
                </h2>
              </Reveal>
              <Reveal variant="clip" delay={90}>
                <Link
                  to={`/projects/${matchingProject.slug}`}
                  className="group block rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:border-[#2563EB] hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <div className="aspect-[16/10] bg-[#F6F8FB] border-b border-slate-200 overflow-hidden">
                    <img
                      src={matchingProject.image}
                      alt={matchingProject.title}
                      loading="lazy"
                      width={1280}
                      height={720}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-semibold text-[#2563EB]">
                        {matchingProject.label}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#142B4A]">
                        {matchingProject.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#142B4A] group-hover:text-[#2563EB] flex-shrink-0 transition-colors" />
                  </div>
                </Link>
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* Illustrated Sector FAQ */}
      {industry.faqs && (
        <FAQSection
          eyebrow={`${industry.name} FAQ`}
          title={`Common Questions for ${industry.name} Projects`}
          subtitle={`Practical answers on scoping, timelines, integrations, and ownership for ${industry.name.toLowerCase()} teams.`}
          items={industry.faqs}
          accordionKey={industry.slug}
          imageSrc={industry.faqImage || '/faq-illustration.jpg'}
          imageAlt={`Illustration representing ${industry.name} software consultancy questions`}
          ctaTo={`/contact?service=${industry.relatedServices?.[0] || 'custom-software-development'}`}
        />
      )}

      <section className="bg-[#142B4A] text-white py-14">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-3">
              Planning a {industry.name.toLowerCase()} digital project?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mb-7 max-w-xl mx-auto">
              Reach out to SynXcloud Consultancy Services to review your goals and timeline.
            </p>
            <Link
              to={`/contact?service=${industry.relatedServices?.[0] || 'custom-software-development'}`}
              className="btn-accent px-7 py-3.5 w-full sm:w-auto justify-center"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function RelevantServiceCard({ svc, tabIndex }) {
  return (
    <Link
      to={`/services/${svc.slug}`}
      tabIndex={tabIndex}
      className="h-full p-5 rounded-xl bg-[#F6F8FB] border border-slate-200/90 hover:border-[#2563EB] hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <ServiceIcon name={svc.iconName} className="w-5 h-5 text-[#2563EB] mb-3" />
        <h3 className="font-display text-base font-bold text-[#142B4A] mb-1.5">
          {svc.shortTitle}
        </h3>
        <p className="text-xs text-[#64748B] line-clamp-3">{svc.heroSubtitle}</p>
      </div>
      <span className="text-xs font-semibold text-[#2563EB] mt-4 inline-flex items-center gap-1">
        Learn more <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </Link>
  );
}
