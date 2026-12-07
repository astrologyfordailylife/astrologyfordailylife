import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import {
  SERVICES,
  getRelatedServices,
  getServiceBySlug,
} from '@/data/services';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceSchema,
} from '@/lib/schema';
import { serviceUrl } from '@/lib/urls';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: serviceUrl(service.slug),
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);
  const path = serviceUrl(service.slug);

  return (
    <>
      <JsonLd
        data={[
          createServiceSchema({
            name: service.title,
            description: service.seoDescription,
            path,
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: service.shortTitle, path },
          ]),
          createFaqSchema(service.faqs),
        ]}
      />

      {/* Service Hero */}
      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services/' },
              { label: service.shortTitle },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-oat px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                <ServiceIcon name={service.icon} className="h-3.5 w-3.5" />
                <span>{service.category}</span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
                {service.h1}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-sage sm:text-lg">
                {service.overview}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  href={`/book-consultation/?service=${encodeURIComponent(service.slug)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Consultation for This Topic</span>
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-full border border-teal-deep/25 bg-white px-6 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-oat"
                >
                  <span>Ask a Question</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-border-warm bg-teal-deep p-6 text-alabaster editorial-shadow">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">
                  Session Overview
                </p>
                <ul className="mt-4 space-y-3 text-sm text-alabaster/85">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>100% private one-on-one online session</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>Available in English and Hindi</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                    <span>
                      India, Canada, Australia, UK, USA &amp; NZ time zones
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="border-b border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              {/* Concerns Addressed */}
              <div>
                <h2 className="font-display text-3xl font-semibold text-teal-deep">
                  Common Concerns Addressed
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.concernsAddressed.map((concern) => (
                    <li
                      key={concern}
                      className="flex items-start gap-3 rounded-xl border border-border-warm bg-alabaster/70 p-4 text-sm leading-relaxed text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-copper"
                        aria-hidden="true"
                      />
                      <span>{concern}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How Consultation Works */}
              <div className="rounded-2xl border border-border-warm bg-oat/55 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-copper">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-semibold text-teal-deep sm:text-3xl">
                    Astrological Approach
                  </h2>
                </div>
                <p className="mt-3 text-base leading-relaxed text-slate-sage">
                  {service.consultationApproach}
                </p>
              </div>

              {/* What to Expect */}
              <div>
                <h2 className="font-display text-3xl font-semibold text-teal-deep">
                  What You Can Expect
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.whatToExpect.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base text-slate-sage"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-copper"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ethical Boundary */}
              <div className="rounded-2xl border border-copper/35 bg-copper-soft/35 p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-copper"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-xl font-semibold text-teal-deep">
                      Honest Guidance &amp; Scope Notice
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                      {service.ethicalBoundary}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-border-warm bg-alabaster p-6">
                <h2 className="font-display text-2xl font-semibold text-teal-deep">
                  Related Services
                </h2>
                <div className="mt-4 space-y-3">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={serviceUrl(rel.slug)}
                      className="group flex items-center justify-between rounded-xl border border-border-warm bg-white px-4 py-3 text-sm font-medium text-teal-deep transition-colors hover:border-copper hover:text-copper"
                    >
                      <span>{rel.shortTitle}</span>
                      <ArrowRight
                        className="h-4 w-4 text-slate-sage group-hover:text-copper"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="bg-oat/50 py-14 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-teal-deep">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>
    </>
  );
}

