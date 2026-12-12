import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { SiteHeader } from '@/components/header/SiteHeader';
import { SiteFooter } from '@/components/footer/SiteFooter';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import {
  createOrganizationSchema,
  createPersonSchema,
  createWebSiteSchema,
} from '@/lib/schema';
import { buildCanonicalUrl } from '@/lib/urls';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.fullTitle,
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.brandName,
  authors: [
    {
      name: SITE_CONFIG.astrologerName,
      url: buildCanonicalUrl('/about-astro-naveen-sharma/'),
    },
  ],
  creator: SITE_CONFIG.astrologerName,
  publisher: SITE_CONFIG.brandName,
  category: 'Astrology & Spiritual Guidance',
  verification: {
    google: 'wamSaNPgIsScM93bFGmGuwGqAJYf60xkbK99Z2u9cx0',
  },
  keywords: [
    'astrology for daily life',
    'astrology guidance',
    'Astro Naveen Sharma',
    'astrologer near me',
    'online astrologer in India',
    'NRI astrology consultation',
    'best astrologer in India',
    'online astrologer consultation',
    'love problem solution',
    'marriage problem solution',
    'husband wife problem solution',
    'online astrology consultation',
    'Vedic astrologer',
    'Kundli reading',
    'Kundli matching',
    'Janam Kundli',
    'Vedic astrology consultation',
  ],
  formatDetection: {
    telephone: true,
    address: false,
    email: false,
  },
  alternates: {
    canonical: buildCanonicalUrl('/'),
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: buildCanonicalUrl('/'),
    siteName: SITE_CONFIG.brandName,
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/images/vedic-astrologer-online-consultation.webp`,
        width: 1200,
        height: 630,
        alt: 'Vedic astrology consultation with Astro Naveen Sharma featuring a traditional Kundli birth chart and lit diya lamp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.description,
    images: [
      {
        url: `${SITE_CONFIG.siteUrl.replace(/\/+$/, '')}/images/vedic-astrologer-online-consultation.webp`,
        alt: 'Vedic astrology consultation with Astro Naveen Sharma featuring a traditional Kundli birth chart and lit diya lamp',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: '/images/vedic-om-symbol-logo.webp',
    shortcut: '/images/vedic-om-symbol-logo.webp',
    apple: '/images/vedic-om-symbol-logo.webp',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e2623',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-alabaster text-ink">
        <a
          href="#main-content"
          className="sr-only rounded-full bg-teal-deep px-5 py-3 text-sm font-semibold text-alabaster focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to main content
        </a>
        <JsonLd
          data={[
            createWebSiteSchema(),
            createOrganizationSchema(),
            createPersonSchema(),
          ]}
        />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
