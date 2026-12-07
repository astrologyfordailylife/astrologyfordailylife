import Link from 'next/link';
import { Clock, Globe2, Mail, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SITE_CONFIG } from '@/data/site';
import {
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
  LOCATIONS_DROPDOWN,
  SERVICES_DROPDOWN,
} from '@/data/navigation';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const socialEntries = Object.entries(SITE_CONFIG.social).filter(
    ([, url]) => Boolean(url && url.trim().length > 0),
  );

  return (
    <footer className="border-t border-jade-deep bg-teal-deep text-alabaster">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo inverted />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-alabaster/75">
              {SITE_CONFIG.tagline}
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-alabaster/80">
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <span>{SITE_CONFIG.consultationHours}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-bronze transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Globe2 className="h-4 w-4 shrink-0 text-bronze" aria-hidden="true" />
                <span>Online Consultations Worldwide</span>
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
            <h2 className="font-display text-lg font-semibold text-bronze">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/75">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-alabaster"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold text-bronze">
              Core Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/75">
              {SERVICES_DROPDOWN.items.slice(0, 7).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-alabaster"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Countries */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold text-bronze">
              International Reach
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-alabaster/75">
              {LOCATIONS_DROPDOWN.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-alabaster"
                  >
                    Vedic Astrologer in {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Ethical Notice */}
        <div className="mt-12 border-t border-jade-soft/70 pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs text-alabaster/65">
              &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-5 text-xs text-alabaster/70">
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
            </ul>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-alabaster/55">
            Disclaimer: Vedic astrology consultations offered by Acharya Sonu
            Sharma Ji are traditional, belief-based spiritual guidance services
            intended for personal reflection. They do not constitute medical,
            psychological, legal, financial, or immigration advice, and specific
            outcomes are never guaranteed.
          </p>
        </div>
      </div>
    </footer>
  );
}

