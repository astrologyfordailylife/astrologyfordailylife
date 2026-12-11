import type { PageContent } from './content';
import type { FaqItem } from './site';

export type ServiceIconName =
  | 'Heart'
  | 'Users'
  | 'Sparkles'
  | 'Home'
  | 'ShieldCheck'
  | 'Plane'
  | 'Gem'
  | 'Baby'
  | 'Scale'
  | 'Sun'
  | 'Briefcase';

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Relationships & Marriage'
    | 'Family & Life'
    | 'Career & Global'
    | 'Kundli & Spiritual Guidance';
  icon: ServiceIconName;
  seoTitle: string;
  seoDescription: string;
  shortSummary: string;
  overview: string;
  concernsAddressed: string[];
  consultationApproach: string;
  whatToExpect: string[];
  ethicalBoundary: string;
  relatedSlugs: string[];
  faqs: FaqItem[];
  content?: PageContent;
}

