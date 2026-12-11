# Astrology For Daily Life — Vedic Astrology, Love & Marriage Guidance

Production-ready Next.js (App Router, TypeScript strict mode, Tailwind CSS v4) website for **Astrology For Daily Life**, the online consultation practice of Vedic astrologer **Astro Naveen Sharma**.

- **Brand:** Astrology For Daily Life
- **Consulting astrologer:** Astro Naveen Sharma
- **Website title:** Astrology For Daily Life | Vedic Astrologer Astro Naveen Sharma
- **Tagline:** Astrology Guidance for a Better Life
- **Primary H1:** Astrology Guidance & Solutions for a Better Life
- **Domain:** https://www.astrologyfordailylife.com

## Architecture Overview

- **Framework**: Next.js 16 App Router with Server Components by default
- **Language**: Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling**: Tailwind CSS v4 with custom design tokens in `src/styles/globals.css`
- **Typography**: `Cormorant Garamond` (display serif) + `Plus Jakarta Sans` (body sans), self-hosted via `@fontsource`
- **Branding**: Single source of truth in `src/data/site.ts` (`SITE_CONFIG`) — brand name, astrologer name, tagline, title, domain and contact channels
- **SEO & Structured Data**: Next.js Metadata API (`buildPageMetadata`), per-page keywords, canonicals, `sitemap.ts`, `robots.ts`, `manifest.ts`, and JSON-LD (`WebSite`, `Organization`, `Person`, `Service`, `FAQPage`, `BlogPosting`, `HowTo`, `BreadcrumbList`)

## Routes Included

- `/` — Homepage: hero with the brand H1, trust strip, Love & Marriage Problem Solutions spotlight, 11 services, differentiators, 3-step process, international reach, brand story, ethical review policy, AEO answers, FAQs, latest articles and final CTA
- `/about-astro-naveen-sharma/` — Astrologer profile & consultation philosophy
- `/services/` & `/services/[slug]/` — 11 dedicated SEO service landing pages
- `/locations/` — International & India consultation hub
- `/astrologer-in-[location]/` — 6 country pages (`india`, `canada`, `australia`, `uk`, `usa`, `new-zealand`) and 10 India city/state pages
- `/blog/` & `/blog/[slug]/` — Filterable article listing + full article pages with Table of Contents
- `/contact/` — Contact page with client + server validation (`/api/contact/`)
- `/book-consultation/` — 5-step appointment enquiry workflow (`/api/booking/`)
- `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`, custom `not-found.tsx`
- `/icon.svg`, `/manifest.webmanifest`, `/sitemap.xml`, `/robots.txt` — generated automatically

## Accessibility & UX

- Skip-to-content link, keyboard-operable dropdown navigation, visible focus rings
- Sticky header with slim utility bar (tagline, hours, worldwide availability)
- Floating WhatsApp shortcut — shown only when `NEXT_PUBLIC_WHATSAPP_NUMBER` is configured
- Fully responsive layouts, single-column mobile fallbacks for every grid

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and populate verified business contact details:
   ```bash
   cp .env.example .env.local
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Typecheck & Production Build**:
   ```bash
   npm run typecheck
   npm run build
   npm start
   ```

## Deployment

Deploy to Vercel, Netlify, or any Node.js host supporting Next.js 16 App Router. Set `NEXT_PUBLIC_SITE_URL=https://www.astrologyfordailylife.com` and the verified `NEXT_PUBLIC_*` contact variables in the hosting dashboard before building so canonicals, Open Graph URLs and structured data resolve correctly.

## Content Integrity Policy

Only genuine, permission-verified client feedback is ever published (`src/data/testimonials.ts`). No fabricated reviews, ratings, experience claims, awards, or guaranteed outcomes appear anywhere on the site.
