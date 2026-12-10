import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { PRIVACY_SECTIONS } from '@/data/legal-content';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema, createWebPageSchema } from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy | Astrology For Daily Life',
  description:
    'How Astro Naveen Sharma collects, uses, stores and deletes your contact information and birth details, and how consultations are kept confidential.',
  path: '/privacy-policy/',
  keywords: [
    'astrology consultation privacy policy',
    'confidential birth details protection',
    'Astrology For Daily Life privacy',
    'Astro Naveen Sharma',
  ],
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            title: 'Privacy Policy | Astrology For Daily Life',
            description:
              'How Astro Naveen Sharma collects, uses, stores and deletes your contact information and birth details, and how consultations are kept confidential.',
            path: '/privacy-policy/',
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy/' },
          ]),
        ]}
      />
      <section className="bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
          />
          <h1 className="font-display text-4xl font-semibold text-teal-deep">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-sage sm:text-base">
            {SITE_CONFIG.brandName} &middot; Last updated for the current edition of this
            policy. It explains exactly what happens to the information you send, how consultations are kept confidential, and how to have your details deleted.
          </p>

          <div className="mt-8 space-y-8 rounded-3xl border border-border-warm bg-white p-6 sm:p-10">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="font-display text-2xl font-semibold text-teal-deep">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-sage sm:text-base">
                  {(section.paragraphs ?? []).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
            ))}
                </div>
              </section>
            ))}

            <p className="border-t border-border-warm pt-6 text-sm leading-relaxed text-slate-sage">
              Questions about this page can be{' '}
              {SITE_CONFIG.isContactVerified && SITE_CONFIG.email ? (
                <>
                  sent to{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-semibold text-copper hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>{' '}
                  or addressed by phone and WhatsApp at{' '}
                </>
              ) : (
                'directed by phone and WhatsApp at '
              )}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold text-copper hover:underline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
