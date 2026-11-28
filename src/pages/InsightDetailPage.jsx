import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import SEO from '../components/common/SEO';
import Reveal from '../components/common/Reveal';
import MobileAutoCarousel from '../components/common/MobileAutoCarousel';
import NotFoundPage from './NotFoundPage';
import { insightsData } from '../data/insightsData';
import { servicesData } from '../data/servicesData';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const article = insightsData.find((p) => p.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedServices = article.relatedServiceSlugs
    .map((sSlug) => servicesData.find((s) => s.slug === sSlug))
    .filter(Boolean);

  const relatedArticles = insightsData
    .filter((p) => p.slug !== article.slug)
    .slice(0, 2);

  const articleSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription,
      image: `https://synxcloud.in${article.image}`,
      datePublished: article.publishedDate,
      dateModified: article.updatedDate,
      author: {
        '@type': 'Organization',
        name: article.author
      },
      publisher: {
        '@type': 'Organization',
        name: 'SynXcloud Consultancy Services',
        logo: {
          '@type': 'ImageObject',
          url: 'https://synxcloud.in/synxcloud-logo-og.png'
        }
      },
      mainEntityOfPage: `https://synxcloud.in/insights/${article.slug}`
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://synxcloud.in/' },
        { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://synxcloud.in/insights' },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: `https://synxcloud.in/insights/${article.slug}`
        }
      ]
    }
  ];

  return (
    <div className="bg-white text-[#182438]">
      <SEO
        title={article.seoTitle}
        description={article.metaDescription}
        canonicalPath={`/insights/${article.slug}`}
        ogType="article"
        ogImage={article.image}
        keywords={`${article.category}, ${article.title}, SynXcloud Consultancy Services Insights`}
        schema={articleSchema}
      />

      <article>
        <header className="bg-[#F6F8FB] border-b border-slate-200 py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Insights</span>
            </Link>

            <div className="text-xs font-bold uppercase tracking-widest text-[#2563EB] mb-3">
              {article.category}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#142B4A] tracking-tight leading-[1.18] mb-5">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#64748B]">
              <span>
                By <strong className="text-[#142B4A]">{article.author}</strong> ({article.authorRole})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>
                  Published <time dateTime={article.publishedDate}>{article.publishedDate}</time> &middot; Updated{' '}
                  <time dateTime={article.updatedDate}>{article.updatedDate}</time>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{article.readTime}</span>
              </span>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-10">
          {article.image && (
            <Reveal variant="clip">
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full aspect-[16/9] object-cover"
                />
              </figure>
            </Reveal>
          )}

          <Reveal delay={60}>
            <p className="text-lg text-[#142B4A] font-medium leading-relaxed border-l-4 border-[#2563EB] pl-5">
              {article.excerpt}
            </p>
          </Reveal>

          {article.sections.map((sec, idx) => (
            <Reveal key={sec.heading} delay={Math.min(idx * 50, 150)}>
              <section className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#142B4A]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((para) => (
                  <p key={para} className="text-base text-[#182438] leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div className="pt-8 border-t border-slate-200">
              <Reveal>
                <h2 className="font-display text-lg font-bold text-[#142B4A] mb-4">
                  Related Consultancy Services
                </h2>
              </Reveal>

              {relatedServices.length > 1 && (
                <MobileAutoCarousel
                  items={relatedServices}
                  keyExtractor={(svc) => svc.slug}
                  ariaLabel="Related consultancy services"
                  itemWidthClass="w-[265px]"
                  renderItem={(svc, _idx, isDup) => (
                    <Link
                      to={`/services/${svc.slug}`}
                      tabIndex={isDup ? -1 : undefined}
                      className="h-full p-4 rounded-xl border border-slate-200 bg-[#F6F8FB] hover:border-[#2563EB] hover:bg-white hover:-translate-y-0.5 hover:shadow-sm transition-all flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-[#142B4A]">
                          {svc.title}
                        </div>
                        <div className="text-xs text-[#64748B] mt-0.5">{svc.category}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                    </Link>
                  )}
                />
              )}

              <div className={relatedServices.length > 1 ? 'hidden md:grid md:grid-cols-2 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
                {relatedServices.map((svc, idx) => (
                  <Reveal key={svc.slug} delay={idx * 75} className="h-full">
                    <Link
                      to={`/services/${svc.slug}`}
                      className="h-full p-4 rounded-xl border border-slate-200 bg-[#F6F8FB] hover:border-[#2563EB] hover:bg-white hover:-translate-y-0.5 hover:shadow-sm transition-all flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-display text-sm font-bold text-[#142B4A]">
                          {svc.title}
                        </div>
                        <div className="text-xs text-[#64748B] mt-0.5">{svc.category}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* Related Articles */}
          <div className="pt-8 border-t border-slate-200">
            <Reveal>
              <h2 className="font-display text-lg font-bold text-[#142B4A] mb-4">
                More from Insights
              </h2>
            </Reveal>

            {relatedArticles.length > 1 && (
              <MobileAutoCarousel
                items={relatedArticles}
                keyExtractor={(rel) => rel.slug}
                ariaLabel="More insights articles"
                itemWidthClass="w-[275px]"
                renderItem={(rel, _idx, isDup) => (
                  <Link
                    to={`/insights/${rel.slug}`}
                    tabIndex={isDup ? -1 : undefined}
                    className="group h-full p-4 rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] hover:-translate-y-1 hover:shadow-md transition-all flex flex-col gap-3"
                  >
                    {rel.image && (
                      <div className="aspect-[16/9] rounded-lg overflow-hidden bg-slate-100">
                        <img
                          src={rel.image}
                          alt={rel.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div>
                      <span className="text-xs font-semibold text-[#2563EB]">{rel.category}</span>
                      <h3 className="font-display text-base font-bold text-[#142B4A] mt-1 group-hover:text-[#2563EB] transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                )}
              />
            )}

            <div className={relatedArticles.length > 1 ? 'hidden md:grid md:grid-cols-2 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
              {relatedArticles.map((rel, idx) => (
                <Reveal key={rel.slug} delay={idx * 80} className="h-full">
                  <Link
                    to={`/insights/${rel.slug}`}
                    className="group h-full p-4 rounded-xl border border-slate-200 bg-white hover:border-[#2563EB] hover:-translate-y-1 hover:shadow-md transition-all flex flex-col gap-3"
                  >
                    {rel.image && (
                      <div className="aspect-[16/9] rounded-lg overflow-hidden bg-slate-100">
                        <img
                          src={rel.image}
                          alt={rel.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div>
                      <span className="text-xs font-semibold text-[#2563EB]">{rel.category}</span>
                      <h3 className="font-display text-base font-bold text-[#142B4A] mt-1 group-hover:text-[#2563EB] transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
