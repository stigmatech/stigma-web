import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import {
  ArticleShareButtons,
  ArticleToc,
} from "@/app/blog/[slug]/ArticleShareAndTocClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import {
  formatDateByLang,
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/sanity/lib/fetchPosts";

export const revalidate = 60;

export async function generateStaticParams() {
  const { posts } = await getAllBlogPosts("en");
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, "en");
  if (!post) return {};

  return {
    title: post.seoTitle || `${post.title} | Stigma Technologies Blog`,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: `https://stigmatech.ca/en/blog/${slug}`,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: `https://stigmatech.ca/en/blog/${slug}`,
      locale: "en_CA",
      type: "article",
      images: post.coverUrl ? [{ url: post.coverUrl }] : undefined,
    },
  };
}

export default async function BlogPostEnPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug, "en");
  if (!post) notFound();

  const related = await getRelatedBlogPosts(slug, "en");
  const canonicalUrl = `https://stigmatech.ca/en/blog/${post.slug}`;

  const tocItems = [
    ...(post.keyTakeaways?.length
      ? [{ id: "key-takeaways", text: "Key Takeaways", depth: "h2" }]
      : []),
    { id: "overview", text: "Executive Overview", depth: "h2" },
    ...(post.faq?.length
      ? [{ id: "faq", text: "Frequently Asked Questions", depth: "h2" }]
      : []),
  ];

  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/blog.css" />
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
            <ArticleShareButtons
              url={canonicalUrl}
              title={post.title}
              lang="en"
            />
            {post.showToc !== false && (
              <ArticleToc items={tocItems} lang="en" />
            )}
          </aside>

          <article className="post__body">
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <section id="key-takeaways" className="post__takeaways">
                <h2>Key Takeaways</h2>
                <ul>
                  {post.keyTakeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            <section id="overview">
              <h2>Executive Overview</h2>
              {Array.isArray(post.body) && post.body.length > 0 ? (
                <PortableText value={post.body} />
              ) : (
                <>
                  <p>{post.excerpt}</p>
                  <p>
                    At Stigma Technologies, we help Quebec and Canadian
                    organizations move from fragmented IT tools to a unified
                    Managed Intelligence architecture combining 24/7 support,
                    Zero-Trust cybersecurity, Law 25 governance, and 30-day
                    applied AI workflows.
                  </p>
                </>
              )}
            </section>

            {post.faq && post.faq.length > 0 && (
              <section id="faq" style={{ marginTop: "2.5rem" }}>
                <h2>Frequently Asked Questions</h2>
                <div className="faq__list">
                  {post.faq.map((f, idx) => (
                    <details key={idx} className="faq__item" open={idx === 0}>
                      <summary>{f.question}</summary>
                      <p>{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <section className="post__cta" style={{ marginTop: "2.5rem" }}>
              <span className="label">
                {post.cta?.kicker || "Next Step"}
              </span>
              <h3>
                {post.cta?.title || "Book a 30-minute architecture & ROI review"}
              </h3>
              <p>
                {post.cta?.description ||
                  "Speak directly with a Stigma Technologies senior engineer in Montreal."}
              </p>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a
                  className="btn btn--blue"
                  href={post.cta?.primaryHref || "/en/schedule"}
                >
                  <span className="btn__label">
                    {post.cta?.primaryLabel || "Book 30 min"}
                  </span>
                </a>
                <a
                  className="btn btn--white"
                  href={post.cta?.secondaryHref || "/en/law-25-diagnostic"}
                >
                  <span className="btn__label">
                    {post.cta?.secondaryLabel || "Free Law 25 Diagnostic"}
                  </span>
                </a>
              </div>
            </section>
          </article>
        </div>

        {related.length > 0 && (
          <section className="section recent">
            <div className="container">
              <div className="recent__head">
                <h2 className="recent__title">Related articles</h2>
              </div>
              <ul className="recent__grid">
                {related.map((rel) => (
                  <li key={rel._id} className="filter-list__item">
                    <a className="post-card" href={rel.href}>
                      <div className="post-card__media">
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
                        <span className="post-card__tag">
                          {rel.categoryTitle}
                        </span>
                        <span className="post-card__date">
                          {formatDateByLang(rel.publishedAt, "en")}
                        </span>
                      </div>
                      <h3 className="post-card__title">{rel.title}</h3>
                      <p className="post-card__desc">{rel.excerpt}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <FooterEn />
    </>
  );
}
