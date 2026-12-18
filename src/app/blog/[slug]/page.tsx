import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { FaqAccordion } from '@/components/ui/FaqAccordion';
import {
  BLOG_POSTS,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '@/data/blog';
import { POST_EXPANSIONS } from '@/data/blog-post-expansions';
import { getRelatedServices } from '@/data/services';
import { buildPageMetadata } from '@/lib/metadata';
import {
  createBlogPostingSchema,
  createBreadcrumbSchema,
  createFaqSchema,
} from '@/lib/schema';
import { blogUrl, serviceUrl } from '@/lib/urls';
import { formatDate } from '@/lib/utils';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: blogUrl(post.slug),
    ogType: 'article',
    ogImage: post.coverImage,
    ogImageAlt: post.coverAlt,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    author: post.author,
    section: post.category,
    keywords: [
      post.category,
      post.title.toLowerCase(),
      'Vedic astrology',
      'Astro Naveen Sharma',
      'Kundli guidance',
      'Jyotish Shastra',
      'online astrology consultation',
    ],
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const path = blogUrl(post.slug);
  const relatedServices = getRelatedServices(post.relatedServiceSlugs);
  const relatedPosts = getRelatedBlogPosts(post.relatedPostSlugs);
  const extraSections = POST_EXPANSIONS[post.slug] ?? [];
  const allSections = [...post.sections, ...extraSections];

  return (
    <>
      <JsonLd
        data={[
          createBlogPostingSchema({
            title: post.title,
            description: post.excerpt,
            path,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            author: post.author,
            image: post.coverImage,
            imageAlt: post.coverAlt,
            section: post.category,
          }),
          createBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
            { name: post.title, path },
          ]),
          createFaqSchema(post.faqs, path),
        ]}
      />

      <article className="bg-alabaster py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog/' },
              { label: post.category },
            ]}
          />

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            {post.category}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-teal-deep sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-sage sm:text-lg">
            {post.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-sage sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-copper" aria-hidden="true" />
              <span>{post.author}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-copper" aria-hidden="true" />
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
            </span>
            {post.updatedAt && post.updatedAt !== post.publishedAt && (
              <span className="inline-flex items-center gap-1.5">
                <span>Updated</span>
                <time dateTime={post.updatedAt}>
                  {formatDate(post.updatedAt)}
                </time>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-copper" aria-hidden="true" />
              <span>{post.readingTime}</span>
            </span>
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-border-warm bg-oat">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-contain"
            />
          </div>

          {/* Table of Contents */}
          {allSections.length > 1 && (
            <nav
              aria-label="Table of contents"
              className="mt-8 rounded-2xl border border-border-warm bg-white p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                In This Article
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {allSections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-teal-deep underline-offset-4 hover:text-copper hover:underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Body Sections */}
          <div className="mt-10 space-y-10 rounded-3xl border border-border-warm bg-white p-6 sm:p-10">
            {allSections.map((section) => (
              <section key={section.id} id={section.id}>
                <h2 className="font-display text-2xl font-semibold text-teal-deep sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-sage">
                  {(section.paragraphs ?? []).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {'bulletPoints' in section &&
                  section.bulletPoints &&
                  section.bulletPoints.length > 0 && (
                  <ul className="mt-4 space-y-2.5 border-l-2 border-copper/50 pl-5 text-sm leading-relaxed text-ink sm:text-base">
                    {section.bulletPoints.map((bp, idx) => (
                      <li key={idx}>{bp}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Consultation CTA inside article */}
            <div className="rounded-2xl bg-teal-deep p-6 text-alabaster sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-alabaster">
                Discuss Your Horoscope Privately
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-alabaster/80">
                Have questions about how these principles apply to your own
                Janam Kundli? Request a confidential online consultation with
                Astro Naveen Sharma at Astrology For Daily Life.
              </p>
              <div className="mt-5">
                <Link
                  href="/book-consultation/"
                  className="primary-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <span>Book a Private Consultation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <section
            id="page-faqs"
            className="mt-12 rounded-3xl border border-border-warm bg-white p-6 sm:p-10"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                Topic FAQs
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-teal-deep sm:text-3xl">
                Questions about {post.title}
              </h2>
            </div>
            <div className="mt-6">
              <FaqAccordion faqs={post.faqs} />
            </div>
          </section>

          {/* Related Services & Articles */}
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {relatedServices.length > 0 && (
              <div className="rounded-2xl border border-border-warm bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-teal-deep">
                  Related Consultation Services
                </h2>
                <div className="mt-4 space-y-2.5">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={serviceUrl(service.slug)}
                      className="flex items-center justify-between rounded-xl border border-border-warm bg-alabaster px-4 py-3 text-sm font-medium text-teal-deep hover:border-copper hover:text-copper"
                    >
                      <span>{service.shortTitle}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {relatedPosts.length > 0 && (
              <div className="rounded-2xl border border-border-warm bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-teal-deep">
                  Related Articles
                </h2>
                <div className="mt-4 space-y-2.5">
                  {relatedPosts.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={blogUrl(rel.slug)}
                      className="flex items-center justify-between rounded-xl border border-border-warm bg-alabaster px-4 py-3 text-sm font-medium text-teal-deep hover:border-copper hover:text-copper"
                    >
                      <span>{rel.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </>
  );
}

