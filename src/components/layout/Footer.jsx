import { Link } from 'react-router-dom';
import { Mail, Globe, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { brandConfig, globalMarketsSummary } from '../../data/siteContent';
import { servicesData } from '../../data/servicesData';
import { LinkedinIcon, FacebookIcon, InstagramIcon, GoogleIcon, WhatsAppIcon } from '../common/SocialIcons';

const COMPANY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Work', to: '/projects' },
  { label: 'Packages & Care', to: '/packages' },
  { label: 'Industries', to: '/industries' },
  { label: 'Careers', to: '/careers' },
  { label: 'Insights', to: '/insights' }
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1830] text-slate-200 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-16">
        {/* Main Organized Navigation & Brand Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Brand Identity, Contact Details & Direct Channels */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              aria-label="SynXcloud Consultancy Services Home"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              <img
                src={brandConfig.logo}
                alt="SynXcloud Consultancy Services"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {brandConfig.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#60A5FA] flex-shrink-0" />
                <span>{brandConfig.contact.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#60A5FA] flex-shrink-0" />
                <a
                  href={`mailto:${brandConfig.contact.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {brandConfig.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#60A5FA] flex-shrink-0" />
                <a
                  href={`tel:${brandConfig.contact.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors"
                >
                  {brandConfig.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#60A5FA] flex-shrink-0" />
                <a
                  href={brandConfig.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  synxcloud.in
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={brandConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="SynXcloud Consultancy Services on LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#2563EB] text-white flex items-center justify-center transition-colors"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={brandConfig.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="SynXcloud Consultancy Services on Facebook"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#2563EB] text-white flex items-center justify-center transition-colors"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href={brandConfig.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="SynXcloud Consultancy Services on Instagram"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#E4405F] text-white flex items-center justify-center transition-colors"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={brandConfig.socials.googleReview}
                target="_blank"
                rel="noreferrer"
                aria-label="SynXcloud Consultancy Services on Google"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white text-white flex items-center justify-center transition-colors group"
                title="Google Reviews"
              >
                <GoogleIcon size={16} />
              </a>
              <a
                href={brandConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with SynXcloud Consultancy Services on WhatsApp"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors"
              >
                <WhatsAppIcon size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services Matrix (2 clean balanced sub-columns) */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                Services
              </h3>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#60A5FA] hover:text-white transition-colors"
              >
                <span>All 10 services</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug} className="min-w-0">
                  <Link
                    to={`/services/${service.slug}`}
                    className="block text-slate-300 hover:text-white transition-colors leading-snug"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columns 3 & 4: Company & Global Markets (side-by-side 2-col on mobile/tablet, separate columns on desktop) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 sm:gap-8">
            <div>
              <div className="border-b border-white/10 pb-3 mb-4">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                  Company
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-[#60A5FA] hover:text-white font-semibold transition-colors"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="border-b border-white/10 pb-3 mb-4">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                  Global Markets
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/global"
                    className="text-[#60A5FA] hover:text-white font-semibold transition-colors"
                  >
                    Global Delivery
                  </Link>
                </li>
                {globalMarketsSummary.map((m) => (
                  <li key={m.slug}>
                    <Link
                      to={`/locations/${m.slug}`}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {m.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Location & Dedicated Legal Bar */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} {brandConfig.companyName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="text-slate-300 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="text-slate-300 hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="hidden sm:inline text-slate-600">&middot;</span>
            <span className="text-slate-400">West Bengal, India &middot; Serving worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
