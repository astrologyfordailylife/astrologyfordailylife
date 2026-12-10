import type { FaqItem } from './site';

/**
 * A single long-form content section. Sections are intentionally data-driven so
 * every page can carry genuinely page-specific copy while sharing accessible,
 * semantic rendering.
 */
export interface ContentSection {
  id: string;
  heading: string;
  level?: 2 | 3;
  lead?: string;
  paragraphs?: string[];
  answer?: { q: string; a: string };
  bullets?: { title?: string; items: string[] };
  steps?: { title: string; text: string }[];
  table?: { caption?: string; headers: string[]; rows: string[][] };
  callout?: { title: string; text: string };
}

export interface PageContent {
  quickAnswer: string;
  keyTakeaways: string[];
  sections: ContentSection[];
  faqs: FaqItem[];
  updatedAt?: string;
  reviewedBy?: string;
}
