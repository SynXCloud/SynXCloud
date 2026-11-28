import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X, ArrowRight, Globe2 } from 'lucide-react';
import { brandConfig } from '../../data/siteContent';
import { servicesData } from '../../data/servicesData';
import { industriesData } from '../../data/industriesData';

function NavTabLink({ to, label, active }) {
  return (
    <Link
      to={to}
      className={`relative px-2.5 xl:px-3.5 py-2 rounded-lg text-sm transition-colors whitespace-nowrap ${
        active
          ? 'text-[#2563EB] font-semibold'
          : 'font-medium text-[#182438] hover:text-[#2563EB] hover:bg-[#F6F8FB]/70'
      }`}
    >
      {active && (
        <motion.span
          layoutId="navbar-active-indicator"
          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
          className="absolute inset-0 rounded-lg bg-[#EFF6FF] -z-10"
        />
      )}
      <span>{label}</span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'services' | 'industries' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();
  const [prevPath, setPrevPath] = useState(location.pathname);
  const prefersReduced = useReducedMotion();

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileSection(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <motion.header
      ref={navRef}
      initial={prefersReduced ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-3 sm:top-4 z-40 w-full px-3 sm:px-6 lg:px-8 pt-3 pb-1 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-7xl mx-auto px-4 sm:px-6 h-16 rounded-2xl border flex items-center justify-between gap-3 transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-[0_16px_38px_-12px_rgba(15,23,42,0.18)]'
            : 'bg-white/90 backdrop-blur-md border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.12)]'
        }`}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="SynXCloud Consultancy Services Home"
          className="flex items-center flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md transition-transform duration-200 hover:opacity-95"
        >
          <img
            src={brandConfig.logo}
            alt="SynXCloud Consultancy Services"
            className="h-9 sm:h-10 xl:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links: Home | Services | Industries | Our Work | About | Careers | Insights | Contact */}
        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          <NavTabLink to="/" label="Home" active={isActive('/')} />

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))}
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              className={`relative flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap cursor-pointer ${
                isActive('/services')
                  ? 'text-[#2563EB] font-semibold'
                  : 'font-medium text-[#182438] hover:text-[#2563EB] hover:bg-[#F6F8FB]/70'
              }`}
            >
              {isActive('/services') && (
                <motion.span
                  layoutId="navbar-active-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-[#EFF6FF] -z-10"
                />
              )}
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180 text-[#2563EB]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full pt-2 w-[580px] z-50"
                >
                  <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-5">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Consultancy Services
                      </span>
                      <Link
                        to="/services"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                      >
                        <span>All 10 services</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-3">
                      {servicesData.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className={`p-2.5 rounded-lg transition-colors block ${
                            location.pathname === `/services/${service.slug}`
                              ? 'bg-[#EFF6FF] text-[#2563EB]'
                              : 'hover:bg-[#F6F8FB]'
                          }`}
                        >
                          <div className="text-sm font-semibold text-[#142B4A]">
                            {service.shortTitle}
                          </div>
                          <div className="text-xs text-[#64748B] line-clamp-1 mt-0.5">
                            {service.category}
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <Link
                        to="/packages"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#F6F8FB] hover:bg-blue-50/70 transition-colors"
                      >
                        <span className="text-xs font-semibold text-[#142B4A]">
                          Project &amp; Maintenance Packages
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#2563EB]" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('industries')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'industries' ? null : 'industries'))}
              aria-expanded={openDropdown === 'industries'}
              aria-haspopup="true"
              className={`relative flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-lg text-sm transition-colors whitespace-nowrap cursor-pointer ${
                isActive('/industries') || isActive('/global') || isActive('/locations')
                  ? 'text-[#2563EB] font-semibold'
                  : 'font-medium text-[#182438] hover:text-[#2563EB] hover:bg-[#F6F8FB]/70'
              }`}
            >
              {(isActive('/industries') || isActive('/global') || isActive('/locations')) && (
                <motion.span
                  layoutId="navbar-active-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-[#EFF6FF] -z-10"
                />
              )}
              <span>Industries</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  openDropdown === 'industries' ? 'rotate-180 text-[#2563EB]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === 'industries' && (
                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.985 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-full pt-2 w-[480px] z-50"
                >
                  <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-5">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Industries We Serve
                      </span>
                      <Link
                        to="/industries"
                        onClick={() => setOpenDropdown(null)}
                        className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
                      >
                        <span>View all industries</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-3">
                      {industriesData.map((ind) => (
                        <Link
                          key={ind.slug}
                          to={`/industries/${ind.slug}`}
                          onClick={() => setOpenDropdown(null)}
                          className="p-2 rounded-lg text-sm font-medium text-[#142B4A] hover:bg-[#F6F8FB] hover:text-[#2563EB] transition-colors"
                        >
                          {ind.name}
                        </Link>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <Link
                        to="/global"
                        onClick={() => setOpenDropdown(null)}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#F6F8FB] hover:bg-blue-50/70 transition-colors"
                      >
                        <span className="flex items-center gap-2 text-xs font-semibold text-[#142B4A]">
                          <Globe2 className="w-4 h-4 text-[#2563EB]" />
                          <span>Global Remote Delivery &amp; Regional Markets</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#2563EB]" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavTabLink to="/projects" label="Our Work" active={isActive('/projects')} />
          <NavTabLink to="/about" label="About" active={isActive('/about')} />
          <NavTabLink to="/careers" label="Careers" active={isActive('/careers')} />
          <NavTabLink to="/insights" label="Insights" active={isActive('/insights')} />
          <NavTabLink to="/contact" label="Contact" active={isActive('/contact')} />
        </div>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center flex-shrink-0">
          <Link
            to="/contact"
            className="btn-primary group text-sm px-5 py-2.5 rounded-xl shadow-[0_8px_20px_-6px_rgba(37,99,235,0.34)] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(37,99,235,0.48)] transition-all duration-200 whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 rounded-lg text-[#142B4A] hover:bg-[#F6F8FB] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto lg:hidden fixed inset-x-3 sm:inset-x-6 top-22 bottom-4 rounded-2xl bg-white border border-slate-200 shadow-2xl z-50 overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-1.5">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive('/') ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-[#182438]'
                }`}
              >
                Home
              </Link>

              {/* Expandable Services */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSection((s) => (s === 'services' ? null : 'services'))}
                  aria-expanded={mobileSection === 'services'}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium text-[#182438] hover:bg-[#F6F8FB] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'services' && (
                  <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                    <Link
                      to="/services"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-2 text-sm font-semibold text-[#2563EB]"
                    >
                      All Services Overview
                    </Link>
                    <Link
                      to="/packages"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-2 text-sm font-semibold text-[#142B4A] hover:text-[#2563EB]"
                    >
                      Packages &amp; Maintenance
                    </Link>
                    {servicesData.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 px-2 text-sm text-[#182438] hover:text-[#2563EB]"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Expandable Industries */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileSection((s) => (s === 'industries' ? null : 'industries'))}
                  aria-expanded={mobileSection === 'industries'}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium text-[#182438] hover:bg-[#F6F8FB] cursor-pointer"
                >
                  <span>Industries &amp; Global</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileSection === 'industries' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileSection === 'industries' && (
                  <div className="mt-1 ml-3 pl-3 border-l border-slate-200 space-y-1">
                    <Link
                      to="/industries"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-2 text-sm font-semibold text-[#2563EB]"
                    >
                      All Industries
                    </Link>
                    {industriesData.map((ind) => (
                      <Link
                        key={ind.slug}
                        to={`/industries/${ind.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 px-2 text-sm text-[#182438] hover:text-[#2563EB]"
                      >
                        {ind.name}
                      </Link>
                    ))}
                    <Link
                      to="/global"
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 px-2 text-sm font-semibold text-[#142B4A]"
                    >
                      Global Remote Delivery
                    </Link>
                  </div>
                )}
              </div>

              <Link
                to="/projects"
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive('/projects') ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-[#182438]'
                }`}
              >
                Our Work
              </Link>

              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive('/about') ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-[#182438]'
                }`}
              >
                About
              </Link>

              <Link
                to="/careers"
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive('/careers') ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-[#182438]'
                }`}
              >
                Careers
              </Link>

              <Link
                to="/insights"
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive('/insights') ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-[#182438]'
                }`}
              >
                Insights
              </Link>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive('/contact') ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold' : 'text-[#182438]'
                }`}
              >
                Contact
              </Link>

              <div className="pt-5 mt-4 border-t border-slate-200">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-xs text-[#64748B] text-center mt-3">
                  {brandConfig.contact.location} &middot;{' '}
                  <a href={`mailto:${brandConfig.contact.email}`} className="text-[#2563EB] underline">
                    {brandConfig.contact.email}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
