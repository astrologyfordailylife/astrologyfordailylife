import { SITE_CONFIG } from '@/data/site';
import type { FaqItem } from '@/types/site';
import { buildCanonicalUrl } from './urls';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

const base = () => SITE_CONFIG.siteUrl.replace(/\/+$/, '');
const organizationId = `${base()}/#organization`;
const websiteId = `${base()}/#website`;
const personId = `${base()}/about-astro-naveen-sharma/#person`;
const personUrl = buildCanonicalUrl('/about-astro-naveen-sharma/');

function absoluteUrl(path: string) {
  return /^https?:\/\//i.test(path)
    ? path
    : `${base()}${path.startsWith('/') ? path : `/${path}`}`;
}

function getSocialProfiles() {
  return Object.values(SITE_CONFIG.social).filter(
    (value): value is string =>
      typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value.trim()),
  );
}

function getContactDetails() {
  if (!SITE_CONFIG.isContactVerified) {
    return {};
  }

  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SITE_CONFIG.email.trim())
    ? SITE_CONFIG.email.trim()
    : undefined;
  const phoneDigits = SITE_CONFIG.phoneDisplay.replace(/\D/g, '');
  const telephone =
    phoneDigits.length >= 8 && phoneDigits.length <= 15
      ? SITE_CONFIG.phoneDisplay.trim()
      : undefined;

  return {
    ...(email ? { email } : {}),
    ...(telephone ? { telephone } : {}),
  };
}

export function createPersonSchema() {
  const sameAs = getSocialProfiles();
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: SITE_CONFIG.astrologerName,
    jobTitle: 'Vedic Astrologer & Spiritual Consultant',
    url: personUrl,
    image: absoluteUrl('/images/vedic-astrologer-naveen-sharma-portrait.webp'),
    worksFor: { '@id': organizationId },
    description:
      'Vedic astrologer offering personalised online astrology consultations for love, marriage, husband-wife, family, health and career concerns.',
    knowsLanguage: SITE_CONFIG.languages,
    knowsAbout: [
      'Vedic Astrology', 'Jyotish Shastra', 'Kundli Reading', 'Love Problem Solution',
      'Marriage Compatibility', 'Kundli Matching (Gun Milan)', 'Husband Wife Problem Solution',
      'Personalised Spiritual Guidance', 'Navamsha D-9', 'Dashamsha D-10', 'Vimshottari Dasha',
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function createWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.fullTitle,
    url: buildCanonicalUrl('/'),
    description: SITE_CONFIG.description,
    inLanguage: 'en',
    publisher: { '@id': organizationId },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${base()}/blog/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function createOrganizationSchema() {
  const contactDetails = getContactDetails();
  const sameAs = getSocialProfiles();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    url: buildCanonicalUrl('/'),
    logo: absoluteUrl('/images/vedic-om-symbol-logo.webp'),
    description: SITE_CONFIG.description,
    areaServed: SITE_CONFIG.servedCountries.map((c) => ({ '@type': 'Country', name: c })),
    ...contactDetails,
    ...(Object.keys(contactDetails).length > 0
      ? {
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              ...contactDetails,
              availableLanguage: SITE_CONFIG.languages,
              areaServed: SITE_CONFIG.servedCountries,
            },
          ],
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function createBreadcrumbSchema(items: BreadcrumbSchemaItem[]) {
  const pageUrl = buildCanonicalUrl(items[items.length - 1]?.path ?? '/');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.name, item: buildCanonicalUrl(item.path),
    })),
  };
}

export function createServiceSchema(options: {
  name: string; description: string; path: string; areaServed?: string[]; image?: string;
}) {
  const imageUrl = options.image
    ? absoluteUrl(options.image)
    : absoluteUrl('/images/vedic-astrologer-online-consultation.webp');
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${buildCanonicalUrl(options.path)}#service`,
    name: options.name,
    description: options.description,
    url: buildCanonicalUrl(options.path),
    image: imageUrl,
    serviceType: 'Vedic Astrology Consultation',
    provider: { '@type': 'Person', '@id': personId, name: SITE_CONFIG.astrologerName, url: personUrl },
    areaServed: options.areaServed ?? SITE_CONFIG.servedCountries.map((c) => ({ '@type': 'Country', name: c })),
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceLocation: { '@type': 'VirtualLocation', name: 'Online voice/video consultation' },
      serviceUrl: buildCanonicalUrl('/book-consultation/'),
      availableLanguage: SITE_CONFIG.languages,
    },
  };
}

export function createFaqSchema(faqs: FaqItem[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${buildCanonicalUrl(path)}#faq`,
    url: buildCanonicalUrl(path),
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
}) {
  const imageUrl = absoluteUrl(options.image);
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
    author: { '@type': 'Person', '@id': personId, name: options.author, url: personUrl },
    publisher: {
      '@type': 'Organization',
      '@id': organizationId,
      name: SITE_CONFIG.brandName,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/images/vedic-om-symbol-logo.webp'),
      },
    },
    image: [{
      '@type': 'ImageObject',
      url: imageUrl,
      ...(options.imageAlt ? { caption: options.imageAlt } : {}),
    }],
    ...(options.section ? { articleSection: options.section } : {}),
    inLanguage: 'en',
    isAccessibleForFree: true,
  };
}

export function createServiceItemListSchema(services: Array<{ title: string; slug: string; shortSummary: string }>) {
  const path = buildCanonicalUrl('/services/');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${path}#service-list`,
    url: path,
    name: `Vedic Astrology Consultation Services – ${SITE_CONFIG.brandName}`,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => {
      const serviceUrl = buildCanonicalUrl(`/services/${service.slug}/`);
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          '@id': `${serviceUrl}#service`,
          name: service.title,
          description: service.shortSummary,
          url: serviceUrl,
        },
      };
    }),
  };
}

export function createHowToConsultationSchema() {
  const url = buildCanonicalUrl('/book-consultation/');
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#booking-process`,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    name: 'How to Book an Online Astrology Consultation with Astro Naveen Sharma',
    description: 'Five steps to submit an online consultation enquiry and request an appointment.',
    step: [
      { '@type': 'HowToStep', position: 1, name: 'Choose a Consultation Topic', text: 'Select the service area that best matches the question you want to discuss.', url },
      { '@type': 'HowToStep', position: 2, name: 'Enter Contact Information', text: 'Provide the contact details needed for the team to reply to your enquiry.', url },
      { '@type': 'HowToStep', position: 3, name: 'Choose Your Country and Time Zone', text: 'Select your location and time zone so appointment options can be discussed in your local time.', url },
      { '@type': 'HowToStep', position: 4, name: 'Choose a Preferred Date and Time', text: 'Share a preferred date and time window for the requested consultation.', url },
      { '@type': 'HowToStep', position: 5, name: 'Review and Submit the Enquiry', text: 'Check the information you entered and submit the appointment enquiry. The team will follow up to confirm availability and fees.', url },
    ],
  };
}

export function createHomeWebPageSchema(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${base()}/#webpage`,
    name: SITE_CONFIG.fullTitle,
    url: buildCanonicalUrl('/'),
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
    mainEntity: { '@id': organizationId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl('/images/vedic-astrologer-online-consultation.webp'),
    },
    about: { '@type': 'Thing', name: 'Vedic Astrology, Love & Marriage Problem Solutions' },
  };
}

export function createWebPageSchema(options: {
  title: string;
  description: string;
  path: string;
  type?: string;
  image?: string;
  about?: string;
  mainEntity?: { '@id': string };
}) {
  const imageUrl = options.image
    ? absoluteUrl(options.image)
    : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': options.type ?? 'WebPage',
    '@id': `${buildCanonicalUrl(options.path)}#webpage`,
    name: options.title,
    url: buildCanonicalUrl(options.path),
    description: options.description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
    ...(options.mainEntity ? { mainEntity: options.mainEntity } : {}),
    ...(imageUrl ? { primaryImageOfPage: { '@type': 'ImageObject', url: imageUrl } } : {}),
    ...(options.about ? { about: { '@type': 'Thing', name: options.about } } : {}),
  };
}

export function createLocationItemListSchema(locations: Array<{ name: string; urlSlug: string }>) {
  const path = buildCanonicalUrl('/locations/');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${path}#location-list`,
    url: path,
    name: `Online Vedic Astrology Consultation Locations – ${SITE_CONFIG.brandName}`,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: locations.length,
    itemListElement: locations.map((loc, index) => {
      const locationUrl = buildCanonicalUrl(`/${loc.urlSlug}/`);
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'WebPage',
          '@id': `${locationUrl}#webpage`,
          name: `Astrologer in ${loc.name}`,
          url: locationUrl,
        },
      };
    }),
  };
}

export function createBlogItemListSchema(posts: Array<{ title: string; slug: string; excerpt: string }>) {
  const path = buildCanonicalUrl('/blog/');
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${path}#blog-list`,
    url: path,
    name: `Vedic Astrology Articles & Guides – ${SITE_CONFIG.brandName}`,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => {
      const postUrl = buildCanonicalUrl(`/blog/${post.slug}/`);
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'BlogPosting',
          '@id': `${postUrl}#article`,
          headline: post.title,
          description: post.excerpt,
          url: postUrl,
        },
      };
    }),
  };
}
