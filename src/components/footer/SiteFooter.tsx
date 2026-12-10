import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Clock,
  Globe2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SITE_CONFIG } from '@/data/site';
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
  LOCATIONS_DROPDOWN,
  SERVICES_DROPDOWN,
} from '@/data/navigation';

const FEATURED_INDIA_CITIES = [
  { label: 'Mumbai', href: '/astrologer-in-mumbai/' },
  { label: 'Delhi NCR', href: '/astrologer-in-delhi-ncr/' },
  { label: 'Bangalore', href: '/astrologer-in-bangalore/' },
  { label: 'Hyderabad', href: '/astrologer-in-hyderabad/' },
  { label: 'Chennai', href: '/astrologer-in-chennai/' },
  { label: 'Gurugram', href: '/astrologer-in-gurugram/' },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const socialEntries = Object.entries(SITE_CONFIG.social).filter(
    ([, url]) => Boolean(url && url.trim().length > 0),
  );

  return (
    <footer className="border-t border-jade-deep bg-teal-deep text-alabaster">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Elevated Consultation Strip */}
        <div className="relative mb-12 flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-bronze/30 bg-jade-deep/85 p-6 shadow-lg sm:p-8 lg:flex-row lg:items-center">
          <div className="celestial-grid-bg pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-bronze/30 bg-teal-deep/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
              <span>Private Online Vedic Astrology &bull; English &amp; Hindi</span>
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-alabaster sm:text-3xl">
              Need Clarity on Love, Marriage, Family or Career?
            </h2>
            <p className="mt-1.5 text-sm text-alabaster/90">
              Connect one-on-one with {SITE_CONFIG.astrologerName} — accommodated
              across India, Canada, Australia, UK, USA &amp; New Zealand time zones.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-3">
            <Link
              href="/book-consultation/"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-copper-hover hover:shadow-md"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Consultation</span>
            </Link>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Message ${SITE_CONFIG.astrologerName} on WhatsApp`}
              className="inline-flex items-center gap-2 rounded-full border border-bronze/45 bg-teal-deep/80 px-5 py-3 text-sm font-semibold text-alabaster transition-colors hover:border-bronze hover:text-bronze"
            >
              <MessageCircle className="h-4 w-4 text-bronze" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
              className="inline-flex items-center gap-2 rounded-full border border-jade-soft bg-teal-deep/60 px-5 py-3 text-sm font-semibold text-alabaster/90 transition-colors hover:border-bronze hover:text-bronze"
            >
              <Phone className="h-4 w-4 text-bronze" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo inverted />
            <p className="mt-5 max-w-sm font-display text-xl leading-snug text-bronze">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-alabaster/90">
              Personalised Vedic astrology guidance from{' '}
              {SITE_CONFIG.astrologerName} for love, marriage, family, career and
              everyday life concerns — consulted privately online across India
              and worldwide.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Confidential 1-on-1', 'Classical Jyotish', 'English & Hindi'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-jade-soft bg-jade-deep/60 px-3 py-1 text-[11px] font-medium text-alabaster/85"
                  >
                    <ShieldCheck className="h-3 w-3 text-bronze" aria-hidden="true" />
                    {badge}
                  </span>
                ),
              )}
            </div>

            <div className="mt-6 space-y-2.5 text-sm text-alabaster/90">
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <span>{SITE_CONFIG.consultationHours}</span>
              </p>
              {SITE_CONFIG.isContactVerified && (
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="transition-colors hover:text-bronze"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
              )}
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="transition-colors hover:text-bronze"
                  aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-alabaster/35">
                  &bull;
                </span>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-bronze"
                  aria-label={`Message ${SITE_CONFIG.astrologerName} on WhatsApp`}
                >
                  WhatsApp
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe2 className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <span>
                  Online Worldwide · {SITE_CONFIG.languages.join(' & ')}
                </span>
              </p>
            </div>

            {socialEntries.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {socialEntries.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-bronze/35 px-3.5 py-1.5 text-xs font-medium capitalize text-alabaster/85 transition-colors hover:border-bronze hover:text-bronze"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="border-b border-jade-soft/70 pb-2.5 font-display text-lg font-semibold text-bronze">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/90">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-bronze"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* All 11 Core Services */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between border-b border-jade-soft/70 pb-2.5">
              <h2 className="font-display text-lg font-semibold text-bronze">
                Astrology Services
              </h2>
              <Link
                href="/services/"
                className="inline-flex items-center gap-1 text-xs font-medium text-bronze/90 transition-colors hover:text-alabaster"
              >
                <span>All 11</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-alabaster/90">
              {SERVICES_DROPDOWN.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-bronze"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries & Key Indian Cities */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between border-b border-jade-soft/70 pb-2.5">
              <h2 className="font-display text-lg font-semibold text-bronze">
                International &amp; India Reach
              </h2>
              <Link
                href="/locations/"
                className="inline-flex items-center gap-1 text-xs font-medium text-bronze/90 transition-colors hover:text-alabaster"
              >
                <span>All 16</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-alabaster/90">
              {LOCATIONS_DROPDOWN.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-bronze"
                  >
                    Vedic Astrologer in {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-bronze/90">
              Major Indian Cities
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {FEATURED_INDIA_CITIES.map((city) => (
                <Link
                  key={city.href}
                  href={city.href}
                  className="rounded-full border border-jade-soft bg-jade-deep/55 px-3 py-1 text-xs text-alabaster/85 transition-colors hover:border-bronze hover:text-bronze"
                >
                  {city.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Ethical Notice */}
        <div className="mt-12 border-t border-jade-soft/70 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-alabaster/85">
              &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.{' '}
              {SITE_CONFIG.astrologerName} &middot;{' '}
              {SITE_CONFIG.siteUrl.replace(/^https?:\/\//, '')}
            </p>
            <ul className="flex flex-wrap gap-5 text-xs text-alabaster/90">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-bronze"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/sitemap.xml"
                  className="transition-colors hover:text-bronze"
                >
                  Sitemap
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  className="transition-colors hover:text-bronze"
                >
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
          <p className="mt-5 rounded-xl border border-jade-soft/45 bg-jade-deep/35 px-4 py-3 text-[11px] leading-relaxed text-alabaster/80">
            Disclaimer: Astrology guidance offered by {SITE_CONFIG.brandName}{' '}
            and {SITE_CONFIG.astrologerName} is traditional, belief-based
            spiritual guidance intended for personal reflection. It does not
            constitute medical, psychological, legal, financial, or immigration
            advice, and specific outcomes are never guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}
