import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions | Acharya Sonu Sharma Ji',
  description:
    'Terms and conditions governing online Vedic astrology consultation enquiries and use of the Acharya Sonu Sharma Ji website.',
  path: '/terms-and-conditions/',
});

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions/' },
        ])}
      />
      <section className="bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Terms & Conditions' },
            ]}
          />
          <h1 className="font-display text-4xl font-semibold text-teal-deep">
            Terms &amp; Conditions
          </h1>
          <div className="mt-8 space-y-6 rounded-3xl border border-border-warm bg-white p-6 text-sm leading-relaxed text-slate-sage sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                1. Nature of Services
              </h2>
              <p className="mt-2">
                Consultations offered through {SITE_CONFIG.brandName} are
                traditional, belief-based Vedic astrology and spiritual guidance
                sessions intended for personal reflection and insight.
              </p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                2. Appointment Enquiries &amp; Confirmation
              </h2>
              <p className="mt-2">
                Submitting an online booking form registers a consultation
                request. An appointment is confirmed only once our coordinator
                confirms availability and shares session details directly with
                you.
              </p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                3. Client Responsibility
              </h2>
              <p className="mt-2">
                Decisions regarding relationships, marriage, health, finances,
                employment, or immigration remain solely your personal
                responsibility. You agree to seek qualified professional advice
                for medical, legal, financial, or immigration matters.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}

