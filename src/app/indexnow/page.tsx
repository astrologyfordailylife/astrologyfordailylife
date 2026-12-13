import type { Metadata } from 'next';
import { getIndexNowUrls } from '@/lib/indexnow';
import { buildPageMetadata } from '@/lib/metadata';
import { IndexNowConsole } from './IndexNowConsole';

export const metadata: Metadata = buildPageMetadata({
  title: 'IndexNow Submission | Astrology For Daily Life',
  description: 'Site operations console for submitting published sitemap URLs to IndexNow.',
  path: '/indexnow/',
  noIndex: true,
});

export default function IndexNowPage() {
  const sitemapUrlCount = getIndexNowUrls().length;

  return (
    <section className="dark-celestial-bg min-h-[calc(100vh-8rem)] py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-bronze">
            Site operations
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-alabaster sm:text-5xl">
            IndexNow console
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-alabaster/75 sm:text-base">
            Submit every published URL in the canonical sitemap to IndexNow from the site server.
          </p>
        </div>

        <div className="mt-7">
          <IndexNowConsole sitemapUrlCount={sitemapUrlCount} />
        </div>
      </div>
    </section>
  );
}
