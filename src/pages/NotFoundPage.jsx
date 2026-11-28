import { Link } from 'react-router-dom';
import { Home, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function NotFoundPage() {
  return (
    <div className="bg-white text-[#182438] py-24 sm:py-32 px-4">
      <SEO
        title="Page Not Found"
        description="The requested page could not be found on SynXCloud Consultancy Services."
        canonicalPath="/404"
        noindex={true}
      />
      <div className="max-w-lg mx-auto text-center">
        <p className="font-display text-6xl font-extrabold text-[#2563EB] mb-3">404</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#142B4A] mb-3">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-[#64748B] mb-8 leading-relaxed">
          The page you are looking for may have moved or does not exist. Use the links below to explore our services or contact our team.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link to="/contact" className="btn-secondary">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
