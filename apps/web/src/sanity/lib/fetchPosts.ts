import { client } from "./client";
import { FALLBACK_BLOG_POSTS } from "./fallbackPosts";
import { FALLBACK_BLOG_POSTS_EN, getFallbackEnDetail } from "./fallbackPostsEn";
import {
  POSTS_QUERY,
  POST_BY_SLUG_QUERY,
  RELATED_POSTS_QUERY,
  type BlogPostDetail,
  type BlogPostSummary,
} from "./queries";

const DEFAULT_COVER = "/assets/img/covers/b2b-landing-page-test-brief.jpg";

export function formatFrenchDate(isoDate: string): string {
  return formatDateByLang(isoDate, "fr");
}

export function formatDateByLang(
  isoDate: string,
  lang: "fr" | "en" = "fr"
): string {
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-CA" : "fr-CA", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

function prefixBlogHref(slug: string, lang: "fr" | "en"): string {
  return lang === "en" ? `/en/blog/${slug}` : `/blog/${slug}`;
}

export async function getAllBlogPosts(
  lang: "fr" | "en" = "fr"
): Promise<{
  posts: BlogPostSummary[];
  source: "sanity" | "fallback";
}> {
  if (client) {
    try {
      const sanityPosts = await client.fetch<
        Array<Omit<BlogPostSummary, "href" | "source">>
      >(POSTS_QUERY, { lang }, { next: { revalidate: 60 } });

      if (Array.isArray(sanityPosts) && sanityPosts.length > 0) {
        return {
          posts: sanityPosts.map((p) => ({
            ...p,
            href: prefixBlogHref(p.slug, lang),
            coverUrl: p.coverUrl || DEFAULT_COVER,
            coverAlt: p.coverAlt || p.title,
            source: "sanity" as const,
          })),
          source: "sanity",
        };
      }
    } catch (error) {
      console.error("[Sanity] Error loading blog posts:", error);
    }
  }

  return {
    posts: lang === "en" ? FALLBACK_BLOG_POSTS_EN : FALLBACK_BLOG_POSTS,
    source: "fallback",
  };
}

export async function getBlogPostBySlug(
  slug: string,
  lang: "fr" | "en" = "fr"
): Promise<BlogPostDetail | null> {
  if (client) {
    try {
      const post = await client.fetch<
        Omit<BlogPostDetail, "href" | "source"> | null
      >(POST_BY_SLUG_QUERY, { slug }, { next: { revalidate: 60 } });

      if (post) {
        return {
          ...post,
          href: prefixBlogHref(post.slug, lang),
          coverUrl: post.coverUrl || DEFAULT_COVER,
          coverAlt: post.coverAlt || post.title,
          source: "sanity",
        };
      }
    } catch (error) {
      console.error(`[Sanity] Error loading post "${slug}":`, error);
    }
  }

  if (lang === "en") {
    return getFallbackEnDetail(slug);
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
  slug: string,
  lang: "fr" | "en" = "fr"
): Promise<BlogPostSummary[]> {
  if (client) {
    try {
      const related = await client.fetch<
        Array<Omit<BlogPostSummary, "href" | "source">>
      >(RELATED_POSTS_QUERY, { slug, lang }, { next: { revalidate: 60 } });

      if (Array.isArray(related) && related.length > 0) {
        return related.map((p) => ({
          ...p,
          href: prefixBlogHref(p.slug, lang),
          coverUrl: p.coverUrl || DEFAULT_COVER,
          coverAlt: p.coverAlt || p.title,
          source: "sanity" as const,
        }));
      }
    } catch {
      // Fallback below
    }
  }

  const list = lang === "en" ? FALLBACK_BLOG_POSTS_EN : FALLBACK_BLOG_POSTS;
  return list.filter((p) => p.slug !== slug).slice(0, 3);
}
