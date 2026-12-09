import { client } from "./client";
import { FALLBACK_BLOG_POSTS } from "./fallbackPosts";
import {
  POSTS_QUERY,
  POST_BY_SLUG_QUERY,
  RELATED_POSTS_QUERY,
  type BlogPostDetail,
  type BlogPostSummary,
} from "./queries";

const DEFAULT_COVER = "/assets/img/covers/b2b-landing-page-test-brief.jpg";

export function formatFrenchDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("fr-CA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export async function getAllBlogPosts(): Promise<{
  posts: BlogPostSummary[];
  source: "sanity" | "fallback";
}> {
  if (client) {
    try {
      const sanityPosts = await client.fetch<
        Array<Omit<BlogPostSummary, "href" | "source">>
      >(POSTS_QUERY, {}, { next: { revalidate: 60 } });

      if (Array.isArray(sanityPosts) && sanityPosts.length > 0) {
        return {
          posts: sanityPosts.map((p) => ({
            ...p,
            href: `/blog/${p.slug}`,
            coverUrl: p.coverUrl || DEFAULT_COVER,
            coverAlt: p.coverAlt || p.title,
            source: "sanity" as const,
          })),
          source: "sanity",
        };
      }
    } catch (error) {
      console.error("[Sanity] Erreur lors du chargement des articles :", error);
    }
  }

  return {
    posts: FALLBACK_BLOG_POSTS,
    source: "fallback",
  };
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostDetail | null> {
  if (client) {
    try {
      const post = await client.fetch<
        Omit<BlogPostDetail, "href" | "source"> | null
      >(POST_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60 } });

      if (post) {
        return {
          ...post,
          href: `/blog/${post.slug}`,
          coverUrl: post.coverUrl || DEFAULT_COVER,
          coverAlt: post.coverAlt || post.title,
          source: "sanity",
        };
      }
    } catch (error) {
      console.error(`[Sanity] Erreur chargement article "${slug}" :`, error);
    }
  }

  const fallback = FALLBACK_BLOG_POSTS.find((p) => p.slug === slug);
  if (!fallback) return null;

  return {
    ...fallback,
    authorName: "Équipe Stigma Technologies",
    authorRole: "Experts MIP · Cybersécurité & IA",
  };
}

export async function getRelatedBlogPosts(
  slug: string
): Promise<BlogPostSummary[]> {
  if (client) {
    try {
      const related = await client.fetch<
        Array<Omit<BlogPostSummary, "href" | "source">>
      >(RELATED_POSTS_QUERY, { slug }, { next: { revalidate: 60 } });

      if (Array.isArray(related) && related.length > 0) {
        return related.map((p) => ({
          ...p,
          href: `/blog/${p.slug}`,
          coverUrl: p.coverUrl || DEFAULT_COVER,
          coverAlt: p.coverAlt || p.title,
          source: "sanity" as const,
        }));
      }
    } catch {
      // Fallback below
    }
  }

  return FALLBACK_BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);
}
