import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/data/site';

interface BrandLogoProps {
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-none sm:gap-3"
      aria-label={`${SITE_CONFIG.brandName} — Home`}
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
          inverted
            ? 'border-bronze/45 bg-jade-deep text-bronze group-hover:border-bronze'
            : 'border-teal-deep/20 bg-teal-deep text-bronze group-hover:border-copper'
        }`}
      >
        <Image
          src="/images/vedic-om-symbol-logo.webp"
          alt="Vedic Om symbol, logo of Astrology For Daily Life"
          width={40}
          height={40}
          className="rounded-full object-contain"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`whitespace-nowrap font-display text-base font-semibold tracking-tight sm:text-lg ${
            inverted ? 'text-alabaster' : 'text-teal-deep'
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span
          className={`whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.18em] ${
            inverted ? 'text-bronze/90' : 'text-slate-sage'
          }`}
        >
          {SITE_CONFIG.astrologerName}
        </span>
      </span>
    </Link>
  );
}
