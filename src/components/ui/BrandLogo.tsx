import Link from 'next/link';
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
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <circle
            cx="16"
            cy="16"
            r="11.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeOpacity="0.85"
          />
          <path
            d="M16 4.5L18.6 13.4L27.5 16L18.6 18.6L16 27.5L13.4 18.6L4.5 16L13.4 13.4L16 4.5Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="1.75" fill="currentColor" />
        </svg>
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
