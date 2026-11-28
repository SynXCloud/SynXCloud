import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Info } from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import NotFoundPage from './NotFoundPage';
import { projectsData } from '../data/projectsData';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.shortDescription,
      image: `https://synxcloud.in${project.image}`,
      url: `https://synxcloud.in/projects/${project.slug}`,
      creator: {
        '@type': 'Organization',
        name: 'SynXCloud Consultancy Services',
        url: 'https://synxcloud.in'
      },
      keywords: project.techStack.join(', ')
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://synxcloud.in/' },
        { '@type': 'ListItem', position: 2, name: 'Our Work', item: 'https://synxcloud.in/projects' },
        {
          '@type': 'ListItem',
          position: 3,
          name: project.title,
          item: `https://synxcloud.in/projects/${project.slug}`
        }
      ]
    }
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title={project.title}
        description={project.shortDescription}
        canonicalPath={`/projects/${project.slug}`}
        ogImage={project.image}
        keywords={`${project.title}, ${project.category}, ${project.techStack.join(', ')}`}
        schema={schema}
      />

      <section className="bg-[#F6F8FB] border-b border-slate-200 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Our Work</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white border border-slate-200 text-[#142B4A]">
              {project.label}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              {project.category}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142B4A] tracking-tight mb-4">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#64748B] max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

          {project.liveUrl && (
            <div className="mt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary text-sm"
              >
                <span>{project.liveLabel || 'View Project Link'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="py-12 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal variant="clip">
            <div className="rounded-xl border border-slate-200 bg-[#F6F8FB] p-3 sm:p-4">
              <img
                src={project.image}
                alt={`${project.title} interface screenshot`}
                width={1280}
                height={720}
                className="w-full h-auto rounded-lg border border-slate-200 bg-white"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <Reveal>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-3">
                  Project Introduction
                </h2>
                <p className="text-base text-[#182438] leading-relaxed">{project.overview}</p>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-3">
                  Project Objective
                </h2>
                <p className="text-base text-[#64748B] leading-relaxed">{project.objective}</p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-3">
                  Business Problem
                </h2>
                <p className="text-base text-[#64748B] leading-relaxed">{project.businessProblem}</p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-3">
                  Our Solution
                </h2>
                <p className="text-base text-[#64748B] leading-relaxed">{project.solution}</p>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div>
                <h2 className="font-display text-2xl font-bold text-[#142B4A] mb-4">
                  Key Features
                </h2>
                <ul className="space-y-3">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm sm:text-base text-[#182438]">
                      <CheckCircle2 className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <Reveal delay={80}>
              <div className="rounded-xl border border-slate-200 bg-[#F6F8FB] p-6 space-y-5 hover:border-[#2563EB] transition-colors">
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#142B4A] mb-3">
                    Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-3 py-1.5 rounded-md bg-white text-[#142B4A] border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#142B4A] mb-2 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-[#2563EB]" />
                    <span>Project Classification</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {project.scopeNote}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-xl bg-[#142B4A] text-white p-6 space-y-4">
                <h3 className="font-display text-lg font-bold">
                  Looking to build something similar?
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Share your requirements and our team will prepare a tailored scope and estimate.
                </p>
                <Link to="/contact" className="btn-accent w-full justify-center">
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
