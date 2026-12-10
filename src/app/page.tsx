import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight, BookOpen, Calendar, CircleCheckBig, Clock, Compass, Globe2, Heart, Lock, MapPin, MessageSquare, Phone, ShieldCheck, Sparkles, Star, UserCheck} from 'lucide-react';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_POSTS } from '@/data/blog';
import { HOMEPAGE_AEO_ANSWERS, HOMEPAGE_FAQS } from '@/data/faqs';
import { HOME_GUIDE_SECTIONS } from '@/data/home-content';
import { getCountryLocations, getIndiaLocations } from '@/data/locations';
import { SERVICES, getServiceBySlug } from '@/data/services';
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
    'Astrology guidance for love, marriage, family and career from Astro Naveen Sharma. Private online Vedic astrology consultations across India and worldwide.',
  path: '/',
  keywords: [
    'astrology for daily life',
    'astrology guidance',
    'love problem solution',
    'marriage problem solution',
    'husband wife problem solution',
    'online astrology consultation',
    'Astro Naveen Sharma',
    'best astrologer in India',
    'online astrologer',
    'Vedic astrologer online',
  ],
});

const TRUST_STRIP = [
  { icon: Lock, label: 'Private 1-on-1 Sessions' },
  { icon: Globe2, label: 'Online Across 6 Countries' },
  { icon: MessageSquare, label: 'English & Hindi' },
  { icon: ShieldCheck, label: 'No Fear-Based Predictions' },
];

const MARRIAGE_FOCUS_SLUGS = [
  'love-problem-solution',
  'husband-wife-problem-solution',
  'marriage-problem-solution',
  'inter-caste-love-marriage-guidance',
];

const MARRIAGE_COVERAGE = [
  'Recurring misunderstandings, distance and trust concerns',
  'Marriage timing and Kundli (Gun Milan) compatibility',
  'Husband-wife communication and family adjustment matters',
  'Inter-caste or inter-community love marriage concerns',
  'Divorce, separation and reconciliation clarity',
];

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
      'Your personal stories, relationship matters, and birth particulars remain strictly private between you and Astro Naveen Sharma.',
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
      'Speak one-on-one with Astro Naveen Sharma for clear Janam Kundli insights, planetary timing context, and practical spiritual guidance.',
  },
];

export default function HomePage() {
  const countries = getCountryLocations();
  const indiaCities = getIndiaLocations();
  const latestPosts = BLOG_POSTS.slice(0, 3);
  const marriageServices = MARRIAGE_FOCUS_SLUGS.map((slug) =>
    getServiceBySlug(slug),
  ).filter((service): service is NonNullable<typeof service> => Boolean(service));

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
      <section className="hero-mesh-bg relative overflow-hidden border-b border-border-warm">
        <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-45" />
        <div className="pointer-events-none absolute -top-28 right-0 hidden h-96 w-96 rounded-full bg-bronze/15 blur-3xl lg:block" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 hidden h-80 w-80 rounded-full bg-teal-deep/5 blur-3xl lg:block" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-22">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="text-center lg:col-span-7 lg:text-left">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-bronze/45 bg-white/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-copper shadow-xs backdrop-blur-xs sm:gap-2.5 sm:px-4 sm:text-[11px] sm:tracking-[0.18em] lg:mx-0">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#1b7f44]" aria-hidden="true" />
                <span>PERSONALISED VEDIC ASTROLOGY CONSULTATION</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-5 font-display text-[2.15rem] font-semibold leading-[1.08] text-teal-deep sm:mt-6 sm:text-5xl lg:text-[4rem]"
              >
                Find Clarity, Guidance &amp; Balance Through Vedic Astrology
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-sage sm:mt-6 sm:text-lg lg:mx-0">
                Explore personalised astrology consultations for
                relationships, marriage, family matters, career decisions
                and important life challenges with {SITE_CONFIG.astrologerName}.
              </p>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-sage sm:text-base lg:mx-0">
                Online consultation available for people across India,
                Canada, Australia, the United Kingdom, the United States
                and New Zealand.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 lg:justify-start">
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-copper px-2.5 py-3 text-[11px] font-semibold text-white shadow-md shadow-copper/20 transition-all hover:-translate-y-0.5 hover:bg-copper-hover hover:shadow-lg min-[375px]:px-3.5 min-[375px]:text-xs sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm md:text-base"
                >
                  <Calendar className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="truncate">Book a Private Consultation</span>
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-teal-deep/30 bg-white/95 px-2.5 py-3 text-[11px] font-semibold text-teal-deep shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal-deep/50 min-[375px]:px-3.5 min-[375px]:text-xs sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm md:text-base"
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="truncate">Explore Our Services</span>
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-teal-deep px-2.5 py-3 text-[11px] font-semibold text-white shadow-md shadow-teal-deep/15 transition-all hover:-translate-y-0.5 hover:bg-jade-deep min-[375px]:px-3.5 min-[375px]:text-xs sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm md:text-base"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-bronze sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="truncate">Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message ${SITE_CONFIG.astrologerName} on WhatsApp`}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#1b7f44]/35 bg-white/95 px-2.5 py-3 text-[11px] font-semibold text-[#146c3c] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#1b7f44]/10 min-[375px]:px-3.5 min-[375px]:text-xs sm:gap-2 sm:px-6 sm:py-3.5 sm:text-sm md:text-base"
                >
                  <span>WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-5 flex justify-center lg:justify-start">
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep underline-offset-4 transition-colors hover:text-copper hover:underline"
                >
                  <span>Explore all 11 astrology consultation services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <ul className="mx-auto mt-8 grid max-w-lg grid-cols-2 gap-3 border-t border-border-warm/80 pt-7 text-left sm:mt-9 sm:max-w-none sm:grid-cols-4">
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
                    <CircleCheckBig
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
                {/* Subtle celestial orbit watermark behind card */}
                <svg
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 text-bronze/25"
                >
                  <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
                  <circle cx="100" cy="100" r="65" stroke="currentColor" strokeWidth="0.75" />
                </svg>

                <div className="editorial-shadow relative overflow-hidden rounded-3xl border border-bronze/35 bg-teal-deep p-3">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src="/images/astro-naveen-sharma-vedic-astrologer-hero.jpg"
                      alt="Vedic astrology consultation study of Astro Naveen Sharma featuring a traditional Kundli birth chart manuscript, glowing brass diya lamp, brass armillary sphere, and Rudraksha mala"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-deep/95 via-teal-deep/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-alabaster">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                        Traditional Jyotish &bull; Modern Clarity
                      </p>
                      <p className="mt-1.5 font-display text-2xl font-semibold">
                        {SITE_CONFIG.brandName}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-alabaster/80">
                        Guided by {SITE_CONFIG.astrologerName} — one-on-one
                        horoscope reading, Kundli matching &amp; ethical
                        spiritual guidance.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Top-right floating glass badge */}
                <div className="glass-surface editorial-shadow absolute -top-4 -right-3 hidden items-center gap-2.5 rounded-2xl border border-border-warm px-4 py-2.5 sm:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-deep text-bronze">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-sage">
                      100% Private
                    </p>
                    <p className="text-xs font-semibold text-teal-deep">
                      1-on-1 Voice / Video
                    </p>
                  </div>
                </div>

                {/* Bottom-left floating glass badge */}
                <div className="glass-surface editorial-shadow absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-border-warm px-4 py-3 sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-oat text-copper">
                    <Heart className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-sage">
                      Most Requested
                    </p>
                    <p className="text-sm font-semibold text-teal-deep">
                      Love &amp; Marriage Guidance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Key Highlights Strip */}
      <section className="dark-celestial-bg border-b border-jade-soft text-alabaster">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:px-6 md:grid-cols-4 lg:px-8">
          {TRUST_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-jade-soft/70 bg-jade-deep/40 px-3.5 py-2.5 text-xs font-medium text-alabaster/90 sm:text-[13px]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-deep/80 text-bronze">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Trust & Introduction */}
      <section className="border-b border-border-warm bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Astrology for Everyday Life
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                Grounded Astrology Guidance for Modern Life Decisions
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-slate-sage lg:col-span-7">
              <p>
                Whether you are navigating a love relationship concern,
                evaluating marriage compatibility through Kundli matching,
                working through husband-wife misunderstandings, or weighing a
                career or overseas move, clear perspective brings calm.{' '}
                {SITE_CONFIG.brandName} exists to make that perspective easy to
                reach — through private online Vedic astrology consultations
                with {SITE_CONFIG.astrologerName}, rooted in classical Jyotish
                Shastra.
              </p>
              <p>
                Every reading examines your Janam Kundli, Navamsha (D-9),
                Dashamsha (D-10), and active Mahadasha-Antardasha periods in
                plain, respectful language—helping you make composed decisions
                without fear-based claims or unrealistic guarantees.
              </p>
              <Link
                href="/about-astro-naveen-sharma/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-copper transition-colors hover:text-copper-hover"
              >
                <span>Meet Astro Naveen Sharma</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2b: Love & Marriage Problem Solutions */}
      <section
        id="love-marriage-solutions"
        className="border-b border-border-warm bg-oat/45 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                Love &amp; Marriage Solutions
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-teal-deep sm:text-4xl">
                Relationship Clarity, Before You Decide
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-sage sm:text-base">
                Love and marriage questions are the most common reason clients
                reach out. These consultations combine compatibility analysis
                with planetary timing, so you understand what is happening,
                why, and what you can realistically do next.
              </p>
              <ul className="mt-6 space-y-2.5">
                {MARRIAGE_COVERAGE.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/85"
                  >
                    <CircleCheckBig
                      className="mt-0.5 h-4 w-4 shrink-0 text-copper"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-border-warm bg-white editorial-shadow">
                <Image
                  src="/images/vedic-relationship-compatibility-home-section.jpg"
                  alt="Traditional parchment Kundli scroll tied with red sacred mauli thread beside rose buds, marigold petals, and glowing brass diya on deep teal silk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <Link
                href="/book-consultation/"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal-deep px-6 py-3 text-sm font-semibold text-alabaster transition-colors hover:bg-jade-deep"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Discuss Your Situation Privately</span>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {marriageServices.map((service, index) => (
                <Link
                  key={service.slug}
                  href={serviceUrl(service.slug)}
                  className="editorial-card-hover group flex h-full flex-col justify-between rounded-2xl border border-border-warm bg-white p-6 hover:border-copper/60"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-deep text-bronze transition-colors group-hover:bg-copper group-hover:text-white">
                        <ServiceIcon name={service.icon} />
                      </span>
                      <span className="font-display text-2xl font-semibold text-bronze/70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-teal-deep transition-colors group-hover:text-copper">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-sage">
                      {service.shortSummary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 border-t border-border-warm pt-4 text-sm font-semibold text-copper">
                    Explore guidance
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Main Astrology Services */}
      <section className="border-b border-border-warm bg-alabaster py-16 lg:py-22">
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
              className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-white px-5 py-2.5 text-sm font-semibold text-teal-deep shadow-xs transition-colors hover:border-copper hover:text-copper"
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
                      ? 'dark-celestial-bg border-teal-deep text-alabaster md:col-span-2'
                      : 'border-border-warm bg-white text-ink hover:border-copper/60'
                  }`}
                >
                  {!isFeaturedCard && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-copper/0 via-copper/80 to-bronze/0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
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
                            : 'border border-border-warm bg-white text-slate-sage'
                        }`}
                      >
                        {service.category}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-display text-2xl font-semibold ${
                        isFeaturedCard
                          ? 'text-alabaster'
                          : 'text-teal-deep transition-colors group-hover:text-copper'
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

      {/* Section 4: Why Choose Astro Naveen Sharma */}
      <section className="border-b border-border-warm bg-oat/55 py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Our Commitment
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Why Choose {SITE_CONFIG.brandName}?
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
                  className="group relative rounded-2xl border border-border-warm bg-white p-6 transition-all hover:border-copper/60 hover:shadow-sm"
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
      <section className="dark-celestial-bg relative overflow-hidden py-16 text-alabaster lg:py-22">
        <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                Global &amp; Local Online Reach
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-alabaster sm:text-4xl lg:text-5xl">
                Astrologer Near You &mdash; Online Worldwide
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-alabaster/80 sm:text-base">
                No matter where you live, online voice and video consultations
                are scheduled smoothly around your local time zone—giving you
                direct, private access to astrology guidance from home.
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
                className="group rounded-2xl border border-bronze/20 bg-jade-deep/55 p-6 backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-bronze/70 hover:bg-jade-deep/85"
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

      {/* Section 6b: Long-form consultation guide (AEO / GEO / local intent) */}
      <section
        id="consultation-guide"
        className="border-b border-border-warm bg-white py-16 lg:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              The Honest Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Everything to Know Before You Book a Reading
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              What a consultation can and cannot do, how a Kundli is actually
              read, and how to judge whether an astrologer is worth your time
              and money.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {HOME_GUIDE_SECTIONS.map((section) => (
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

      {/* Section 7 & 8: About Astro Naveen Sharma Preview + Consultation Approach */}
      <section className="border-b border-border-warm bg-white py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-bronze/30 bg-gradient-to-br from-oat/90 via-alabaster to-white p-8 text-center editorial-shadow">
                <div className="relative mx-auto mb-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-bronze/40 shadow-sm">
                  <Image
                    src="/images/vedic-celestial-hero.jpg"
                    alt="Brass celestial astrolabe, traditional Vedic Kundli chart, and glowing diya on deep teal slate representing classical Jyotish methodology"
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                  Vedic Astrologer &amp; Spiritual Guide
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-teal-deep">
                  {SITE_CONFIG.astrologerName}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-sage">
                  Offering calm, private, one-on-one Vedic astrology
                  consultations in English and Hindi for clients across India
                  and worldwide.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {['Janam Kundli', 'Navamsha D-9', 'Dashamsha D-10', 'Vimshottari Dasha'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border-warm bg-white px-3 py-1 text-[11px] font-medium text-teal-deep"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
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
                {SITE_CONFIG.astrologerName}&rsquo;s consultation philosophy
                centres on honesty, empathy, and respect for each client&rsquo;s
                free will. Sessions examine your Rashi chart, Navamsha (D-9),
                Dashamsha (D-10), and active Mahadasha periods to illuminate
                timing and temperament.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-sage">
                Rather than making sweeping claims or recommending complex,
                costly rituals, guidance focuses on clear understanding and
                simple, mindful spiritual practices suited to everyday life.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href="/about-astro-naveen-sharma/"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-deep px-6 py-3 text-sm font-semibold text-alabaster transition-colors hover:bg-jade-deep"
                >
                  <span>Read More About Astro Naveen Sharma</span>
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

          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-sage">
            {[
              'Confidential by default',
              'No false promises',
              'Clear session scope',
              'Respect for free will',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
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
                Key Answers About Online Astrology Consultation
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
                Latest Astrology Articles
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
      <section className="hero-mesh-bg py-16 lg:py-22">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="dark-celestial-bg relative overflow-hidden rounded-3xl border border-bronze/30 px-6 py-12 text-alabaster editorial-shadow sm:px-12 sm:py-16">
            <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-20" />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
                Private Online Session
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-alabaster sm:text-4xl lg:text-5xl">
                Let&apos;s Begin Your Consultation Journey
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-alabaster/80 sm:text-base">
                Discuss your love, marriage, family, or career concerns through a
                personalised, confidential astrology consultation with{' '}
                {SITE_CONFIG.astrologerName}.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/book-consultation/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-copper px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-copper/25 transition-all hover:-translate-y-0.5 hover:bg-copper-hover sm:text-base"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Your Consultation</span>
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-bronze/50 bg-jade-deep/40 px-8 py-3.5 text-sm font-semibold text-alabaster transition-all hover:-translate-y-0.5 hover:border-bronze hover:text-bronze sm:text-base"
                >
                  <span>Send an Enquiry</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
