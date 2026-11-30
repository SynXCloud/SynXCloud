import { Link, useSearchParams } from 'react-router-dom';
import {
  Mail,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Globe2,
  ArrowUpRight,
  ArrowRight
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { SITE_URL, buildBreadcrumbSchema } from '../utils/seoSchemas';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import ProjectEnquiryForm from '../components/common/ProjectEnquiryForm';
import ContactWelcomeCard from '../components/contact/ContactWelcomeCard';
import { brandConfig } from '../data/siteContent';
import { WhatsAppIcon, GoogleIcon } from '../components/common/SocialIcons';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Requirement Review',
    timing: 'Within 1 business day',
    description:
      'Our engineering leads review your brief, functional priorities, and target launch window before scheduling a call.'
  },
  {
    step: '02',
    title: 'Discovery Call & Advice',
    timing: '30-minute consultation',
    description:
      'We align on system architecture, platform fit (custom stack, WordPress, Shopify, or AI workflow), and milestone sequencing.'
  },
  {
    step: '03',
    title: 'Clear Scope & Quotation',
    timing: 'Transparent proposal',
    description:
      'Receive a structured roadmap, delivery timeline, and straightforward pricing with 100% client source code ownership.'
  }
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const initialPackage = searchParams.get('package') || '';

  const contactSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact SynXcloud Consultancy Services',
      url: `${SITE_URL}/contact`
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' }
    ])
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Contact & Get a Quote"
        description="Contact SynXcloud Consultancy Services to discuss your website, custom software, mobile app, or digital marketing project. Request a quotation or write to info@synxcloud.in."
        canonicalPath="/contact"
        keywords="contact SynXcloud Consultancy Services, software project quote, custom software consultation, WhatsApp consultation"
        schema={contactSchema}
      />

      {/* Compact Consultation Header */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2.5">
                Contact SynXcloud Consultancy Services
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.12] mb-3">
                Let&apos;s plan your next software or digital project
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-2xl">
                Share your goals, required service, and target timeline below—or reach our team directly by email, phone, or WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Fast Reply</span>
                  </div>
                  <div className="text-xs font-semibold text-[#142B4A]">
                    1 Business Day
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] mb-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>IP Ownership</span>
                  </div>
                  <div className="text-xs font-semibold text-[#142B4A]">
                    100% Client Code
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] mb-1">
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>Time Zones</span>
                  </div>
                  <div className="text-xs font-semibold text-[#142B4A]">
                    IST &amp; Global Overlap
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Concierge + Interactive Contact Cards */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <ContactWelcomeCard
                selectedService={initialService}
                selectedPackage={initialPackage}
              />

              <div className="rounded-2xl border border-slate-200/90 bg-[#F6F8FB] p-5 sm:p-6 space-y-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#142B4A]">
                    Direct Channels
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Prefer a direct message or quick call? Reach us here.
                  </p>
                </div>

                <div className="space-y-2.5 text-sm">
                  <a
                    href={`mailto:${brandConfig.contact.email}`}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200/90 px-3.5 py-3 hover:border-[#2563EB]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Email
                        </div>
                        <div className="font-semibold text-[#142B4A] truncate group-hover:text-[#2563EB]">
                          {brandConfig.contact.email}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] flex-shrink-0" />
                  </a>

                  <a
                    href={`tel:${brandConfig.contact.phone.replace(/\s+/g, '')}`}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200/90 px-3.5 py-3 hover:border-[#2563EB]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Phone / Direct Call
                        </div>
                        <div className="font-semibold text-[#142B4A] group-hover:text-[#2563EB]">
                          {brandConfig.contact.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] flex-shrink-0" />
                  </a>

                  <a
                    href={brandConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200/90 px-3.5 py-3 hover:border-emerald-500/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <WhatsAppIcon size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          WhatsApp Chat
                        </div>
                        <div className="font-semibold text-emerald-700 group-hover:underline">
                          Message on WhatsApp
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  </a>

                  <a
                    href={brandConfig.socials.googleReview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200/90 px-3.5 py-3 hover:border-amber-400 hover:shadow-xs transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0">
                        <GoogleIcon size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
                            Google Reviews
                          </span>
                          <span className="text-amber-400 text-xs tracking-tighter">★★★★★</span>
                        </div>
                        <div className="font-semibold text-[#142B4A] group-hover:text-[#2563EB] text-xs">
                          Check Us Out on Google
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] flex-shrink-0" />
                  </a>

                  <div className="flex items-center gap-3 rounded-xl bg-white border border-slate-200/90 px-3.5 py-3">
                    <span className="w-8 h-8 rounded-lg bg-[#F6F8FB] text-[#142B4A] flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                        Engineering Base
                      </div>
                      <div className="font-semibold text-[#142B4A]">
                        {brandConfig.contact.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Structured Form */}
            <div
              id="enquiry-form"
              className="lg:col-span-8 rounded-2xl border border-slate-200/90 bg-white shadow-sm p-6 sm:p-9"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#142B4A]">
                    Project Enquiry &amp; Quotation Form
                  </h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    Fields marked with <span className="text-red-600">*</span> are required.
                  </p>
                </div>

                {initialPackage && (
                  <span className="inline-flex items-center rounded-full bg-[#EFF6FF] border border-[#2563EB]/25 px-3.5 py-1.5 text-xs font-bold text-[#2563EB] flex-shrink-0">
                    Package: {initialPackage}
                  </span>
                )}
              </div>

              <ProjectEnquiryForm
                key={`${initialService}-${initialPackage}`}
                initialService={initialService}
                initialPackage={initialPackage}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Post-Submission Timeline */}
      <section className="bg-[#F6F8FB] border-t border-slate-200/80 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Clear Onboarding Process
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                  What happens after you send your enquiry
                </h2>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                <span>View Project &amp; Maintenance Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <MobileAutoCarousel
            items={NEXT_STEPS}
            keyExtractor={(item) => item.step}
            itemWidthClass="w-[270px]"
            ariaLabel="Onboarding next steps carousel"
            speed={44}
            renderItem={(item) => (
              <div className="h-full rounded-xl bg-white border border-slate-200/90 hover:border-[#2563EB] p-5 flex flex-col justify-between shadow-xs transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#142B4A] text-white font-display text-xs font-extrabold">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-full">
                      {item.timing}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#142B4A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            )}
          />

          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {NEXT_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="h-full rounded-xl bg-white border border-slate-200/90 hover:border-[#2563EB] hover:shadow-md hover:-translate-y-1 p-6 flex flex-col justify-between transition-all duration-200">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#142B4A] text-white font-display text-xs font-extrabold">
                        {item.step}
                      </span>
                      <span className="text-xs font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-1 rounded-full">
                        {item.timing}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#142B4A] mb-2">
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
      </section>
    </div>
  );
}
