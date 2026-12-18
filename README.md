# Astrology For Daily Life — Vedic Astrology, Love & Marriage Guidance

Next.js (App Router, TypeScript strict mode, Tailwind CSS v4) website for **Astrology For Daily Life**, the online consultation practice of Vedic astrologer **Astro Naveen Sharma**.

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

- `/` — Homepage: hero, trust content, service spotlight, consultation process, international reach, articles and contact calls to action
- `/about-astro-naveen-sharma/` — Astrologer profile & consultation philosophy
- `/services/` & `/services/[slug]/` — 13 dedicated service landing pages
- `/locations/` — International & India consultation hub
- `/astrologer-in-[location]/` — 27 published consultation-area pages
- `/blog/` & `/blog/[slug]/` — Filterable article listing + 10 article pages with Table of Contents
- `/contact/` — Contact form with client-side validation and a WhatsApp message handoff
- `/book-consultation/` — 5-step appointment enquiry workflow with a WhatsApp message handoff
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

2. **Use Node.js 20.9 or newer and configure environment variables**:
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

Next.js 16 requires Node.js 20.9 or newer. Vercel supports Next.js directly; other platforms must provide a compatible Next.js server/runtime (this app uses a server route and is not a static export).

Before building, configure `NEXT_PUBLIC_SITE_URL` to the canonical production origin and set only verified contact/social values in the hosting dashboard. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the business number in international format using digits only. These public variables are embedded at build time, so update them before triggering a deployment. Never commit `.env.local` or provider credentials.

Run the deployment checks and production build:
```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm start
```

**Enquiry delivery:** Contact and booking forms prepare a formatted message and open WhatsApp. The visitor must review it and tap Send; the website does not send or confirm delivery automatically. Verify the configured WhatsApp number before deployment.

## Content Integrity Policy

Only genuine, permission-verified client feedback is ever published (`src/data/testimonials.ts`). No fabricated reviews, ratings, experience claims, awards, or guaranteed outcomes appear anywhere on the site.
