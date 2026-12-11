import type { FaqItem } from '@/types/site';

export type BlogCategory =
  | 'Love & Relationships'
  | 'Marriage & Compatibility'
  | 'Family Matters'
  | 'Career & Business'
  | 'Vedic Astrology'
  | 'Kundli & Horoscope'
  | 'Spiritual Guidance'
  | 'International Consultation';

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  featured?: boolean;
  sections: BlogSection[];
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
  relatedPostSlugs: string[];
}

