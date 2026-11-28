import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Clock, CheckCircle2, Globe2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import ServiceIcon from '../components/common/ServiceIcon';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import NotFoundPage from './NotFoundPage';
import { locationsData } from '../data/locationsData';
import { servicesData } from '../data/servicesData';

export default function LocationDetailPage() {
  const { slug } = useParams();
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    return <NotFoundPage />;
  }

  const focusServices = location.focusServices
    .map((sSlug) => servicesData.find((s) => s.slug === sSlug))
    .filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://synxcloud.in/' },
      { '@type': 'ListItem', position: 2, name: 'Global Services', item: 'https://synxcloud.in/global' },
      {
        '@type': 'ListItem',
        position: 3,
        name: location.country,
        item: `https://synxcloud.in/locations/${location.slug}`
      }
    ]
  };

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title={location.seoTitle}
        description={location.metaDescription}
        canonicalPath={`/locations/${location.slug}`}
        schema={schema}
      />

      <section className="bg-[#F6F8FB] border-b border-slate-200 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#64748B] mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-[#142B4A]">Home</Link>
            <span>/</span>
            <Link to="/global" className="hover:text-[#142B4A]">Global</Link>
            <span>/</span>
            <span className="text-[#142B4A] font-semibold">{location.country}</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              <Globe2 className="w-4 h-4" />
              <span>{location.regionLabel}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142B4A] tracking-tight leading-[1.14]">
              {location.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              {location.intro}
            </p>

            <div className="pt-2">
              <Link to="/contact" className="btn-primary">
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-xl bg-[#F6F8FB] border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#142B4A]">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <span>Time-Zone Collaboration</span>
              </div>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {location.timezoneDetails}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
              <h2 className="font-display text-base font-bold text-[#142B4A]">
                Engagement &amp; Commercial Clarity
              </h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                {location.localTerminology}
              </p>
              <p className="text-xs text-[#64748B] pt-2 border-t border-slate-100">
                Delivery hub: West Bengal, India (remote engineering partnership).
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#142B4A]">
              Common projects for {location.country} clients
            </h2>
            <ul className="space-y-4">
              {location.relevantUseCases.map((uc) => (
                <li
                  key={uc}
                  className="p-5 rounded-xl border border-slate-200 bg-white flex items-start gap-3 text-sm sm:text-base text-[#182438]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F6F8FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-7 sm:mb-8">
              Services Frequently Selected in {location.country}
            </h2>
          </Reveal>

          <MobileAutoCarousel
            items={focusServices}
            keyExtractor={(s) => s.slug}
            itemWidthClass="w-[245px]"
            ariaLabel="Regional focus services carousel"
            speed={45}
            renderItem={(svc, _idx, isDup) => (
              <Link
                to={`/services/${svc.slug}`}
                tabIndex={isDup ? -1 : undefined}
                className="h-full p-5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] transition-colors flex flex-col justify-between"
              >
                <div>
                  <ServiceIcon name={svc.iconName} className="w-5 h-5 text-[#2563EB] mb-3" />
                  <h3 className="font-display text-base font-bold text-[#142B4A] mb-1.5">
                    {svc.shortTitle}
                  </h3>
                  <p className="text-xs text-[#64748B] line-clamp-3">{svc.heroSubtitle}</p>
                </div>
                <span className="text-xs font-semibold text-[#2563EB] mt-4 inline-flex items-center gap-1">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )}
          />

          <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {focusServices.map((svc, idx) => (
              <Reveal key={svc.slug} delay={idx * 0.04}>
                <Link
                  to={`/services/${svc.slug}`}
                  className="h-full p-5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <ServiceIcon name={svc.iconName} className="w-5 h-5 text-[#2563EB] mb-3" />
                    <h3 className="font-display text-base font-bold text-[#142B4A] mb-1.5">
                      {svc.shortTitle}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-3">{svc.heroSubtitle}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#2563EB] mt-4 inline-flex items-center gap-1">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
