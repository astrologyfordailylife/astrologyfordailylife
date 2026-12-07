import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Globe2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SERVICES } from '@/data/services';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema, createPersonSchema } from '@/lib/schema';
import { serviceUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'About Acharya Sonu Sharma Ji | Vedic Astrologer',
  description:
    'Learn about Acharya Sonu Sharma Ji’s Vedic astrology consultation approach, areas of expertise, ethical philosophy, and online availability worldwide.',
  path: '/about-acharya-sonu-sharma-ji/',
});

export default function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About Acharya Sonu Sharma Ji' },
  ];

  return (
    <>
      <JsonLd
        data={[
          createPersonSchema(),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            {
              name: 'About Acharya Sonu Sharma Ji',
              path: '/about-acharya-sonu-sharma-ji/',
            },
          ]),
        ]}
      />

      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Astrologer Profile
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
                About Acharya Sonu Sharma Ji
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-sage sm:text-lg">
                Acharya Sonu Sharma Ji provides personalised online Vedic
                astrology consultations and spiritual guidance for individuals
                and families seeking clarity on relationships, marriage, family
                harmony, and career decisions.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-sage">
                Guided by classical Jyotish principles and a calm, empathetic
                listening approach, each consultation is designed to help you
                understand planetary timing and personal patterns clearly—without
                superstition, fear-based claims, or unrealistic guarantees.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Consultation</span>
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-2 rounded-full border border-teal-deep/25 bg-white px-7 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-oat"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border-warm bg-white p-8 text-center editorial-shadow">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-bronze/50 bg-teal-deep text-bronze">
                  <span className="font-display text-4xl font-semibold">
                    AS
                  </span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-teal-deep">
                  Acharya Sonu Sharma Ji
                </h2>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                  Vedic Astrologer &amp; Spiritual Consultant
                </p>
                <p className="mt-4 rounded-xl border border-border-warm bg-oat/70 px-4 py-3 text-xs leading-relaxed text-slate-sage">
                  Authentic profile photograph and verified credentials will be
                  displayed here upon business supply.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Philosophy */}
      <section className="border-b border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Guiding Principles
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Consultation Approach &amp; Ethics
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-border-warm bg-alabaster p-7">
              <Compass className="h-7 w-7 text-copper" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-teal-deep">
                Classical Jyotish Depth
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                Readings consider your Rashi chart, Navamsha (D-9), Dashamsha
                (D-10), Nakshatras, and active Mahadasha-Antardasha periods for
                nuanced, individualised perspective.
              </p>
            </div>
            <div className="rounded-2xl border border-border-warm bg-alabaster p-7">
              <Lock className="h-7 w-7 text-copper" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-teal-deep">
                Strict Confidentiality
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                Relationship, family, and personal concerns are discussed in
                complete privacy. Your birth details and stories are never
                shared or used as public case studies without consent.
              </p>
            </div>
            <div className="rounded-2xl border border-border-warm bg-alabaster p-7">
              <ShieldCheck className="h-7 w-7 text-copper" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-teal-deep">
                Honest Boundaries
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                Astrology is offered honestly as spiritual and belief-based
                guidance—never as a substitute for qualified medical, legal,
                financial, or immigration professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="border-b border-border-warm bg-oat/50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Areas of Guidance
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Key Consultation Focus Areas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
                Every session is conducted online in English or Hindi, serving
                clients across India, Canada, Australia, the United Kingdom, the
                United States, and New Zealand.
              </p>
              <div className="mt-6 flex items-center gap-2.5 text-sm font-medium text-teal-deep">
                <Globe2 className="h-5 w-5 text-copper" aria-hidden="true" />
                <span>Online Voice &amp; Video Consultations Worldwide</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={serviceUrl(service.slug)}
                  className="flex items-center gap-3 rounded-xl border border-border-warm bg-white px-4 py-3.5 text-sm font-medium text-teal-deep transition-colors hover:border-copper hover:text-copper"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-copper"
                    aria-hidden="true"
                  />
                  <span>{service.shortTitle}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

