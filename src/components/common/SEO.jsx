import { useEffect } from 'react';
import { SITE_URL, DEFAULT_OG_IMAGE, DEFAULT_KEYWORDS } from '../../utils/seoSchemas';

let lastTrackedPath = null;

function setMetaTag(selector, attrName, attrVal, content) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrVal);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function SEO({
  title,
  description,
  canonicalPath = '/',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  keywords = DEFAULT_KEYWORDS,
  noindex = false,
  schema = null
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | SynXcloud Consultancy Services`
      : 'SynXcloud Consultancy Services | Global Software Development & Digital Solutions';
    document.title = fullTitle;

    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description);
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    }

    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:200, max-image-preview:large, max-video-preview:-1'
    );

    const normalizedPath = canonicalPath.startsWith('/')
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const resolvedImage = (ogImage || DEFAULT_OG_IMAGE).startsWith('http')
      ? ogImage
      : `${SITE_URL}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', resolvedImage);

    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    const existingScript = document.getElementById('route-structured-data');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'route-structured-data';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    if (lastTrackedPath === null) {
      lastTrackedPath = normalizedPath;
    } else if (lastTrackedPath !== normalizedPath) {
      lastTrackedPath = normalizedPath;
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'PageView');
      }
    }

    return () => {
      const cleanupScript = document.getElementById('route-structured-data');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, canonicalPath, ogType, ogImage, keywords, noindex, schema]);

  return null;
}
