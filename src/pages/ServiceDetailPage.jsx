import { useParams, Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Layers
} from 'lucide-react';
import SEO from '../components/common/SEO';
import ServiceIcon from '../components/common/ServiceIcon';
import FAQSection from '../components/common/FAQSection';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import ServiceSolutionWorkbench from '../components/services/ServiceSolutionWorkbench';
import { SERVICE_VISUALS } from '../data/serviceVisuals';
import NotFoundPage from './NotFoundPage';
import { servicesData } from '../data/servicesData';
import { projectsData } from '../data/projectsData';
import { developmentProcess } from '../data/siteContent';

const SERVICE_FAQ_ILLUSTRATIONS = {
  'web-development': '/service-tech-faq-illustration.jpg',
  'custom-software-development': '/service-tech-faq-illustration.jpg',
  'mobile-app-development': '/service-tech-faq-illustration.jpg',
  'ecommerce-development': '/service-tech-faq-illustration.jpg',
  'ai-automation': '/service-ai-cloud-faq-illustration.jpg',
  'cloud-devops': '/service-ai-cloud-faq-illustration.jpg',
  'website-maintenance': '/packages-faq-illustration.jpg',
  'ui-ux-design': '/service-growth-faq-illustration.jpg',
  'digital-marketing': '/service-growth-faq-illustration.jpg',
  'search-engine-optimization': '/service-growth-faq-illustration.jpg'
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return <NotFoundPage />;
  }

  const relatedProjects = service.relatedProjectSlugs
    .map((projSlug) => projectsData.find((p) => p.slug === projSlug))
    .filter(Boolean);

  const heroVisual = SERVICE_VISUALS[service.slug] || SERVICE_VISUALS['custom-software-development'];

  const serviceSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.category,
      description: service.metaDescription,
      provider: {
        '@type': 'Organization',
        name: 'SynXcloud Consultancy Services',
        url: 'https://synxcloud.in'
      },
      areaServed: ['US', 'GB', 'CA', 'AU', 'AE', 'IN', 'SG', 'DE'],
      url: `https://synxcloud.in/services/${service.slug}`
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://synxcloud.in/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://synxcloud.in/services' },
        {
          '@type': 'ListItem',
          position: 3,
          name: service.title,
          item: `https://synxcloud.in/services/${service.slug}`
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: service.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a
        }
      }))
    }
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title={service.seoTitle}
        description={service.metaDescription}
        canonicalPath={`/services/${service.slug}`}
        schema={serviceSchema}
      />

      {/* 1. Two-Column Service Hero with Realistic Preview Card */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-[#64748B] mb-6 flex items-center gap-2"
          >
            <Link to="/" className="hover:text-[#142B4A]">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#142B4A]">Services</Link>
            <span>/</span>
            <span className="text-[#142B4A] font-semibold">{service.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                <ServiceIcon name={service.iconName} className="w-4 h-4" />
                <span>{service.title}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.13]">
                {service.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                {service.heroSubtitle}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {service.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-lg bg-white border border-slate-200/90 px-3 py-1 text-xs font-semibold text-[#142B4A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to={`/contact?service=${service.slug}`} className="btn-primary">
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#service-solutions" className="btn-secondary">
                  <span>Explore Solution Blueprint</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm">
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={heroVisual.image}
                    alt={heroVisual.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-4 bg-white border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#142B4A]">
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{service.category} Practice</span>
                  </span>
                  <Link
                    to="/packages"
                    className="font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View engagement packages</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Overview & Business Problems Strip */}
      <section className="py-14 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Practice Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                Built for long-term clarity &amp; stability
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base sm:text-lg text-[#182438] leading-relaxed">
                {service.introduction}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-[#142B4A] mb-5">
              Business bottlenecks we solve in {service.shortTitle.toLowerCase()}
            </h3>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                service.problemsSolved.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
              } gap-5`}
            >
              {service.problemsSolved.map((problem, idx) => (
                <div
                  key={problem}
                  className="rounded-xl bg-[#F6F8FB] border border-slate-200/90 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#2563EB]">0{idx + 1}</span>
                    <AlertCircle className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <p className="text-sm text-[#182438] font-medium leading-relaxed">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Solution Blueprint Explorer */}
      <section id="service-solutions" className="bg-[#F6F8FB] border-b border-slate-200/80 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              Interactive Solution Blueprint
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[#142B4A]">
              How SynXcloud Consultancy Services engineers {service.shortTitle.toLowerCase()} solutions
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-2">
              Select a solution pillar below to inspect architectural standards and primary tools.
            </p>
          </div>

          <ServiceSolutionWorkbench key={service.slug} service={service} />
        </div>
      </section>

      {/* 4. Full Capabilities Checklist */}
      <section className="py-14 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-6">
              Core Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="p-4 rounded-xl bg-[#F6F8FB] border border-slate-200/80 flex items-start gap-2.5 text-sm text-[#182438]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-6">
              Technologies We Use
            </h2>
            <div className="rounded-2xl border border-slate-200/90 bg-[#F6F8FB] p-6">
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-2 rounded-lg text-sm font-medium bg-white text-[#142B4A] border border-slate-200 shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#64748B] mt-4 leading-relaxed">
                Stack selection is matched cleanly to your existing infrastructure, maintenance team, and launch goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Business Use Cases */}
      <section className="bg-[#0B1830] text-white py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-7 sm:mb-8">
              Practical Business Use Cases
            </h2>
          </Reveal>

          <MobileAutoCarousel
            items={service.useCases}
            keyExtractor={(u) => u.title}
            itemWidthClass="w-[265px]"
            ariaLabel="Business use cases carousel"
            speed={44}
            variant="dark"
            renderItem={(uc) => (
              <div className="h-full p-5 rounded-xl bg-white/5 border border-white/15">
                <h3 className="font-display text-base font-bold text-white mb-2">
                  {uc.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{uc.desc}</p>
              </div>
            )}
          />

          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {service.useCases.map((uc, idx) => (
              <Reveal key={uc.title} delay={idx * 0.05}>
                <div className="h-full p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#60A5FA]/50 hover:bg-white/[0.08] transition-all duration-200">
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {uc.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{uc.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Development Methodology */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] mb-7 sm:mb-10">
              Development Methodology
            </h2>
          </Reveal>

          <MobileAutoCarousel
            items={developmentProcess}
            keyExtractor={(s) => s.step}
            itemWidthClass="w-[255px]"
            ariaLabel="Service methodology carousel"
            speed={46}
            renderItem={(step) => (
              <div className="h-full rounded-xl bg-white border border-slate-200/90 hover:border-[#2563EB] p-5 shadow-xs transition-colors">
                <span className="text-xs font-bold text-[#2563EB]">Step {step.step}</span>
                <h3 className="font-display text-base font-bold text-[#142B4A] mt-1 mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed line-clamp-3">{step.description}</p>
              </div>
            )}
          />

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developmentProcess.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.04}>
                <div className="h-full rounded-xl bg-white border border-slate-200/90 hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 p-5 transition-all duration-200">
                  <span className="text-xs font-bold text-[#2563EB]">Step {step.step}</span>
                  <h3 className="font-display text-lg font-bold text-[#142B4A] mt-1 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Relevant Portfolio Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-12 sm:py-18 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                    Relevant Portfolio Projects
                  </h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    Selected builds and demonstrations showcasing this capability.
                  </p>
                </div>
                <Link to="/projects" className="text-sm font-semibold text-[#2563EB] hover:underline flex-shrink-0">
                  All projects
                </Link>
              </div>
            </Reveal>

            {relatedProjects.length > 1 ? (
              <MobileAutoCarousel
                items={relatedProjects}
                keyExtractor={(p) => p.slug}
                itemWidthClass="w-[275px]"
                ariaLabel="Related portfolio projects carousel"
                speed={46}
                renderItem={(project, _idx, isDup) => (
                  <Link
                    to={`/projects/${project.slug}`}
                    tabIndex={isDup ? -1 : undefined}
                    className="h-full group rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:border-[#2563EB] transition-all flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#F6F8FB] border-b border-slate-200 overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="eager"
                          width={1280}
                          height={720}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="p-4">
                        <span className="text-xs font-semibold text-[#2563EB]">{project.label}</span>
                        <h3 className="font-display text-base font-bold text-[#142B4A] mt-1 mb-1.5">
                          {project.title}
                        </h3>
                        <p className="text-xs text-[#64748B] line-clamp-2">{project.shortDescription}</p>
                      </div>
                    </div>
                    <div className="px-4 py-3 border-t border-slate-100 text-xs font-semibold text-[#142B4A] flex items-center gap-1">
                      <span>View project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                )}
              />
            ) : null}

            <div className={`${relatedProjects.length > 1 ? 'hidden md:grid' : 'grid'} grid-cols-1 md:grid-cols-3 gap-6`}>
              {relatedProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.05}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="h-full group rounded-2xl border border-slate-200/90 bg-white overflow-hidden hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <Reveal variant="clip">
                        <div className="aspect-[16/10] bg-[#F6F8FB] border-b border-slate-200 overflow-hidden">
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            width={1280}
                            height={720}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      </Reveal>
                      <div className="p-5">
                        <span className="text-xs font-semibold text-[#2563EB]">{project.label}</span>
                        <h3 className="font-display text-lg font-bold text-[#142B4A] mt-1 mb-1.5 group-hover:text-[#2563EB] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-[#64748B] line-clamp-2">{project.shortDescription}</p>
                      </div>
                    </div>
                    <div className="px-5 py-3 border-t border-slate-100 text-xs font-semibold text-[#142B4A] flex items-center gap-1">
                      <span>View project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQs */}
      <FAQSection
        eyebrow={`${service.shortTitle} FAQ`}
        title="Frequently Asked Questions"
        subtitle={`Common questions businesses ask before starting a ${service.shortTitle.toLowerCase()} engagement with SynXcloud Consultancy Services.`}
        items={service.faqs}
        accordionKey={service.slug}
        imageSrc={SERVICE_FAQ_ILLUSTRATIONS[service.slug] || '/service-tech-faq-illustration.jpg'}
        imageAlt={`Illustration representing ${service.shortTitle} frequently asked questions`}
        ctaTitle={`Planning a ${service.shortTitle.toLowerCase()} project?`}
        ctaSubtitle="Get a tailored technical recommendation and estimate."
        ctaLabel="Discuss Requirements"
        ctaTo={`/contact?service=${service.slug}`}
      />

      {/* 9. Enquiry CTA */}
      <section className="bg-[#142B4A] text-white py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-3">
            Ready to discuss your {service.shortTitle.toLowerCase()} requirements?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mb-7 max-w-2xl mx-auto">
            Share your project goals and receive a clear recommendation and estimate from our team.
          </p>
          <Link to={`/contact?service=${service.slug}`} className="btn-accent px-7 py-3.5">
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
