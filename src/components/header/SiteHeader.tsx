'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Calendar } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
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

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-border-warm/90 bg-alabaster/95 backdrop-blur-md shadow-xs'
          : 'border-b border-transparent bg-alabaster/80 backdrop-blur-xs'
      }`}
    >
      <div
        ref={navRef}
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/')
                ? 'bg-oat text-teal-deep'
                : 'text-ink/80 hover:bg-oat/60 hover:text-teal-deep'
            }`}
          >
            Home
          </Link>

          <Link
            href="/about-acharya-sonu-sharma-ji/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/about-acharya-sonu-sharma-ji')
                ? 'bg-oat text-teal-deep'
                : 'text-ink/80 hover:bg-oat/60 hover:text-teal-deep'
            }`}
          >
            About Acharya Ji
          </Link>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive('/services') || openDropdown === 'services'
                  ? 'bg-oat text-teal-deep'
                  : 'text-ink/80 hover:bg-oat/60 hover:text-teal-deep'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openDropdown === 'services' ? 'rotate-180 text-copper' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div className="editorial-shadow absolute left-0 top-full mt-2 w-[36rem] rounded-2xl border border-border-warm bg-white p-5">
                <div className="mb-3 flex items-center justify-between border-b border-border-warm/70 pb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                      Vedic Consultations
                    </p>
                    <p className="text-xs text-slate-sage">
                      Personalised one-on-one spiritual guidance
                    </p>
                  </div>
                  <Link
                    href="/services/"
                    className="text-xs font-semibold text-teal-deep underline-offset-4 hover:text-copper hover:underline"
                  >
                    View all services &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SERVICES_DROPDOWN.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-sm text-ink/85 transition-colors hover:bg-oat hover:text-teal-deep"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Locations Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'locations'}
              aria-haspopup="true"
              onClick={() =>
                setOpenDropdown(openDropdown === 'locations' ? null : 'locations')
              }
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive('/locations') ||
                pathname.startsWith('/astrologer-in-') ||
                openDropdown === 'locations'
                  ? 'bg-oat text-teal-deep'
                  : 'text-ink/80 hover:bg-oat/60 hover:text-teal-deep'
              }`}
            >
              <span>Locations</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  openDropdown === 'locations' ? 'rotate-180 text-copper' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'locations' && (
              <div className="editorial-shadow absolute left-0 top-full mt-2 w-72 rounded-2xl border border-border-warm bg-white p-4">
                <div className="mb-2 flex items-center justify-between border-b border-border-warm/70 pb-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                    Global Online Reach
                  </p>
                  <Link
                    href="/locations/"
                    className="text-xs font-semibold text-teal-deep hover:text-copper hover:underline"
                  >
                    All locations &rarr;
                  </Link>
                </div>
                <div className="flex flex-col gap-1">
                  {LOCATIONS_DROPDOWN.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-lg px-3 py-2 text-sm text-ink/85 transition-colors hover:bg-oat hover:text-teal-deep"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/blog/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/blog')
                ? 'bg-oat text-teal-deep'
                : 'text-ink/80 hover:bg-oat/60 hover:text-teal-deep'
            }`}
          >
            Blog
          </Link>

          <Link
            href="/contact/"
            className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive('/contact')
                ? 'bg-oat text-teal-deep'
                : 'text-ink/80 hover:bg-oat/60 hover:text-teal-deep'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/book-consultation/"
            className="hidden items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-copper-hover sm:inline-flex"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-white text-teal-deep transition-colors hover:bg-oat lg:hidden"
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
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border-warm bg-alabaster px-4 py-5 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              className="rounded-xl px-4 py-3 text-base font-medium text-teal-deep hover:bg-oat"
            >
              Home
            </Link>
            <Link
              href="/about-acharya-sonu-sharma-ji/"
              className="rounded-xl px-4 py-3 text-base font-medium text-teal-deep hover:bg-oat"
            >
              About Acharya Ji
            </Link>

            {/* Mobile Services Submenu */}
            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'services'}
                onClick={() =>
                  setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')
                }
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-teal-deep hover:bg-oat"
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
                <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-border-warm pl-3">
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
                      className="rounded-lg px-3 py-2 text-sm text-ink/85 hover:bg-oat"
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
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-teal-deep hover:bg-oat"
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
                <div className="mt-1 ml-3 flex flex-col gap-1 border-l border-border-warm pl-3">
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
                      className="rounded-lg px-3 py-2 text-sm text-ink/85 hover:bg-oat"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog/"
              className="rounded-xl px-4 py-3 text-base font-medium text-teal-deep hover:bg-oat"
            >
              Blog
            </Link>
            <Link
              href="/contact/"
              className="rounded-xl px-4 py-3 text-base font-medium text-teal-deep hover:bg-oat"
            >
              Contact
            </Link>

            <div className="mt-3 pt-3 border-t border-border-warm">
              <Link
                href="/book-consultation/"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-copper px-5 py-3.5 text-base font-semibold text-white hover:bg-copper-hover"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book a Private Consultation</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

