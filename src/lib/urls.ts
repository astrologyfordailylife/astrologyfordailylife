import { SITE_CONFIG } from '@/data/site';

export function buildCanonicalUrl(path: string): string {
  const base = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
  if (!path || path === '/') {
    return `${base}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

export function serviceUrl(slug: string): string {
  return `/services/${slug}/`;
}

export function locationUrl(urlSlug: string): string {
  return `/${urlSlug}/`;
}

export function blogUrl(slug: string): string {
  return `/blog/${slug}/`;
}

