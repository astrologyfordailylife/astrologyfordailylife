import Link from 'next/link';
import { Clock, Globe2, Lock, Mail, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';

export const metadata = buildPageMetadata({
  title: 'Contact Acharya Sonu Sharma Ji | Online Astrology Enquiry',
  description:
    'Get in touch with Acharya Sonu Sharma Ji for online Vedic astrology consultation enquiries across India, Canada, Australia, UK, USA, and New Zealand.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact/' },
        ])}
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

              <div className="mt-8 space-y-5 rounded-2xl border border-border-warm bg-white p-6">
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

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-sage">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-teal-deep">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                    {SITE_CONFIG.whatsappNumber && (
                      <a
                        href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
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
                      Consultation Hours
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
    </>
  );
}

