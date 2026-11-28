import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import SEO from '../components/common/SEO';
import { buildBreadcrumbSchema, buildFaqSchema } from '../utils/seoSchemas';
import FAQSection from '../components/common/FAQSection';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import {
  projectPackages,
  maintenancePackages,
  packagesFaqs
} from '../data/packagesData';

function PackageCard({ pkg, isDuplicate = false }) {
  return (
    <div
      className={`h-full rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
        pkg.highlighted
          ? 'bg-[#142B4A] text-white border border-[#142B4A] hover:border-[#2563EB] shadow-md'
          : 'bg-white text-[#182438] border border-slate-200 hover:border-[#2563EB]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
              pkg.highlighted
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#F6F8FB] text-[#2563EB] border border-slate-200'
            }`}
          >
            {pkg.badge}
          </span>
          <span className={`text-xs font-medium ${pkg.highlighted ? 'text-slate-300' : 'text-[#64748B]'}`}>
            {pkg.cadence}
          </span>
        </div>

        <h3 className={`font-display text-xl font-bold mb-2 ${pkg.highlighted ? 'text-white' : 'text-[#142B4A]'}`}>
          {pkg.name}
        </h3>

        <div className={`font-display text-lg font-extrabold mb-3 ${pkg.highlighted ? 'text-[#60A5FA]' : 'text-[#2563EB]'}`}>
          {pkg.priceLabel}
        </div>

        <p
          className={`text-sm leading-relaxed mb-6 pb-5 border-b ${
            pkg.highlighted ? 'text-slate-300 border-white/15' : 'text-[#64748B] border-slate-100'
          }`}
        >
          {pkg.summary}
        </p>

        <ul className="space-y-3 mb-7">
          {pkg.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2.5 text-sm">
              <CheckCircle2
                className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                  pkg.highlighted ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                }`}
              />
              <span className={pkg.highlighted ? 'text-slate-200' : 'text-[#182438]'}>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        to={`/contact?service=${pkg.serviceSlug}&package=${encodeURIComponent(pkg.name)}`}
        tabIndex={isDuplicate ? -1 : undefined}
        className={`w-full justify-center ${pkg.highlighted ? 'btn-accent' : 'btn-secondary'}`}
      >
        <span>{pkg.ctaLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function PackageGrid({ items, carouselLabel }) {
  return (
    <>
      <MobileAutoCarousel
        items={items}
        keyExtractor={(pkg) => pkg.id}
        itemWidthClass="w-[292px]"
        ariaLabel={carouselLabel}
        speed={46}
        showControls
        hintText="Swipe or tap to compare plans"
        renderItem={(pkg, _idx, isDup) => <PackageCard pkg={pkg} isDuplicate={isDup} />}
      />

      <div className="hidden md:grid md:grid-cols-3 gap-7">
        {items.map((pkg, idx) => (
          <Reveal key={pkg.id} delay={idx * 0.05}>
            <PackageCard pkg={pkg} />
          </Reveal>
        ))}
      </div>
    </>
  );
}

export default function PackagesPage() {
  const schema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Packages & Maintenance', path: '/packages' }
    ]),
    buildFaqSchema(packagesFaqs)
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Project Packages & Website Maintenance Plans"
        description="Explore SynXcloud Consultancy Services' build packages for websites, e-commerce, and custom software alongside monthly website maintenance and cloud support plans."
        canonicalPath="/packages"
        keywords="web development packages, custom software pricing, website maintenance plans, cloud support retainers"
        schema={schema}
      />

      {/* Hero */}
      <section className="bg-[#F6F8FB] border-b border-slate-200 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Packages &amp; Maintenance
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142B4A] tracking-tight leading-[1.14]">
                Clear packages for building and maintaining your digital platform
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                Every engagement is scoped transparently around your requirements—from initial website or custom software delivery to ongoing monthly maintenance, SEO updates, and cloud care.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Project Build Packages */}
      <section className="py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              <Layers className="w-4 h-4" />
              <span>One-Time Build Engagements</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] mb-7 sm:mb-8">
              Project Delivery Packages
            </h2>
          </Reveal>
          <PackageGrid items={projectPackages} carouselLabel="Project delivery packages carousel" />
        </div>
      </section>

      {/* Maintenance Packages */}
      <section className="py-12 sm:py-18 bg-[#F6F8FB] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Ongoing Support &amp; Reliability</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] mb-7 sm:mb-8">
              Website &amp; Cloud Maintenance Packages
            </h2>
          </Reveal>
          <PackageGrid items={maintenancePackages} carouselLabel="Maintenance packages carousel" />
        </div>
      </section>

      {/* Package FAQs */}
      <FAQSection
        eyebrow="Packages & Retainers FAQ"
        title="Questions About Packages & Retainers"
        subtitle="Everything you need to know about build milestones, scope customization, retainer coverage, and full source code ownership."
        items={packagesFaqs}
        imageSrc="/packages-faq-illustration.jpg"
        imageAlt="Illustration of a technology consultant reviewing software project and maintenance package checklists"
        ctaTitle="Need a tailored package?"
        ctaSubtitle="Share your requirements for a custom scope and quote."
        ctaLabel="Request Proposal"
        ctaTo="/contact?service=website-maintenance"
      />
    </div>
  );
}
