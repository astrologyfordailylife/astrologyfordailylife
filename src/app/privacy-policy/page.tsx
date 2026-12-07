import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy | Acharya Sonu Sharma Ji',
  description:
    'Read how Acharya Sonu Sharma Ji collects, uses, and protects your personal contact and birth-chart enquiry information.',
  path: '/privacy-policy/',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy/' },
        ])}
      />
      <section className="bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
          />
          <h1 className="font-display text-4xl font-semibold text-teal-deep">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-6 rounded-3xl border border-border-warm bg-white p-6 text-sm leading-relaxed text-slate-sage sm:p-10 sm:text-base">
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit a contact or appointment enquiry on{' '}
                {SITE_CONFIG.brandName}, we collect only the details you
                voluntarily provide—such as your name, email address, phone or
                WhatsApp number, country, time zone, preferred consultation
                topic, and optional birth particulars.
              </p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                2. How Your Information Is Used
              </h2>
              <p className="mt-2">
                Your information is used strictly to respond to your enquiry,
                coordinate your consultation schedule across time zones, and
                prepare your requested Vedic horoscope reading. We never sell,
                rent, or trade personal data to third parties.
              </p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                3. Confidentiality of Consultations
              </h2>
              <p className="mt-2">
                Discussions regarding relationships, marriage, family matters,
                or career are treated with strict privacy. Client stories or
                feedback are never published without explicit permission.
              </p>
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold text-teal-deep">
                4. Contact for Privacy Requests
              </h2>
              <p className="mt-2">
                You may request access to or deletion of your enquiry details at
                any time by emailing{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-copper hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}

