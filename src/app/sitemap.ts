import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { LOCATIONS } from '@/data/locations';
import { SERVICES } from '@/data/services';
import { blogUrl, buildCanonicalUrl, locationUrl, serviceUrl } from '@/lib/urls';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    '/',
    '/about-acharya-sonu-sharma-ji/',
    '/services/',
    '/locations/',
    '/blog/',
    '/contact/',
    '/book-consultation/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    '/disclaimer/',
  ].map((path) => ({
    url: buildCanonicalUrl(path),
    lastModified: now,
    changeFrequency: path === '/' ? ('weekly' as const) : ('monthly' as const),
    priority: path === '/' ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: buildCanonicalUrl(serviceUrl(service.slug)),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  const locationRoutes = LOCATIONS.filter((loc) => loc.published).map((loc) => ({
    url: buildCanonicalUrl(locationUrl(loc.urlSlug)),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: loc.kind === 'country' ? 0.85 : 0.75,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: buildCanonicalUrl(blogUrl(post.slug)),
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...blogRoutes];
}

