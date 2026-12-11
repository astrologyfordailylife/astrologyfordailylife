'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

interface FooterFaqContext {
  title: string;
  description: string;
  linkLabel: string;
}

function getFooterFaqContext(pathname: string): FooterFaqContext | null {
  const path = pathname.replace(/\/+$/, '') || '/';

  if (path === '/') {
    return {
      title: 'Questions before booking?',
      description:
        'Find clear answers about online consultations, chart details, privacy and appointment requests.',
      linkLabel: 'Read consultation FAQs',
    };
  }

  if (path === '/services') {
    return {
      title: 'Choosing the right consultation topic?',
      description:
        'Compare service areas, preparation details and what an astrology reading can realistically clarify.',
      linkLabel: 'Read service FAQs',
    };
  }

  if (path.startsWith('/services/')) {
    return {
      title: 'Questions about this consultation?',
      description:
        'See answers tailored to this topic, including chart details, preparation and the limits of a reading.',
      linkLabel: 'Read topic-specific FAQs',
    };
  }

  if (path === '/locations') {
    return {
      title: 'Questions about locations or time zones?',
      description:
        'Learn how online appointment requests and local-time confirmations work across locations.',
      linkLabel: 'Read location FAQs',
    };
  }

  if (path.startsWith('/astrologer-in-')) {
    return {
      title: 'Planning a consultation from your area?',
      description:
        'Find location-specific answers about online access, local time zones and booking details.',
      linkLabel: 'Read local consultation FAQs',
    };
  }

  if (path === '/blog') {
    return {
      title: 'Looking for answers about the astrology articles?',
      description:
        'Browse how-to-read guidance about the blog, its sources and the difference between general education and a personal chart reading.',
      linkLabel: 'Read blog FAQs',
    };
  }

  if (path.startsWith('/blog/')) {
    return {
      title: 'More questions about this article’s topic?',
      description:
        'Explore concise answers to common questions related to the ideas covered in this article.',
      linkLabel: 'Read article FAQs',
    };
  }

  if (path === '/about-astro-naveen-sharma') {
    return {
      title: 'Want to know more before choosing an astrologer?',
      description:
        'Review the approach, privacy commitments, consultation methods and limits of the guidance offered.',
      linkLabel: 'Read about-page FAQs',
    };
  }

  if (path === '/book-consultation') {
    return {
      title: 'Need help before submitting a booking request?',
      description:
        'Get answers about appointment confirmation, time zones, preparation and payment.',
      linkLabel: 'Read booking FAQs',
    };
  }

  if (path === '/contact') {
    return {
      title: 'Not sure what to include in your enquiry?',
      description:
        'Check the contact answers for reply expectations, privacy and what details to share.',
      linkLabel: 'Read contact FAQs',
    };
  }

  return null;
}

export function FooterFaqGuide() {
  const pathname = usePathname();
  const context = getFooterFaqContext(pathname);

  if (!context) return null;

  const faqHref = pathname === '/' ? '/#page-faqs' : `${pathname.replace(/\/+$/, '')}/#page-faqs`;

  return (
    <div className="relative mb-10 flex flex-col gap-4 rounded-2xl border border-jade-soft/70 bg-jade-deep/55 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <p className="text-sm font-semibold text-alabaster">{context.title}</p>
        <p className="mt-1 max-w-2xl text-xs leading-relaxed text-alabaster/75 sm:text-sm">
          {context.description}
        </p>
      </div>
      <Link
        href={faqHref}
        className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-bronze/45 px-4 py-2 text-xs font-semibold text-bronze transition-colors hover:bg-bronze hover:text-teal-deep sm:self-auto"
      >
        <span>{context.linkLabel}</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}
