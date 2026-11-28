import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import Reveal from '../common/Reveal';
import MobileAutoCarousel from '../common/MobileAutoCarousel';
import { projectsData } from '../../data/projectsData';

function ProjectCard({ project, isDuplicate = false, isMobileSlide = false }) {
  const imageBlock = (
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="block bg-[#F6F8FB] border-b border-slate-200 overflow-hidden aspect-[16/10]"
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
    <article className="h-full rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-[#2563EB]/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      <div>
        {isMobileSlide ? imageBlock : <Reveal variant="clip">{imageBlock}</Reveal>}

        <div className={isMobileSlide ? 'p-4' : 'p-6'}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold text-[#2563EB]">
              {project.category}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F6F8FB] text-[#142B4A] border border-slate-200">
              {project.label}
            </span>
          </div>

          <h3 className="font-display text-base sm:text-lg font-bold text-[#142B4A] mb-2 leading-snug">
            <Link
              to={`/projects/${project.slug}`}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-[#2563EB] transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p
            className={`text-sm text-[#64748B] leading-relaxed mb-3.5 ${
              isMobileSlide ? 'line-clamp-3' : ''
            }`}
          >
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, isMobileSlide ? 4 : project.techStack.length).map((tech) => (
              <span
                key={tech}
                className="text-[11px] sm:text-xs font-medium px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-[#F6F8FB] text-[#182438] border border-slate-200/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`${
          isMobileSlide ? 'px-4 py-3' : 'px-6 py-4'
        } border-t border-slate-100 bg-[#F6F8FB]/50 flex items-center justify-between gap-3`}
      >
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B4A] hover:text-[#2563EB] transition-colors"
        >
          <span>View Project</span>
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

export default function HomeProjectsShowcase() {
  return (
    <>
      <MobileAutoCarousel
        items={projectsData}
        keyExtractor={(p) => p.slug}
        itemWidthClass="w-[290px] sm:w-[310px]"
        ariaLabel="Featured projects carousel"
        speed={52}
        showControls
        hintText="Swipe or tap any project to inspect case study"
        renderItem={(project, _idx, isDup) => (
          <ProjectCard project={project} isDuplicate={isDup} isMobileSlide />
        )}
      />

      {/* Tablet & Desktop Grid (>= 768px) */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {projectsData.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.05}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
