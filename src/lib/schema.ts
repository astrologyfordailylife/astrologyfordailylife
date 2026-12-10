import { SITE_CONFIG } from '@/data/site';
import type { FaqItem } from '@/types/site';
import { buildCanonicalUrl } from './urls';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

const base = () => SITE_CONFIG.siteUrl.replace(/\/+$/, '');

export function createPersonSchema() {
  const sameAs = Object.values(SITE_CONFIG.social).filter(
    (value): value is string => Boolean(value && value.trim().length > 0),
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${base()}/about-astro-naveen-sharma/#person`,
    name: SITE_CONFIG.astrologerName,
    jobTitle: 'Vedic Astrologer & Spiritual Consultant',
    url: buildCanonicalUrl('/about-astro-naveen-sharma/'),
    image: `${base()}/images/astro-naveen-sharma-portrait.jpg`,
    worksFor: { '@type': 'Organization', '@id': `${base()}/#organization`, name: SITE_CONFIG.brandName, url: buildCanonicalUrl('/') },
    description:
      'Vedic astrologer offering personalised online astrology consultations for love, marriage, husband-wife, family, health and career concerns.',
    knowsLanguage: SITE_CONFIG.languages,
    knowsAbout: [
      'Vedic Astrology', 'Jyotish Shastra', 'Kundli Reading', 'Love Problem Solution',
      'Marriage Compatibility', 'Kundli Matching (Gun Milan)', 'Husband Wife Problem Solution',
      'Personalised Spiritual Guidance', 'Navamsha D-9', 'Dashamsha D-10', 'Vimshottari Dasha',
    ],
    hasOccupation: {
      '@type': 'Occupation', name: 'Vedic Astrologer',
      occupationLocation: SITE_CONFIG.servedCountries.map((c) => ({ '@type': 'Country', name: c })),
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function createWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${base()}/#website`,
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.fullTitle,
    url: buildCanonicalUrl('/'),
    description: SITE_CONFIG.description,
    inLanguage: ['en', 'hi'],
    publisher: { '@id': `${base()}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${base()}/blog/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function createOrganizationSchema() {
  const sameAs = Object.values(SITE_CONFIG.social).filter(
    (value): value is string => Boolean(value && value.trim().length > 0),
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${base()}/#organization`,
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    url: buildCanonicalUrl('/'),
    logo: { '@type': 'ImageObject', url: `${base()}/icon.svg` },
    description: SITE_CONFIG.description,
    knowsLanguage: SITE_CONFIG.languages,
    areaServed: SITE_CONFIG.servedCountries.map((c) => ({ '@type': 'Country', name: c })),
    address: { '@type': 'PostalAddress', addressCountry: 'IN' },
    ...(SITE_CONFIG.isContactVerified && SITE_CONFIG.email ? { email: SITE_CONFIG.email } : {}),
    telephone: SITE_CONFIG.phoneDisplay,
    contactPoint: [
      {
        '@type': 'ContactPoint', contactType: 'customer service',
        telephone: SITE_CONFIG.phoneDisplay,
        availableLanguage: SITE_CONFIG.languages, areaServed: SITE_CONFIG.servedCountries,
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function createBreadcrumbSchema(items: BreadcrumbSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name, item: buildCanonicalUrl(item.path),
    })),
  };
}

export function createServiceSchema(options: {
  name: string; description: string; path: string; areaServed?: string[]; image?: string;
}) {
  const imageUrl = options.image
    ? (options.image.startsWith('http') ? options.image : `${base()}${options.image}`)
    : `${base()}/images/astro-naveen-sharma-vedic-astrologer-hero.jpg`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${buildCanonicalUrl(options.path)}#service`,
    name: options.name,
    description: options.description,
    url: buildCanonicalUrl(options.path),
    image: imageUrl,
    serviceType: 'Vedic Astrology Consultation',
    provider: { '@type': 'Person', '@id': `${base()}/about-astro-naveen-sharma/#person`, name: SITE_CONFIG.astrologerName, url: buildCanonicalUrl('/about-astro-naveen-sharma/') },
    publisher: { '@id': `${base()}/#organization` },
    areaServed: options.areaServed ?? SITE_CONFIG.servedCountries.map((c) => ({ '@type': 'Country', name: c })),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceLocation: { '@type': 'VirtualLocation', name: 'Online voice/video consultation' },
      availableLanguage: SITE_CONFIG.languages,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: options.name,
      itemListElement: [{
        '@type': 'Offer', name: options.name, description: options.description,
        availability: 'https://schema.org/InStock',
        itemOffered: { '@type': 'Service', name: options.name },
      }],
    },
  };
}

export function createLocalBusinessSchema(options: { name: string; urlSlug: string; areaName: string; country?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${base()}/${options.urlSlug}/#localbusiness`,
    name: `${SITE_CONFIG.astrologerName} – ${options.name}`,
    url: buildCanonicalUrl(`/${options.urlSlug}/`),
    image: `${base()}/images/astro-naveen-sharma-portrait.jpg`,
    telephone: SITE_CONFIG.phoneDisplay,
    description: `Private online Vedic astrology consultations for clients in ${options.areaName}. Serving people searching for an astrologer near me in ${options.areaName} via secure voice and video call.`,
    provider: { '@type': 'Person', '@id': `${base()}/about-astro-naveen-sharma/#person`, name: SITE_CONFIG.astrologerName },
    publisher: { '@id': `${base()}/#organization` },
    serviceType: 'Vedic Astrology Consultation',
    areaServed: { '@type': 'AdministrativeArea', name: options.areaName },
    ...(options.country ? { address: { '@type': 'PostalAddress', addressCountry: options.country } } : {}),
    priceRange: 'INR',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
      opens: '10:00', closes: '20:00',
    },
  };
}

export function createFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question', name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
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
  imageAlt?: string;
  section?: string;
  keywords?: string[];
}) {
  const imageUrl = options.image.startsWith('http') ? options.image : `${base()}${options.image}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${buildCanonicalUrl(options.path)}#article`,
    headline: options.title,
    description: options.description,
    url: buildCanonicalUrl(options.path),
    mainEntityOfPage: { '@type': 'WebPage', '@id': buildCanonicalUrl(options.path) },
    datePublished: options.publishedAt,
    dateModified: options.updatedAt ?? options.publishedAt,
    author: { '@type': 'Person', '@id': `${base()}/about-astro-naveen-sharma/#person`, name: options.author },
    publisher: { '@type': 'Organization', '@id': `${base()}/#organization`, name: SITE_CONFIG.brandName, logo: { '@type': 'ImageObject', url: `${base()}/icon.svg` } },
    image: [{
      '@type': 'ImageObject',
      url: imageUrl,
      width: 1200,
      height: 630,
      ...(options.imageAlt ? { caption: options.imageAlt, description: options.imageAlt } : {}),
    }],
    ...(options.section ? { articleSection: options.section } : {}),
    ...(options.keywords && options.keywords.length > 0 ? { keywords: options.keywords.join(', ') } : {}),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'article h2'] },
    inLanguage: 'en',
    isAccessibleForFree: true,
  };
}

export function createServiceItemListSchema(services: Array<{ title: string; slug: string; shortSummary: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Vedic Astrology Consultation Services – ${SITE_CONFIG.brandName}`,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem', position: index + 1, name: service.title, description: service.shortSummary, url: buildCanonicalUrl(`/services/${service.slug}/`),
    })),
  };
}

export function createHowToConsultationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Book an Online Astrology Consultation with Astro Naveen Sharma',
    description: 'Three simple steps to schedule a private online Vedic astrology and Janam Kundli consultation from India or worldwide.',
    totalTime: 'PT10M',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Share Your Concern', text: 'Submit a private enquiry with your primary question, preferred service area, and birth details (date, time, and place of birth if known).', url: buildCanonicalUrl('/book-consultation/') },
      { '@type': 'HowToStep', position: 2, name: 'Schedule Your Consultation', text: 'Our coordinator matches an appointment slot suited to your local time zone across India, Canada, Australia, the UK, USA, or New Zealand.', url: buildCanonicalUrl('/book-consultation/') },
      { '@type': 'HowToStep', position: 3, name: 'Receive Personalised Guidance', text: 'Connect one-on-one via voice or video call for clear Janam Kundli insights, planetary timing context, and practical spiritual guidance.', url: buildCanonicalUrl('/services/') },
    ],
  };
}

export function createHomeWebPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${base()}/#webpage`,
    name: SITE_CONFIG.fullTitle,
    url: buildCanonicalUrl('/'),
    description: SITE_CONFIG.description,
    inLanguage: ['en', 'hi'],
    isPartOf: { '@id': `${base()}/#website` },
    publisher: { '@id': `${base()}/#organization` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${base()}/images/astro-naveen-sharma-vedic-astrologer-hero.jpg`,
    },
    about: { '@type': 'Thing', name: 'Vedic Astrology, Love & Marriage Problem Solutions' },
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-heading', '#aeo-quick-answers', '#quick-answer'] },
  };
}

export function createWebPageSchema(options: {
  title: string;
  description: string;
  path: string;
  type?: string;
  image?: string;
  about?: string;
  speakableSelectors?: string[];
}) {
  const imageUrl = options.image
    ? (options.image.startsWith('http') ? options.image : `${base()}${options.image}`)
    : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': options.type ?? 'WebPage',
    '@id': `${buildCanonicalUrl(options.path)}#webpage`,
    name: options.title,
    url: buildCanonicalUrl(options.path),
    description: options.description,
    inLanguage: ['en', 'hi'],
    isPartOf: { '@id': `${base()}/#website` },
    publisher: { '@id': `${base()}/#organization` },
    ...(imageUrl ? { primaryImageOfPage: { '@type': 'ImageObject', url: imageUrl } } : {}),
    ...(options.about ? { about: { '@type': 'Thing', name: options.about } } : {}),
    ...(options.speakableSelectors && options.speakableSelectors.length > 0
      ? { speakable: { '@type': 'SpeakableSpecification', cssSelector: options.speakableSelectors } }
      : {}),
  };
}

export function createLocationItemListSchema(locations: Array<{ name: string; urlSlug: string; heroEyebrow?: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Online Vedic Astrology Consultation Locations – ${SITE_CONFIG.brandName}`,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: locations.length,
    itemListElement: locations.map((loc, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `Astrologer in ${loc.name}`,
      ...(loc.heroEyebrow ? { description: loc.heroEyebrow } : {}),
      url: buildCanonicalUrl(`/${loc.urlSlug}/`),
    })),
  };
}

export function createBlogItemListSchema(posts: Array<{ title: string; slug: string; excerpt: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Vedic Astrology Articles & Guides – ${SITE_CONFIG.brandName}`,
    itemListOrder: 'https://schema.org/ItemListDescending',
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: post.title,
      description: post.excerpt,
      url: buildCanonicalUrl(`/blog/${post.slug}/`),
    })),
  };
}
