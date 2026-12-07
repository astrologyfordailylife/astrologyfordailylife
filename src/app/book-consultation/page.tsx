import { Lock, ShieldCheck } from 'lucide-react';
import { BookingForm } from '@/components/forms/BookingForm';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Book Online Astrology Consultation | Acharya Sonu Sharma Ji',
  description:
    'Request a private online Vedic astrology consultation with Acharya Sonu Sharma Ji. Select your service, country, time zone, and preferred date.',
  path: '/book-consultation/',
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
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Book Consultation', path: '/book-consultation/' },
        ])}
      />

      <section className="bg-alabaster py-12 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Book Consultation' },
            ]}
          />

          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Appointment Enquiry
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
              Book a Private Online Consultation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-sage">
              Complete the five quick steps below to request a one-on-one
              session with Acharya Sonu Sharma Ji. Our coordinator will confirm
              your exact slot via email or WhatsApp.
            </p>
          </div>

          <BookingForm
            initialService={params.service}
            initialCountry={params.country}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-border-warm bg-white p-5">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
              <p className="text-xs leading-relaxed text-slate-sage">
                All birth details and personal questions are kept strictly
                confidential and never shared with third parties.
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
    </>
  );
}

