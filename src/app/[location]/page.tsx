import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  Clock,
  Globe2,
  Languages,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import {
  LOCATIONS,
  getLocationByUrlSlug,
  getLocationsBySlugs,
} from '@/data/locations';
import { getRelatedServices } from '@/data/services';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceSchema,
} from '@/lib/schema';
import { locationUrl, serviceUrl } from '@/lib/urls';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATIONS.filter((loc) => loc.published).map((loc) => ({
    location: loc.urlSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ location: string }>;
}): Promise<Metadata> {
  const { location } = await params;
  const data = getLocationByUrlSlug(location);
  if (!data) return {};

  return buildPageMetadata({
    title: data.seoTitle,
    description: data.seoDescription,
    path: locationUrl(data.urlSlug),
  });
}

export default async function LocationLandingPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const data = getLocationByUrlSlug(location);

  if (!data) {
    notFound();
  }

  const featuredServices = getRelatedServices(data.featuredServiceSlugs);
  const relatedLocations = getLocationsBySlugs(data.relatedLocationSlugs);
  const path = locationUrl(data.urlSlug);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Locations', href: '/locations/' },
    ...(data.parentCountryName && data.parentCountryUrlSlug
      ? [
          {
            label: data.parentCountryName,
            href: locationUrl(data.parentCountryUrlSlug),
          },
        ]
      : []),
    { label: data.name },
  ];

  const breadcrumbSchemaItems = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations/' },
    ...(data.parentCountryName && data.parentCountryUrlSlug
      ? [
          {
            name: data.parentCountryName,
            path: locationUrl(data.parentCountryUrlSlug),
          },
        ]
      : []),
    { name: data.name, path },
  ];

  return (
    <>
      <JsonLd
        data={[
          createServiceSchema({
            name: data.h1,
            description: data.seoDescription,
            path,
            areaServed: [data.name],
          }),
          createBreadcrumbSchema(breadcrumbSchemaItems),
          createFaqSchema(data.faqs),
        ]}
      />

      {/* Hero */}
      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbItems} />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                {data.heroEyebrow}
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
                {data.h1}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-sage sm:text-lg">
                {data.intro}
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-sage">
                {data.localContext}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href={`/book-consultation/?country=${encodeURIComponent(data.parentCountryName ?? data.name)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Consultation in {data.name}</span>
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-full border border-teal-deep/25 bg-white px-6 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-oat"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-border-warm bg-teal-deep p-6 text-alabaster editorial-shadow">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">
                  Consultation Logistics
                </p>
                <div className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div>
                      <p className="font-semibold text-alabaster">Time Zone</p>
                      <p className="text-alabaster/75">{data.timezoneSummary}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div>
                      <p className="font-semibold text-alabaster">Scheduling</p>
                      <p className="text-alabaster/75">{data.schedulingNote}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Languages className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <div>
                      <p className="font-semibold text-alabaster">Languages</p>
                      <p className="text-alabaster/75">{data.languagesNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Focus Areas */}
      <section className="border-b border-border-warm bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-teal-deep">
            Key Consultation Areas for {data.name} Clients
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {data.keyFocusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-border-warm bg-alabaster/70 p-6"
              >
                <h3 className="font-display text-2xl font-semibold text-teal-deep">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Services */}
      <section className="border-b border-border-warm bg-oat/50 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold text-teal-deep">
                Popular Services for {data.name}
              </h2>
              <p className="mt-2 text-sm text-slate-sage">
                All consultations are conducted privately online.
              </p>
            </div>
            <Link
              href="/services/"
              className="text-sm font-semibold text-copper hover:underline"
            >
              View all services &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                href={serviceUrl(service.slug)}
                className="editorial-card-hover group rounded-2xl border border-border-warm bg-white p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-oat text-copper">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-teal-deep group-hover:text-copper">
                  {service.shortTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-sage">
                  {service.shortSummary}
                </p>
              </Link>
            ))}
          </div>

          {relatedLocations.length > 0 && (
            <div className="mt-12 border-t border-border-warm pt-8">
              <h3 className="font-display text-2xl font-semibold text-teal-deep">
                Nearby &amp; Related Locations
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {relatedLocations.map((rel) => (
                  <Link
                    key={rel.urlSlug}
                    href={locationUrl(rel.urlSlug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-white px-4 py-2 text-sm font-medium text-teal-deep transition-colors hover:border-copper hover:text-copper"
                  >
                    <span>{rel.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-alabaster py-14 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-teal-deep">
            Consultation FAQs for {data.name}
          </h2>
          <FaqAccordion faqs={data.faqs} />
        </div>
      </section>
    </>
  );
}

