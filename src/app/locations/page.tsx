import Link from 'next/link';
import { ArrowRight, Globe2, MapPin } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { getCountryLocations, getIndiaLocations } from '@/data/locations';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';
import { locationUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'Online Astrology Consultation Locations | Acharya Sonu Sharma Ji',
  description:
    'Online Vedic astrology consultations across India, Canada, Australia, the United Kingdom, the United States, New Zealand, and major Indian cities.',
  path: '/locations/',
});

export default function LocationsHubPage() {
  const countries = getCountryLocations();
  const indiaCities = getIndiaLocations();

  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Locations', path: '/locations/' },
        ])}
      />

      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Locations' }]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Global Online Reach
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
            Consultation Locations &amp; Time Zones
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-sage sm:text-lg">
            All consultations with Acharya Sonu Sharma Ji are conducted online
            via private voice or video call—allowing clients in India and
            abroad to connect comfortably from home.
          </p>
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
                className="editorial-card-hover group rounded-2xl border border-border-warm bg-alabaster/70 p-6"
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
    </>
  );
}

