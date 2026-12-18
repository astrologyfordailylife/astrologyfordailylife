import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { getServiceArtwork, SERVICE_CATEGORY_ARTWORK, SERVICES } from '@/data/services';
import { SERVICES_HUB_FAQS, SERVICES_HUB_SECTIONS } from '@/data/services-hub-content';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceItemListSchema,
  createWebPageSchema,
} from '@/lib/schema';
import { buildCanonicalUrl, serviceUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'Astrology Services – Love, Marriage & Family Solutions',
  description:
    'Personalised online Vedic astrology services from Astro Naveen Sharma: love, marriage, family, career and spiritual guidance.',
  path: '/services/',
  keywords: [
    'love problem solution',
    'marriage problem solution',
    'husband wife problem solution',
    'inter-caste love marriage astrologer',
    'family problem solution astrology',
    'career business astrology',
    'visa PR astrology guidance',
    'money and financial concerns astrology',
    'Grah Dasha astrology guidance',
    'Kaal Sarp Dosh consultation',
    'health and peace of mind guidance',
    'Kundli matching specialist',
    'online astrology services',
  ],
  ogImage: '/images/vedic-kundli-compatibility-guidance.webp',
  ogImageAlt: 'Vedic birth chart compatibility diagram for love, marriage, family, and career astrology services',
});

export default function ServicesOverviewPage() {
  const categories = [
    'Relationships & Marriage',
    'Family & Life',
    'Career & Global',
    'Kundli & Spiritual Guidance',
  ] as const;

  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            type: 'CollectionPage',
            title: 'Astrology Services – Love, Marriage & Family Solutions',
            description:
              'Personalised online Vedic astrology services from Astro Naveen Sharma: love, marriage, family, career and spiritual guidance.',
            path: '/services/',
            image: '/images/vedic-kundli-compatibility-guidance.webp',
            about: 'Vedic Astrology Consultation Services',
            mainEntity: { '@id': `${buildCanonicalUrl('/services/')}#service-list` },
          }),
          createServiceItemListSchema(SERVICES),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
          ]),
          createFaqSchema(SERVICES_HUB_FAQS, '/services/'),
        ]}
      />

      <section className="hero-mesh-bg relative overflow-hidden border-b border-border-warm py-12 lg:py-18">
        <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 lg:text-left">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
            centeredOnMobile
          />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Astrology, Love &amp; Marriage Solutions
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
            Astrology Guidance &amp; Solutions for Every Area of Life
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-sage sm:text-lg lg:mx-0">
            Select a consultation area below to understand what concerns are
            addressed, how {SITE_CONFIG.astrologerName} approaches the reading,
            and what to expect from your private online session with{' '}
            {SITE_CONFIG.brandName}.
          </p>
          <div className="mt-7 flex flex-nowrap items-center justify-center gap-2 sm:gap-3.5 lg:justify-start">
            <Link
              href="/book-consultation/"
              className="primary-cta inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-[11px] font-semibold min-[375px]:px-4 min-[375px]:text-xs sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <Calendar className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Book a Consultation</span>
            </Link>
            <Link
              href="/contact/"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-teal-deep/25 bg-white px-3.5 py-2.5 text-[11px] font-semibold text-teal-deep shadow-2xs transition-colors hover:border-copper hover:text-copper min-[375px]:px-4 min-[375px]:text-xs sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
            >
              <span>Ask a Question First</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Consultation service categories" className="border-b border-border-warm bg-white py-10">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {categories.map((category) => {
            const artwork = SERVICE_CATEGORY_ARTWORK[category];
            const categoryId = category.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');
            return (
              <Link
                key={category}
                href={`#${categoryId}`}
                className="group overflow-hidden rounded-2xl border border-border-warm bg-alabaster transition-colors hover:border-copper/60"
              >
                <div className="relative aspect-[16/8] overflow-hidden bg-oat">
                  <Image
                    src={artwork.src}
                    alt={artwork.alt}
                    fill
                    quality={90}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="font-display text-xl font-semibold text-teal-deep">{category}</span>
                  <ArrowRight className="h-4 w-4 text-copper" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {categories.map((category) => {
            const items = SERVICES.filter((s) => s.category === category);
            const categoryId = category.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');
            return (
              <div key={category} id={categoryId} className="scroll-mt-28">
                <div className="border-b border-border-warm pb-3">
                  <h2 className="font-display text-2xl font-semibold text-teal-deep sm:text-3xl">
                    {category}
                  </h2>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => {
                    const artwork = getServiceArtwork(service);
                    return (
                      <article
                        key={service.slug}
                        className="editorial-card-hover group flex flex-col justify-between overflow-hidden rounded-2xl border border-border-warm bg-alabaster/60"
                      >
                        <div>
                          <Link
                            href={serviceUrl(service.slug)}
                            className="relative block aspect-[16/9] overflow-hidden bg-oat"
                          >
                            <Image
                              src={artwork.src}
                              alt={artwork.alt}
                              fill
                              quality={90}
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover"
                            />
                          </Link>
                          <div className="p-6 pb-0">
                            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-deep text-bronze">
                              <ServiceIcon name={service.icon} />
                            </div>
                            <h3 className="mt-4 font-display text-2xl font-semibold text-teal-deep">
                              {service.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                              {service.shortSummary}
                            </p>
                          </div>
                        </div>
                        <div className="mt-6 border-t border-border-warm p-6 pt-4">
                          <Link
                            href={serviceUrl(service.slug)}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:text-teal-deep"
                          >
                            <span>Read Full Details</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="service-guide" className="border-t border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Consultation Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Choosing, Preparing and Understanding Each Service
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              What each area covers, which houses are read, what a session
              involves, and the terms you will hear explained in plain language.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {SERVICES_HUB_SECTIONS.map((section) => (
              <article key={section.id} id={section.id} className="scroll-mt-28">
                <h3 className="font-display text-2xl font-semibold leading-snug text-teal-deep sm:text-[1.7rem]">
                  {section.heading}
                </h3>
                <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-slate-sage sm:text-[15px]">
                  {(section.paragraphs ?? []).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-alabaster py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Service Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Frequently Asked Questions About Services
            </h2>
          </div>
          <div id="page-faqs">
            <FaqAccordion faqs={SERVICES_HUB_FAQS} />
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-oat py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
            Not Sure Which Service Fits Your Concern?
          </h2>
          <p className="mt-3 text-sm text-slate-sage sm:text-base">
            You can share your situation in your own words when requesting an
            appointment, and Astro Naveen Sharma will guide the session accordingly.
          </p>
          <div className="mt-6">
            <Link
              href="/book-consultation/"
              className="primary-cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book a Private Consultation</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

