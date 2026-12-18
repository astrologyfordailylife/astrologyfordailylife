import Image from 'next/image';
import { Lock, ShieldCheck } from 'lucide-react';
import { BookingForm } from '@/components/forms/BookingForm';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { BOOKING_FAQS, BOOKING_SECTIONS } from '@/data/booking-content';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createHowToConsultationSchema,
  createWebPageSchema,
} from '@/lib/schema';
import { buildCanonicalUrl } from '@/lib/urls';

export const metadata = buildPageMetadata({
  title: 'Book an Online Astrology Consultation',
  description:
    'Request a private online astrology consultation with Astro Naveen Sharma. Select your service, country, time zone, and preferred date in five quick steps.',
  path: '/book-consultation/',
  keywords: [
    'book astrology consultation',
    'online astrologer appointment',
    'private Kundli reading booking',
    'Vedic astrology session booking',
    'WhatsApp astrology consultation',
    'online Jyotish appointment India NRI',
  ],
  ogImage: '/images/vedic-astrologer-online-consultation.webp',
  ogImageAlt: 'Astro Naveen Sharma discussing a Vedic birth chart with a client during an online consultation',
});

export default async function BookConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; country?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            title: 'Book an Online Astrology Consultation',
            description:
              'Request a private online astrology consultation with Astro Naveen Sharma. Select your service, country, time zone, and preferred date in five quick steps.',
            path: '/book-consultation/',
            image: '/images/vedic-astrologer-online-consultation.webp',
            about: 'Online Vedic Astrology Appointment Booking',
            mainEntity: { '@id': `${buildCanonicalUrl('/book-consultation/')}#booking-process` },
          }),
          createHowToConsultationSchema(),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Book Consultation', path: '/book-consultation/' },
          ]),
          createFaqSchema(BOOKING_FAQS, '/book-consultation/'),
        ]}
      />

      <section className="bg-alabaster py-12 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Book Consultation' },
            ]}
          />

          <div className="mb-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Appointment Enquiry
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
                Book a Private Online Consultation
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-sage">
                Complete the five quick steps below to request a one-on-one
                session with Astro Naveen Sharma. Our coordinator will confirm
                your exact slot via email or WhatsApp.
              </p>
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border-warm bg-white editorial-shadow lg:col-span-5">
              <Image
                src="/images/vedic-astrologer-online-consultation.webp"
                alt="Astro Naveen Sharma discussing a Vedic birth chart with a client during an online consultation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <BookingForm
            initialService={params.service}
            initialCountry={params.country}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-border-warm bg-white p-5">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
              <p className="text-xs leading-relaxed text-slate-sage">
                If you choose to send your enquiry, WhatsApp processes the
                message under its own privacy practices. We keep the details
                you share with the practice confidential.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-border-warm bg-white p-5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
              <p className="text-xs leading-relaxed text-slate-sage">
                No payment is collected on this form; consultation fees and
                confirmed slot details are shared after enquiry review.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="booking-guide" className="border-t border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Booking Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Everything to Know Before You Confirm a Slot
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              How each step works, why birth details matter, how time zones are
              handled, what the fee covers and how to prepare for the call.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {BOOKING_SECTIONS.map((section) => (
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
              Booking Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Payments, Timing and Preparation
            </h2>
          </div>
          <div id="page-faqs">
            <FaqAccordion faqs={BOOKING_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}

