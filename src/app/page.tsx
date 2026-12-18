import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, CircleCheckBig, Clock, Compass, Globe2, Heart, Lock, MapPin, MessageSquare, Phone, ShieldCheck, Sparkles, Star, UserCheck } from 'lucide-react';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { JsonLd } from '@/components/seo/JsonLd';
import { HOME_GUIDE_SECTIONS } from '@/data/home-content';
import { getCountryLocations, getIndiaLocations } from '@/data/locations';
import { getServiceArtwork, SERVICES, getServiceBySlug } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { VERIFIED_TESTIMONIALS } from '@/data/testimonials';
import { buildPageMetadata } from '@/lib/metadata';
import { blogUrl, locationUrl, serviceUrl } from '@/lib/urls';
import { formatDate } from '@/lib/utils';
import {
  createHomeWebPageSchema,
  createOrganizationSchema,
  createPersonSchema,
  createWebSiteSchema,
} from '@/lib/schema';

const HOME_PAGE_DESCRIPTION =
  'Astrology guidance for love, marriage, family and career from Astro Naveen Sharma. Private online Vedic astrology consultations across India and worldwide.';

export const metadata = buildPageMetadata({
  title: SITE_CONFIG.fullTitle,
  description: HOME_PAGE_DESCRIPTION,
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

const CREDIBILITY_STATS = [
  { value: '30+ Years', label: 'Astrology Experience' },
  { value: '35,000+', label: 'Kundali Analysed' },
  { value: 'International', label: 'Astrologer' },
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

const countries = getCountryLocations();
const indiaCities = getIndiaLocations();
const relationshipService = getServiceBySlug('love-problem-solution');
const relationshipArtwork = relationshipService
  ? getServiceArtwork(relationshipService)
  : null;

// Hero Section
const HERO_SECTION = (
  <section className='hero-mesh-bg relative overflow-hidden border-b border-border-warm'>
    <div className='celestial-grid-bg pointer-events-none absolute inset-0 opacity-45' />
    <div className='pointer-events-none absolute -top-28 right-0 hidden h-96 w-96 rounded-full bg-bronze/15 blur-3xl lg:block' />
    <div className='pointer-events-none absolute -bottom-24 -left-16 hidden h-80 w-80 rounded-full bg-teal-deep/5 blur-3xl lg:block' />
    <div className='relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-22'>
      <div className='grid items-center gap-12 lg:grid-cols-12 lg:gap-14'>
        <div className='text-center lg:col-span-7 lg:text-left'>
          <div className='mx-auto inline-flex items-center gap-2 rounded-full border border-bronze/45 bg-white/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-copper shadow-xs backdrop-blur-xs sm:gap-2.5 sm:px-4 sm:text-[11px] sm:tracking-[0.18em] lg:mx-0'>
            <span className='h-2 w-2 shrink-0 rounded-full bg-copper' aria-hidden='true' />
            <span>PERSONALISED VEDIC ASTROLOGY CONSULTATION</span>
          </div>

          <h1
            id='hero-heading'
            className='mt-5 font-display text-[2.15rem] font-semibold leading-[1.08] text-teal-deep sm:mt-6 sm:text-5xl lg:text-[4rem]'
          >
            Find Clarity, Guidance &amp; Balance Through Vedic Astrology
          </h1>

          <p className='mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-sage sm:mt-6 sm:text-lg lg:mx-0'>
            Explore personalised astrology consultations for
            relationships, marriage, family matters, career decisions
            and important life challenges with {SITE_CONFIG.astrologerName}.
          </p>

          <p className='mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-sage sm:mt-6 sm:text-base lg:mx-0'>
            Online consultation available for people across India,
            Canada, Australia, the United Kingdom, the United States
            and New Zealand.
          </p>

          <div className='mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 lg:justify-start'>
            <Link
              href='/book-consultation/'
              className='primary-cta inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-3 text-[11px] font-semibold min-[375px]:px-3 min-[375px]:text-xs sm:gap-2.5 sm:px-5 sm:py-3 sm:text-xs sm:md:text-base'
            >
              <Calendar className='h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4' aria-hidden='true' />
              <span className='truncate'>Book a Private Consultation</span>
            </Link>
            <Link
              href='/services/'
              className='inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-teal-deep/30 bg-white/95 px-2 py-3 text-[11px] font-semibold text-teal-deep shadow-xs transition-all hover:-translate-y-0.5 hover:border-teal-deep/50 min-[375px]:px-3 min-[375px]:text-xs sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm md:text-base'
            >
              <BookOpen className='h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4' aria-hidden='true' />
              <span className='truncate'>Explore Our Services</span>
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
              className='inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-teal-deep px-2 py-3 text-[11px] font-semibold text-white shadow-md shadow-teal-deep/15 transition-all hover:-translate-y-0.5 hover:bg-jade-deep min-[375px]:px-3 min-[375px]:text-xs sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm md:text-base'
            >
              <Phone className='h-3.5 w-3.5 shrink-0 text-bronze sm:h-4 sm:w-4' aria-hidden='true' />
              <span className='truncate'>Call {SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.whatsappHref}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`Message ${SITE_CONFIG.astrologerName} on WhatsApp`}
              className='inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#1b7f44]/35 bg-white/95 px-2 py-3 text-[11px] font-semibold text-[#146c3c] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#1b7f44]/10 min-[375px]:px-3 min-[375px]:text-xs sm:gap-2 sm:px-5 sm:py-3 sm:text-sm md:text-base'
            >
              <span>WhatsApp</span>
              <ArrowRight className='h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4' aria-hidden='true' />
            </a>
          </div>

          <div className='mt-5 flex justify-center lg:justify-start'>
            <Link
              href='/services/'
              className='inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep underline-offset-4 transition-colors hover:text-copper underline'
            >
              <span>Explore all {SERVICES.length} astrology consultation services</span>
              <ArrowRight className='h-4 w-4' aria-hidden='true' />
            </Link>
          </div>

          <ul className='mx-auto mt-8 grid max-w-lg grid-cols-2 gap-3 border-t border-border-warm/80 pt-7 text-left sm:mt-9 sm:max-w-none sm:grid-cols-4'>
            {[
              'Personalised Consultation',
              'Confidential Discussions',
              'Online Consultation',
              'International Availability',
            ].map((item) => (
              <li
                key={item}
                className='flex items-center gap-2 text-xs font-medium text-teal-deep sm:text-sm'
              >
                <CircleCheckBig
                  className='h-4 w-4 shrink-0 text-copper'
                  aria-hidden='true'
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className='lg:col-span-5'>
          <div className='relative mx-auto max-w-md lg:max-w-none'>
            <svg
              viewBox='0 0 200 200'
              fill='none'
              aria-hidden='true'
              className='pointer-events-none absolute -top-10 -right-10 h-44 w-44 text-bronze/25'
            >
              <circle cx='100' cy='100' r='90' stroke='currentColor' strokeWidth='1' strokeDasharray='4 6' />
              <circle cx='100' cy='100' r='65' stroke='currentColor' strokeWidth='0.75' />
            </svg>

            <div className='editorial-shadow relative overflow-hidden rounded-3xl border border-bronze/35 bg-teal-deep p-3'>
              <div className='relative aspect-[4/5] overflow-hidden rounded-2xl'>
                <Image
                  src='/images/vedic-astrologer-online-consultation.webp'
                  alt='Traditional Vedic prayer altar with goddess statue, incense, marigolds, and lit diyas'
                  fill
                  priority
                  sizes='(max-width: 1024px) 100vw, 42vw'
                  className='object-cover transition-transform duration-700 hover:scale-[1.02]'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-teal-deep/95 via-teal-deep/25 to-transparent' />
                <div className='absolute inset-x-0 bottom-0 p-6 text-alabaster'>
                  <p className='text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze'>
                    Traditional Jyotish &bull; Modern Clarity
                  </p>
                  <p className='mt-1.5 font-display text-2xl font-semibold'>
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className='mt-1 text-xs leading-relaxed text-alabaster/80'>
                    Guided by {SITE_CONFIG.astrologerName} — one-on-one
                    horoscope reading, Kundli matching &amp; ethical
                    spiritual guidance.
                  </p>
                </div>
              </div>

              {/* Top-right floating glass badge */}
              <div className='glass-surface editorial-shadow absolute -top-4 -right-3 hidden items-center gap-2.5 rounded-2xl border border-border-warm px-4 py-2.5 sm:flex'>
                <span className='flex h-8 w-8 items-center justify-center rounded-full bg-teal-deep text-bronze'>
                  <ShieldCheck className='h-3.5 w-3.5' aria-hidden='true' />
                </span>
                <div>
                  <p className='text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-sage'>
                    100% Private
                  </p>
                  <p className='text-xs font-semibold text-teal-deep'>
                    1-on-1 Voice / Video
                  </p>
                </div>
              </div>

              {/* Bottom-left floating glass badge */}
              <div className='glass-surface editorial-shadow absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-border-warm px-4 py-3 sm:flex'>
                <span className='flex h-9 w-9 items-center justify-center rounded-full bg-oat text-copper'>
                  <Heart className='h-4 w-4' aria-hidden='true' />
                </span>
                <div>
                  <p className='text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-sage'>
                    Most Requested
                  </p>
                  <p className='text-sm font-semibold text-teal-deep'>
                    Love &amp; Marriage Guidance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Trust Strip
const TRUST_STRIP_SECTION = (
  <section className='trust-band border-b border-white/20 text-alabaster'>
    <div className='mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8'>
      <div className='grid grid-cols-3 divide-x divide-white/20'>
        {CREDIBILITY_STATS.map((stat) => (
          <div key={stat.label} className='flex flex-col items-center px-2 text-center'>
            <span className='font-display text-lg font-bold leading-tight text-bronze sm:text-2xl'>
              {stat.value}
            </span>
            <span className='mt-1 text-[10px] leading-snug text-alabaster/85 sm:text-sm'>
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div className='mt-5 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-white/20 pt-4 sm:grid-cols-4 sm:gap-4'>
        {TRUST_STRIP.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className='flex items-center justify-center gap-2 text-center text-[11px] font-medium leading-snug text-alabaster/90 sm:justify-start sm:text-xs'
            >
              <Icon className='h-4 w-4 shrink-0 text-bronze' aria-hidden='true' />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

// Section 2: Trust & Introduction
const SECTION2 = (
  <section className='border-b border-border-warm bg-white py-16 lg:py-20'>
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='grid gap-10 lg:grid-cols-12 lg:items-center'>
        <div className='text-center lg:col-span-5 lg:text-left'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-copper'>
            Astrology for Everyday Life
          </p>
          <h2 className='mt-3 font-display text-3xl font-semibold text-teal-deep sm:text-4xl'>
            Grounded Astrology Guidance for Modern Life Decisions
          </h2>
        </div>
        <div className='space-y-4 text-center text-base leading-relaxed text-slate-sage lg:col-span-7 lg:text-left'>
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
            href='/about-astro-naveen-sharma/"'
            className='inline-flex items-center gap-2 text-sm font-semibold text-copper transition-colors hover:text-copper-hover'
          >
            <span>Meet Astro Naveen Sharma</span>
            <ArrowRight className='h-4 w-4' aria-hidden='true' />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

// Section 2b: Love & Marriage Solutions
const SECTION2B = (
  <section
    id='love-marriage-solutions'
    className='relative overflow-hidden border-b border-border-warm bg-oat/45 py-12 sm:py-16 lg:py-22'
  >
    <div aria-hidden='true' className='celestial-grid-bg pointer-events-none absolute inset-0 opacity-30' />
    <div aria-hidden='true' className='pointer-events-none absolute -top-24 right-0 hidden h-80 w-80 rounded-full bg-bronze/10 blur-3xl lg:block' />
    <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12'>
        <div className='max-w-2xl text-center lg:text-left'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-copper'>
            Areas of Consultation
          </p>
          <h2 className='mx-auto mt-2 font-display text-3xl font-semibold leading-tight text-teal-deep sm:text-4xl lg:mx-0 lg:text-5xl'>
            Personalised Astrology Services
          </h2>
        </div>
        <p className='mx-auto max-w-lg text-center text-sm leading-relaxed text-slate-sage sm:text-base lg:mx-0 lg:pb-1 lg:text-left'>
          Explore private one-on-one online consultations for relationship,
          marriage, family, career and other important life questions.
          Choose a topic to see how a personalised birth-chart reading can
          offer perspective.
        </p>
      </div>

      <div className='mt-8 space-y-8'>
        <div className='editorial-shadow relative overflow-hidden rounded-[2rem] border border-jade-soft bg-teal-deep'>
          {relationshipArtwork && (
            <Image
              src={relationshipArtwork.src}
              alt={relationshipArtwork.alt}
              fill
              sizes='(max-width: 1024px) 100vw, 92vw'
              className='object-cover'
            />
          )}
          <div aria-hidden='true' className='absolute inset-0 bg-gradient-to-br from-teal-deep/95 via-teal-deep/85 to-teal-deep/60' />
          <div className='relative grid gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10'>
            <div className='text-center lg:col-span-7 lg:text-left'>
              <p className='mx-auto inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-teal-deep/55 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze backdrop-blur-sm sm:text-xs lg:mx-0'>
                <Heart className='h-3.5 w-3.5' aria-hidden='true' />
                Love &amp; Marriage Solutions
              </p>
              <h3
                id='relationship-focus-heading'
                className='mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-alabaster sm:text-4xl lg:mx-0 lg:text-5xl'
              >
                Relationship Clarity, Before You Decide
              </h3>
              <p className='mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-alabaster/85 sm:text-base lg:mx-0'>
                Love and marriage questions are a common reason to seek
                guidance. A personalised reading can explore compatibility,
                timing and communication patterns—offering perspective
                without promising a particular outcome.
              </p>
              <ul className='mx-auto mt-5 grid max-w-2xl gap-x-6 gap-y-3 text-left sm:grid-cols-2 lg:mx-0'>
                {[
                  'Recurring misunderstandings, distance and trust concerns',
                  'Marriage timing and Kundli (Gun Milan) compatibility',
                  'Husband-wife communication and family adjustment matters',
                  'Inter-caste or inter-community love marriage concerns',
                  'Divorce, separation and reconciliation clarity',
                ].map((item) => (
                  <li
                    key={item}
                    className='flex items-start gap-2.5 text-sm leading-relaxed text-alabaster/90'
                  >
                    <CircleCheckBig
                      className='mt-0.5 h-4 w-4 shrink-0 text-bronze'
                      aria-hidden='true'
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className='lg:col-span-5'>
              <div className='rounded-2xl border border-white/20 bg-teal-deep/65 p-5 text-center text-alabaster shadow-xl backdrop-blur-md sm:p-7 lg:text-left'>
                <p className='text-xs font-semibold uppercase tracking-[0.18em] text-bronze'>
                  Private 1-on-1 guidance
                </p>
                <h4 className='mt-2 font-display text-2xl font-semibold sm:text-3xl'>
                  Start with a conversation
                </h4>
                <p className='mt-2 text-sm leading-relaxed text-alabaster/80'>
                  Share what is on your mind in English or Hindi. Your first
                  WhatsApp enquiry is free, with no pressure to book.
                </p>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={`Start a free WhatsApp enquiry with ${SITE_CONFIG.astrologerName}`}
                  className='mt-5 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#168e56] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#117747] sm:text-base'
                >
                  <MessageSquare className='h-5 w-5' aria-hidden='true' />
                  <span>Start a WhatsApp conversation</span>
                  <ArrowRight className='h-4 w-4' aria-hidden='true' />
                </a>
                <Link
                  href='/book-consultation/'
                  className='mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:border-bronze hover:text-bronze'
                >
                  <Calendar className='h-4 w-4' aria-hidden='true' />
                  <span>Request a private appointment</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className='flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left'>
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.2em] text-copper'>
              Choose a consultation topic
            </p>
            <h3 className='mt-2 font-display text-2xl font-semibold text-teal-deep sm:text-3xl'>
              Explore all {SERVICES.length} services
            </h3>
          </div>
          <Link
            href='/services/'
            className='inline-flex min-h-11 items-center justify-center gap-2 self-center rounded-full border border-border-warm bg-white px-5 py-2.5 text-sm font-semibold text-teal-deep shadow-xs transition-colors hover:border-copper hover:text-copper sm:self-auto'
          >
            <span>View all service details</span>
            <ArrowRight className='h-4 w-4' aria-hidden='true' />
          </Link>
        </div>

        <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-4'>
          {SERVICES.map((service, idx) => {
            const isFeaturedCard = idx === 0;
            const artwork = getServiceArtwork(service);
            return (
              <article
                key={service.slug}
                className={`editorial-card-hover group relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-teal-deep p-5 text-alabaster shadow-lg shadow-teal-deep/15 transition duration-300 hover:-translate-y-1 hover:border-bronze/60 hover:shadow-xl sm:p-6 ${isFeaturedCard ? 'md:col-span-2 md:min-h-[21rem]' : ''}`}
              >
                <Image
                  src={artwork.src}
                  alt={artwork.alt}
                  fill
                  sizes={isFeaturedCard
                    ? '(max-width: 1023px) 100vw, 50vw'
                    : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw'}
                  className='object-cover transition-transform duration-700 group-hover:scale-105'
                />
                <div
                  aria-hidden='true'
                  className='absolute inset-0 bg-gradient-to-t from-teal-deep/95 via-teal-deep/75 to-teal-deep/40'
                />
                <div className='relative z-10 flex flex-1 flex-col justify-between text-center lg:text-left'>
                  <div className='flex items-center justify-between gap-3'>
                    <span
                      className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-teal-deep/65 text-bronze shadow-sm backdrop-blur-sm transition-colors group-hover:border-bronze/60 group-hover:bg-teal-deep'
                    >
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span
                      className='rounded-full border border-white/25 bg-teal-deep/60 px-3 py-1 text-right text-[11px] font-medium text-alabaster/95 shadow-sm backdrop-blur-sm'
                    >
                      {service.category}
                    </span>
                  </div>

                  <div className='relative mt-5'>
                    <div
                      aria-hidden='true'
                      className='pointer-events-none absolute -inset-x-3 -inset-y-2 -z-10 rounded-full bg-teal-deep/35 blur-[6px]'
                    />
                    <h3
                      className={`font-display font-semibold text-alabaster drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)] ${isFeaturedCard ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}
                    >
                      {service.shortTitle}
                    </h3>
                    <p
                      className={`mx-auto mt-2.5 max-w-[36ch] text-sm leading-relaxed text-alabaster/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)] lg:mx-0 ${isFeaturedCard ? 'sm:text-base' : ''}`}
                    >
                      {service.shortSummary}
                    </p>
                  </div>

                  <div className='mt-6 border-t border-white/20 pt-4'>
                    <Link
                      href={serviceUrl(service.slug)}
                      className='inline-flex min-h-6 items-center gap-2 text-sm font-semibold text-bronze transition-colors hover:text-white'
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight
                        className='h-4 w-4 transition-transform group-hover:translate-x-1'
                        aria-hidden='true'
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

// Section 4: Why Choose
const SECTION4 = (
  <section className='border-b border-border-warm bg-oat/55 py-16 lg:py-22'>
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-2xl text-center'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-copper'>
          Our Commitment
        </p>
        <h2 className='mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl'>
          Why Choose {SITE_CONFIG.brandName}?
        </h2>
        <p className='mt-3 text-sm text-slate-sage sm:text-base'>
          A calm, ethical online consultation experience built on privacy,
          honesty, and individual attention.
        </p>
      </div>

      <div className='mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {DIFFERENTIATORS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className='group relative rounded-2xl border border-border-warm bg-white p-6 text-center transition-all hover:border-copper/60 hover:shadow-sm sm:text-left'
            >
              <div className='flex items-center justify-between'>
                <div className='inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-deep text-bronze transition-colors group-hover:bg-copper group-hover:text-white'>
                  <Icon className='h-5 w-5' aria-hidden='true' />
                </div>
                <span className='font-display text-2xl font-semibold text-bronze/75'>
                  {item.code}
                </span>
              </div>
              <h3 className='mt-5 font-display text-2xl font-semibold text-teal-deep'>
                {item.title}
              </h3>
              <p className='mt-2 text-sm leading-relaxed text-slate-sage'>
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

// Section 5: How Consultation Works
const SECTION5 = (
  <section className='border-b border-border-warm bg-alabaster py-16 lg:py-22'>
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-2xl text-center'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-copper'>
          Simple 3-Step Process
        </p>
        <h2 className='mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl'>
          How Online Consultation Works
        </h2>
      </div>

      <div className='relative mt-12 grid gap-6 md:grid-cols-3'>
        <div aria-hidden='true' className='pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-border-warm md:block' />
        {CONSULTATION_STEPS.map((item) => (
          <div
            key={item.step}
            className='relative rounded-2xl border border-border-warm bg-white p-7 text-center editorial-shadow sm:text-left'
          >
            <span className='mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-copper/35 bg-oat font-display text-xl font-semibold text-copper sm:mx-0'>
              {item.step}
            </span>
            <h3 className='mt-4 font-display text-2xl font-semibold text-teal-deep'>
              {item.title}
            </h3>
            <p className='mt-2.5 text-sm leading-relaxed text-slate-sage'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// Section 6: International Reach
const SECTION6 = (
  <section className='dark-celestial-bg relative overflow-hidden py-16 text-alabaster lg:py-22'>
    <div className='celestial-grid-bg pointer-events-none absolute inset-0 opacity-20' />
    <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='grid gap-10 lg:grid-cols-12 lg:items-end'>
        <div className='text-center lg:col-span-7 lg:text-left'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-bronze'>
            Global &amp; Local Online Reach
          </p>
          <h2 className='mt-2 font-display text-3xl font-semibold text-alabaster sm:text-4xl lg:text-5xl'>
            Astrologer Near You &mdash; Online Worldwide
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-alabaster/80 sm:text-base lg:mx-0'>
            No matter where you live, online voice and video consultations
            are scheduled smoothly around your local time zone—giving you
            direct, private access to astrology guidance from home.
          </p>
        </div>
        <div className='flex justify-center lg:col-span-5 lg:justify-end'>
          <Link
            href='/locations/'
            className='inline-flex items-center gap-2 rounded-full border border-bronze/50 px-6 py-3 text-sm font-semibold text-bronze transition-colors hover:bg-bronze hover:text-teal-deep'
          >
            <span>Explore all countries &amp; cities</span>
            <ArrowRight className='h-4 w-4' aria-hidden='true' />
          </Link>
        </div>
      </div>

      <div className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {countries.map((country) => (
          <Link
            key={country.urlSlug}
            href={locationUrl(country.urlSlug)}
            className='group rounded-2xl border border-bronze/20 bg-jade-deep/55 p-6 backdrop-blur-xs transition-all duration-200 hover:-translate-y-1 hover:border-bronze/70 hover:bg-jade-deep/85'
          >
            <div className='flex items-center justify-between'>
              <h3 className='font-display text-2xl font-semibold text-alabaster group-hover:text-bronze'>
                Astrologer in {country.name}
              </h3>
              <ArrowRight
                className='h-4 w-4 text-bronze transition-transform group-hover:translate-x-1'
                aria-hidden='true'
              />
            </div>
            <p className='mt-2 text-xs font-medium text-bronze/90'>
              {country.timezoneSummary}
            </p>
            <p className='mt-2 text-sm leading-relaxed text-alabaster/75'>
              {country.schedulingNote}
            </p>
          </Link>
        ))}
      </div>

      <div className='mt-10 rounded-2xl border border-jade-soft bg-jade-deep/55 p-6 sm:p-8'>
        <div className='flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left'>
          <MapPin className='h-5 w-5 text-bronze' aria-hidden='true' />
          <h3 className='font-display text-2xl font-semibold text-alabaster'>
            Online Consultations Across Indian Cities &amp; States
          </h3>
          <span className='text-center text-xs text-bronze/90 sm:text-right'>
            IST (UTC+5:30) &bull; English &amp; Hindi
          </span>
        </div>
        <div className='mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5'>
          {indiaCities.map((city) => (
            <Link
              key={city.urlSlug}
              href={locationUrl(city.urlSlug)}
              className='flex items-center justify-between rounded-xl border border-jade-soft/90 bg-teal-deep/70 px-3.5 py-2.5 text-xs font-medium text-alabaster/90 transition-colors hover:border-bronze hover:text-bronze sm:text-sm'
            >
              <span>{city.name}</span>
              <ArrowRight className='h-3.5 w-3.5 shrink-0 opacity-75' aria-hidden='true' />
            </Link>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Section 6b: Consultation Guide
const SECTION6B = (
  <section
    id='consultation-guide'
    className='border-b border-border-warm bg-white py-16 lg:py-22'
  >
    <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl text-center'>
        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-copper'>
          The Honest Guide
        </p>
        <h2 className='mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl'>
          Everything to Know Before You Book a Reading
        </h2>
        <p className='mt-3 text-sm leading-relaxed text-slate-sage sm:text-base'>
          What a consultation can and cannot do, how a Kundli is actually
          read, and how to judge whether an astrologer is worth your time
          and money.
        </p>
      </div>

      <div className='mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2'>
        {HOME_GUIDE_SECTIONS.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className='mx-auto w-full max-w-3xl scroll-mt-28 text-center lg:text-left'
          >
            <h3 className='font-display text-2xl font-semibold leading-snug text-teal-deep sm:text-[1.7rem]'>
              {section.heading}
            </h3>

            {section.paragraphs?.map((paragraph, index) => (
              <p
                key={`${section.id}-${index}`}
                className='mt-4 text-sm leading-relaxed text-slate-sage sm:text-base'
              >
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          createWebSiteSchema(),
          createOrganizationSchema(),
          createPersonSchema(),
          createHomeWebPageSchema(HOME_PAGE_DESCRIPTION),
        ]}
      />
      {HERO_SECTION}
      {TRUST_STRIP_SECTION}
      {SECTION2}
      {SECTION2B}
      {SECTION4}
      {SECTION5}
      {SECTION6}
      {SECTION6B}
    </>
  );
}

