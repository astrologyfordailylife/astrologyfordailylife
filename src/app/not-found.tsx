import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Calendar } from 'lucide-react';

const NOT_FOUND_TITLE = 'Page Not Found (404) | Astrology For Daily Life';
const NOT_FOUND_DESCRIPTION =
  'The page you requested could not be found. Explore Vedic astrology consultation services, location pages, or return to the Astrology For Daily Life homepage.';

export const metadata: Metadata = {
  title: NOT_FOUND_TITLE,
  description: NOT_FOUND_DESCRIPTION,
  alternates: {
    canonical: '/404/',
  },
  openGraph: {
    title: NOT_FOUND_TITLE,
    description: NOT_FOUND_DESCRIPTION,
    url: '/404/',
    images: [
      {
        url: '/images/vedic-astrologer-online-consultation.webp',
        width: 1200,
        height: 630,
        alt: 'Vedic astrology consultation with Astro Naveen Sharma featuring a traditional Kundli birth chart and lit diya lamp',
      },
    ],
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
            className="primary-cta inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

