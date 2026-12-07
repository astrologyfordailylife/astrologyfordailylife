import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Globe2,
  Lock,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_POSTS } from '@/data/blog';
import { HOMEPAGE_AEO_ANSWERS, HOMEPAGE_FAQS } from '@/data/faqs';
import { getCountryLocations, getIndiaLocations } from '@/data/locations';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { VERIFIED_TESTIMONIALS } from '@/data/testimonials';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createFaqSchema,
  createHomeWebPageSchema,
  createHowToConsultationSchema,
  createServiceItemListSchema,
} from '@/lib/schema';
import { blogUrl, locationUrl, serviceUrl } from '@/lib/urls';
import { formatDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: SITE_CONFIG.fullTitle,
  description:
    'Consult Acharya Sonu Sharma Ji for personalised online Vedic astrology, Janam Kundli reading, Kundli matching, love & marriage guidance, and career clarity across India, Canada, Australia, UK, USA & New Zealand.',
  path: '/',
});

const DIFFERENTIATORS = [
  {
    code: '01',
    icon: UserCheck,
    title: 'Personalised Kundli Guidance',
    description:
      'Every consultation is tailored to your Janam Kundli, Navamsha chart, and planetary Dasha—never generic horoscope templates.',
  },
  {
    code: '02',
    icon: Lock,
    title: 'Confidential Consultation Process',
    description:
      'Your personal stories, relationship matters, and birth particulars remain strictly private between you and Acharya Ji.',
  },
  {
    code: '03',
    icon: Globe2,
    title: 'Online Convenience Near You',
    description:
      'Connect from anywhere via private voice or video call without travelling—accessible across every major Indian city and overseas.',
  },
  {
    code: '04',
    icon: Sparkles,
    title: 'Focused Individual Attention',
    description:
      'Dedicated one-on-one session time to listen carefully to your concerns before offering calm, thoughtful Jyotish perspective.',
  },
  {
    code: '05',
    icon: MessageSquare,
    title: 'Clear, Jargon-Free Communication',
    description:
      'Classical Vedic astrology explained in natural English or Hindi without fear-mongering, superstition, or confusing terminology.',
  },
  {
    code: '06',
    icon: Clock,
    title: 'Global Time-Zone Flexibility',
    description:
      'Coordinated scheduling across IST, EST/PST (Canada & USA), GMT/BST (UK), AEST (Australia), and NZST (New Zealand).',
  },
];

const CONSULTATION_STEPS = [
  {
    step: '01',
    title: 'Share Your Concern',
    description:
      'Submit a private enquiry with your main question, preferred consultation area, and birth details (date, time, and birthplace if known).',
  },
  {
    step: '02',
    title: 'Schedule Your Consultation',
    description:
      'Our coordinator arranges a mutually convenient voice or video slot in your local time zone and shares confirmation details directly.',
  },
  {
    step: '03',
    title: 'Receive Personalised Guidance',
    description:
      'Speak one-on-one with Acharya Sonu Sharma Ji for clear Janam Kundli insights, planetary timing context, and practical spiritual guidance.',
  },
];

export default function HomePage() {
  const countries = getCountryLocations();
  const indiaCities = getIndiaLocations();
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          createHomeWebPageSchema(),
          createServiceItemListSchema(SERVICES),
          createHowToConsultationSchema(),
          createFaqSchema(HOMEPAGE_FAQS),
        ]}
      />

      {/* Section 1: Hero */}
      <section className="relative overflow-hidden border-b border-border-warm bg-alabaster">
        <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-oat/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Personalised Vedic Astrology Consultation
              </p>

              <h1
                id="hero-heading"
                className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-teal-deep sm:text-5xl lg:text-[3.65rem]"
              >
                Find Clarity, Guidance &amp; Balance Through Vedic Astrology
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-sage sm:text-lg">
                Explore personalised online astrology consultations, Janam Kundli
                analysis, and marriage compatibility guidance for relationships,
                family harmony, career decisions, and important life crossroads
                with{' '}
                <strong className="font-semibold text-teal-deep">
                  Acharya Sonu Sharma Ji
                </strong>
                .
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-sage sm:text-base">
                Available online across India (Mumbai, Delhi NCR, Bangalore,
                Hyderabad, Chennai, Chandigarh) as well as Canada, Australia,
                the United Kingdom, the United States, and New Zealand.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-copper-hover sm:text-base"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Private Consultation</span>
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-deep/25 bg-white px-7 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:border-teal-deep hover:bg-oat sm:text-base"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <ul className="mt-10 grid grid-cols-2 gap-3 border-t border-border-warm pt-7 sm:grid-cols-4">
                {[
                  'Personalised Consultation',
                  'Confidential Discussions',
                  'Online Consultation',
                  'International Availability',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-teal-deep sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-copper"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Art-Directed Hero Composition */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="editorial-shadow relative overflow-hidden rounded-3xl border border-border-warm bg-teal-deep p-3">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src="/images/vedic-celestial-hero.jpg"
                      alt="Antique brass Vedic astrolabe, Janam Kundli parchment chart, and lit diya lamp"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/90 via-teal-deep/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-alabaster">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                        Traditional Jyotish &bull; Modern Clarity
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-semibold">
                        Acharya Sonu Sharma Ji
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-alabaster/80">
                        One-on-one online horoscope reading, Kundli matching
                        &amp; ethical spiritual guidance.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust & Introduction */}
      <section className="border-b border-border-warm bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Thoughtful Guidance
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Grounded Vedic Astrology for Modern Life Decisions
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-slate-sage lg:col-span-7">
              <p>
                Whether you are navigating a love relationship concern,
                evaluating marriage compatibility through Kundli matching,
                working through husband-wife misunderstandings, or weighing a
                career or overseas move, clear perspective brings calm. Acharya
                Sonu Sharma Ji offers private online Vedic astrology
                consultations rooted in classical Jyotish Shastra.
              </p>
              <p>
                Every reading examines your Janam Kundli, Navamsha (D-9),
                Dashamsha (D-10), and active Mahadasha-Antardasha periods in
                plain, respectful language—helping you make composed decisions
                without fear-based claims or unrealistic guarantees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Main Astrology Services (All 11 Services in Balanced 12-Slot Bento Grid) */}
      <section className="border-b border-border-warm bg-oat/55 py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Areas of Consultation
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl lg:text-5xl">
                Personalised Astrology Services
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-sage sm:text-base">
                Dedicated one-on-one online consultations across 11 key life
                areas, tailored to your birth chart and personal context.
              </p>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:text-copper-hover"
            >
              <span>Compare all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => {
              const isFeaturedCard = idx === 0;
              return (
                <article
                  key={service.slug}
                  className={`editorial-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 ${
                    isFeaturedCard
                      ? 'border-teal-deep bg-teal-deep text-alabaster md:col-span-2'
                      : 'border-border-warm bg-white text-ink hover:border-copper/60'
                  }`}
                >
                  {!isFeaturedCard && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 bg-transparent transition-colors duration-200 group-hover:bg-copper"
                    />
                  )}
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                          isFeaturedCard
                            ? 'border border-bronze/35 bg-jade-deep text-bronze'
                            : 'bg-oat text-copper group-hover:bg-teal-deep group-hover:text-bronze'
                        }`}
                      >
                        <ServiceIcon name={service.icon} />
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                          isFeaturedCard
                            ? 'bg-jade-deep text-bronze'
                            : 'border border-border-warm bg-alabaster text-slate-sage'
                        }`}
                      >
                        {service.category}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-display text-2xl font-semibold ${
                        isFeaturedCard
                          ? 'text-alabaster'
                          : 'text-teal-deep group-hover:text-copper transition-colors'
                      }`}
                    >
                      {service.shortTitle}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isFeaturedCard ? 'text-alabaster/80' : 'text-slate-sage'
                      }`}
                    >
                      {service.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-current/10 pt-4">
                    <Link
                      href={serviceUrl(service.slug)}
                      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                        isFeaturedCard
                          ? 'text-bronze hover:text-alabaster'
                          : 'text-copper hover:text-teal-deep'
                      }`}
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Acharya Sonu Sharma Ji */}
      <section className="border-b border-border-warm bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Our Commitment
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Why Choose Acharya Sonu Sharma Ji?
            </h2>
            <p className="mt-3 text-sm text-slate-sage sm:text-base">
              A calm, ethical online consultation experience built on privacy,
              honesty, and individual attention.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative rounded-2xl border border-border-warm bg-alabaster/70 p-6 transition-all hover:border-copper/60 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-deep text-bronze transition-colors group-hover:bg-copper group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-2xl font-semibold text-bronze/75">
                      {item.code}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-teal-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-sage">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: How Consultation Works */}
      <section className="border-b border-border-warm bg-alabaster py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Simple 3-Step Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              How Online Consultation Works
            </h2>
          </div>

          <div className="relative mt-12 grid gap-6 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-border-warm md:block"
            />
            {CONSULTATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-border-warm bg-white p-7 editorial-shadow"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-copper/35 bg-oat font-display text-xl font-semibold text-copper">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-teal-deep">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: International & India "Near Me" Online Consultation Reach */}
      <section className="bg-teal-deep py-16 text-alabaster lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                Global &amp; Local Online Reach
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-alabaster sm:text-4xl lg:text-5xl">
                Trusted Vedic Astrologer Near You &mdash; Online Worldwide
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-alabaster/80 sm:text-base">
                No matter where you live, online voice and video consultations
                are scheduled smoothly around your local time zone—giving you
                direct, private access to Vedic astrology guidance from home.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/locations/"
                className="inline-flex items-center gap-2 rounded-full border border-bronze/50 px-6 py-3 text-sm font-semibold text-bronze transition-colors hover:bg-bronze hover:text-teal-deep"
              >
                <span>Explore all countries &amp; cities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 6 Country Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <Link
                key={country.urlSlug}
                href={locationUrl(country.urlSlug)}
                className="group rounded-2xl border border-jade-soft bg-jade-deep/75 p-6 transition-all hover:-translate-y-0.5 hover:border-bronze"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold text-alabaster group-hover:text-bronze">
                    Astrologer in {country.name}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 text-bronze transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs font-medium text-bronze/90">
                  {country.timezoneSummary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-alabaster/75">
                  {country.schedulingNote}
                </p>
              </Link>
            ))}
          </div>

          {/* India Cities & States Internal Linking Strip */}
          <div className="mt-10 rounded-2xl border border-jade-soft bg-jade-deep/55 p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-5 w-5 text-bronze" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-alabaster">
                  Online Consultations Across Indian Cities &amp; States
                </h3>
              </div>
              <span className="text-xs text-bronze/90">
                IST (UTC+5:30) &bull; English &amp; Hindi
              </span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
              {indiaCities.map((city) => (
                <Link
                  key={city.urlSlug}
                  href={locationUrl(city.urlSlug)}
                  className="flex items-center justify-between rounded-xl border border-jade-soft/90 bg-teal-deep/70 px-3.5 py-2.5 text-xs font-medium text-alabaster/90 transition-colors hover:border-bronze hover:text-bronze sm:text-sm"
                >
                  <span>{city.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 & 8: About Acharya Ji Preview + Consultation Approach */}
      <section className="border-b border-border-warm bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border-warm bg-oat/70 p-8 text-center editorial-shadow">
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-bronze/50 bg-teal-deep text-bronze">
                  <span className="font-display text-3xl font-semibold">
                    AS
                  </span>
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                  Vedic Astrologer &amp; Spiritual Guide
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-teal-deep">
                  Acharya Sonu Sharma Ji
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-sage">
                  Offering calm, private, one-on-one Vedic astrology
                  consultations in English and Hindi for clients across India
                  and worldwide.
                </p>
                <p className="mt-4 rounded-xl border border-border-warm bg-white/80 px-4 py-2.5 text-xs text-slate-sage">
                  Verified profile photograph to be placed upon supply by the
                  business.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                About &amp; Jyotish Approach
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Clarity Rooted in Classical Jyotish
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-sage">
                Acharya Sonu Sharma Ji’s consultation philosophy centres on
                honesty, empathy, and respect for each client’s free will.
                Sessions examine your Rashi chart, Navamsha (D-9), Dashamsha
                (D-10), and active Mahadasha periods to illuminate timing and
                temperament.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-sage">
                Rather than making sweeping claims or recommending complex,
                costly rituals, guidance focuses on clear understanding and
                simple, mindful spiritual practices suited to everyday life.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/about-acharya-sonu-sharma-ji/"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-deep px-6 py-3 text-sm font-semibold text-alabaster transition-colors hover:bg-jade-deep"
                >
                  <span>Read More About Acharya Ji</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-alabaster px-6 py-3 text-sm font-semibold text-teal-deep transition-colors hover:border-copper hover:text-copper"
                >
                  <span>Request an Appointment</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Genuine Client Feedback / Ethical Policy */}
      <section className="border-b border-border-warm bg-oat/50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Client Trust &amp; Transparency
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Authentic Client Feedback
            </h2>
          </div>

          {VERIFIED_TESTIMONIALS.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {VERIFIED_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-2xl border border-border-warm bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-slate-sage">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-4 border-t border-border-warm pt-3 text-xs font-semibold text-teal-deep">
                    {item.authorLabel} &bull; {item.location}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-border-warm bg-white p-8 text-center editorial-shadow">
              <ShieldCheck
                className="mx-auto h-8 w-8 text-copper"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-semibold text-teal-deep">
                Verified Reviews Only &mdash; Zero Fabricated Claims
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-sage sm:text-base">
                To honour client confidentiality and uphold complete honesty,
                only genuine feedback shared directly with explicit client
                permission is published here. We never display synthetic reviews
                or invented star ratings.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Section 10: AEO / AI-Search Direct Answer Guide + Full FAQ Accordion */}
      <section className="border-b border-border-warm bg-alabaster py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="aeo-quick-answers" className="mb-14">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Quick Consultation Guide
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Key Answers About Online Vedic Astrology
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {HOMEPAGE_AEO_ANSWERS.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-border-warm bg-white p-6 editorial-shadow"
                >
                  <span className="inline-block rounded-full bg-oat px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-copper">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-teal-deep">
                    {item.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-sage sm:text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Common Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>
            <FaqAccordion faqs={HOMEPAGE_FAQS} />
          </div>
        </div>
      </section>

      {/* Section 11: Latest Astrology Articles */}
      <section className="border-b border-border-warm bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Jyotish Journal
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Latest Vedic Astrology Articles
              </h2>
            </div>
            <Link
              href="/blog/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-copper hover:text-copper-hover"
            >
              <span>Explore all articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="editorial-card-hover group flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-alabaster/60"
              >
                <Link
                  href={blogUrl(post.slug)}
                  className="relative aspect-[16/10] overflow-hidden bg-oat"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-sage">
                      <span className="font-semibold text-copper">
                        {post.category}
                      </span>
                      <span aria-hidden="true">&bull;</span>
                      <time dateTime={post.publishedAt}>
                        {formatDate(post.publishedAt)}
                      </time>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-teal-deep">
                      <Link
                        href={blogUrl(post.slug)}
                        className="transition-colors hover:text-copper"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-border-warm pt-4">
                    <Link
                      href={blogUrl(post.slug)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:text-copper"
                    >
                      <span>Read Article</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: Final CTA */}
      <section className="bg-oat py-16 lg:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border-warm bg-teal-deep px-6 py-12 text-alabaster editorial-shadow sm:px-12 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
              Private Online Session
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-alabaster sm:text-4xl lg:text-5xl">
              Let&apos;s Begin Your Consultation Journey
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-alabaster/80 sm:text-base">
              Discuss your relationship, marriage, family, or career concerns
              through a personalised, confidential Vedic astrology consultation.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <Link
                href="/book-consultation/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-copper px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover sm:text-base"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Your Consultation</span>
              </Link>
              <Link
                href="/contact/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-bronze/50 px-8 py-3.5 text-sm font-semibold text-alabaster transition-colors hover:border-bronze hover:text-bronze sm:text-base"
              >
                <span>Send an Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
