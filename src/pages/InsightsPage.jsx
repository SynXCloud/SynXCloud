import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import SEO from '../components/common/SEO';
import {
  buildBreadcrumbSchema,
  buildItemListSchema
} from '../utils/seoSchemas';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import { insightsData, insightCategories } from '../data/insightsData';

function InsightCard({ post, isDuplicate = false, isMobileSlide = false }) {
  const imageBlock = (
    <Link
      to={`/insights/${post.slug}`}
      tabIndex={isDuplicate ? -1 : undefined}
      className="block aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100"
    >
      <img
        src={post.image}
        alt={post.imageAlt}
        loading={isMobileSlide ? 'eager' : 'lazy'}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </Link>
  );

  return (
    <article className="h-full group rounded-2xl border border-slate-200/90 hover:border-[#2563EB] bg-white overflow-hidden flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div>
        {isMobileSlide ? imageBlock : <Reveal variant="clip">{imageBlock}</Reveal>}

        <div className={isMobileSlide ? 'p-5 pb-3' : 'p-6 pb-4'}>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-bold text-[#2563EB]">
              {post.category}
            </span>
            <span className="text-xs text-[#64748B] inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h2 className="font-display text-base sm:text-xl font-bold text-[#142B4A] mb-2 leading-snug">
            <Link
              to={`/insights/${post.slug}`}
              tabIndex={isDuplicate ? -1 : undefined}
              className="hover:text-[#2563EB] transition-colors"
            >
              {post.title}
            </Link>
          </h2>

          <p className="text-sm text-[#64748B] leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className={isMobileSlide ? 'px-5 pb-5 pt-2' : 'px-6 pb-6 pt-3'}>
        <div className="text-xs font-medium text-[#142B4A] mb-3">
          {post.author}{' '}
          <span className="text-[#64748B] font-normal">&middot; {post.authorRole}</span>
        </div>

        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
          <span className="text-[#64748B] inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={post.publishedDate}>{post.publishedDate}</time>
          </span>
          <Link
            to={`/insights/${post.slug}`}
            tabIndex={isDuplicate ? -1 : undefined}
            className="font-semibold text-[#2563EB] inline-flex items-center gap-1 hover:underline"
          >
            <span>Read article</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? insightsData
      : insightsData.filter((post) => post.category === activeCategory);

  const insightsSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'SynXcloud Consultancy Services Engineering Insights & Guides',
      description: 'Articles and technical guides by the SynXcloud Consultancy Services Engineering Team.',
      url: 'https://synxcloud.in/insights',
      publisher: {
        '@type': 'Organization',
        name: 'SynXcloud Consultancy Services'
      }
    },
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Insights', path: '/insights' }
    ]),
    buildItemListSchema(
      'Engineering & Strategy Guides',
      insightsData.map((post) => ({ name: post.title, path: `/insights/${post.slug}` }))
    )
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title="Insights & Engineering Guides"
        description="Practical guides on custom software development, practical AI automation, web performance, technical SEO, and cloud architecture from SynXcloud Consultancy Services."
        canonicalPath="/insights"
        keywords="software engineering guides, AI automation insights, Core Web Vitals, technical SEO, e-commerce checkout UX, cloud maintenance"
        schema={insightsSchema}
      />

      <section className="bg-[#F6F8FB] border-b border-slate-200 py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl mb-7 sm:mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
                Insights
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#142B4A] tracking-tight mb-4">
                Practical perspectives on software, web engineering &amp; growth
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
                Articles and technical notes written by the SynXcloud Consultancy Services Engineering Team to help business leaders and founders make sound technology decisions.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter insights by category">
            {insightCategories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#142B4A] text-white'
                      : 'bg-white text-[#182438] border border-slate-200 hover:border-[#2563EB]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F6F8FB] p-10 text-center">
              <h2 className="font-display text-xl font-bold text-[#142B4A] mb-2">
                No articles published in &ldquo;{activeCategory}&rdquo; yet
              </h2>
              <p className="text-sm text-[#64748B] mb-5">
                Browse all published articles or reach out if you would like to discuss this topic with our team.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="btn-secondary text-sm"
              >
                Show all insights
              </button>
            </div>
          ) : (
            <>
              {filtered.length > 1 ? (
                <MobileAutoCarousel
                  key={activeCategory}
                  items={filtered}
                  keyExtractor={(p) => p.slug}
                  itemWidthClass="w-[290px]"
                  ariaLabel="Insights articles carousel"
                  speed={48}
                  showControls
                  hintText="Swipe or tap any guide"
                  renderItem={(post, _idx, isDup) => (
                    <InsightCard post={post} isDuplicate={isDup} isMobileSlide />
                  )}
                />
              ) : (
                <div className="md:hidden">
                  {filtered.map((post) => (
                    <InsightCard key={post.slug} post={post} isMobileSlide />
                  ))}
                </div>
              )}

              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map((post, idx) => (
                  <Reveal key={post.slug} delay={idx * 0.05}>
                    <InsightCard post={post} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="bg-[#F6F8FB] border-t border-slate-200/80 py-12 sm:py-14">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#142B4A]">
                Want practical engineering advice for your roadmap?
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                Talk directly with the SynXcloud Consultancy Services Engineering Team about software architecture, websites, AI workflows, or cloud infrastructure.
              </p>
            </div>
            <Link to="/contact" className="btn-primary w-full sm:w-auto justify-center flex-shrink-0">
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
