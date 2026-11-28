import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Globe2,
  Mail,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema
} from '../utils/seoSchemas';
import HeroShowcase from '../components/home/HeroShowcase';
import HomeProjectsShowcase from '../components/home/HomeProjectsShowcase';
import {
  MobileSnapServices,
  MobileSpotlightTabs,
  MobileIndustrySelector,
  MobileTechCounterMarquee
} from '../components/home/HomeMobileInteractive';
import MetricsStrip from '../components/home/MetricsStrip';
import ProcessAutomationShowcase from '../components/home/ProcessAutomationShowcase';
import ClientReviewsSection from '../components/home/ClientReviewsSection';
import ServiceIcon from '../components/common/ServiceIcon';
import FAQSection from '../components/common/FAQSection';
import Reveal from '../components/common/Reveal';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import {
  brandConfig,
  whyChooseItems,
  technologyCapabilities,
  globalMarketsSummary,
  approachPrinciples,
  homeFaqs
} from '../data/siteContent';
import { servicesData } from '../data/servicesData';
import { industriesData } from '../data/industriesData';

const HERO_TRUST_HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Custom Development',
    subtitle: 'Web, Mobile & Software'
  },
  {
    icon: ShieldCheck,
    title: 'Scalable & Secure',
    subtitle: 'Cloud-Ready Solutions'
  },
  {
    icon: TrendingUp,
    title: 'Business Focused',
    subtitle: 'Drive Real Growth'
  }
];

const LINE_ONE_WORDS = ['Building', 'Digital', 'Solutions'];
const LINE_TWO_WORDS = ['for', 'Businesses'];
const LINE_THREE_WORDS = ['Ready', 'to', 'Grow.'];

export default function HomePage() {
  const featuredServices = servicesData.filter((s) => s.homeFeatured);
  const additionalServices = servicesData.filter((s) => !s.homeFeatured);
  const prefersReduced = useReducedMotion();

  const homeSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: brandConfig.companyName,
      url: SITE_URL,
      image: `${SITE_URL}/synxcloud-logo-og.png`,
      telephone: brandConfig.contact.phone,
      email: brandConfig.contact.email,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kolkata',
        addressRegion: 'West Bengal',
        addressCountry: 'IN'
      },
      areaServed: ['Kolkata', 'West Bengal', 'India', 'US', 'GB', 'CA', 'AU', 'AE', 'SG', 'DE'],
      serviceType: [
        'Custom Software Development',
        'Web Development',
        'Mobile App Development',
        'AI Workflow Automation',
        'Cloud & DevOps',
        'Technical SEO'
      ]
    },
    buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
    buildItemListSchema(
      'Core Software & Digital Consultancy Services',
      featuredServices.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
    ),
    buildFaqSchema(homeFaqs)
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Global Software Development & Digital Transformation Partner"
        description="SynXcloud Consultancy Services in Kolkata, West Bengal builds custom software, websites, mobile applications, AI automation, and cloud infrastructure for businesses in India and worldwide."
        canonicalPath="/"
        keywords="SynXcloud Consultancy Services, software development company Kolkata, software development West Bengal, custom software development India, web development company, mobile app development, AI workflow automation, cloud DevOps"
        schema={homeSchema}
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-x-clip bg-gradient-to-br from-white via-[#F6FAFF] to-[#EAF2FF] -mt-20 pt-23 sm:pt-32 lg:pt-34 pb-10 sm:pb-16 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(37,99,235,0.12),transparent_52%),radial-gradient(circle_at_78%_38%,rgba(59,130,246,0.11),transparent_55%)]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 sm:gap-y-7 lg:gap-x-8 lg:gap-y-5 items-center">
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end text-center lg:text-left space-y-3.5 sm:space-y-5 lg:space-y-6">
              {/* Eye-catching mobile & tablet trust badge (hidden on lg desktop to keep desktop crisp) */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="lg:hidden flex justify-center"
              >
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-[#BFDBFE] shadow-[0_6px_18px_-6px_rgba(37,99,235,0.22)] text-[11px] font-bold tracking-wide text-[#142B4A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />
                  <span>Custom Software &middot; Web &middot; AI &middot; Cloud</span>
                </span>
              </motion.div>

              <h1 className="font-display text-[1.72rem] min-[400px]:text-[1.92rem] sm:text-4xl lg:text-[2.6rem] xl:text-[2.95rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.15] sm:leading-[1.14] max-w-[350px] sm:max-w-[560px] mx-auto lg:mx-0">
                <span className="lg:block">
                  {LINE_ONE_WORDS.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.42,
                        delay: prefersReduced ? 0 : 0.05 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="inline-block mr-[0.25em] lg:last:mr-0"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>

                <span className="lg:block">
                  {LINE_TWO_WORDS.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: prefersReduced ? 0 : 0.22 + idx * 0.06,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      className="inline-block mr-[0.25em]"
                    >
                      {word}
                    </motion.span>
                  ))}
                  <span className="relative inline-block">
                    {LINE_THREE_WORDS.map((word, idx) => (
                      <motion.span
                        key={word}
                        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.46,
                          delay: prefersReduced ? 0 : 0.35 + idx * 0.06,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        className="inline-block mr-[0.24em] last:mr-0 bg-gradient-to-r from-[#2563EB] via-[#0284C7] to-[#06B6D4] bg-clip-text text-transparent"
                      >
                        {word}
                      </motion.span>
                    ))}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 280 18"
                      fill="none"
                      preserveAspectRatio="none"
                      className="absolute -bottom-2 left-0 w-full h-3.5 text-[#3B82F6]/90 pointer-events-none"
                    >
                      <motion.path
                        d="M4 11C75 3.5 182 3 276 10.5"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.65, delay: prefersReduced ? 0 : 0.56, ease: [0.22, 1, 0.36, 1] }}
                      />
                      <motion.path
                        d="M42 15C110 10.5 190 10 250 13.5"
                        stroke="#06B6D4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.55, delay: prefersReduced ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                  </span>
                </span>
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: prefersReduced ? 0 : 0.44, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-lg text-[#64748B] leading-relaxed max-w-md sm:max-w-xl mx-auto lg:mx-0 pt-0.5"
              >
                From custom software and modern websites to AI automation and cloud infrastructure, SynXcloud Consultancy Services helps businesses turn technology into meaningful progress.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: prefersReduced ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 pt-1"
              >
                <Link
                  to="/contact"
                  className="btn-primary group w-full sm:w-auto justify-center !px-3 !py-2.5 sm:!px-5 sm:!py-3 text-[12.5px] sm:text-sm whitespace-nowrap shadow-[0_10px_24px_-8px_rgba(20,43,74,0.35)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-8px_rgba(37,99,235,0.42)] transition-all duration-200"
                >
                  <span className="sm:hidden">Discuss Project</span>
                  <span className="hidden sm:inline">Discuss Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-x-1 flex-shrink-0" />
                </Link>
                <Link
                  to="/projects"
                  className="btn-secondary group w-full sm:w-auto justify-center !px-3 !py-2.5 sm:!px-5 sm:!py-3 text-[12.5px] sm:text-sm whitespace-nowrap bg-white/95 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-10px_rgba(20,43,74,0.18)] transition-all duration-200"
                >
                  <span className="sm:hidden">Explore Work</span>
                  <span className="hidden sm:inline">Explore Our Work</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
                </Link>
              </motion.div>
            </div>

            {/* Interactive Home Showcase Animation (placed right after Explore Our Work CTA and before Custom Development card on mobile/tablet) */}
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:-mr-4 xl:-mr-8 lg:self-center">
              <HeroShowcase />
            </div>

            {/* Animated Trust & Service Highlights */}
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 pt-4 border-t border-slate-200/80">
              {HERO_TRUST_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReduced ? 0 : 0.6 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="group flex items-center sm:items-start gap-3 sm:gap-2.5 rounded-xl px-3.5 py-3 sm:p-2 sm:-ml-2 bg-white/95 sm:bg-transparent border border-slate-200/80 sm:border-transparent shadow-[0_6px_18px_-10px_rgba(15,23,42,0.12)] sm:shadow-none transition-all hover:border-[#2563EB]/45 sm:hover:border-transparent hover:bg-white"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE]/80 text-[#2563EB] flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:bg-[#2563EB] group-hover:text-white group-hover:scale-105">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-xs font-bold text-[#142B4A] leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-[#64748B] leading-snug mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Highlight Metrics Strip */}
      <MetricsStrip />

      {/* 2. Editorial Company Introduction */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
                  Your Technology Partner
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] tracking-tight leading-snug">
                  {brandConfig.positioningTagline}
                </h2>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base text-[#64748B] leading-relaxed">
                <p>
                  <strong className="text-[#142B4A] font-semibold">SynXcloud Consultancy Services</strong> is a software development and digital transformation consultancy partnering with startups, SMEs, and established organizations across global markets.
                </p>
                <p>
                  Operating from West Bengal, India, we combine custom engineering, thoughtful UI/UX design, practical AI automation, and cloud operations to build websites and software products that work reliably in the real world.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Core Service Overview */}
      <section className="bg-white py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Core Services
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight">
                  End-to-end engineering, design &amp; digital growth
                </h2>
              </div>

              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline flex-shrink-0"
              >
                <span>View all 10 services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Mobile Manual Snap-Peek Services Deck with Progress Dots */}
          <MobileSnapServices services={featuredServices} />

          {/* Tablet & Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.05}>
                <div className="h-full p-7 rounded-xl border border-slate-200 hover:border-[#2563EB] bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group">
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE]/80 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] flex items-center justify-center mb-5 transition-all duration-200 group-hover:scale-105">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#142B4A] group-hover:text-[#2563EB] mb-2.5 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#64748B] leading-relaxed mb-6">
                      {service.heroSubtitle}
                    </p>
                  </div>

                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] group-hover:gap-2.5 transition-all"
                  >
                    <span>Explore service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-7 p-4 sm:p-6 rounded-xl bg-[#F6F8FB] border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="font-bold text-[#142B4A]">Additional Capabilities:</span>
                {additionalServices.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={`/services/${svc.slug}`}
                    className="text-[#2563EB] hover:underline font-medium"
                  >
                    {svc.shortTitle}
                  </Link>
                ))}
              </div>
              <Link
                to="/contact"
                className="text-sm font-semibold text-[#142B4A] hover:text-[#2563EB] inline-flex items-center gap-1 flex-shrink-0"
              >
                <span>Request a custom quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Why Choose SynXcloud Consultancy Services */}
      <section className="bg-[#F6F8FB] border-y border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Why Choose SynXcloud Consultancy Services
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight leading-tight">
                Focused on maintainable software and genuine partnership
              </h2>
              <p className="text-base text-[#64748B] leading-relaxed">
                Clients work with us because we prioritize clarity in planning, craftsmanship in engineering, and responsive accountability after launch.
              </p>
              <div className="pt-1">
                <Link to="/about" className="btn-secondary w-full sm:w-auto justify-center">
                  <span>About Our Consultancy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              {/* Mobile Interactive Tabbed Spotlight Benefits */}
              <MobileSpotlightTabs
                items={whyChooseItems}
                badgeType="check"
                cardBgClass="bg-white"
              />

              {/* Tablet & Desktop List */}
              <div className="hidden md:block divide-y divide-slate-200 border border-slate-200 bg-white rounded-xl px-6 sm:px-8">
                {whyChooseItems.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.05}>
                    <div className="group py-6 flex items-start gap-4 transition-all duration-200 hover:translate-x-1">
                      <div className="w-7 h-7 rounded-full bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-200">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#142B4A] group-hover:text-[#2563EB] mb-1 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#64748B] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Selected Projects */}
      <section className="bg-white py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Selected Work &amp; Demonstrations
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight">
                  Real builds, internal platforms &amp; product demonstrations
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] mt-3 leading-relaxed">
                  Every showcase item is transparently labeled by project type—covering commerce, healthcare, social coordination, hospitality, and smart retail.
                </p>
              </div>

              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline flex-shrink-0"
              >
                <span>View full portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <HomeProjectsShowcase />
        </div>
      </section>

      {/* 6. Technologies & Capabilities Matrix */}
      <section className="bg-[#0B1830] text-white py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mb-8 sm:mb-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#60A5FA] mb-2">
                  Technologies &amp; Capabilities
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Proven engineering tools selected for longevity
                </h2>
              </div>
              <p className="lg:col-span-7 text-sm sm:text-base text-slate-300 leading-relaxed">
                We build with widely adopted, well-supported frameworks across web, mobile, backend APIs, applied AI, and cloud infrastructure—making long-term maintenance straightforward for your organization.
              </p>
            </div>
          </Reveal>

          {/* Mobile Counter-Flowing Double-Row Tech Marquee */}
          <div className="pt-4 border-t border-white/10">
            <MobileTechCounterMarquee capabilities={technologyCapabilities} />

            {/* Tablet & Desktop Grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
              {technologyCapabilities.map((cap, idx) => (
                <Reveal key={cap.group} delay={idx * 0.04}>
                  <div className="h-full rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#60A5FA]/50 hover:bg-white/[0.07] hover:-translate-y-0.5 p-5 transition-all duration-200">
                    <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#60A5FA] mb-3">
                      {cap.group}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {cap.items.map((item) => (
                        <span
                          key={item}
                          className="text-xs font-medium px-3 py-1.5 rounded-md bg-white/5 border border-white/15 text-slate-200 hover:border-[#60A5FA]/60 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Industries Served */}
      <section className="bg-white py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Industries We Serve
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight">
                  Domain-aware solutions across eight core sectors
                </h2>
              </div>

              <Link
                to="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline flex-shrink-0"
              >
                <span>Explore industries</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          {/* Mobile Interactive 2-Column Sector Selector */}
          <MobileIndustrySelector industries={industriesData} />

          {/* Tablet & Desktop Interactive Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {industriesData.map((industry, idx) => (
              <Reveal key={industry.slug} delay={idx * 0.04}>
                <Link
                  to={`/industries/${industry.slug}`}
                  className="h-full p-5 rounded-xl border border-slate-200 hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 bg-white group block transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center mb-3.5 transition-all duration-200 group-hover:scale-105">
                    <ServiceIcon name={industry.iconName} className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#142B4A] group-hover:text-[#2563EB] mb-1.5 transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed line-clamp-2">
                    {industry.summary}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Interactive Auto-Advancing Development Process */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-16 sm:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Our Development Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight">
                Six structured phases from discovery to long-term support
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ProcessAutomationShowcase />
          </Reveal>
        </div>
      </section>

      {/* 9. Global Engagement Model */}
      <section className="bg-white py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                  <Globe2 className="w-4 h-4" />
                  <span>Global Delivery Model</span>
                </div>

                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight leading-tight">
                  Your Global Technology Partner. Wherever Your Business Operates.
                </h2>

                <p className="text-base text-[#64748B] leading-relaxed">
                  Operating remotely from West Bengal, India, SynXcloud Consultancy Services collaborates with startups, SMEs, and growing enterprises worldwide through overlapping communication windows, transparent sprint tracking, and flexible project models.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link to="/global" className="btn-primary w-full sm:w-auto justify-center">
                    <span>Explore Global Services</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to="/contact" className="btn-secondary w-full sm:w-auto justify-center">
                    <span>Schedule Discovery</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#F6F8FB] border border-slate-200 rounded-xl p-5 sm:p-8 overflow-hidden">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#142B4A] mb-4">
                  Key Markets Served Remotely
                </h3>

                {/* Compact 2x3 Interactive Grid across Mobile & Desktop */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {globalMarketsSummary.map((market) => (
                    <Link
                      key={market.slug}
                      to={`/locations/${market.slug}`}
                      className="group p-3.5 sm:p-4 rounded-lg bg-white border border-slate-200 hover:border-[#2563EB] hover:-translate-y-0.5 hover:shadow-sm transition-all flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-display text-xs sm:text-sm font-bold text-[#142B4A] group-hover:text-[#2563EB] transition-colors truncate">
                          {market.name}
                        </div>
                        <div className="text-[11px] sm:text-xs text-[#64748B] truncate">{market.region}</div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2563EB] flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ))}
                </div>
                <p className="text-xs text-[#64748B] mt-4">
                  Also supporting teams in Singapore, Germany, and other international regions via remote partnerships.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Interactive Client Reviews Slider */}
      <ClientReviewsSection />

      {/* 11. Trust & Partnership Approach */}
      <section className="bg-white border-b border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                How We Partner
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight">
                Our Approach to Every Project
              </h2>
            </div>
          </Reveal>

          {/* Mobile Auto-Cycling Numbered 01-04 Step Card */}
          <MobileSpotlightTabs
            items={approachPrinciples}
            badgeType="number"
            cardBgClass="bg-[#F6F8FB]"
          />

          {/* Tablet & Desktop Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {approachPrinciples.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="group h-full bg-[#F6F8FB] hover:bg-white border border-slate-200 hover:border-[#2563EB] rounded-xl p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <div className="inline-flex items-center justify-center text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-[#2563EB] border border-blue-100 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors duration-200 mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#142B4A] group-hover:text-[#2563EB] transition-colors duration-200 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <FAQSection
        eyebrow="Frequently Asked Questions"
        title="Questions from businesses planning a new project"
        subtitle="Clear answers on how we scope, communicate, build, and support websites and custom software for global clients."
        items={homeFaqs}
        imageSrc="/faq-illustration.jpg"
        imageAlt="Illustration of a developer reviewing frequently asked project questions"
      />

      {/* 13. Final Contact CTA */}
      <section className="bg-[#142B4A] text-white py-16 sm:py-20">
        <Reveal>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Have an idea? Let&apos;s make it happen.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Tell us about your website, custom software, mobile app, or automation goals. Our team will review your requirements and propose a clear next step.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
              <Link
                to="/contact"
                className="btn-accent group w-full sm:w-auto justify-center px-7 py-3.5 text-base hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.45)] transition-all duration-200"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href={brandConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <WhatsAppIcon size={17} />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={`mailto:${brandConfig.contact.email}`}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 text-white hover:bg-white/10 font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-[#60A5FA]" />
                <span>{brandConfig.contact.email}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
