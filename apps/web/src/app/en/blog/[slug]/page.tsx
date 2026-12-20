import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "sanity";
import {
  ArticleShareButtons,
  ArticleToc,
} from "@/app/blog/[slug]/ArticleShareAndTocClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { urlFor } from "@/sanity/lib/client";
import {
  formatDateByLang,
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/sanity/lib/fetchPosts";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extractBlockText(block: unknown): string {
  if (!block || typeof block !== "object" || !("children" in block)) return "";
  const children = (block as { children?: unknown }).children;
  if (!Array.isArray(children)) return "";
  return children
    .map((child: unknown) =>
      typeof child === "object" && child !== null && "text" in child
        ? String((child as { text?: string }).text || "")
        : ""
    )
    .join("");
}

function extractToc(body?: PortableTextBlock[]) {
  if (!Array.isArray(body)) return [];
  return body
    .filter(
      (b) =>
        b._type === "block" && (b.style === "h2" || b.style === "h3")
    )
    .map((b) => {
      const text = extractBlockText(b).trim();
      return {
        id: slugifyHeading(text),
        text,
        depth: b.style === "h3" ? "3" : "2",
      };
    })
    .filter((item) => item.text.length > 0);
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children, value }) => {
      const id = slugifyHeading(extractBlockText(value));
      return <h2 id={id}>{children}</h2>;
    },
    h3: ({ children, value }) => {
      const id = slugifyHeading(extractBlockText(value));
      return <h3 id={id}>{children}</h3>;
    },
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  types: {
    image: ({ value }) => {
      const imageUrl = urlFor(value)?.width(1400).auto("format").url();
      if (!imageUrl) return null;
      return (
        <figure className="fig">
          <img
            src={imageUrl}
            alt={value?.alt || ""}
            loading="lazy"
            style={{ width: "100%", height: "auto", borderRadius: 10 }}
          />
          {value?.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
    callout: ({
      value,
    }: {
      value?: { tone?: string; title?: string; text?: string };
    }) => {
      if (!value?.title && !value?.text) return null;
      const tone =
        value.tone === "tip" || value.tone === "warning" ? value.tone : "info";
      return (
        <aside className={`post-callout post-callout--${tone}`}>
          {value.title && (
            <p className="post-callout__title">{value.title}</p>
          )}
          {value.text && <p className="post-callout__text">{value.text}</p>}
        </aside>
      );
    },
    dataTable: ({
      value,
    }: {
      value?: {
        caption?: string;
        headers?: string[];
        rows?: Array<{ _key?: string; cells?: string[] }>;
      };
    }) => {
      if (!Array.isArray(value?.headers) || value.headers.length === 0)
        return null;
      const rows = Array.isArray(value.rows) ? value.rows : [];
      return (
        <div className="post-table-wrap">
          <table className="post-table">
            {value.caption && <caption>{value.caption}</caption>}
            <thead>
              <tr>
                {value.headers.map((header, idx) => (
                  <th key={`${header}-${idx}`} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIdx) => (
                <tr key={row._key || `row-${rowIdx}`}>
                  {(row.cells || []).map((cell, cellIdx) => (
                    <td key={`cell-${rowIdx}-${cellIdx}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
    statHighlight: ({
      value,
    }: {
      value?: {
        items?: Array<{ _key?: string; value?: string; label?: string }>;
      };
    }) => {
      const items = Array.isArray(value?.items) ? value.items : [];
      if (items.length === 0) return null;
      return (
        <div className="post-stats">
          {items.map((item, idx) => (
            <div key={item._key || `stat-${idx}`} className="post-stats__card">
              <span className="post-stats__value">{item.value}</span>
              <span className="post-stats__label">{item.label}</span>
            </div>
          ))}
        </div>
      );
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
};

export async function generateStaticParams() {
  const { posts } = await getAllBlogPosts("en");
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, "en");
  if (!post) {
    return { title: "Article not found | Stigma Technologies" };
  }

  const canonical = `https://stigmatech.ca/en/blog/${post.slug}`;

  return {
    title: post.seoTitle || `${post.title} | Stigma Technologies`,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical,
      languages: {
        "fr-CA": `https://stigmatech.ca/blog/${post.slug}`,
        "en-CA": canonical,
      },
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: canonical,
      locale: "en_CA",
      type: "article",
      publishedTime: post.publishedAt,
      images: post.coverUrl ? [{ url: post.coverUrl }] : undefined,
    },
  };
}

export default async function BlogPostEnPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, "en");

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedBlogPosts(slug, "en");
  const showToc = post.showToc !== false;
  const toc = showToc ? extractToc(post.body) : [];
  const articleUrl = `https://stigmatech.ca/en/blog/${post.slug}`;

  const defaultQuickLinks = [
    ...(toc[0] ? [{ label: "Read the essentials", href: `#${toc[0].id}` }] : []),
    { label: "Schedule a consultation (30 min)", href: "/en/schedule" },
    { label: "Free Law 25 Diagnostic", href: "/en/law-25-diagnostic" },
  ];
  const quickLinks =
    Array.isArray(post.quickLinks) && post.quickLinks.length > 0
      ? post.quickLinks
      : defaultQuickLinks;

  const takeaways = Array.isArray(post.keyTakeaways)
    ? post.keyTakeaways.filter((item) => Boolean(item && item.trim()))
    : [];

  const faqItems = Array.isArray(post.faq)
    ? post.faq.filter((item) => item?.question && item?.answer)
    : [];

  const ctaConfig = {
    kicker: post.cta?.kicker || "Stigma Technologies Advisory · Montreal",
    title: post.cta?.title || "Ready to move from theory to execution?",
    description:
      post.cta?.description ||
      "Spend 30 minutes with a senior advisor in Montreal to assess your IT priorities, Law 25 compliance, or eligibility for AI grants (Scale AI, ESSOR).",
    primaryLabel: post.cta?.primaryLabel || "Book a meeting (30 min)",
    primaryHref: post.cta?.primaryHref || "/en/schedule",
    secondaryLabel:
      post.cta?.secondaryLabel ||
      "Explore the Free FDE Operational Audit →",
    secondaryHref: post.cta?.secondaryHref || "/en/services/fde",
  };

  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      image: post.coverUrl,
      author: {
        "@type": "Person",
        name: post.authorName || "Stigma Technologies Team",
        jobTitle: post.authorRole || "Managed Intelligence Provider",
      },
      publisher: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": articleUrl,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://stigmatech.ca/en",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://stigmatech.ca/en/blog",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: articleUrl,
        },
      ],
    },
  ];

  if (faqItems.length > 0) {
    jsonLdGraph.push({
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": jsonLdGraph,
  };

  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/blog.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeaderEn activePath="/en/blog" />

      <main id="main">
        <header className="posthead">
          <div className="container posthead__inner">
            <div className="posthead__text">
              <p className="posthead__kicker">
                <a className="posthead__crumb" href="/en/blog">
                  Blog
                </a>
                <span className="posthead__sep" aria-hidden="true">
                  /
                </span>
                <span className="label posthead__tag">
                  {post.categoryTitle}
                </span>
              </p>
              <h1 className="posthead__title">{post.title}</h1>
              <p className="posthead__summary">{post.excerpt}</p>
              <nav className="posthead__links" aria-label="Article shortcuts">
                {quickLinks.map((link, idx) => (
                  <a key={`${link.href}-${idx}`} href={link.href}>
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </nav>
            </div>
            <div
              className={
                post.applyBlueDither ? "stigma-blue-dither" : undefined
              }
              style={{ borderRadius: "var(--radius)" }}
            >
              <img
                className="posthead__cover"
                src={post.coverUrl}
                alt={post.coverAlt}
                width={1600}
                height={1067}
              />
            </div>
          </div>
        </header>

        <div className="container post">
          <aside className="post__rail">
            <div className="post__meta-row">
              <span className="post__meta-label">Published</span>
              <time dateTime={post.publishedAt}>
                {formatDateByLang(post.publishedAt, "en")}
              </time>
            </div>
            {post.readTime && (
              <div className="post__meta-row">
                <span className="post__meta-label">Reading time</span>
                <span>{post.readTime}</span>
              </div>
            )}
            <div className="post__meta-row post__meta-row--author">
              <span className="post__meta-label">Author</span>
              <div className="post__author">
                {post.authorImageUrl ? (
                  <img
                    className="post__author-img"
                    src={post.authorImageUrl}
                    alt={post.authorName || "Stigma Technologies"}
                    width={40}
                    height={40}
                    loading="lazy"
                  />
                ) : (
                  <img
                    className="post__author-img"
                    src="/assets/img/mark-white.svg"
                    alt="Stigma Technologies"
                    width={40}
                    height={40}
                    style={{ padding: "8px" }}
                  />
                )}
                <div className="post__author-text">
                  <span>{post.authorName || "Stigma Technologies Team"}</span>
                  <span className="post__author-role">
                    {post.authorRole || "Managed Intelligence Provider"}
                  </span>
                </div>
              </div>
            </div>

            <ArticleShareButtons
              url={articleUrl}
              title={post.title}
              lang="en"
            />
            <ArticleToc items={toc} lang="en" />
          </aside>

          <article className="post__body">
            {/* Collapsible table of contents on mobile */}
            {toc.length > 0 && (
              <details className="toc-panel">
                <summary>In this article</summary>
                <nav
                  className="toc-list"
                  aria-label="Mobile table of contents"
                >
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="toc-link"
                      data-toc-depth={item.depth}
                    >
                      <span>{item.text}</span>
                    </a>
                  ))}
                </nav>
              </details>
            )}

            <div className="prose">
              {takeaways.length > 0 && (
                <aside
                  className="post-takeaways"
                  aria-label="Key Takeaways"
                >
                  <span className="post-takeaways__label">Key Takeaways</span>
                  <ul className="post-takeaways__list">
                    {takeaways.map((point, idx) => (
                      <li key={`takeaway-${idx}`}>{point}</li>
                    ))}
                  </ul>
                </aside>
              )}

              {post.body && post.body.length > 0 ? (
                <PortableText
                  value={post.body}
                  components={portableTextComponents}
                />
              ) : (
                <p>{post.excerpt}</p>
              )}
            </div>

            {faqItems.length > 0 && (
              <section
                className="post-faq"
                aria-label="Frequently Asked Questions"
              >
                <span className="post-faq__label">
                  Frequently Asked Questions
                </span>
                <h2 className="post-faq__title">
                  Quick answers on this topic
                </h2>
                <div className="post-faq__list">
                  {faqItems.map((item, idx) => (
                    <details
                      key={`faq-${idx}`}
                      className="post-faq__item"
                      open={idx === 0}
                    >
                      <summary>{item.question}</summary>
                      <p className="post-faq__answer">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="post-cta">
              <span className="post-cta__kicker">{ctaConfig.kicker}</span>
              <h2>{ctaConfig.title}</h2>
              <p>{ctaConfig.description}</p>
              <div className="post-cta__actions">
                <a className="btn btn--blue" href={ctaConfig.primaryHref}>
                  <span className="btn__label">{ctaConfig.primaryLabel}</span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </a>
                {ctaConfig.secondaryLabel && ctaConfig.secondaryHref && (
                  <a
                    className="post-cta__secondary"
                    href={ctaConfig.secondaryHref}
                  >
                    {ctaConfig.secondaryLabel}
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>

        {relatedPosts.length > 0 && (
          <section className="section">
            <div className="container">
              <div className="related__head">
                <div>
                  <span className="label related__label">Continue reading</span>
                  <h2 className="related__title">Recommended articles</h2>
                </div>
                <a className="btn btn--ghost btn--sm" href="/en/blog">
                  <span className="btn__label">All articles</span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </a>
              </div>
              <div className="related__grid">
                {relatedPosts.map((rel) => (
                  <a key={rel._id} className="post-card" href={rel.href}>
                    <div
                      className={`post-card__media${
                        rel.applyBlueDither ? " stigma-blue-dither" : ""
                      }`}
                    >
                      <img
                        className="post-card__img"
                        src={rel.coverUrl}
                        alt={rel.coverAlt}
                        width={1600}
                        height={1067}
                        loading="lazy"
                      />
                    </div>
                    <div className="post-card__meta">
                      <span className="post-card__tag" data-tag={rel.filterKey}>
                        {rel.categoryTitle}
                      </span>
                      <span className="post-card__date">
                        {formatDateByLang(rel.publishedAt, "en")}
                      </span>
                    </div>
                    <h3 className="post-card__title">{rel.title}</h3>
                    <p className="post-card__desc">{rel.excerpt}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <FooterEn />
    </>
  );
}
