import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Eye,
  Cpu,
  Layers,
  ShieldCheck,
  Target,
  Compass
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { SITE_URL, buildBreadcrumbSchema } from '../utils/seoSchemas';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import {
  AboutHeroBlueprint,
  DeliveryMethodologyExplorer
} from '../components/about/AboutInteractivePanels';
import { brandConfig } from '../data/siteContent';
// import { LinkedinIcon } from '../components/common/SocialIcons';

const CORE_VALUES = [
  {
    step: '01',
    icon: Eye,
    title: 'Clarity & Transparency',
    desc: 'Honest timelines, realistic scope estimates, and clear communication at every milestone.'
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Engineering Craft',
    desc: 'Clean, modular codebases and structured APIs built for everyday maintainability.'
  },
  {
    step: '03',
    icon: Layers,
    title: 'Human-Centered Design',
    desc: 'Interfaces focused on legibility, responsive accessibility, and frictionless user journeys.'
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Long-Term Partnership',
    desc: 'Accountability that continues after launch through reliable support and iterative care.'
  }
];

const WHY_WORK_WITH_US = [
  'Direct collaboration with the founders and engineers building your product',
  'Practical technology choices suited to your stage, team, and budget',
  'Structured milestone demos and shared repository visibility',
  'Full ownership of source code, domains, and cloud infrastructure transferred to you'
];

function CoreValueCard({ val }) {
  const Icon = val.icon;
  return (
    <div className="group h-full bg-[#F6F8FB] border border-slate-200/90 rounded-2xl p-6 hover:border-[#2563EB] hover:bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white flex items-center justify-center transition-colors">
          <Icon className="w-5 h-5" />
        </span>
        <span className="text-xs font-bold text-[#2563EB]">{val.step}</span>
      </div>
      <h3 className="font-display text-lg font-bold text-[#142B4A] group-hover:text-[#2563EB] mb-2 transition-colors">
        {val.title}
      </h3>
      <p className="text-sm text-[#64748B] leading-relaxed">{val.desc}</p>
    </div>
  );
}

/*
function TeamMemberCard({ member, isDuplicate = false, isMobileSlide = false }) {
  const imageBlock = (
    <div className="aspect-[4/5] bg-[#525c69] overflow-hidden border-b border-slate-200">
      <img
        src={member.image}
        alt={`${member.name} — ${member.role}`}
        loading={isMobileSlide ? 'eager' : 'lazy'}
        className={`w-full h-full object-cover ${member.imagePosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.03]`}
      />
    </div>
  );

  return (
    <div className="group h-full bg-white border border-slate-200/90 hover:border-[#2563EB] rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div>
        {isMobileSlide ? imageBlock : <Reveal variant="clip">{imageBlock}</Reveal>}
        <div className="p-5 sm:p-6">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#142B4A]">{member.name}</h3>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mt-1 mb-2.5">
            {member.role}
          </p>
          <p className={`text-sm text-[#64748B] leading-relaxed ${isMobileSlide ? 'line-clamp-3' : ''}`}>
            {member.bio}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-slate-100 flex items-center justify-between">
        <a
          href={member.linkedin}
          target="_blank"
          rel="noreferrer"
          tabIndex={isDuplicate ? -1 : undefined}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#142B4A] hover:text-[#2563EB] transition-colors"
        >
          <LinkedinIcon size={15} />
          <span>LinkedIn Profile</span>
        </a>
        <span className="text-[11px] font-medium text-[#64748B]">West Bengal, IN</span>
      </div>
    </div>
  );
}
*/

export default function AboutPage() {
  const aboutSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About SynXcloud Consultancy Services',
      url: `${SITE_URL}/about`,
      mainEntity: {
        '@type': 'Organization',
        name: brandConfig.companyName,
        url: SITE_URL,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Kolkata',
          addressRegion: 'West Bengal',
          addressCountry: 'IN'
        },
        sameAs: [
          brandConfig.socials.linkedin,
          brandConfig.socials.facebook,
          brandConfig.socials.instagram,
          brandConfig.socials.googleReview
        ],
        founder: brandConfig.team.map((m) => ({
          '@type': 'Person',
          name: m.name,
          jobTitle: m.role,
          sameAs: m.linkedin
        }))
      }
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' }
    ])
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="About SynXcloud Consultancy Services"
        description="Learn about SynXcloud Consultancy Services—operating from Kolkata, West Bengal, India to deliver custom software, web development, AI automation, and cloud solutions worldwide."
        canonicalPath="/about"
        keywords="About SynXcloud Consultancy Services, Karan Purkait, Shuvadeep Mondal, Puskar Roy, Kolkata software consultancy, West Bengal software development"
        schema={aboutSchema}
      />

      {/* Two-Column Company Hero + Live Snapshot */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                About SynXcloud Consultancy Services
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.13]">
                Your technology partner for digital transformation and business growth
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
                Operating from West Bengal, India, SynXcloud Consultancy Services partners with startups, SMEs, and established organizations worldwide to design and engineer dependable websites, custom software, mobile applications, AI workflows, and cloud systems.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center">
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {/* <a href="#leadership" className="btn-secondary w-full sm:w-auto justify-center">
                  <span>Meet Founding Team</span>
                </a> */}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <AboutHeroBlueprint />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision with Editorial Visuals */}
      <section className="py-12 sm:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <Reveal>
            <div className="h-full p-7 sm:p-8 rounded-2xl border border-slate-200/90 hover:border-[#2563EB] bg-white shadow-xs hover:shadow-md transition-all">
              <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-5">
                <Target className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Our Mission
              </p>
              <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-3">
                Deliver practical, well-engineered digital systems
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                Our mission is to help businesses modernize operations, serve customers more effectively, and ship reliable software without bloated consulting overhead or unnecessary technical complexity.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="h-full p-7 sm:p-8 rounded-2xl border border-slate-200/90 hover:border-[#2563EB] bg-[#F6F8FB] hover:bg-white hover:shadow-md transition-all">
              <div className="w-11 h-11 rounded-xl bg-[#142B4A] text-white flex items-center justify-center mb-5">
                <Compass className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Our Vision
              </p>
              <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-3">
                Enduring remote partnerships across global markets
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
                We aim to be the long-term engineering consultancy businesses rely on from initial website or MVP launch through multi-year product growth and cloud reliability.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Delivery Blueprint */}
      <section className="py-12 sm:py-18 bg-[#F6F8FB] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                How We Deliver
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                Explore our end-to-end engineering methodology
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-2">
                Select any stage below to see how we take projects from initial discovery to full client code handover.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <DeliveryMethodologyExplorer />
          </Reveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Core Values
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                Principles guiding every engagement
              </h2>
            </div>
          </Reveal>

          <MobileAutoCarousel
            items={CORE_VALUES}
            keyExtractor={(v) => v.title}
            itemWidthClass="w-[265px]"
            ariaLabel="Core values carousel"
            speed={46}
            renderItem={(val) => <CoreValueCard val={val} />}
          />

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.05}>
                <CoreValueCard val={val} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Development Philosophy & Editorial Collaboration Card */}
      <section className="py-12 sm:py-16 bg-[#F6F8FB] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
              Development Philosophy
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] leading-snug">
              Maintainability, performance, and clarity from day one
            </h2>
            <p className="text-base text-[#64748B] leading-relaxed">
              We avoid unnecessary complexity and short-lived trends. Instead, we focus on semantic architecture, clean relational data models, responsive mobile-first design, and automated build verification so your software stays dependable years after launch.
            </p>

            <div className="p-5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB]/50 transition-colors flex items-start gap-3">
              <Globe2 className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
              <div className="text-sm text-[#64748B]">
                <strong className="text-[#142B4A] block mb-1">Global Business Approach</strong>
                Based in West Bengal, India, we serve businesses worldwide across North America, Europe, the Middle East, and Asia-Pacific through structured remote development partnerships.{' '}
                <Link to="/global" className="text-[#2563EB] font-semibold hover:underline">
                  Learn how our global delivery works &rarr;
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="bg-white border border-slate-200/90 hover:border-[#2563EB]/40 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all">
              <Reveal variant="clip">
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src="/insights/custom-software-vs-saas.jpg"
                    alt="Engineers collaborating over software system architecture diagrams"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold text-[#142B4A] mb-4">
                  Why businesses partner with SynXcloud Consultancy Services
                </h3>
                <ul className="space-y-3.5">
                  {WHY_WORK_WITH_US.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#182438]">
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] flex-shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Verified Founding Team (temporarily commented out)
      <section id="leadership" className="py-12 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Leadership
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                  Founding Team
                </h2>
                <p className="text-sm sm:text-base text-[#64748B] mt-2">
                  SynXcloud Consultancy Services is led directly by its founders across engineering, systems architecture, and delivery operations.
                </p>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline flex-shrink-0"
              >
                <span>View Engagement Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <MobileAutoCarousel
            items={brandConfig.team}
            keyExtractor={(m) => m.name}
            itemWidthClass="w-[270px]"
            ariaLabel="Founding team carousel"
            speed={46}
            showControls
            hintText="Swipe or tap to view leadership"
            renderItem={(member, _idx, isDup) => (
              <TeamMemberCard member={member} isDuplicate={isDup} isMobileSlide />
            )}
          />

          <div className="hidden md:grid md:grid-cols-3 gap-7">
            {brandConfig.team.map((member, idx) => (
              <Reveal key={member.name} delay={idx * 0.05}>
                <TeamMemberCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* CTA */}
      <section className="bg-[#142B4A] text-white py-14 sm:py-16">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-3">
              Ready to discuss your upcoming project?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mb-7 max-w-xl mx-auto">
              Reach out to our team in West Bengal, India to schedule a discovery conversation or request a tailored proposal.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5">
              <Link to="/contact" className="btn-accent w-full sm:w-auto justify-center px-7 py-3.5">
                <span>Contact SynXcloud Consultancy Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/careers"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-3.5 rounded-lg border border-white/25 text-white hover:bg-white/10 font-semibold text-sm transition-colors"
              >
                <span>Explore Careers</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
