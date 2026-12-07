import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlogListingClient } from '@/components/blog/BlogListingClient';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_POSTS } from '@/data/blog';
import { buildPageMetadata } from '@/lib/metadata';
import { createBreadcrumbSchema } from '@/lib/schema';
import { blogUrl } from '@/lib/urls';
import { formatDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: 'Vedic Astrology Blog & Articles | Acharya Sonu Sharma Ji',
  description:
    'Read thoughtful articles on Vedic astrology, Kundli matching, relationship compatibility, marriage timing, and online consultations for India and NRIs.',
  path: '/blog/',
});

export default function BlogPage() {
  const featured = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];

  return (
    <>
      <JsonLd
        data={createBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog/' },
        ])}
      />

      <section className="border-b border-border-warm bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Jyotish Journal
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-teal-deep sm:text-5xl">
            Vedic Astrology Insights &amp; Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-sage sm:text-lg">
            Clear, educational articles on Kundli reading, marriage
            compatibility, career timing, and online consultations.
          </p>

          {/* Featured Article */}
          {featured && (
            <article className="mt-10 grid overflow-hidden rounded-3xl border border-border-warm bg-white editorial-shadow lg:grid-cols-12">
              <Link
                href={blogUrl(featured.slug)}
                className="relative min-h-[260px] bg-oat lg:col-span-6"
              >
                <Image
                  src={featured.coverImage}
                  alt={featured.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                  Featured Article &bull; {featured.category}
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
                  <Link
                    href={blogUrl(featured.slug)}
                    className="hover:text-copper transition-colors"
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-4 text-xs text-slate-sage">
                  <span>
                    By {featured.author} &bull; {formatDate(featured.publishedAt)}
                  </span>
                  <Link
                    href={blogUrl(featured.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper hover:text-teal-deep"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="bg-oat/40 py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListingClient posts={BLOG_POSTS} />
        </div>
      </section>
    </>
  );
}

