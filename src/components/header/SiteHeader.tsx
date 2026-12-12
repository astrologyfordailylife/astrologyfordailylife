'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SITE_CONFIG } from '@/data/site';
import {
  LOCATIONS_DROPDOWN,
  SERVICES_DROPDOWN,
} from '@/data/navigation';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'locations' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<'services' | 'locations' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleDropdownEnter = (menu: 'services' | 'locations') => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(menu);
  };

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isLocationActive =
    isActive('/locations') || pathname.startsWith('/astrologer-in-');

  return (
    <>
      {/* Slim utility bar: brand promise + contact access */}
      <div className="border-b border-jade-soft/60 bg-teal-deep text-alabaster md:hidden">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-1 px-2 text-[10px] leading-none sm:gap-2 sm:px-4 sm:text-[11px]">
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium">
            <Clock className="h-3 w-3 text-bronze" aria-hidden="true" />
            <span>Available 24/7</span>
          </span>
          {SITE_CONFIG.phoneDisplay && (
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium tracking-tight transition-colors hover:text-bronze"
              aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
            >
              <Phone className="h-3 w-3 text-bronze" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          )}
          {SITE_CONFIG.whatsappNumber && (
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-bronze transition-colors hover:text-alabaster"
              aria-label={`WhatsApp ${SITE_CONFIG.astrologerName}`}
            >
              <MessageCircle className="h-3 w-3" aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          )}
        </div>
      </div>
      <div className="hidden border-b border-jade-soft/60 bg-teal-deep text-alabaster md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 text-[11.5px] sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 font-medium tracking-wide text-bronze">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.tagline}</span>
          </p>
          <div className="flex items-center gap-5 text-alabaster/95">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span>Available 24/7</span>
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Globe2 className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
              <span>Online Worldwide</span>
            </span>
            {SITE_CONFIG.phoneDisplay && (
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-bronze"
                aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
              >
                <Phone className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            )}
            {SITE_CONFIG.whatsappNumber && (
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-bronze"
                aria-label={`WhatsApp ${SITE_CONFIG.astrologerName}`}
              >
                <MessageCircle className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            )}
            {SITE_CONFIG.isContactVerified && SITE_CONFIG.email && (
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hidden items-center gap-1.5 transition-colors hover:text-bronze xl:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b border-border-warm bg-oat/95 shadow-sm backdrop-blur-md'
            : 'border-b border-border-warm/50 bg-oat/90 backdrop-blur-xs'
        }`}
      >
        <div
          ref={navRef}
          className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8"
        >
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 rounded-full border border-border-warm/80 bg-white/75 p-1 shadow-2xs backdrop-blur-xs xl:flex"
          >
            <Link
              href="/"
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                isActive('/')
                  ? 'bg-copper font-semibold text-white shadow-2xs'
                  : 'text-ink hover:bg-oat/80 hover:text-teal-deep'
              }`}
            >
              Home
            </Link>

            <Link
              href="/about-astro-naveen-sharma/"
              aria-label="About Astro Naveen Sharma"
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                isActive('/about-astro-naveen-sharma')
                  ? 'bg-copper font-semibold text-white shadow-2xs'
                  : 'text-ink hover:bg-oat/80 hover:text-teal-deep'
              }`}
            >
              About Astrologer
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter('services')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'services' ? null : 'services')
                }
                className={`inline-flex whitespace-nowrap items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  isActive('/services') || openDropdown === 'services'
                    ? 'bg-copper font-semibold text-white shadow-2xs'
                    : 'text-ink/80 hover:bg-oat/80 hover:text-teal-deep'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180 text-bronze' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'services' && (
                <div className="dropdown-enter editorial-shadow absolute left-0 top-full mt-3 w-[39rem] rounded-2xl border border-border-warm bg-white p-5">
                  <div className="mb-3 flex items-center justify-between border-b border-border-warm/70 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                        Vedic Astrology Solutions
                      </p>
                      <p className="text-xs text-slate-sage">
                        Private 1-on-1 guidance for love, marriage, family &amp; career
                      </p>
                    </div>
                    <Link
                      href="/services/"
                      className="inline-flex items-center gap-1 rounded-full border border-border-warm bg-alabaster px-3 py-1 text-xs font-semibold text-teal-deep transition-colors hover:border-copper hover:text-copper"
                    >
                      <span>View all {SERVICES_DROPDOWN.items.length}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES_DROPDOWN.items.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`group flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                            active
                              ? 'bg-oat font-semibold text-copper'
                              : 'text-ink hover:bg-oat/70 hover:text-teal-deep'
                          }`}
                        >
                          <span className="truncate">{item.label}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-copper opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl border border-border-warm bg-alabaster px-4 py-2.5">
                    <span className="text-xs text-slate-sage">
                      Not sure which reading fits your situation?
                    </span>
                    <Link
                      href="/book-consultation/"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-copper hover:text-copper-hover"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book Consultation</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleDropdownEnter('locations')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'locations'}
                aria-haspopup="true"
                onClick={() =>
                  setOpenDropdown(openDropdown === 'locations' ? null : 'locations')
                }
                className={`inline-flex whitespace-nowrap items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                  isLocationActive || openDropdown === 'locations'
                    ? 'bg-copper font-semibold text-white shadow-2xs'
                    : 'text-ink/80 hover:bg-oat/80 hover:text-teal-deep'
                }`}
              >
                <span>Locations</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    openDropdown === 'locations' ? 'rotate-180 text-bronze' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'locations' && (
                <div className="dropdown-enter editorial-shadow absolute left-0 top-full mt-3 w-[23rem] rounded-2xl border border-border-warm bg-white p-4">
                  <div className="mb-3 flex items-center justify-between border-b border-border-warm/70 pb-2.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                      Global Online Reach
                    </p>
                    <Link
                      href="/locations/"
                      className="inline-flex items-center gap-1 rounded-full border border-border-warm bg-alabaster px-2.5 py-1 text-xs font-semibold text-teal-deep transition-colors hover:border-copper hover:text-copper"
                    >
                      <span>All 16</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {LOCATIONS_DROPDOWN.items.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors ${
                            active
                              ? 'bg-oat font-semibold text-copper'
                              : 'text-ink hover:bg-oat/70 hover:text-teal-deep'
                          }`}
                        >
                          <Globe2 className="h-3.5 w-3.5 shrink-0 text-bronze" aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-3 border-t border-border-warm/70 pt-2.5">
                    <Link
                      href="/locations/#india-cities"
                      className="flex items-center gap-2 rounded-xl bg-alabaster px-3 py-2 text-xs font-semibold text-teal-deep transition-colors hover:bg-oat hover:text-copper"
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-copper" aria-hidden="true" />
                      <span>Mumbai, Delhi NCR, Bangalore &amp; Indian Cities &rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/blog/"
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                isActive('/blog')
                  ? 'bg-copper font-semibold text-white shadow-2xs'
                  : 'text-ink hover:bg-oat/80 hover:text-teal-deep'
              }`}
            >
              Blog
            </Link>

            <Link
              href="/contact/"
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all ${
                isActive('/contact')
                  ? 'bg-copper font-semibold text-white shadow-2xs'
                  : 'text-ink hover:bg-oat/80 hover:text-teal-deep'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {SITE_CONFIG.phoneDisplay && (
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
                className="hidden items-center gap-2 whitespace-nowrap rounded-full border border-teal-deep/20 bg-white/80 px-4 py-2 text-sm font-semibold text-teal-deep transition-all hover:border-teal-deep hover:bg-oat xl:inline-flex"
              >
                <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                <span className="hidden 2xl:inline">{SITE_CONFIG.phoneDisplay}</span>
                <span className="2xl:hidden">Call</span>
              </a>
            )}
            <Link
              href="/book-consultation/"
              className="primary-cta hidden items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold xl:inline-flex 2xl:px-5"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span className="2xl:hidden">Book</span>
              <span className="hidden 2xl:inline">Book Consultation</span>
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white text-teal-deep transition-colors hover:bg-oat xl:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="dropdown-enter max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-border-warm bg-alabaster px-4 py-5 shadow-lg xl:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link
                href="/"
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive('/') ? 'bg-oat font-semibold text-copper' : 'text-teal-deep hover:bg-oat'
                }`}
              >
                Home
              </Link>
              <Link
                href="/about-astro-naveen-sharma/"
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive('/about-astro-naveen-sharma')
                    ? 'bg-oat font-semibold text-copper'
                    : 'text-teal-deep hover:bg-oat'
                }`}
              >
                About Astro Naveen Sharma
              </Link>

              {/* Mobile Services Submenu */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileSubmenu === 'services'}
                  onClick={() =>
                    setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')
                  }
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive('/services') ? 'bg-oat font-semibold text-copper' : 'text-teal-deep hover:bg-oat'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileSubmenu === 'services' ? 'rotate-180 text-copper' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSubmenu === 'services' && (
                  <div className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-bronze/40 pl-3">
                    <Link
                      href="/services/"
                      className="rounded-lg px-3 py-2 text-sm font-semibold text-copper hover:bg-oat"
                    >
                      All Services Overview
                    </Link>
                    {SERVICES_DROPDOWN.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-lg px-3 py-2 text-sm hover:bg-oat ${
                          pathname === item.href ? 'font-semibold text-copper' : 'text-ink/85'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Locations Submenu */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileSubmenu === 'locations'}
                  onClick={() =>
                    setMobileSubmenu(mobileSubmenu === 'locations' ? null : 'locations')
                  }
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isLocationActive ? 'bg-oat font-semibold text-copper' : 'text-teal-deep hover:bg-oat'
                  }`}
                >
                  <span>Locations</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      mobileSubmenu === 'locations' ? 'rotate-180 text-copper' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileSubmenu === 'locations' && (
                  <div className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-bronze/40 pl-3">
                    <Link
                      href="/locations/"
                      className="rounded-lg px-3 py-2 text-sm font-semibold text-copper hover:bg-oat"
                    >
                      All Countries &amp; Cities
                    </Link>
                    {LOCATIONS_DROPDOWN.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-lg px-3 py-2 text-sm hover:bg-oat ${
                          pathname === item.href ? 'font-semibold text-copper' : 'text-ink/85'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/blog/"
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive('/blog')
                    ? 'bg-oat font-semibold text-copper'
                    : 'text-teal-deep hover:bg-oat'
                }`}
              >
                Blog
              </Link>
              <Link
                href="/contact/"
                className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                  isActive('/contact')
                    ? 'bg-oat font-semibold text-copper'
                    : 'text-teal-deep hover:bg-oat'
                }`}
              >
                Contact
              </Link>

              <div className="mt-3 space-y-2.5 border-t border-border-warm pt-4">
                <Link
                  href="/book-consultation/"
                  className="primary-cta flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-base font-semibold"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Private Consultation</span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-teal-deep/25 bg-white px-4 py-2.5 text-sm font-semibold text-teal-deep hover:bg-oat"
                    aria-label={`Call ${SITE_CONFIG.astrologerName} at ${SITE_CONFIG.phoneDisplay}`}
                  >
                    <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-[#1b7f44]/35 bg-white px-4 py-2.5 text-sm font-semibold text-[#146c3c] hover:bg-[#1b7f44]/10"
                    aria-label={`WhatsApp ${SITE_CONFIG.astrologerName}`}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <p className="pt-1 text-center text-xs text-slate-sage">
                  {SITE_CONFIG.tagline} &bull; {SITE_CONFIG.phoneDisplay}
                </p>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
