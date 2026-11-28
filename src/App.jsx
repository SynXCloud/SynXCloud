import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppFloatButton from './components/common/WhatsAppFloatButton';
import HomePage from './pages/HomePage';

const ServicesHubPage = lazy(() => import('./pages/ServicesHubPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const PackagesPage = lazy(() => import('./pages/PackagesPage'));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage'));
const IndustryDetailPage = lazy(() => import('./pages/IndustryDetailPage'));
const GlobalPage = lazy(() => import('./pages/GlobalPage'));
const LocationDetailPage = lazy(() => import('./pages/LocationDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const InsightDetailPage = lazy(() => import('./pages/InsightDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-white">
      <div className="text-sm font-medium text-[#64748B]">Loading...</div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-white text-[#182438]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#142B4A] focus:text-white focus:rounded-md focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />

                {/* Services & Packages */}
                <Route path="/services" element={<ServicesHubPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/packages" element={<PackagesPage />} />

                {/* Redirects from legacy service slugs */}
                <Route
                  path="/services/website-development"
                  element={<Navigate to="/services/web-development" replace />}
                />
                <Route
                  path="/services/software-development"
                  element={<Navigate to="/services/custom-software-development" replace />}
                />
                <Route
                  path="/services/software-engineering"
                  element={<Navigate to="/services/custom-software-development" replace />}
                />
                <Route
                  path="/services/cloud-infrastructure"
                  element={<Navigate to="/services/cloud-devops" replace />}
                />
                <Route
                  path="/services/seo"
                  element={<Navigate to="/services/search-engine-optimization" replace />}
                />
                <Route
                  path="/services/maintenance"
                  element={<Navigate to="/services/website-maintenance" replace />}
                />
                <Route
                  path="/services/tech-staffing"
                  element={<Navigate to="/services" replace />}
                />

                {/* Industries */}
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/industries/:slug" element={<IndustryDetailPage />} />

                {/* Global & Regional Markets */}
                <Route path="/global" element={<GlobalPage />} />
                <Route path="/locations/:slug" element={<LocationDetailPage />} />
                <Route
                  path="/international-clients"
                  element={<Navigate to="/global" replace />}
                />

                {/* Portfolio / Our Work */}
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/case-studies" element={<Navigate to="/projects" replace />} />

                {/* About & Careers */}
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about-us" element={<Navigate to="/about" replace />} />
                <Route path="/careers" element={<CareersPage />} />
                <Route path="/career" element={<Navigate to="/careers" replace />} />

                {/* Insights / Blog */}
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/insights/:slug" element={<InsightDetailPage />} />
                <Route path="/blog" element={<Navigate to="/insights" replace />} />
                <Route path="/blog/:slug" element={<Navigate to="/insights" replace />} />

                {/* Contact */}
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/get-a-quote" element={<Navigate to="/contact" replace />} />

                {/* Legal */}
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/terms-and-conditions" element={<TermsPage />} />

                {/* 404 */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
          <WhatsAppFloatButton />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
