import type { BlogPost } from '@/types/blog';

export const BLOG_POSTS_PER_PAGE = 6;

export function getBlogListingPosts(posts: BlogPost[]): BlogPost[] {
  return posts
    .filter((post) => !post.featured)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}
