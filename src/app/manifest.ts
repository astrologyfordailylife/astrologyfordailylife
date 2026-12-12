import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandName,
    short_name: SITE_CONFIG.brandShortName,
    description: `${SITE_CONFIG.tagline} Private online Vedic astrology consultations with ${SITE_CONFIG.astrologerName}.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#fbf9f5',
    theme_color: '#0e2623',
    icons: [
      {
        src: '/images/astro-naveen-sharma-vedic-emblem.webp',
        sizes: 'any',
        type: 'image/webp',
      },
      {
        src: '/images/astro-naveen-sharma-vedic-emblem.webp',
        sizes: 'any',
        type: 'image/webp',
        purpose: 'maskable',
      },
    ],
  };
}
