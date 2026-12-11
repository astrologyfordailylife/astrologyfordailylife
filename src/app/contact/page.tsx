import Image from 'next/image';
import Link from 'next/link';
import { Clock, Globe2, Lock, Mail, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CONTACT_FAQS, CONTACT_SECTIONS } from '@/data/contact-content';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createWebPageSchema,
} from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Contact Us | Online Astrology Enquiry',
  description:
    'Get in touch with Astro Naveen Sharma for private online astrology consultation enquiries across India, Canada, Australia, the UK, USA, and New Zealand.',
  path: '/contact/',
  keywords: [
    'contact Astro Naveen Sharma',
    'astrology consultation enquiry',
    'WhatsApp Vedic astrologer',
    'online astrologer phone number',
    'book astrology consultation',
  ],
  ogImage: '/images/contact-astro-naveen-sharma-study.jpg',
  ogImageAlt: 'Sunlit Vedic astrologer reception table with white lotus flowers in a copper bowl, brass bell, and palm-leaf manuscripts',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            type: 'ContactPage',
            title: 'Contact Us | Online Astrology Enquiry',
            description:
              'Get in touch with Astro Naveen Sharma for private online astrology consultation enquiries across India, Canada, Australia, the UK, USA, and New Zealand.',
            path: '/contact/',
            image: '/images/contact-astro-naveen-sharma-study.jpg',
            about: 'Contact Astro Naveen Sharma',
            speakableSelectors: ['h1', 'h2'],
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact/' },
          ]),
          createFaqSchema(CONTACT_FAQS),
        ]}
      />

      <section className="bg-alabaster py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
          />

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Direct Enquiry
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
                Contact Us
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-sage">
                Have a question before scheduling a session? Share your message
                and preferred time zone, and our coordinator will respond
                privately.
              </p>

              <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border-warm bg-white editorial-shadow">
                <Image
                  src="/images/contact-astro-naveen-sharma-study.jpg"
                  alt="Sunlit Vedic astrologer reception study with white lotus and jasmine in a copper bowl, brass bell, and palm-leaf manuscripts"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 space-y-5 rounded-2xl border border-border-warm bg-white p-6">
                {SITE_CONFIG.isContactVerified && SITE_CONFIG.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-sage">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-sm font-semibold text-teal-deep hover:text-copper"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-sage">
                      Phone / WhatsApp
                    </p>
                    <a href={SITE_CONFIG.phoneHref} className="text-sm font-semibold text-teal-deep hover:text-copper" aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}>
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    {SITE_CONFIG.whatsappNumber && (
                      <a
                        href={SITE_CONFIG.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-xs font-semibold text-copper hover:underline"
                      >
                        Message on WhatsApp &rarr;
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-sage">
                      Availability
                    </p>
                    <p className="text-sm text-ink">
                      {SITE_CONFIG.consultationHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-sage">
                      Consultation Mode
                    </p>
                    <p className="text-sm text-ink">
                      Online voice &amp; video consultations worldwide
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-slate-sage">
                <Lock className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>
                  Looking to request a specific date?{' '}
                  <Link
                    href="/book-consultation/"
                    className="font-semibold text-copper hover:underline"
                  >
                    Use the Appointment Request Form
                  </Link>
                  .
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section id="enquiry-guide" className="border-t border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Enquiry Guide
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              How to Write, What to Expect and How to Stay Safe
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              Practical guidance for first enquiries, including what to include,
              how replies are handled, and when a different professional is the
              right first call.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {CONTACT_SECTIONS.map((section) => (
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
              Contact Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              Replies, Privacy and Scheduling
            </h2>
          </div>
          <div id="page-faqs">
            <FaqAccordion faqs={CONTACT_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}

