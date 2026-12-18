import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BlogListingClient } from '@/components/blog/BlogListingClient';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import { JsonLd } from '@/components/seo/JsonLd';
import { BLOG_HUB_FAQS, BLOG_HUB_SECTIONS } from '@/data/blog-hub-content';
import { BLOG_POSTS } from '@/data/blog';
import { buildPageMetadata } from '@/lib/metadata';
import { BLOG_POSTS_PER_PAGE, getBlogListingPosts } from '@/lib/blog-listing';
import {
  createBlogItemListSchema,
  createBreadcrumbSchema,
  createFaqSchema,
  createWebPageSchema,
} from '@/lib/schema';
import { blogUrl, buildCanonicalUrl } from '@/lib/urls';
import { formatDate } from '@/lib/utils';

export const metadata = buildPageMetadata({
  title: 'Astrology Blog – Love, Marriage & Kundli Guides',
  description:
    'Read thoughtful articles on Vedic astrology, Kundli matching, relationship compatibility, marriage timing, and online consultations for India and NRIs.',
  path: '/blog/',
  keywords: [
    'vedic astrology blog',
    'kundli matching guide',
    'Ashtakoota Guna Milan explained',
    'marriage compatibility astrology',
    'marriage delay astrology',
    'love astrology articles',
    'Dashamsha D-10 career astrology',
    'NRI Vedic astrology guide',
  ],
  ogImage: '/blogs-images/Vedic Astrology Relationship Harmony.webp',
  ogImageAlt: 'Illustration for a guide to relationship compatibility through Vedic astrology',
});

export default function BlogPage() {
  const featured = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const visiblePosts = [
    ...(featured ? [featured] : []),
    ...getBlogListingPosts(BLOG_POSTS)
      .filter((post) => post.slug !== featured?.slug)
      .slice(0, BLOG_POSTS_PER_PAGE),
  ];

  return (
    <>
      <JsonLd
        data={[
          createWebPageSchema({
            type: 'Blog',
            title: 'Astrology Blog – Love, Marriage & Kundli Guides',
            description:
              'Read thoughtful articles on Vedic astrology, Kundli matching, relationship compatibility, marriage timing, and online consultations for India and NRIs.',
            path: '/blog/',
            image: '/blogs-images/Vedic Astrology Relationship Harmony.webp',
            about: 'Vedic Astrology Articles & Kundli Guides',
            mainEntity: { '@id': `${buildCanonicalUrl('/blog/')}#blog-list` },
          }),
          createBlogItemListSchema(visiblePosts),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
          ]),
          createFaqSchema(BLOG_HUB_FAQS, '/blog/'),
        ]}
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
                  className="object-contain"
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
          <Suspense
            fallback={
              <div className='editorial-shadow flex items-center justify-center rounded-2xl border border-border-warm bg-white p-10 text-center text-slate-sage'>
                Loading blog articles&hellip;
              </div>
            }
          >
            <BlogListingClient posts={BLOG_POSTS} />
          </Suspense>
        </div>
      </section>

      <section id="astrology-guide" className="border-t border-border-warm bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Start Here
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              A Plain-Language Guide to Vedic Astrology
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-sage sm:text-base">
              What the system is, how to follow a chart, what matching scores
              miss, and why predicted dates sometimes slip.
            </p>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
            {BLOG_HUB_SECTIONS.map((section) => (
              <article key={section.id} id={section.id} className="scroll-mt-28">
                <h3 className="font-display text-2xl font-semibold leading-snug text-teal-deep sm:text-[1.7rem]">
                  {section.heading}
                </h3>
                <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-slate-sage sm:text-[15px]">
                  {(section.paragraphs ?? []).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border-warm bg-alabaster py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Blog Questions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-teal-deep sm:text-4xl">
              About the Articles and the Method
            </h2>
          </div>
          <div id="page-faqs">
            <FaqAccordion faqs={BLOG_HUB_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}

