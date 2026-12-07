import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { buildCanonicalUrl } from './urls';

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogType = 'website',
  ogImage = '/images/vedic-celestial-hero.jpg',
  noIndex = false,
  publishedTime,
  modifiedTime,
}: BuildMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(path);
  const absoluteImage = ogImage.startsWith('http')
    ? ogImage
    : `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}${ogImage}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
        },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_CONFIG.brandName,
      type: ogType,
      locale: 'en_US',
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteImage],
    },
  };
}
