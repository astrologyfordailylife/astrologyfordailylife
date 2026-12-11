import Link from 'next/link';
import { Calendar, ArrowRight, MapPin, BookOpen, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import type { PageContent } from '@/types/content';
import { ContentBody, QuickAnswer, KeyTakeaways } from './ContentBody';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { SITE_CONFIG } from '@/data/site';
import { serviceUrl, locationUrl } from '@/lib/urls';

interface LongFormProps {
  content: PageContent;
  ctaTitle: string;
  ctaText: string;
  ctaHref: string;
  ctaLabel: string;
  faqHeading: string;
  relatedServices?: { slug: string; shortTitle: string }[];
  relatedLocations?: { urlSlug: string; name: string }[];
  showTableOfContents?: boolean;
  introId?: string;
}

export function LongFormArticle({
  content, ctaTitle, ctaText, ctaHref, ctaLabel, faqHeading, relatedServices, relatedLocations, showTableOfContents = true, introId,
}: LongFormProps) {
  const tocSections = content.sections.filter((s) => s.level !== 3);
  return (
    <>
      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8" id={introId}>
              <QuickAnswer text={content.quickAnswer} />
              <div className="mt-6">
                <KeyTakeaways items={content.keyTakeaways} />
              </div>
              {showTableOfContents && tocSections.length > 3 && (
                <nav aria-label="On this page" className="editorial-shadow mt-6 rounded-2xl border border-border-warm bg-white p-6">
                  <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-copper sm:text-left">On this page</p>
                  <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                    {tocSections.map((s, idx) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="group flex items-baseline gap-2.5 rounded-lg px-2 py-1 text-teal-deep transition-colors hover:bg-oat/60 hover:text-copper"
                        >
                          <span className="font-display text-xs font-semibold text-bronze">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="underline-offset-4 group-hover:underline">{s.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
            <div className="lg:col-span-4">
              <div className="dark-celestial-bg editorial-shadow sticky top-28 overflow-hidden rounded-2xl border border-bronze/30 p-6 text-center text-alabaster lg:text-left">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
                  1-on-1 Vedic Consultation
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-alabaster">{ctaTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-alabaster/80">{ctaText}</p>
                <Link
                  href={ctaHref}
                  className="primary-cta mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" /><span>{ctaLabel}</span>
                </Link>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-bronze/35 bg-jade-deep/60 px-3 py-2.5 text-xs font-semibold text-alabaster transition-colors hover:border-bronze hover:text-bronze"
                  >
                    <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-bronze/35 bg-jade-deep/60 px-3 py-2.5 text-xs font-semibold text-alabaster transition-colors hover:border-bronze hover:text-bronze"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <p className="mt-4 flex items-center justify-center gap-1.5 border-t border-jade-soft/70 pt-3 text-center text-xs text-alabaster/70">
                  <ShieldCheck className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                  <span>Private · English &amp; Hindi · Worldwide</span>
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 max-w-3xl"><ContentBody content={content} /></div>
        </div>
      </section>

      {(relatedServices && relatedServices.length > 0) || (relatedLocations && relatedLocations.length > 0) ? (
        <section className="border-b border-border-warm bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {relatedServices && relatedServices.length > 0 && (
              <div>
                <h2 className="flex items-center justify-center gap-2 text-center font-display text-3xl font-semibold text-teal-deep sm:justify-start sm:text-left"><BookOpen className="h-6 w-6 text-copper" aria-hidden="true" />Related consultations</h2>
                <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                  {relatedServices.map((s) => (
                    <Link key={s.slug} href={serviceUrl(s.slug)} className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-alabaster px-4 py-2 text-sm font-medium text-teal-deep transition-colors hover:border-copper hover:text-copper">
                      <span>{s.shortTitle}</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {relatedLocations && relatedLocations.length > 0 && (
              <div className="mt-10">
                <h2 className="flex items-center justify-center gap-2 text-center font-display text-3xl font-semibold text-teal-deep sm:justify-start sm:text-left"><MapPin className="h-6 w-6 text-copper" aria-hidden="true" />Consultations by location</h2>
                <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                  {relatedLocations.map((l) => (
                    <Link key={l.urlSlug} href={locationUrl(l.urlSlug)} className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-alabaster px-4 py-2 text-sm font-medium text-teal-deep transition-colors hover:border-copper hover:text-copper">
                      <span>{l.name}</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      ) : null}

      <section id="page-faqs" className="bg-alabaster py-14 lg:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center font-display text-3xl font-semibold text-teal-deep">{faqHeading}</h2>
          <FaqAccordion faqs={content.faqs} />
          {content.updatedAt && (
            <p className="mt-8 text-center text-xs text-slate-sage">Last reviewed: {content.updatedAt} · Reviewed by {SITE_CONFIG.astrologerName}, {SITE_CONFIG.brandName}</p>
          )}
        </div>
      </section>
    </>
  );
}
