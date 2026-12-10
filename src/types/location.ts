import type { PageContent } from './content';
import type { FaqItem } from './site';

export type LocationKind = 'country' | 'india-location';

export interface LocationPageData {
  slug: string;
  urlSlug: string;
  name: string;
  alternateNames?: string[];
  kind: LocationKind;
  parentCountryName?: string;
  parentCountryUrlSlug?: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroEyebrow: string;
  intro: string;
  localContext: string;
  timezoneSummary: string;
  schedulingNote: string;
  languagesNote: string;
  keyFocusAreas: {
    title: string;
    description: string;
  }[];
  featuredServiceSlugs: string[];
  relatedLocationSlugs: string[];
  faqs: FaqItem[];
  content?: PageContent;
  published: boolean;
}

