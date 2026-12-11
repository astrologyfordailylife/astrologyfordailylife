import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/book-consultation/preview'],
    },
    sitemap: 'https://astrologyfordailylife.com/sitemap.xml',
  };
}