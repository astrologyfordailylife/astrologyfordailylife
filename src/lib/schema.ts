import { SITE_CONFIG } from '@/data/site';
import type { FaqItem } from '@/types/site';
import { buildCanonicalUrl } from './urls';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export function createPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_CONFIG.brandName,
    jobTitle: 'Vedic Astrologer & Spiritual Consultant',
    url: buildCanonicalUrl('/about-acharya-sonu-sharma-ji/'),
    description:
      'Vedic astrologer offering personalised online astrology consultations for relationships, marriage, family matters, career, and life guidance.',
    knowsAbout: [
      'Vedic Astrology',
      'Jyotish Shastra',
      'Kundli Reading',
      'Marriage Compatibility',
      'Personalised Spiritual Guidance',
    ],
  };
}

export function createWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brandName,
    url: buildCanonicalUrl('/'),
    description: SITE_CONFIG.tagline,
    inLanguage: 'en',
  };
}

export function createOrganizationSchema() {
  const sameAs = Object.values(SITE_CONFIG.social).filter(
    (value): value is string => Boolean(value && value.trim().length > 0),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.brandName,
    url: buildCanonicalUrl('/'),
    areaServed: SITE_CONFIG.servedCountries,
    ...(SITE_CONFIG.isContactVerified && SITE_CONFIG.email
      ? { email: SITE_CONFIG.email }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function createBreadcrumbSchema(items: BreadcrumbSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function createServiceSchema(options: {
  name: string;
  description: string;
  path: string;
  areaServed?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: options.name,
    description: options.description,
    url: buildCanonicalUrl(options.path),
    serviceType: 'Vedic Astrology Consultation',
    provider: {
      '@type': 'Person',
      name: SITE_CONFIG.brandName,
    },
    areaServed: options.areaServed ?? SITE_CONFIG.servedCountries,
  };
}

export function createFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function createBlogPostingSchema(options: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  image: string;
}) {
  const imageUrl = options.image.startsWith('http')
    ? options.image
    : `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}${options.image}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: options.title,
    description: options.description,
    url: buildCanonicalUrl(options.path),
    datePublished: options.publishedAt,
    dateModified: options.updatedAt ?? options.publishedAt,
    author: {
      '@type': 'Person',
      name: options.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
    },
    image: imageUrl,
  };
}

export function createServiceItemListSchema(
  services: Array<{ title: string; slug: string; shortSummary: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Vedic Astrology Consultation Services by Acharya Sonu Sharma Ji',
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      description: service.shortSummary,
      url: buildCanonicalUrl(`/services/${service.slug}/`),
    })),
  };
}

export function createHowToConsultationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Book an Online Vedic Astrology Consultation with Acharya Sonu Sharma Ji',
    description:
      'Three simple steps to schedule a private online Vedic astrology and Janam Kundli consultation from India or worldwide.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Share Your Concern',
        text: 'Submit a private enquiry with your primary question, preferred service area, and birth details (date, time, and place of birth if known).',
        url: buildCanonicalUrl('/book-consultation/'),
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Schedule Your Consultation',
        text: 'Our coordinator matches an appointment slot suited to your local time zone across India, Canada, Australia, the UK, USA, or New Zealand.',
        url: buildCanonicalUrl('/book-consultation/'),
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Receive Personalised Guidance',
        text: 'Connect one-on-one via voice or video call for clear Janam Kundli insights, planetary timing context, and practical spiritual guidance.',
        url: buildCanonicalUrl('/services/'),
      },
    ],
  };
}

export function createHomeWebPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: SITE_CONFIG.fullTitle,
    url: buildCanonicalUrl('/'),
    description: SITE_CONFIG.tagline,
    inLanguage: 'en',
    about: {
      '@type': 'Thing',
      name: 'Vedic Astrology Consultation & Jyotish Shastra',
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#hero-heading', '#aeo-quick-answers'],
    },
  };
}

