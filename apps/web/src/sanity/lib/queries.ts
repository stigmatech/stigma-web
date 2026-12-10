import { defineQuery } from "next-sanity";
import type { PortableTextBlock } from "sanity";

export interface BlogPostSummary {
  _id: string;
  title: string;
  slug: string;
  href: string;
  featured?: boolean;
  publishedAt: string;
  readTime?: string;
  excerpt: string;
  categoryTitle: string;
  filterKey: string;
  coverUrl: string;
  coverAlt: string;
  applyBlueDither?: boolean;
  source: "sanity" | "fallback";
}

export interface BlogQuickLink {
  label: string;
  href: string;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogCtaConfig {
  kicker?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface BlogPostDetail extends BlogPostSummary {
  authorName?: string;
  authorRole?: string;
  authorImageUrl?: string;
  showToc?: boolean;
  quickLinks?: BlogQuickLink[];
  keyTakeaways?: string[];
  body?: PortableTextBlock[];
  faq?: BlogFaqItem[];
  cta?: BlogCtaConfig;
  seoTitle?: string;
  seoDescription?: string;
}

export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && coalesce(language, "fr") == $lang] | order(featured desc, publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    featured,
    publishedAt,
    readTime,
    excerpt,
    "categoryTitle": coalesce(category->title, "Stratégie TI"),
    "filterKey": coalesce(category->filterKey, "webflow"),
    "coverUrl": mainImage.asset->url,
    "coverAlt": coalesce(mainImage.alt, title),
    "applyBlueDither": coalesce(mainImage.applyBlueDither, true)
  }
`);

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    featured,
    publishedAt,
    readTime,
    excerpt,
    "categoryTitle": coalesce(category->title, "Stratégie TI"),
    "filterKey": coalesce(category->filterKey, "webflow"),
    "coverUrl": mainImage.asset->url,
    "coverAlt": coalesce(mainImage.alt, title),
    "applyBlueDither": coalesce(mainImage.applyBlueDither, true),
    "authorName": author->name,
    "authorRole": author->role,
    "authorImageUrl": author->image.asset->url,
    "showToc": coalesce(showToc, true),
    quickLinks,
    keyTakeaways,
    body,
    faq,
    cta,
    seoTitle,
    seoDescription
  }
`);

export const RELATED_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && slug.current != $slug && coalesce(language, "fr") == $lang] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    readTime,
    excerpt,
    "categoryTitle": coalesce(category->title, "Stratégie TI"),
    "filterKey": coalesce(category->filterKey, "webflow"),
    "coverUrl": mainImage.asset->url,
    "coverAlt": coalesce(mainImage.alt, title),
    "applyBlueDither": coalesce(mainImage.applyBlueDither, true)
  }
`);
