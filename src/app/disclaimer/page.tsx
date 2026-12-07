import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Disclaimer | Acharya Sonu Sharma Ji',
  description:
    'Important ethical and scope disclaimer for Vedic astrology consultations provided by Acharya Sonu Sharma Ji.',
  path: '/disclaimer/',
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Disclaimer', path: '/disclaimer/' },
        ])}
      />
      <section className="bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Disclaimer' }]}
          />
          <h1 className="font-display text-4xl font-semibold text-teal-deep">
            Disclaimer
          </h1>
          <div className="mt-8 space-y-6 rounded-3xl border border-border-warm bg-white p-6 text-sm leading-relaxed text-slate-sage sm:p-10 sm:text-base">
            <p>
              All Vedic astrology readings, horoscope analyses, and spiritual
              guidance provided by {SITE_CONFIG.brandName} are offered as
              traditional, belief-based advisory services for personal reflection
              and spiritual understanding.
            </p>
            <p>
              Astrology is not a substitute for licensed medical care, mental
              health therapy, legal representation, financial investment
              advisory, or official immigration consulting. Never delay
              professional medical treatment or disregard qualified legal or
              immigration counsel based on an astrological consultation.
            </p>
            <p>
              {SITE_CONFIG.brandName} does not guarantee specific life,
              relationship, career, business, or visa outcomes. Individual free
              will, personal effort, and external circumstances always remain
              central.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

