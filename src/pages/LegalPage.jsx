import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import { brandConfig } from '../data/siteContent';

export function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-[#172033]">
      <SEO
        title="Privacy Policy"
        description="SynXcloud Consultancy Services Privacy Policy describing how enquiry details and website communications are handled."
        canonicalPath="/privacy-policy"
      />

      <section className="bg-[#F5F7FA] border-b border-slate-200 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#64748B]">Last updated: November 2026</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#172033] leading-relaxed">
          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              1. Information We Collect
            </h2>
            <p className="text-[#64748B]">
              When you submit a project enquiry on {brandConfig.website}, we collect the information you voluntarily provide, including your name, business email address, phone number (if provided), company name, service interest, and project description.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              2. How We Use Your Information
            </h2>
            <p className="text-[#64748B]">
              We use your contact details strictly to respond to your enquiry, prepare project estimates or proposals, and communicate regarding services you have requested. We do not sell, rent, or trade your personal information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              3. Data Security &amp; Retention
            </h2>
            <p className="text-[#64748B]">
              We take reasonable technical and organizational measures to protect enquiry submissions. We retain enquiry correspondence only as long as needed to communicate about your project or comply with applicable obligations.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              4. Contact Regarding Privacy
            </h2>
            <p className="text-[#64748B]">
              If you wish to request access, correction, or deletion of information you submitted, please email us at{' '}
              <a href={`mailto:${brandConfig.contact.email}`} className="text-[#2563EB] hover:underline">
                {brandConfig.contact.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <Link to="/contact" className="text-sm font-semibold text-[#2563EB] hover:underline">
              &larr; Return to Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  return (
    <div className="bg-white text-[#172033]">
      <SEO
        title="Terms & Conditions"
        description="Terms and conditions governing use of the SynXcloud Consultancy Services website and general service enquiries."
        canonicalPath="/terms-and-conditions"
      />

      <section className="bg-[#F5F7FA] border-b border-slate-200 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] mb-2">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#64748B]">Last updated: November 2026</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#172033] leading-relaxed">
          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              1. Website Purpose
            </h2>
            <p className="text-[#64748B]">
              This website provides general information about {brandConfig.companyName}&apos;s software development, web design, and digital solution services. Submitting an enquiry does not constitute a binding contract until a formal project proposal or statement of work is agreed upon in writing.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              2. Intellectual Property
            </h2>
            <p className="text-[#64748B]">
              All branding, text, and original showcase assets published on {brandConfig.website} belong to SynXcloud Consultancy Services unless otherwise noted. Ownership of custom client deliverables is governed by the specific project agreement executed for that engagement.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              3. Project Scope &amp; Quotations
            </h2>
            <p className="text-[#64748B]">
              Any timelines or estimates discussed during initial discovery are subject to confirmed project specifications and timely client feedback.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
              4. Questions
            </h2>
            <p className="text-[#64748B]">
              For any questions regarding these terms, please write to{' '}
              <a href={`mailto:${brandConfig.contact.email}`} className="text-[#2563EB] hover:underline">
                {brandConfig.contact.email}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <Link to="/" className="text-sm font-semibold text-[#2563EB] hover:underline">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
