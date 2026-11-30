import fs from 'node:fs';
import path from 'node:path';
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  DEFAULT_KEYWORDS,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildItemListSchema
} from '../src/utils/seoSchemas.js';
import {
  brandConfig,
  homeFaqs,
  servicesHubFaqs,
  globalDeliveryFaqs
} from '../src/data/siteContent.js';
import { servicesData } from '../src/data/servicesData.js';
import { industriesData, industriesHubFaqs } from '../src/data/industriesData.js';
import { projectsData } from '../src/data/projectsData.js';
import { locationsData, globalOverviewData } from '../src/data/locationsData.js';
import { insightsData } from '../src/data/insightsData.js';
import { packagesFaqs } from '../src/data/packagesData.js';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function upsertMetaTag(html, attrName, attrValue, content) {
  const escaped = escapeHtmlAttr(content);
  const pattern = new RegExp(
    `<meta\\s+[^>]*${attrName}=["']${attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`,
    'i'
  );
  const replacement = `<meta ${attrName}="${attrValue}" content="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}

function buildRouteEntries() {
  const featuredServices = servicesData.filter((s) => s.homeFeatured);
  const entries = [
    {
      path: '/',
      title: 'Global Software Development & Digital Transformation Partner',
      description:
        'SynXcloud Consultancy Services in Kolkata, West Bengal builds custom software, websites, mobile applications, AI automation, and cloud infrastructure for businesses in India and worldwide.',
      keywords:
        'SynXcloud Consultancy Services, software development company Kolkata, software development West Bengal, custom software development India, web development company, mobile app development, AI workflow automation, cloud DevOps',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          name: brandConfig.companyName,
          url: SITE_URL,
          image: `${SITE_URL}/synxcloud-logo-og.png`,
          telephone: brandConfig.contact.phone,
          email: brandConfig.contact.email,
          priceRange: '$$',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Kolkata',
            addressRegion: 'West Bengal',
            addressCountry: 'IN'
          },
          areaServed: ['Kolkata', 'West Bengal', 'India', 'US', 'GB', 'CA', 'AU', 'AE', 'SG', 'DE'],
          sameAs: [
            brandConfig.socials.linkedin,
            brandConfig.socials.facebook,
            brandConfig.socials.instagram,
            brandConfig.socials.googleReview
          ],
          serviceType: [
            'Custom Software Development',
            'Web Development',
            'Mobile App Development',
            'AI Workflow Automation',
            'Cloud & DevOps',
            'Technical SEO'
          ]
        },
        buildBreadcrumbSchema([{ name: 'Home', path: '/' }]),
        buildItemListSchema(
          'Core Software & Digital Consultancy Services',
          featuredServices.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
        ),
        buildFaqSchema(homeFaqs)
      ]
    },
    {
      path: '/services',
      title: 'Software, Web, Mobile, AI & Cloud Consultancy Services',
      description:
        "Explore SynXcloud Consultancy Services' 10 core practices: web development, custom software, mobile apps, AI automation, e-commerce, UI/UX design, cloud & DevOps, digital marketing, SEO, and website maintenance.",
      keywords:
        'web development services, custom software engineering, mobile app development, AI workflow automation, e-commerce development, UI/UX design, cloud DevOps, SEO services',
      schema: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' }
        ]),
        buildItemListSchema(
          'SynXcloud Consultancy Services Portfolio',
          servicesData.map((s) => ({ name: s.title, path: `/services/${s.slug}` }))
        ),
        buildFaqSchema(servicesHubFaqs)
      ]
    },
    {
      path: '/packages',
      title: 'Project Packages & Website Maintenance Plans',
      description:
        "Explore SynXcloud Consultancy Services' build packages for websites, e-commerce, and custom software alongside monthly website maintenance and cloud support plans.",
      keywords: 'web development packages, custom software pricing, website maintenance plans, cloud support retainers',
      schema: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Packages & Maintenance', path: '/packages' }
        ]),
        buildFaqSchema(packagesFaqs)
      ]
    },
    {
      path: '/industries',
      title: 'Industries We Serve',
      description:
        'Explore how SynXcloud Consultancy Services delivers web platforms, custom software, and automation across healthcare, education, retail, hospitality, real estate, logistics, financial services, and startups.',
      keywords:
        'healthcare software, retail ecommerce platforms, edtech development, logistics software, real estate web platforms, startup MVP development',
      schema: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' }
        ]),
        buildItemListSchema(
          'Industries Served by SynXcloud Consultancy Services',
          industriesData.map((ind) => ({ name: ind.name, path: `/industries/${ind.slug}` }))
        ),
        buildFaqSchema(industriesHubFaqs)
      ]
    },
    {
      path: '/global',
      title: globalOverviewData.seoTitle,
      description: globalOverviewData.metaDescription,
      keywords:
        'offshore software consultancy India, remote engineering partner USA UK Canada Australia UAE, global software development',
      schema: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Global Delivery Model', path: '/global' }
        ]),
        buildItemListSchema(
          'Global Markets Served Remotely by SynXcloud Consultancy Services',
          locationsData.map((loc) => ({ name: loc.country, path: `/locations/${loc.slug}` }))
        ),
        buildFaqSchema(globalDeliveryFaqs)
      ]
    },
    {
      path: '/projects',
      title: 'Our Work & Portfolio',
      description:
        "Explore SynXcloud Consultancy Services' selected work, internal projects, and product demonstrations across web development, e-commerce, healthcare, SaaS, and retail.",
      keywords: 'SynXcloud Consultancy Services portfolio, software case studies, e-commerce projects, AI projects, web platform demonstrations',
      schema: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Work', path: '/projects' }
        ]),
        buildItemListSchema(
          'Selected Projects & Product Demonstrations',
          projectsData.map((p) => ({ name: p.title, path: `/projects/${p.slug}` }))
        )
      ]
    },
    {
      path: '/about',
      title: 'About SynXcloud Consultancy Services',
      description:
        'Learn about SynXcloud Consultancy Services—operating from Kolkata, West Bengal, India to deliver custom software, web development, AI automation, and cloud solutions worldwide.',
      keywords: 'About SynXcloud Consultancy Services, Karan Purkait, Shuvadeep Mondal, Puskar Roy, Kolkata software consultancy, West Bengal software development',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About SynXcloud Consultancy Services',
          url: `${SITE_URL}/about`,
          mainEntity: {
            '@type': 'Organization',
            name: brandConfig.companyName,
            url: SITE_URL,
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Kolkata',
              addressRegion: 'West Bengal',
              addressCountry: 'IN'
            },
            sameAs: [
              brandConfig.socials.linkedin,
              brandConfig.socials.facebook,
              brandConfig.socials.instagram,
              brandConfig.socials.googleReview
            ],
            founder: brandConfig.team.map((m) => ({
              '@type': 'Person',
              name: m.name,
              jobTitle: m.role,
              sameAs: m.linkedin
            }))
          }
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' }
        ])
      ]
    },
    {
      path: '/careers',
      title: 'Careers & Talent Opportunities',
      description:
        'Explore BDE, Telecaller, software engineering, UI/UX design, cloud, and digital growth opportunities at SynXcloud Consultancy Services (remote from West Bengal, India).',
      schema: buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Careers', path: '/careers' }
      ])
    },
    {
      path: '/insights',
      title: 'Insights & Engineering Guides',
      description:
        'Practical guides on custom software development, practical AI automation, web performance, technical SEO, and cloud architecture from SynXcloud Consultancy Services.',
      keywords:
        'software engineering guides, AI automation insights, Core Web Vitals, technical SEO, e-commerce checkout UX, cloud maintenance',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'SynXcloud Consultancy Services Engineering Insights & Guides',
          description: 'Articles and technical guides by the SynXcloud Consultancy Services Engineering Team.',
          url: `${SITE_URL}/insights`,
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
      ]
    },
    {
      path: '/contact',
      title: 'Contact & Get a Quote',
      description:
        'Contact SynXcloud Consultancy Services to discuss your website, custom software, mobile app, or digital marketing project. Request a quotation or write to info@synxcloud.in.',
      keywords: 'contact SynXcloud Consultancy Services, software project quote, custom software consultation, WhatsApp consultation',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact SynXcloud Consultancy Services',
          url: `${SITE_URL}/contact`
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' }
        ])
      ]
    },
    {
      path: '/privacy-policy',
      title: 'Privacy Policy',
      description: 'SynXcloud Consultancy Services Privacy Policy describing how enquiry details and website communications are handled.'
    },
    {
      path: '/terms-and-conditions',
      title: 'Terms & Conditions',
      description: 'Terms and conditions governing use of the SynXcloud Consultancy Services website and general service enquiries.'
    }
  ];

  for (const service of servicesData) {
    entries.push({
      path: `/services/${service.slug}`,
      title: service.seoTitle,
      description: service.metaDescription,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: service.category,
          description: service.metaDescription,
          provider: {
            '@type': 'Organization',
            name: 'SynXcloud Consultancy Services',
            url: SITE_URL
          },
          areaServed: ['Kolkata', 'West Bengal', 'India', 'US', 'GB', 'CA', 'AU', 'AE', 'SG', 'DE'],
          url: `${SITE_URL}/services/${service.slug}`
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` }
        ]),
        buildFaqSchema(service.faqs)
      ]
    });
  }

  for (const industry of industriesData) {
    entries.push({
      path: `/industries/${industry.slug}`,
      title: industry.seoTitle,
      description: industry.metaDescription,
      ogImage: industry.heroImage,
      keywords: `${industry.name} software development, ${industry.headline}, SynXcloud Consultancy Services`,
      schema: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
          { name: industry.name, path: `/industries/${industry.slug}` }
        ]),
        ...(industry.faqs ? [buildFaqSchema(industry.faqs)] : [])
      ]
    });
  }

  for (const location of locationsData) {
    entries.push({
      path: `/locations/${location.slug}`,
      title: location.seoTitle,
      description: location.metaDescription,
      schema: buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Global Services', path: '/global' },
        { name: location.country, path: `/locations/${location.slug}` }
      ])
    });
  }

  for (const project of projectsData) {
    entries.push({
      path: `/projects/${project.slug}`,
      title: project.title,
      description: project.shortDescription,
      ogImage: project.image,
      keywords: `${project.title}, ${project.category}, ${project.techStack.join(', ')}`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.shortDescription,
          image: `${SITE_URL}${project.image}`,
          url: `${SITE_URL}/projects/${project.slug}`,
          creator: {
            '@type': 'Organization',
            name: 'SynXcloud Consultancy Services',
            url: SITE_URL
          },
          keywords: project.techStack.join(', ')
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Our Work', path: '/projects' },
          { name: project.title, path: `/projects/${project.slug}` }
        ])
      ]
    });
  }

  for (const article of insightsData) {
    entries.push({
      path: `/insights/${article.slug}`,
      title: article.seoTitle,
      description: article.metaDescription,
      ogType: 'article',
      ogImage: article.image,
      keywords: `${article.category}, ${article.title}, SynXcloud Consultancy Services Insights`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.metaDescription,
          image: `${SITE_URL}${article.image}`,
          datePublished: article.publishedDate,
          dateModified: article.updatedDate,
          author: { '@type': 'Organization', name: article.author },
          publisher: {
            '@type': 'Organization',
            name: 'SynXcloud Consultancy Services',
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/synxcloud-logo-og.png` }
          },
          mainEntityOfPage: `${SITE_URL}/insights/${article.slug}`
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` }
        ])
      ]
    });
  }

  // Fallback 404 HTML file
  entries.push({
    path: '/404',
    outFile: '404.html',
    title: 'Page Not Found',
    description: 'The requested page could not be found on SynXcloud Consultancy Services.',
    noindex: true
  });

  return entries;
}

function renderHtml(templateHtml, entry) {
  const normalizedPath = entry.path.startsWith('/') ? entry.path : `/${entry.path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const fullTitle = entry.title
    ? `${entry.title} | SynXcloud Consultancy Services`
    : 'SynXcloud Consultancy Services | Global Software Development & Digital Solutions';
  const rawOg = entry.ogImage || DEFAULT_OG_IMAGE;
  const resolvedImage = rawOg.startsWith('http')
    ? rawOg
    : `${SITE_URL}${rawOg.startsWith('/') ? rawOg : `/${rawOg}`}`;

  let html = templateHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(fullTitle)}</title>`
  );

  html = html.replace(
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );

  html = upsertMetaTag(html, 'name', 'description', entry.description);
  html = upsertMetaTag(html, 'name', 'keywords', entry.keywords || DEFAULT_KEYWORDS);
  html = upsertMetaTag(
    html,
    'name',
    'robots',
    entry.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-snippet:200, max-image-preview:large, max-video-preview:-1'
  );

  html = upsertMetaTag(html, 'property', 'og:title', fullTitle);
  html = upsertMetaTag(html, 'property', 'og:description', entry.description);
  html = upsertMetaTag(html, 'property', 'og:type', entry.ogType || 'website');
  html = upsertMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = upsertMetaTag(html, 'property', 'og:image', resolvedImage);

  html = upsertMetaTag(html, 'name', 'twitter:title', fullTitle);
  html = upsertMetaTag(html, 'name', 'twitter:description', entry.description);
  html = upsertMetaTag(html, 'name', 'twitter:url', canonicalUrl);
  html = upsertMetaTag(html, 'name', 'twitter:image', resolvedImage);

  html = html.replace(/<script id="route-structured-data"[\s\S]*?<\/script>\s*/i, '');
  if (entry.schema) {
    const json = JSON.stringify(entry.schema).replace(/<\/script/gi, '<\\/script');
    html = html.replace(
      '</head>',
      `  <script id="route-structured-data" type="application/ld+json">${json}</script>\n</head>`
    );
  }

  return html;
}

function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(`Missing built index.html at ${BASE_HTML_PATH}`);
  }
  const templateHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
  const entries = buildRouteEntries();

  for (const entry of entries) {
    const html = renderHtml(templateHtml, entry);
    if (entry.outFile) {
      fs.writeFileSync(path.join(DIST_DIR, entry.outFile), html, 'utf8');
    } else if (entry.path === '/') {
      fs.writeFileSync(BASE_HTML_PATH, html, 'utf8');
    } else {
      const cleanSeg = entry.path.replace(/^\/+/, '');
      const subDir = path.join(DIST_DIR, cleanSeg);
      fs.mkdirSync(subDir, { recursive: true });
      // Write both clean .html (for cleanUrls static hosts like Vercel) and directory index.html
      fs.writeFileSync(path.join(subDir, 'index.html'), html, 'utf8');
      fs.writeFileSync(path.join(DIST_DIR, `${cleanSeg}.html`), html, 'utf8');
    }
  }

  console.log(`SEO prerendered ${entries.length} HTML entrypoints in dist/`);
}

main();
