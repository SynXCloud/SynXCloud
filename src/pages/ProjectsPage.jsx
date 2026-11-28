import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ExternalLink } from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  buildBreadcrumbSchema,
  buildItemListSchema
} from '../utils/seoSchemas';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import { projectsData, projectFilterCategories } from '../data/projectsData';

function PortfolioCard({ project, isDuplicate = false, isMobileSlide = false }) {
  const imageBlock = (
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="block aspect-[16/10] bg-[#F6F8FB] border-b border-slate-200 overflow-hidden"
    >
      <img
        src={project.image}
        alt={`${project.title} — ${project.category} preview`}
        loading={isMobileSlide ? 'eager' : 'lazy'}
        width={1280}
        height={720}
        className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-300"
      />
    </Link>
  );

  return (
    <article className="h-full rounded-xl border border-slate-200 hover:border-[#2563EB] bg-white overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div>
        {isMobileSlide ? imageBlock : <Reveal variant="clip">{imageBlock}</Reveal>}

        <div className={isMobileSlide ? 'p-4' : 'p-6'}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-[#2563EB]">
              {project.category}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F6F8FB] text-[#142B4A] border border-slate-200">
              {project.label}
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-xl font-bold text-[#142B4A] mb-2 leading-snug">
            <Link
              to={`/projects/${project.slug}`}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-[#2563EB] transition-colors"
            >
              {project.title}
            </Link>
          </h2>

          <p className={`text-sm text-[#64748B] leading-relaxed mb-4 ${isMobileSlide ? 'line-clamp-3' : 'mb-5'}`}>
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, isMobileSlide ? 4 : project.techStack.length).map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2.5 py-1 rounded bg-[#F6F8FB] text-[#182438] border border-slate-200/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={`${isMobileSlide ? 'px-4 py-3' : 'px-6 py-4'} border-t border-slate-100 bg-[#F6F8FB]/50 flex items-center justify-between gap-3`}>
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B4A] hover:text-[#2563EB] transition-colors"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={isDuplicate ? -1 : undefined}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
          >
            <span>Live Link</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.filterCategories.includes(activeFilter));

  const projectsSchema = [
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/projects' }
    ]),
    buildItemListSchema(
      'Selected Projects & Product Demonstrations',
      projectsData.map((p) => ({ name: p.title, path: `/projects/${p.slug}` }))
    )
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Our Work & Portfolio"
        description="Explore SynXcloud Consultancy Services' selected work, internal projects, and product demonstrations across web development, e-commerce, healthcare, SaaS, and retail."
        canonicalPath="/projects"
        keywords="SynXcloud Consultancy Services portfolio, software case studies, e-commerce projects, AI projects, web platform demonstrations"
        schema={projectsSchema}
      />

      <section className="bg-[#F6F8FB] border-b border-slate-200 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-7 sm:mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
                Our Work
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142B4A] tracking-tight mb-4">
                Selected work, internal projects &amp; product demonstrations
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                Each showcase project below is honestly labeled as selected work, an internal build, or a product demonstration—highlighting our interface design, workflow engineering, and code quality.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {projectFilterCategories.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#142B4A] text-white'
                      : 'bg-white text-[#182438] border border-slate-200 hover:border-[#2563EB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length > 1 ? (
            <MobileAutoCarousel
              key={activeFilter}
              items={filteredProjects}
              keyExtractor={(p) => p.slug}
              itemWidthClass="w-[290px]"
              ariaLabel="Portfolio projects carousel"
              speed={50}
              showControls
              hintText="Swipe or tap any project"
              renderItem={(project, _idx, isDup) => (
                <PortfolioCard project={project} isDuplicate={isDup} isMobileSlide />
              )}
            />
          ) : (
            <div className="md:hidden">
              {filteredProjects.map((project) => (
                <PortfolioCard key={project.slug} project={project} isMobileSlide />
              ))}
            </div>
          )}

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <PortfolioCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#142B4A] text-white py-14">
        <Reveal>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
                Planning a website, application, or custom software platform?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Let&apos;s discuss your requirements and plan a practical build tailored to your users.
              </p>
            </div>
            <Link to="/contact" className="btn-accent w-full sm:w-auto justify-center flex-shrink-0">
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
