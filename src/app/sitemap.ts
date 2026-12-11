import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { LOCATIONS } from '@/data/locations';
import { getServiceArtwork, SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { blogUrl, buildCanonicalUrl, locationUrl, serviceUrl } from '@/lib/urls';

const CONTENT_UPDATED = new Date('2026-12-11T00:00:00.000Z');
const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const imageUrl = (path: string) => `${BASE_URL}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticImages: Record<string, string[]> = {
    '/': [
      imageUrl('/images/vedic-astrologer-online-consultation.webp'),
      imageUrl('/images/vedic-family-harmony-consultation.webp'),
      imageUrl('/images/vedic-global-journey-consultation.webp'),
    ],
    '/about-astro-naveen-sharma/': [
      imageUrl('/images/vedic-astrologer-naveen-sharma-portrait.webp'),
    ],
    '/services/': [
      imageUrl('/images/vedic-kundli-compatibility-guidance.webp'),
      imageUrl('/images/vedic-family-harmony-consultation.webp'),
      imageUrl('/images/vedic-career-business-consultation.webp'),
    ],
    '/locations/': [
      imageUrl('/images/vedic-visa-pr-foreign-settlement.webp'),
    ],
    '/blog/': [
      imageUrl('/blogs-images/Vedic Astrology Relationship Harmony.webp'),
    ],
    '/contact/': [
      imageUrl('/images/vedic-astrologer-online-consultation.webp'),
    ],
    '/book-consultation/': [
      imageUrl('/images/vedic-astrologer-online-consultation.webp'),
    ],
  };

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' as const },
    { path: '/about-astro-naveen-sharma/', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/services/', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/locations/', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/blog/', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/contact/', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/book-consultation/', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/privacy-policy/', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms-and-conditions/', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/disclaimer/', priority: 0.5, changeFrequency: 'yearly' as const },
  ].map((r) => ({
    url: buildCanonicalUrl(r.path),
    lastModified: CONTENT_UPDATED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    ...(staticImages[r.path] ? { images: staticImages[r.path] } : {}),
  } as MetadataRoute.Sitemap[number]));

  const serviceRoutes = SERVICES.map((service) => ({
    url: buildCanonicalUrl(serviceUrl(service.slug)),
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.92,
    images: [imageUrl(getServiceArtwork(service).src)],
  }));

  const locationRoutes = LOCATIONS.filter((loc) => loc.published).map((loc) => ({
    url: buildCanonicalUrl(locationUrl(loc.urlSlug)),
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: loc.kind === 'country' ? 0.9 : 0.82,
    images: [
      imageUrl(
        loc.kind === 'country' && loc.urlSlug !== 'astrologer-in-india'
        ? '/images/vedic-global-journey-consultation.webp'
        : '/images/vedic-astrologer-online-consultation.webp',
      ),
    ],
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: buildCanonicalUrl(blogUrl(post.slug)),
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    images: [imageUrl(post.coverImage)],
  }));

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...blogRoutes];
}
