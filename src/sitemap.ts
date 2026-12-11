import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/data/blog';
import { LOCATIONS } from '@/data/locations';
import { getServiceArtwork, SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { blogUrl, locationUrl, serviceUrl } from '@/lib/urls';

const BASE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const imageUrl = (path: string) => `${BASE_URL}${path}`;

export const sitemap = (): MetadataRoute.Sitemap => {
  const staticImages: Record<string, string[]> = {
    '/': [
      imageUrl('/images/vedic-astrologer-naveen-sharma-portrait.webp'),
      imageUrl('/images/vedic-love-marriage-ritual.webp'),
      imageUrl('/images/vedic-astrology-emblem-logo.webp'),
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
      imageUrl('/images/vedic-relationship-compatibility-blog.svg'),
    ],
    '/contact/': [
      imageUrl('/images/contact-astro-naveen-sharma-study.jpg'),
    ],
    '/book-consultation/': [
      imageUrl('/images/booking-private-online-consultation.jpg'),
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
  ].map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(staticImages[route.path] ? { images: staticImages[route.path] } : {}),
  }));

  // === HOROSCOPE ROUTES - International Audience ===
  const zodiacSigns = [
    'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
    'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'
  ]
  const timeframes = ['daily', 'weekly', 'monthly'] as const

  const horoscopeRoutes: MetadataRoute.Sitemap[number][] = []
  zodiacSigns.forEach((sign) => {
    timeframes.forEach((timeframe) => {
      horoscopeRoutes.push({
        url: `${BASE_URL}/horoscope/${timeframe}/${sign}`,
        priority: 0.9,
        changeFrequency: 'daily' as const, // daily is most frequent, will be adjusted per timeframe
        lastModified: new Date(),
        images: timeframe === 'daily'
          ? [imageUrl(`/images/horoscope-${sign}.webp`)]
          : [],
      })
    })
  })

  // === VEDIC ASTROLOGY ROUTES - Indian Audience ===
  const vedicRoutes = [
    { path: '/vedic-astrology/kundli', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/vedic-astrology/panchang', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/vedic-astrology/vastu', priority: 0.7, changeFrequency: 'monthly' as const },
  ].map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // === SERVICE ROUTES ===
  const serviceRoutes = SERVICES.map((service) => ({
    url: `${BASE_URL}${serviceUrl(service.slug)}`,
    priority: 0.92,
    changeFrequency: 'monthly' as const,
    lastModified: new Date(),
    images: [imageUrl(getServiceArtwork(service).src)],
  }));

  // === LOCATION ROUTES ===
  const locationRoutes = LOCATIONS.filter((loc) => loc.published).map((loc) => ({
    url: `${BASE_URL}${locationUrl(loc.urlSlug)}`,
    priority: loc.kind === 'country' ? 0.9 : 0.82,
    changeFrequency: 'monthly' as const,
    lastModified: new Date(),
    images: [
      imageUrl(
        loc.kind === 'country' && loc.urlSlug !== 'astrologer-in-india'
          ? '/images/online-vedic-astrology-consultation.svg'
          : '/images/vedic-astrology-consultation-hero-art.svg',
      ),
    ],
  }));

  // === BLOG ROUTES ===
  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}${blogUrl(post.slug)}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    images: [imageUrl(post.coverImage)],
  }));

  return [
    ...staticRoutes,
    ...horoscopeRoutes,
    ...vedicRoutes,
    ...serviceRoutes,
    ...locationRoutes,
    ...blogRoutes,
  ]
};

export const robots = {
  policies: [
    {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/book-consultation/preview'],
    },
  ],
  sitemap: `${BASE_URL}/sitemap.xml`,
};

export const revalidate = 86400;

