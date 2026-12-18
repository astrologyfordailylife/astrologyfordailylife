import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {Calendar, CircleCheckBig} from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { LongFormArticle } from '@/components/content/LongFormPage';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { getRelatedServices, getServiceArtwork, getServiceBySlug, SERVICES } from '@/data/services';
import { getServiceContent } from '@/data/service-content';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createServiceSchema,
  createWebPageSchema,
} from '@/lib/schema';
import { buildCanonicalUrl, serviceUrl } from '@/lib/urls';

export const dynamicParams = false;

export function generateStaticParams() { return SERVICES.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const artwork = getServiceArtwork(service);
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: serviceUrl(service.slug),
    keywords: [
      service.shortTitle.toLowerCase(),
      service.title.toLowerCase(),
      `${service.shortTitle.toLowerCase()} astrologer`,
      'online astrology consultation',
      'vedic astrology',
      'kundli consultation',
      'Astro Naveen Sharma',
    ],
    ogImage: artwork.src,
    ogImageAlt: artwork.alt,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const content = getServiceContent(service, slug);
  const related = getRelatedServices(service.relatedSlugs);
  const path = serviceUrl(service.slug);
  const artwork = getServiceArtwork(service);

  return (
    <>
      <JsonLd data={[
        createWebPageSchema({
          title: service.seoTitle,
          description: service.seoDescription,
          path,
          image: artwork.src,
          about: service.title,
          mainEntity: { '@id': `${buildCanonicalUrl(path)}#service` },
        }),
        createServiceSchema({ name: service.title, description: service.seoDescription, path, image: artwork.src }),
        createBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }, { name: service.shortTitle, path }]),
        createFaqSchema(content.faqs, path),
      ]} />

      <section className="hero-mesh-bg relative overflow-hidden border-b border-border-warm py-12 lg:py-18">
        <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.shortTitle }]} />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-bronze/40 bg-oat px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                <ServiceIcon name={service.icon} className="h-3.5 w-3.5" /><span>{service.category}</span>
              </div>
              <h1 id="hero-heading" className="mt-4 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">{service.title}</h1>
              <p className="mt-5 text-base leading-relaxed text-slate-sage sm:text-lg">{service.overview}</p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link href={`/book-consultation/?service=${encodeURIComponent(service.slug)}`} className="primary-cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
                  <Calendar className="h-4 w-4" aria-hidden="true" /><span>Book Consultation for This Topic</span>
                </Link>
                <Link href="/contact/" className="inline-flex items-center gap-2 rounded-full border border-teal-deep/25 bg-white px-6 py-3.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-oat"><span>Ask a Question</span></Link>
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-2xl border border-border-warm bg-oat">
                <Image
                  src={artwork.src}
                  alt={artwork.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="dark-celestial-bg editorial-shadow rounded-2xl border border-bronze/30 p-6 text-alabaster">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bronze">Session Overview</p>
                <ul className="mt-4 space-y-3 text-sm text-alabaster/85">
                  <li className="flex items-start gap-2.5"><CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-bronze" /><span>100% private one-on-one online session</span></li>
                  <li className="flex items-start gap-2.5"><CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-bronze" /><span>Available in English and Hindi</span></li>
                  <li className="flex items-start gap-2.5"><CircleCheckBig className="mt-0.5 h-4 w-4 shrink-0 text-bronze" /><span>India, Canada, Australia, UK, USA &amp; NZ time zones</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LongFormArticle
        content={content}
        ctaTitle={`Discuss your ${service.shortTitle.toLowerCase()} privately`}
        ctaText="Share your birth details and main question. Astro Naveen Sharma studies your chart before the call, so your session goes straight to clear, calm guidance."
        ctaHref={`/book-consultation/?service=${encodeURIComponent(service.slug)}`}
        ctaLabel="Book This Consultation"
        faqHeading={`Frequently asked questions — ${service.shortTitle}`}
        relatedServices={related.map((r) => ({ slug: r.slug, shortTitle: r.shortTitle }))}
      />
    </>
  );
}
