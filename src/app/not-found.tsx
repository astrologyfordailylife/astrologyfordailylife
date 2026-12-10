import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found (404) | Astrology For Daily Life',
  description:
    'The page you requested could not be found. Explore Vedic astrology consultation services, location pages, or return to the Astrology For Daily Life homepage.',
  alternates: {
    canonical: '/404/',
  },
  openGraph: {
    title: 'Page Not Found (404) | Astrology For Daily Life',
    description:
      'The page you requested could not be found. Explore Vedic astrology consultation services, location pages, or return to the Astrology For Daily Life homepage.',
    url: '/404/',
  },
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center bg-alabaster py-16">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
          404 &bull; Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
          The Page You Requested Could Not Be Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-slate-sage sm:text-base">
          The link may have moved or been updated. Explore our consultation
          services, location pages, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-deep px-6 py-3 text-sm font-semibold text-alabaster hover:bg-jade-deep"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/book-consultation/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white hover:bg-copper-hover"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

