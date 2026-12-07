import type { Metadata } from 'next';
import '@/styles/globals.css';
import { SiteHeader } from '@/components/header/SiteHeader';
import { SiteFooter } from '@/components/footer/SiteFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/data/site';
import {
  createOrganizationSchema,
  createPersonSchema,
  createWebSiteSchema,
} from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.fullTitle,
  description: SITE_CONFIG.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-alabaster text-ink">
        <JsonLd
          data={[
            createWebSiteSchema(),
            createOrganizationSchema(),
            createPersonSchema(),
          ]}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

