import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { SERVICES } from '@/data/services';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';
import { serviceUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'Vedic Astrology Services | Acharya Sonu Sharma Ji',
  description:
    'Explore all personalised online Vedic astrology consultation services—love, marriage, husband-wife harmony, family peace, career, and spiritual guidance.',
  path: '/services/',
});

export default function ServicesOverviewPage() {
  const categories = [
    'Relationships & Marriage',
    'Family & Life',
    'Career & Global',
  ] as const;

  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
        ])}
      />

      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Personalised Consultations
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
            Vedic Astrology Consultation Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-sage sm:text-lg">
            Select a consultation area below to understand what concerns are
            addressed, how Acharya Sonu Sharma Ji approaches the reading, and
            what to expect from your private online session.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {categories.map((category) => {
            const items = SERVICES.filter((s) => s.category === category);
            return (
              <div key={category}>
                <div className="border-b border-border-warm pb-3">
                  <h2 className="font-display text-2xl font-semibold text-teal-deep sm:text-3xl">
                    {category}
                  </h2>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <article
                      key={service.slug}
                      className="editorial-card-hover flex flex-col justify-between rounded-2xl border border-border-warm bg-alabaster/60 p-6"
                    >
                      <div>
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
                      <div className="mt-6 pt-4 border-t border-border-warm">
                        <Link
                          href={serviceUrl(service.slug)}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:text-teal-deep"
                        >
                          <span>Read Full Details</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border-warm bg-oat py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
            Not Sure Which Service Fits Your Concern?
          </h2>
          <p className="mt-3 text-sm text-slate-sage sm:text-base">
            You can share your situation in your own words when requesting an
            appointment, and Acharya Ji will guide the session accordingly.
          </p>
          <div className="mt-6">
            <Link
              href="/book-consultation/"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover"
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

