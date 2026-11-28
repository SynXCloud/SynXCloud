import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, CheckCircle2 } from 'lucide-react';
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
import { SERVICE_VISUALS } from '../data/serviceVisuals';
import { servicesData } from '../data/servicesData';
import { servicesHubFaqs } from '../data/siteContent';

const SERVICE_FILTERS = [
  { id: 'All', label: 'All Services' },
  {
    id: 'Engineering & Apps',
    slugs: ['web-development', 'custom-software-development', 'mobile-app-development', 'ecommerce-development']
  },
  {
    id: 'AI & Cloud',
    slugs: ['ai-automation', 'cloud-devops', 'website-maintenance']
  },
  {
    id: 'Design & Growth',
    slugs: ['ui-ux-design', 'digital-marketing', 'search-engine-optimization']
  }
];

function ServiceCard({ service, isDuplicate = false, isMobileSlide = false }) {
  const visual = SERVICE_VISUALS[service.slug];

  const imageBlock = visual && (
    <Link
      to={`/services/${service.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="block aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100"
    >
      <img
        src={visual.image}
        alt={visual.alt}
        loading={isMobileSlide ? 'eager' : 'lazy'}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </Link>
  );

  return (
    <article className="h-full group rounded-2xl border border-slate-200/90 hover:border-[#2563EB] bg-white overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div>
        {visual && (isMobileSlide ? imageBlock : <Reveal variant="clip">{imageBlock}</Reveal>)}

        <div className={isMobileSlide ? 'p-5' : 'p-6 sm:p-7'}>
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <ServiceIcon name={service.iconName} className="w-4 h-4" />
              <span>{service.category}</span>
            </div>
          </div>

          <h2 className="font-display text-lg sm:text-2xl font-bold text-[#142B4A] mb-2">
            <Link
              to={`/services/${service.slug}`}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-[#2563EB] transition-colors"
            >
              {service.title}
            </Link>
          </h2>

          <p className={`text-sm text-[#64748B] leading-relaxed mb-4 ${isMobileSlide ? 'line-clamp-3' : 'mb-5'}`}>
            {service.heroSubtitle}
          </p>

          <div className="space-y-2 border-t border-slate-100 pt-3.5">
            <div className="flex flex-wrap gap-1.5">
              {service.solutions.slice(0, 2).map((sol) => (
                <span
                  key={sol.title}
                  className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md bg-[#F6F8FB] text-[#182438] border border-slate-200/80"
                >
                  <CheckCircle2 className="w-3 h-3 text-[#2563EB] flex-shrink-0" />
                  <span className="truncate max-w-[190px]">{sol.title}</span>
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {service.technologies.slice(0, isMobileSlide ? 3 : 4).map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EFF6FF] text-[#2563EB]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-7 py-3.5 sm:py-4 bg-[#F6F8FB]/70 border-t border-slate-100 flex items-center justify-between">
        <Link
          to={`/services/${service.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
        >
          <span>Explore Service</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to={`/contact?service=${service.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="text-xs font-semibold text-[#64748B] hover:text-[#142B4A]"
        >
          Request Quote
        </Link>
      </div>
    </article>
  );
}

export default function ServicesHubPage() {
  const [activeGroup, setActiveGroup] = useState('All');

  const activeFilterObj = SERVICE_FILTERS.find((g) => g.id === activeGroup);
  const visibleServices =
    activeGroup === 'All' || !activeFilterObj?.slugs
      ? servicesData
      : servicesData.filter((s) => activeFilterObj.slugs.includes(s.slug));

  const servicesSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' }
    ]),
    buildItemListSchema(
      'SynXCloud Consultancy Services Portfolio',
      servicesData.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
    ),
    buildFaqSchema(servicesHubFaqs)
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Software, Web, Mobile, AI & Cloud Consultancy Services"
        description="Explore SynXCloud Consultancy Services' 10 core practices: web development, custom software, mobile apps, AI automation, e-commerce, UI/UX design, cloud & DevOps, digital marketing, SEO, and website maintenance."
        canonicalPath="/services"
        keywords="web development services, custom software engineering, mobile app development, AI workflow automation, e-commerce development, UI/UX design, cloud DevOps, SEO services"
        schema={servicesSchema}
      />

      {/* Two-Column Services Hub Hero */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Our Consultancy Services
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.13]">
                Technology services built for business reliability and growth
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
                From bespoke websites and SaaS platforms to practical AI automation, UI/UX design, SEO, and cloud DevOps, SynXCloud Consultancy Services supports every stage of your digital roadmap.
              </p>
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center">
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/packages" className="btn-secondary w-full sm:w-auto justify-center">
                  <span>View Project Packages</span>
                </Link>
              </div>
            </Reveal>

            {/* Right Dark-Navy 10 Practices Quick-Jump Card */}
            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0B1830] text-white p-5 sm:p-6 shadow-md border border-slate-800">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>10 Core Practices</span>
                  </span>
                  <span className="text-[11px] font-semibold text-slate-300">
                    End-to-End Delivery
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {servicesData.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className="flex items-center gap-2 rounded-lg bg-white/[0.06] border border-white/10 px-3 py-2 text-xs font-semibold text-slate-100 hover:bg-[#2563EB] hover:border-[#2563EB] transition-colors"
                    >
                      <ServiceIcon name={svc.iconName} className="w-3.5 h-3.5 text-[#60A5FA] flex-shrink-0" />
                      <span className="truncate">{svc.shortTitle}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Practice Filter Tabs + Showcase */}
      <section className="py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                  Explore every capability in detail
                </h2>
                <p className="text-sm text-[#64748B] mt-1">
                  Filter by practice area or open any service to view workflows, capabilities, and showcase builds.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter consultancy services">
                {SERVICE_FILTERS.map((group) => {
                  const isSelected = activeGroup === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setActiveGroup(group.id)}
                      aria-pressed={isSelected}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#142B4A] text-white'
                          : 'bg-[#F6F8FB] text-[#182438] border border-slate-200 hover:border-[#2563EB]'
                      }`}
                    >
                      {group.label || group.id}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Mobile Right-to-Left Auto Moving Strip */}
          {visibleServices.length > 1 ? (
            <MobileAutoCarousel
              key={activeGroup}
              items={visibleServices}
              keyExtractor={(s) => s.slug}
              itemWidthClass="w-[292px]"
              ariaLabel="Services capability carousel"
              speed={48}
              showControls
              hintText="Swipe or tap any service"
              renderItem={(svc, _idx, isDup) => (
                <ServiceCard service={svc} isDuplicate={isDup} isMobileSlide />
              )}
            />
          ) : (
            <div className="md:hidden">
              {visibleServices.map((svc) => (
                <ServiceCard key={svc.slug} service={svc} isMobileSlide />
              ))}
            </div>
          )}

          {/* Tablet & Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 gap-7">
            {visibleServices.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.04}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FAQSection
        eyebrow="Services FAQ"
        title="Questions About Choosing & Combining Services"
        subtitle="Practical answers on scoping multi-disciplinary builds, technology selection, and full code ownership."
        items={servicesHubFaqs}
        imageSrc="/service-tech-faq-illustration.jpg"
        imageAlt="Illustration of a software engineer reviewing web, mobile, and custom development questions"
        sectionClassName="bg-[#F6F8FB] border-t border-slate-200/80 py-14 sm:py-18"
      />

      <section className="bg-[#142B4A] text-white py-14">
        <Reveal>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
                Need help combining multiple capabilities?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Share your business goals and we will recommend a practical technical approach.
              </p>
            </div>
            <Link to="/contact" className="btn-accent w-full sm:w-auto justify-center flex-shrink-0">
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
