import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { JsonLd } from '@/components/seo/JsonLd';
import { getCountryLocations, getIndiaLocations } from '@/data/locations';
import { LOCATIONS_HUB_FAQS, LOCATIONS_HUB_SECTIONS } from '@/data/locations-hub-content';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createLocationItemListSchema,
  createWebPageSchema,
} from '@/lib/schema';
import { locationUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'Astrology Consultation Locations | Astrology For Daily Life',
  description:
    'Online Vedic astrology consultations across India, Canada, Australia, the UK, the US and New Zealand, plus major Indian cities, scheduled around your time zone.',
  path: '/locations/',
  keywords: [
    'online astrologer',
    'astrologer near me',
    'astrologer in India',
    'Indian astrologer in Canada',
    'Indian astrologer in USA',
    'Indian astrologer in UK',
    'Indian astrologer in Australia',
    'Indian astrologer in New Zealand',
    'NRI astrology consultation',
  ],
  ogImage: '/images/locations-worldwide-online-astrology.jpg',
  ogImageAlt: 'Antique brass armillary sphere on world map beside pocket watch, tablet star chart, and lit diya for global online astrology consultations',
});

export default function LocationsHubPage() {
  const countries = getCountryLocations();
  const indiaCities = getIndiaLocations();

  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            type: 'CollectionPage',
            title: 'Online Astrology Consultation Locations | Astrology For Daily Life',
            description:
              'Online Vedic astrology consultations across India, Canada, Australia, the UK, the US and New Zealand, plus major Indian cities, scheduled around your time zone.',
            path: '/locations/',
            image: '/images/locations-worldwide-online-astrology.jpg',
            about: 'Global Online Vedic Astrology Consultation Locations',
            speakableSelectors: ['h1', 'h2'],
          }),
          createLocationItemListSchema([...countries, ...indiaCities]),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Locations', path: '/locations/' },
          ]),
          createFaqSchema(LOCATIONS_HUB_FAQS),
        ]}
      />

      <section className="hero-mesh-bg relative overflow-hidden border-b border-border-warm py-12 lg:py-18">
        <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Locations' }]}
          />
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Global Online Reach
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
                Consultation Locations &amp; Time Zones
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-sage sm:text-lg">
                All consultations with Astro Naveen Sharma are conducted online
                via private voice or video call—allowing clients in India and
                abroad to connect comfortably from home.
              </p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border-warm bg-oat lg:col-span-5">
              <Image
                src="/images/locations-worldwide-online-astrology.jpg"
                alt="Antique brass armillary sphere on a world map beside a pocket watch, celestial star chart tablet, and lit diya for worldwide online consultations"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border-warm bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Globe2 className="h-5 w-5 text-copper" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-teal-deep">
              Countries Served Online
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <Link
                key={country.urlSlug}
                href={locationUrl(country.urlSlug)}
                className="editorial-card-hover group rounded-2xl border border-border-warm bg-white p-6 hover:border-copper/60"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-teal-deep group-hover:text-copper">
                    {country.name}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 text-copper transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-copper">
                  {country.timezoneSummary}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                  {country.schedulingNote}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-oat/50 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-5 w-5 text-copper" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold text-teal-deep">
              India Cities &amp; States
            </h2>
          </div>
          <p className="mt-2 text-sm text-slate-sage">
            Online consultations coordinated in IST (UTC+5:30) in English and
            Hindi.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {indiaCities.map((city) => (
              <Link
                key={city.urlSlug}
                href={locationUrl(city.urlSlug)}
                className="group flex items-center justify-between rounded-xl border border-border-warm bg-white px-5 py-4 text-sm font-semibold text-teal-deep transition-colors hover:border-copper hover:text-copper"
              >
                <span>{city.name}</span>
                <ArrowRight
                  className="h-4 w-4 text-slate-sage group-hover:text-copper"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="location-guide" className="border-t border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Local Search Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Finding an Online Astrologer Near You
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              How online access works across time zones, what local search
              really means for astrology, and how to book from your city.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {LOCATIONS_HUB_SECTIONS.map((section) => (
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
              Location Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Availability, Time Zones and Booking
            </h2>
          </div>
          <div id="page-faqs">
            <FaqAccordion faqs={LOCATIONS_HUB_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}

