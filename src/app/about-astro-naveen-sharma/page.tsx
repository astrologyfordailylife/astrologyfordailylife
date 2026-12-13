import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight, Calendar, CircleCheckBig, Compass, Globe2, Lock, ShieldCheck} from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { JsonLd } from '@/components/seo/JsonLd';
import { ABOUT_FAQS, ABOUT_INTRO, ABOUT_SECTIONS } from '@/data/about-content';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createPersonSchema,
  createWebPageSchema,
} from '@/lib/schema';
import { buildCanonicalUrl, serviceUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'About Astro Naveen Sharma | Vedic Astrologer',
  description:
    'Meet Astro Naveen Sharma, the Vedic astrologer behind Astrology For Daily Life: consultation approach, love and marriage expertise and worldwide availability.',
  path: '/about-astro-naveen-sharma/',
  keywords: [
    'Astro Naveen Sharma',
    'best Vedic astrologer India',
    'love and marriage astrologer',
    'online astrology consultation',
    'Jyotish Shastra expert',
    'Janam Kundli specialist',
    'NRI Vedic astrologer',
    'ethical spiritual consultant',
  ],
  ogImage: '/images/vedic-astrologer-naveen-sharma-portrait.webp',
  ogImageAlt: 'Astro Naveen Sharma Vedic astrologer and spiritual consultant offering private online Jyotish consultations',
});

export default function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About Astro Naveen Sharma' },
  ];

  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            type: 'ProfilePage',
            title: 'About Astro Naveen Sharma | Vedic Astrologer',
            description:
              'Meet Astro Naveen Sharma, the Vedic astrologer behind Astrology For Daily Life: consultation approach, love and marriage expertise, ethics and worldwide availability.',
            path: '/about-astro-naveen-sharma/',
            image: '/images/vedic-astrologer-naveen-sharma-portrait.webp',
            about: 'Astro Naveen Sharma Vedic Astrologer Profile',
            mainEntity: {
              '@id': `${buildCanonicalUrl('/about-astro-naveen-sharma/')}#person`,
            },
            speakableSelectors: ['h1', 'h2'],
          }),
          createPersonSchema(),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            {
              name: 'About Astro Naveen Sharma',
              path: '/about-astro-naveen-sharma/',
            },
          ]),
          createFaqSchema(ABOUT_FAQS),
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
                About Astro Naveen Sharma
              </h1>
              {ABOUT_INTRO.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'mt-5 text-base leading-relaxed text-slate-sage sm:text-lg'
                      : 'mt-4 text-base leading-relaxed text-slate-sage'
                  }
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/book-consultation/"
                  className="primary-cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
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
              <div className="overflow-hidden rounded-3xl border border-border-warm bg-white p-4 text-center editorial-shadow">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-bronze/30">
                  <Image
                    src="/images/vedic-astrologer-naveen-sharma-portrait.webp"
                    alt="Astro Naveen Sharma Vedic astrologer and spiritual consultant offering private online Jyotish consultations"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain"
                  />
                </div>
                <div className="px-4 pt-5 pb-3">
                  <h2 className="font-display text-2xl font-semibold text-teal-deep">
                    {SITE_CONFIG.astrologerName}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-sage">
                    Founder · {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                    Vedic Astrologer &amp; Spiritual Consultant
                  </p>
                </div>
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

      {/* Long-form profile */}
      <section id="profile-guide" className="border-b border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              The Full Profile
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Background, Method and Working Style
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              A complete explanation of how readings are done, what is refused,
              and how sessions work for clients in India and overseas.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {ABOUT_SECTIONS.map((section) => (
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

      {/* Profile FAQ */}
      <section className="border-b border-border-warm bg-alabaster py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Common Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              About Working With Astro Naveen Sharma
            </h2>
          </div>
          <div id="page-faqs">
            <FaqAccordion faqs={ABOUT_FAQS} />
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
                United States, and New Zealand. Love and marriage questions
                remain the most requested area of guidance.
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
                  <CircleCheckBig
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







