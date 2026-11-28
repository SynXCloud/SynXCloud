import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Send,
  Briefcase,
  MapPin,
  Users,
  Globe2,
  Clock,
  Mail,
  Phone
} from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import ContactWelcomeCard from '../components/contact/ContactWelcomeCard';
import { WhatsAppIcon } from '../components/common/SocialIcons';

function RoleTrackCard({ role, isChosen, onSelectRole, tabIndex }) {
  return (
    <div
      className={`h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${isChosen
        ? 'bg-[#F6F8FB] border-[#2563EB] shadow-sm'
        : 'bg-white border-slate-200/90 hover:border-[#2563EB]'
        }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-bold text-[#2563EB]">
            {role.department} &middot; {role.type}
          </span>
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${role.status === 'Actively Hiring'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-[#F6F8FB] text-[#142B4A] border-slate-200'
              }`}
          >
            {role.status}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-[#142B4A] mb-2">{role.title}</h3>

        <div className="flex items-center gap-1.5 text-xs text-[#64748B] mb-3">
          <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>{role.location}</span>
        </div>

        <p className="text-sm text-[#64748B] leading-relaxed mb-4">{role.summary}</p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {role.skills.map((skill) => (
            <span
              key={skill}
              className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#F6F8FB] text-[#182438] border border-slate-200/80"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <button
          type="button"
          tabIndex={tabIndex}
          onClick={() => onSelectRole(role.title)}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline cursor-pointer"
        >
          <span>{isChosen ? 'Selected — Complete Application' : 'Apply for this track'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function CulturePillarCard({ item, idx }) {
  return (
    <div className="h-full p-6 rounded-xl border border-slate-200 bg-[#F6F8FB] hover:border-[#2563EB] hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      <div className="text-xs font-bold text-[#2563EB] mb-2">0{idx + 1}</div>
      <h3 className="font-display text-lg font-bold text-[#142B4A] mb-2">{item.title}</h3>
      <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
    </div>
  );
}

function HiringStepCard({ step }) {
  return (
    <div className="h-full rounded-xl bg-[#F6F8FB] border border-slate-200/90 p-6 hover:border-[#2563EB] hover:bg-white hover:-translate-y-1 hover:shadow-md transition-all duration-300">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#142B4A] text-white font-display text-xs font-extrabold">
          {step.step}
        </span>
        <span className="text-[11px] font-semibold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-0.5 rounded-full">
          {step.timing}
        </span>
      </div>
      <h3 className="font-display text-lg font-bold text-[#142B4A] mb-2">{step.title}</h3>
      <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>
    </div>
  );
}
import { brandConfig } from '../data/siteContent';
import {
  culturePillars,
  roleTracks,
  roleDepartments,
  hiringSteps
} from '../data/careersData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_REGEX = /^https?:\/\/.+/i;

const CAREERS_GREETINGS = [
  'Ready to grow your career with the SynXcloud Consultancy Services team?',
  'Actively hiring BDE, Telecaller, Engineering & Design talent.',
  'Share your profile — founders review every application personally.'
];

export default function CareersPage() {
  const formSectionRef = useRef(null);
  const [formLoadedAt] = useState(() => Date.now());
  const [activeDepartment, setActiveDepartment] = useState('All');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    role: roleTracks[0].title,
    portfolioUrl: '',
    summary: '',
    honeypot: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');

  const selectedTrackObj =
    roleTracks.find((r) => r.title === formData.role) || roleTracks[0];
  const isBusinessSelected = Boolean(selectedTrackObj?.isBusinessTrack);

  const filteredRoles =
    activeDepartment === 'All'
      ? roleTracks
      : roleTracks.filter((r) => r.department === activeDepartment);

  const handleSelectRole = (roleTitle) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    if (formSectionRef.current) {
      formSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (data) => {
    const nextErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.location.trim()) {
      nextErrors.location = 'Please enter your city or region.';
    }
    if (isBusinessSelected) {
      if (data.portfolioUrl.trim() && !URL_REGEX.test(data.portfolioUrl.trim())) {
        nextErrors.portfolioUrl =
          'If provided, please enter a full link starting with https:// (LinkedIn or resume Drive link).';
      }
    } else if (!data.portfolioUrl.trim() || !URL_REGEX.test(data.portfolioUrl.trim())) {
      nextErrors.portfolioUrl =
        'Please provide a full link (starting with https://) to your GitHub, portfolio, or LinkedIn.';
    }
    if (!data.summary.trim() || data.summary.trim().length < 20) {
      nextErrors.summary =
        'Please share a short summary of your experience, skills, or achievements (minimum 20 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (formData.honeypot || Date.now() - formLoadedAt < 1200) {
      return;
    }

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setServerError(
        `Our application submission service is currently unavailable. Please send your resume and note directly to ${brandConfig.contact.email}.`
      );
      return;
    }

    setStatus('submitting');

    const templateParams = {
      user_name: formData.fullName.trim(),
      user_email: formData.email.trim(),
      phone: formData.phone.trim() || 'Not provided',
      subject: `SynXcloud Consultancy Services Careers Application — ${formData.role}`,
      message: [
        `Applicant Name: ${formData.fullName.trim()}`,
        `Email: ${formData.email.trim()}`,
        `Phone / WhatsApp: ${formData.phone.trim() || 'Not provided'}`,
        `Location: ${formData.location.trim()}`,
        `Role / Track: ${formData.role}`,
        `Profile / Resume URL: ${formData.portfolioUrl.trim() || 'Not provided'}`,
        '',
        'Experience & Summary:',
        formData.summary.trim()
      ].join('\n')
    };

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, {
        publicKey
      });

      if (response && response.status >= 200 && response.status < 300) {
        setStatus('success');
      } else {
        throw new Error('Unexpected response from email delivery service.');
      }
    } catch (err) {
      console.error('Careers application error:', err);
      setStatus('error');
      setServerError(
        `Unable to submit your application right now due to a network or server error. Please try again or email ${brandConfig.contact.email}.`
      );
    }
  };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://synxcloud.in/' },
      { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://synxcloud.in/careers' }
    ]
  };

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Careers & Talent Opportunities"
        description="Explore BDE, Telecaller, software engineering, UI/UX design, cloud, and digital growth opportunities at SynXcloud Consultancy Services (remote from West Bengal, India)."
        canonicalPath="/careers"
        schema={schema}
      />

      {/* Compact Two-Column Careers Hero */}
      <section className="bg-[#F6F8FB] border-b border-slate-200/80 py-11 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Careers at SynXcloud Consultancy Services
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#142B4A] tracking-tight leading-[1.13]">
                Grow your career across software, design &amp; client partnerships
              </h1>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed max-w-2xl">
                Based in West Bengal, India, we deliver websites, custom software, mobile apps, and AI workflows globally. We welcome applications from Business Development Executives (BDE), Telecallers, full-stack developers, designers, and growth specialists.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <a href="#open-roles" className="btn-primary text-sm w-full sm:w-auto justify-center">
                  <span>Explore Open Tracks</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => handleSelectRole(roleTracks[0].title)}
                  className="btn-secondary text-sm w-full sm:w-auto justify-center"
                >
                  <span>Apply Directly</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] mb-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>Active Tracks</span>
                  </div>
                  <div className="text-xs font-semibold text-[#142B4A]">
                    Tech, BDE &amp; Telecalling
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] mb-1">
                    <Globe2 className="w-3.5 h-3.5" />
                    <span>Work Mode</span>
                  </div>
                  <div className="text-xs font-semibold text-[#142B4A]">
                    Remote / West Bengal
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#2563EB] mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Review</span>
                  </div>
                  <div className="text-xs font-semibold text-[#142B4A]">
                    Founder-Reviewed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Role Tracks with Department Tabs */}
      <section id="open-roles" className="py-14 sm:py-18 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                Open Role Tracks
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                Roles we actively hire &amp; collaborate in
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-2">
                Filter by department and select any track below to jump straight to the application form with your role pre-selected.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter open roles by department"
            >
              {roleDepartments.map((dept) => {
                const isSelected = activeDepartment === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setActiveDepartment(dept)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${isSelected
                      ? 'bg-[#142B4A] text-white'
                      : 'bg-[#F6F8FB] text-[#182438] border border-slate-200 hover:border-[#142B4A]'
                      }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredRoles.length > 1 && (
            <MobileAutoCarousel
              key={activeDepartment}
              items={filteredRoles}
              keyExtractor={(role) => role.id}
              ariaLabel="Open engineering and consulting tracks"
              itemWidthClass="w-[292px]"
              renderItem={(role, _idx, isDup) => (
                <RoleTrackCard
                  role={role}
                  isChosen={formData.role === role.title}
                  onSelectRole={handleSelectRole}
                  tabIndex={isDup ? -1 : undefined}
                />
              )}
            />
          )}

          <div className={filteredRoles.length > 1 ? 'hidden md:grid md:grid-cols-2 gap-6' : 'grid grid-cols-1 md:grid-cols-2 gap-6'}>
            {filteredRoles.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 75} className="h-full">
                <RoleTrackCard
                  role={role}
                  isChosen={formData.role === role.title}
                  onSelectRole={handleSelectRole}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Two-Column Application Workspace (matching ContactPage structure) */}
      <section ref={formSectionRef} id="apply" className="py-14 sm:py-18 bg-[#F6F8FB] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Hiring Concierge & Direct HR Contact */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <ContactWelcomeCard
                statusBadge="Talent & Hiring Desk"
                badgeLabel="We're Hiring"
                imageSrc="/careers-talent-host.png"
                imageAlt="Friendly SynXcloud Consultancy Services hiring lead welcoming job applicants"
                greetings={CAREERS_GREETINGS}
                customGreeting={
                  formData.role
                    ? `Applying for ${formData.role}? Tell us your story.`
                    : undefined
                }
                footerText="Remote & West Bengal Hiring"
                ctaHref="#careers-form"
                ctaLabel="Complete form"
              />

              <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 space-y-4 shadow-xs">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#142B4A]">
                    Direct Hiring Channels
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Questions about BDE, Telecaller, or tech roles? Reach our team directly.
                  </p>
                </div>

                <div className="space-y-2.5 text-sm">
                  <a
                    href={`mailto:${brandConfig.contact.email}`}
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#F6F8FB] border border-slate-200/90 px-3.5 py-3 hover:border-[#2563EB]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          Careers Email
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
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#F6F8FB] border border-slate-200/90 px-3.5 py-3 hover:border-[#2563EB]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          HR / Call Desk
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
                    className="flex items-center justify-between gap-3 rounded-xl bg-[#F6F8FB] border border-slate-200/90 px-3.5 py-3 hover:border-emerald-500/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <WhatsAppIcon size={16} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                          WhatsApp
                        </div>
                        <div className="font-semibold text-emerald-700 group-hover:underline">
                          Message Hiring Desk
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Elevated Application Form Card */}
            <div
              id="careers-form"
              className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-9"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-slate-100">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-1.5">
                    <Briefcase className="w-4 h-4" />
                    <span>Application Form</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                    Introduce yourself to our team
                  </h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    Share your profile details and a short overview of your experience.
                  </p>
                </div>

                {formData.role && (
                  <span className="inline-flex items-center rounded-full bg-[#EFF6FF] border border-[#2563EB]/25 px-3.5 py-1.5 text-xs font-bold text-[#2563EB] flex-shrink-0">
                    Track: {formData.role}
                  </span>
                )}
              </div>

              {status === 'success' ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#142B4A] mb-2">
                    Application Received
                  </h3>
                  <p className="text-sm sm:text-base text-[#182438] max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. We have received your application for{' '}
                    <strong>{formData.role}</strong> and will reach out to <strong>{formData.email}</strong> if your background matches an active or upcoming opening.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        location: '',
                        role: roleTracks[0].title,
                        portfolioUrl: '',
                        summary: '',
                        honeypot: ''
                      });
                      setErrors({});
                      setStatus('idle');
                    }}
                    className="btn-secondary text-sm"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {status === 'error' && serverError && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-800"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Unable to submit application</p>
                        <p className="mt-0.5">{serverError}</p>
                      </div>
                    </div>
                  )}

                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="career_website">Website</label>
                    <input
                      id="career_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={handleChange('honeypot')}
                    />
                  </div>

                  {/* Section 01 */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      <span>01</span>
                      <span className="text-slate-300">/</span>
                      <span className="text-[#142B4A]">Candidate Details</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="careerFullName" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                          Full name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="careerFullName"
                          type="text"
                          required
                          placeholder="Your full name"
                          value={formData.fullName}
                          onChange={handleChange('fullName')}
                          aria-invalid={Boolean(errors.fullName)}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="careerEmail" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                          Email address <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="careerEmail"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange('email')}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="careerPhone" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="careerPhone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange('phone')}
                        />
                      </div>

                      <div>
                        <label htmlFor="careerLocation" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                          Location (City / State) <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="careerLocation"
                          type="text"
                          required
                          placeholder="e.g. Kolkata, West Bengal"
                          value={formData.location}
                          onChange={handleChange('location')}
                          aria-invalid={Boolean(errors.location)}
                        />
                        {errors.location && (
                          <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.location}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Section 02 */}
                  <div className="pt-5 border-t border-slate-200/80 space-y-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      <span>02</span>
                      <span className="text-slate-300">/</span>
                      <span className="text-[#142B4A]">Role Track &amp; Profile</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="careerRole" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                          Role / Area of interest <span className="text-red-600">*</span>
                        </label>
                        <select id="careerRole" value={formData.role} onChange={handleChange('role')}>
                          {roleTracks.map((r) => (
                            <option key={r.id} value={r.title}>
                              {r.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="careerPortfolio" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                          {isBusinessSelected
                            ? 'LinkedIn or Resume Drive URL (optional)'
                            : 'GitHub, Portfolio, or LinkedIn URL'}{' '}
                          {!isBusinessSelected && <span className="text-red-600">*</span>}
                        </label>
                        <input
                          id="careerPortfolio"
                          type="text"
                          required={!isBusinessSelected}
                          placeholder={
                            isBusinessSelected
                              ? 'https://linkedin.com/in/your-profile'
                              : 'https://github.com/username'
                          }
                          value={formData.portfolioUrl}
                          onChange={handleChange('portfolioUrl')}
                          aria-invalid={Boolean(errors.portfolioUrl)}
                        />
                        {errors.portfolioUrl && (
                          <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.portfolioUrl}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="careerSummary" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
                        {isBusinessSelected
                          ? 'Sales, communication & outreach experience'
                          : 'Experience & notable projects'}{' '}
                        <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        id="careerSummary"
                        rows={5}
                        required
                        placeholder={
                          isBusinessSelected
                            ? 'Tell us about your calling/outreach experience, languages spoken, B2B lead generation work, and availability...'
                            : 'Briefly describe your primary skills, projects you have built, and your availability...'
                        }
                        value={formData.summary}
                        onChange={handleChange('summary')}
                        aria-invalid={Boolean(errors.summary)}
                      />
                      {errors.summary && (
                        <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.summary}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-accent disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                      <span>{status === 'submitting' ? 'Submitting application...' : 'Submit Application'}</span>
                    </button>
                    <p className="text-xs text-[#64748B]">
                      Or email your CV / portfolio to{' '}
                      <a href={`mailto:${brandConfig.contact.email}`} className="text-[#2563EB] hover:underline">
                        {brandConfig.contact.email}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Culture & Evaluation Timeline */}
      <section className="py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <Reveal>
              <div className="max-w-2xl mb-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                  Working With Us
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                  What working at SynXcloud Consultancy Services looks like
                </h2>
              </div>
            </Reveal>

            <MobileAutoCarousel
              items={culturePillars}
              keyExtractor={(item) => item.title}
              ariaLabel="What working at SynXcloud Consultancy Services looks like"
              itemWidthClass="w-[270px]"
              renderItem={(item, idx) => <CulturePillarCard item={item} idx={idx} />}
            />

            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {culturePillars.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 75} className="h-full">
                  <CulturePillarCard item={item} idx={idx} />
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-2">
                    Evaluation Process
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A]">
                    How our hiring &amp; onboarding works
                  </h2>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>Meet Our Founding Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <MobileAutoCarousel
              items={hiringSteps}
              keyExtractor={(step) => step.step}
              ariaLabel="Evaluation and onboarding process"
              itemWidthClass="w-[270px]"
              renderItem={(step) => <HiringStepCard step={step} />}
            />

            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hiringSteps.map((s, idx) => (
                <Reveal key={s.step} delay={idx * 75} className="h-full">
                  <HiringStepCard step={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
