export const SITE_URL = 'https://synxcloud.in';
export const DEFAULT_OG_IMAGE = '/synxcloud-logo-og.png';
export const DEFAULT_KEYWORDS =
  'SynXcloud Consultancy Services, software development India, custom software, web development, mobile app development, AI workflow automation, e-commerce development, cloud DevOps, technical SEO';

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`
    }))
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };
}

export function buildItemListSchema(name, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.path.startsWith('http') ? item.path : `${SITE_URL}${item.path}`
    }))
  };
}
