import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { brandConfig } from '../../data/siteContent';
import { servicesData } from '../../data/servicesData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

const BUDGET_OPTIONS = [
  'Not decided yet',
  'Under $1,500 / ₹1,00,000',
  '$1,500 – $5,000 / ₹1L – ₹4L',
  '$5,000 – $15,000 / ₹4L – ₹12L',
  '$15,000+ / ₹12L+'
];

const COUNTRY_OPTIONS = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'United Arab Emirates',
  'India',
  'Singapore',
  'Germany',
  'Other Country'
];

const COMMUNICATION_METHODS = ['Email', 'WhatsApp', 'Phone / Video Call'];

function resolveInitialService(param) {
  if (!param) return servicesData[0].title;
  const matched = servicesData.find(
    (s) => s.slug === param || s.title.toLowerCase() === param.toLowerCase()
  );
  return matched ? matched.title : servicesData[0].title;
}

export default function ProjectEnquiryForm({ initialService = '', initialPackage = '' }) {
  const [formLoadedAt] = useState(() => Date.now());
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'United States',
    company: '',
    service: resolveInitialService(initialService),
    budget: BUDGET_OPTIONS[0],
    preferredMethod: COMMUNICATION_METHODS[0],
    description: initialPackage ? `Interested in package: ${initialPackage}\n\n` : '',
    honeypot: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');

  const validate = (data) => {
    const nextErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (data.phone.trim() && !PHONE_REGEX.test(data.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number or leave this field blank.';
    }
    if (!data.country.trim()) {
      nextErrors.country = 'Please select your country.';
    }
    if (!data.service) {
      nextErrors.service = 'Please select the service required.';
    }
    if (!data.description.trim() || data.description.trim().length < 20) {
      nextErrors.description =
        'Please share at least a brief overview of your project (minimum 20 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    // Spam protection: honeypot + rapid bot submission check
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
        `Our enquiry email service is currently unavailable. Please email us directly at ${brandConfig.contact.email}.`
      );
      return;
    }

    setStatus('submitting');

    const templateParams = {
      user_name: formData.fullName.trim(),
      user_email: formData.email.trim(),
      phone: formData.phone.trim() || 'Not provided',
      subject: `SynXcloud Consultancy Services Enquiry (${formData.country}) — ${formData.service}`,
      message: [
        `Full Name: ${formData.fullName.trim()}`,
        `Business Email: ${formData.email.trim()}`,
        `Phone Number: ${formData.phone.trim() || 'Not provided'}`,
        `Country: ${formData.country}`,
        `Company Name: ${formData.company.trim() || 'Not provided'}`,
        `Service Required: ${formData.service}`,
        `Estimated Project Budget: ${formData.budget}`,
        `Preferred Communication Method: ${formData.preferredMethod}`,
        '',
        'Project Details:',
        formData.description.trim()
      ].join('\n')
    };

    try {
      const response = await emailjs.send(serviceId, templateId, templateParams, {
        publicKey
      });

      if (response && response.status >= 200 && response.status < 300) {
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead');
        }
        setStatus('success');
      } else {
        throw new Error('Unexpected response from email delivery service.');
      }
    } catch (err) {
      console.error('Enquiry submission failed:', err);
      setStatus('error');
      setServerError(
        `We could not deliver your enquiry right now due to a network or server error. Please try again or email us directly at ${brandConfig.contact.email}.`
      );
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-8 text-center"
      >
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#142B4A] mb-2">
          Thank you for your enquiry
        </h3>
        <p className="text-sm sm:text-base text-[#182438] max-w-md mx-auto mb-6 leading-relaxed">
          We have received your brief for <strong>{formData.service}</strong> and will reply to{' '}
          <strong>{formData.email}</strong> via <strong>{formData.preferredMethod}</strong>.{' '}
          {brandConfig.contact.responseExpectation}
        </p>
        <button
          type="button"
          onClick={() => {
            setFormData({
              fullName: '',
              email: '',
              phone: '',
              country: 'United States',
              company: '',
              service: servicesData[0].title,
              budget: BUDGET_OPTIONS[0],
              preferredMethod: COMMUNICATION_METHODS[0],
              description: '',
              honeypot: ''
            });
            setErrors({});
            setStatus('idle');
          }}
          className="btn-secondary text-sm"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === 'error' && serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to submit enquiry</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {/* Anti-bot honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.honeypot}
          onChange={handleChange('honeypot')}
        />
      </div>

      <div className="space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          <span>01</span>
          <span className="text-slate-300">/</span>
          <span className="text-[#142B4A]">Your Contact Details</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Full name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={formData.fullName}
            onChange={handleChange('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-600 font-medium">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Business email <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="name@company.com"
            value={formData.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600 font-medium">
              {errors.email}
            </p>
          )}
        </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 (555) 010-2030"
            value={formData.phone}
            onChange={handleChange('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-600 font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Country <span className="text-red-600">*</span>
          </label>
          <select
            id="country"
            value={formData.country}
            onChange={handleChange('country')}
            aria-invalid={Boolean(errors.country)}
          >
            {COUNTRY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Company name
          </label>
          <input
            id="company"
            type="text"
            placeholder="Company or organization"
            value={formData.company}
            onChange={handleChange('company')}
          />
        </div>
        </div>
      </div>

      <div className="pt-5 border-t border-slate-200/80 space-y-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          <span>02</span>
          <span className="text-slate-300">/</span>
          <span className="text-[#142B4A]">Project Scope &amp; Requirements</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="service" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Service required <span className="text-red-600">*</span>
          </label>
          <select
            id="service"
            value={formData.service}
            onChange={handleChange('service')}
            aria-invalid={Boolean(errors.service)}
          >
            {servicesData.map((svc) => (
              <option key={svc.slug} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="General / Multiple Services">General / Multiple Services</option>
          </select>
        </div>

        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Estimated budget <span className="text-[#64748B] font-normal">(optional)</span>
          </label>
          <select id="budget" value={formData.budget} onChange={handleChange('budget')}>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="preferredMethod" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
            Preferred contact method
          </label>
          <select
            id="preferredMethod"
            value={formData.preferredMethod}
            onChange={handleChange('preferredMethod')}
          >
            {COMMUNICATION_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-[#142B4A] mb-1.5">
          Project details <span className="text-red-600">*</span>
        </label>
        <textarea
          id="description"
          rows={5}
          required
          placeholder="Tell us about your business goals, key features or technical challenges, and target timeline..."
          value={formData.description}
          onChange={handleChange('description')}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
          {errors.description && (
            <p id="description-error" className="mt-1.5 text-xs text-red-600 font-medium">
              {errors.description}
            </p>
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
          <span>{status === 'submitting' ? 'Sending enquiry...' : 'Send Enquiry'}</span>
        </button>
        <p className="text-xs text-[#64748B]">
          {brandConfig.contact.responseExpectation}
        </p>
      </div>
    </form>
  );
}
