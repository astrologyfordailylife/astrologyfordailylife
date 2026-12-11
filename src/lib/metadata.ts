import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { buildCanonicalUrl } from './urls';

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogType = 'website',
  ogImage = '/images/vedic-astrologer-online-consultation.webp',
  ogImageAlt,
  noIndex = false,
  publishedTime,
  modifiedTime,
  author,
  section,
  tags = [],
}: BuildMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(path);
  const absoluteImage = ogImage.startsWith('http')
    ? ogImage
    : `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}${ogImage}`;
  const imageAlt =
    ogImageAlt ??
    'Vedic astrology consultation with Astro Naveen Sharma featuring a traditional Kundli birth chart, brass astrolabe, and glowing diya lamp';

  const usefulKeywords = Array.from(new Set([
    ...keywords,
    ...tags,
    SITE_CONFIG.astrologerName,
    SITE_CONFIG.brandName,
    'Vedic astrology consultation',
  ].map((k) => k.trim()).filter((k) => k.length > 2))).slice(0, 18);

  return {
    title,
    description,
    ...(usefulKeywords.length > 0 ? { keywords: usefulKeywords } : {}),
    ...(ogType === 'article'
      ? {
          authors: [
            {
              name: author ?? SITE_CONFIG.astrologerName,
              url: buildCanonicalUrl('/about-astro-naveen-sharma/'),
            },
          ],
        }
      : {}),
    alternates: {
      canonical,
      types: {
        'text/plain': `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/llms.txt`,
      },
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.brandName,
      type: ogType,
      locale: 'en_US',
      alternateLocale: ['hi_IN'],
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(author ? { authors: [author] } : {}),
      ...(section ? { section } : {}),
      ...(tags.length > 0 ? { tags } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: absoluteImage, alt: imageAlt }],
    },
  };
}
