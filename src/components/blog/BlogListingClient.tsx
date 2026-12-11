'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { BlogCategory, BlogPost } from '@/types/blog';
import { blogUrl } from '@/lib/urls';
import { formatDate } from '@/lib/utils';

interface BlogListingClientProps {
  posts: BlogPost[];
}

const POSTS_PER_PAGE = 6;

const listingPosts = (posts: BlogPost[]) =>
  posts.filter((post) => !post.featured);

export function BlogListingClient({ posts }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogCategory>(
    'All',
  );
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  // Support deep links like /blog/?q=marriage (the SearchAction target).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q') ?? '';
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, []);

  // Keep the input in sync and update the URL (so /blog/?q=... is shareable).
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
    const params = new URLSearchParams(window.location.search);
    const trimmed = value.trim();
    if (trimmed) {
      params.set('q', trimmed);
    } else {
      params.delete('q');
    }
    const search = params.toString();
    window.history.replaceState(null, '', search ? `/blog/?${search}` : '/blog/');
  };

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(listingPosts(posts).map((post) => post.category)),
    );
    return ['All', ...unique] as const;
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return listingPosts(posts).filter((post) => {
      const matchesCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE,
  );

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="editorial-shadow flex flex-col gap-4 rounded-2xl border border-border-warm bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setPage(1);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-teal-deep text-alabaster'
                    : 'border border-border-warm bg-alabaster text-slate-sage hover:border-copper hover:text-copper'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-sage"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              handleQueryChange(e.target.value);
            }}
            placeholder="Search articles..."
            aria-label="Search astrology articles"
            className="w-full rounded-full border border-border-warm bg-alabaster py-2 pl-10 pr-4 text-sm text-ink placeholder:text-slate-sage/70 focus:border-copper focus:outline-none"
          />
        </div>
      </div>

      {/* Results */}
      {paginated.length === 0 ? (
        <div className="rounded-2xl border border-border-warm bg-white p-10 text-center">
          <p className="font-display text-2xl font-semibold text-teal-deep">
            No matching articles found
          </p>
          <p className="mt-2 text-sm text-slate-sage">
            Try clearing your search or selecting &ldquo;All&rdquo; categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <article
              key={post.slug}
              className="editorial-card-hover flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-white"
            >
              <Link
                href={blogUrl(post.slug)}
                className="relative aspect-[16/9] overflow-hidden bg-oat"
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-sage">
                    <span className="font-semibold text-copper">
                      {post.category}
                    </span>
                    <span aria-hidden="true">&bull;</span>
                    <time dateTime={post.publishedAt}>
                      {formatDate(post.publishedAt)}
                    </time>
                    <span aria-hidden="true">&bull;</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-teal-deep">
                    <Link
                      href={blogUrl(post.slug)}
                      className="hover:text-copper transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-sage">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-border-warm">
                  <Link
                    href={blogUrl(post.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-deep hover:text-copper"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="flex items-center justify-center gap-2 pt-4"
        >
          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setPage(pageNum)}
                aria-current={safePage === pageNum ? 'page' : undefined}
                className={`h-10 w-10 rounded-full text-sm font-semibold transition-colors ${
                  safePage === pageNum
                    ? 'bg-teal-deep text-alabaster'
                    : 'border border-border-warm bg-white text-teal-deep hover:border-copper'
                }`}
              >
                {pageNum}
              </button>
            ),
          )}
        </nav>
      )}
    </div>
  );
}

