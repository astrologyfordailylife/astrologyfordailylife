# Acharya Sonu Sharma Ji — International Vedic Astrology Website

A production-ready Next.js (App Router, TypeScript strict mode, Tailwind CSS v4) web application for **Acharya Sonu Sharma Ji | Vedic Astrologer & Online Consultation**, designed with a custom **Sacred Teal, Alabaster Silk & Burnished Copper** editorial palette.

## Architecture Overview

- **Framework**: Next.js 15 App Router with Server Components by default
- **Language**: Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling**: Tailwind CSS v4 with custom design tokens in `src/styles/globals.css`
- **Typography**: `Cormorant Garamond` (display serif) + `Plus Jakarta Sans` (body sans) via `next/font/google`
- **SEO & Structured Data**: Next.js Metadata API (`buildPageMetadata`), dynamic `sitemap.ts`, `robots.ts`, canonical URLs, and JSON-LD (`WebSite`, `Organization`, `Person`, `Service`, `FAQPage`, `BlogPosting`, `BreadcrumbList`)

## Routes Included

- `/` — Homepage (13 structured sections)
- `/about-acharya-sonu-sharma-ji/` — Astrologer profile & consultation philosophy
- `/services/` & `/services/[slug]/` — 11 dedicated SEO service landing pages
- `/locations/` — International & India consultation hub
- `/astrologer-in-[location]/` — 6 country pages (`india`, `canada`, `australia`, `uk`, `usa`, `new-zealand`) and 10 India city/state pages (`mumbai`, `delhi-ncr`, `gurugram`, `chandigarh`, `chennai`, `bangalore`, `hyderabad`, `madhya-pradesh`, `gujarat`, `chhattisgarh`)
- `/blog/` & `/blog/[slug]/` — Interactive blog listing (category filter, search, pagination) + full article pages with Table of Contents
- `/contact/` — Contact page with client + server validation (`/api/contact/`)
- `/book-consultation/` — 5-step appointment enquiry workflow (`/api/booking/`)
- `/privacy-policy/`, `/terms-and-conditions/`, `/disclaimer/`, and custom `not-found.tsx`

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

Deploy directly to Vercel, Netlify, or any Node.js hosting platform supporting Next.js 15 App Router. Ensure all `NEXT_PUBLIC_*` environment variables are configured in your hosting dashboard before building.

