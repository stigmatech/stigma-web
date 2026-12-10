"use client";

import { useMemo, useState } from "react";
import type { BlogPostSummary } from "@/sanity/lib/queries";

interface BlogIndexClientProps {
  posts: BlogPostSummary[];
  lang?: "fr" | "en";
}

const FILTER_OPTIONS_FR = [
  { key: "all", label: "Tous" },
  { key: "cro", label: "Performance TI" },
  { key: "seo", label: "Visibilité IA & Données" },
  { key: "strategy", label: "Gouvernance & Loi 25" },
  { key: "web design", label: "Infrastructure Cloud" },
  { key: "webflow", label: "Agents IA & Automatisation" },
] as const;

const FILTER_OPTIONS_EN = [
  { key: "all", label: "All" },
  { key: "cro", label: "IT Performance" },
  { key: "seo", label: "AI Visibility & Data" },
  { key: "strategy", label: "Governance & Law 25" },
  { key: "web design", label: "Cloud Infrastructure" },
  { key: "webflow", label: "AI Agents & Automation" },
] as const;

function formatDateByLang(isoDate: string, lang: "fr" | "en"): string {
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

export default function BlogIndexClient({
  posts,
  lang = "fr",
}: BlogIndexClientProps) {
  const isEn = lang === "en";
  const filterOptions = isEn ? FILTER_OPTIONS_EN : FILTER_OPTIONS_FR;
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const featuredPost = useMemo(
    () => posts.find((p) => p.featured) || posts[0] || null,
    [posts]
  );

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return posts;
    return posts.filter((p) => p.filterKey === activeFilter);
  }, [posts, activeFilter]);

  return (
    <>
      {featuredPost && (
        <section className="featured">
          <div className="container">
            <h2 className="featured__label">
              {isEn ? "Featured article" : "Article à la une"}
            </h2>
            <article className="featured__card">
              <a
                className={`featured__img-link${
                  featuredPost.applyBlueDither ? " stigma-blue-dither" : ""
                }`}
                href={featuredPost.href}
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  className="featured__img"
                  src={featuredPost.coverUrl}
                  alt=""
                  width={1600}
                  height={1067}
                  fetchPriority="high"
                />
              </a>
              <div className="featured__body">
                <div className="featured__meta">
                  <span
                    className="featured__chip"
                    data-tag={featuredPost.filterKey}
                  >
                    {featuredPost.categoryTitle}
                  </span>
                  <span className="featured__date">
                    {formatDateByLang(featuredPost.publishedAt, lang)}
                    {featuredPost.readTime ? ` · ${featuredPost.readTime}` : ""}
                  </span>
                </div>
                <h3 className="featured__title">
                  <a className="featured__title-link" href={featuredPost.href}>
                    {featuredPost.title}
                  </a>
                </h3>
                <p className="featured__desc">{featuredPost.excerpt}</p>
                <div className="featured__cta">
                  <a
                    className="btn-bubble-arrow btn-bubble-arrow--blue"
                    href={featuredPost.href}
                  >
                    <div className="btn-bubble-arrow__arrow" aria-hidden="true">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="100%"
                        className="btn-bubble-arrow__arrow-svg"
                      >
                        <polyline
                          points="18 8 18 18 8 18"
                          fill="none"
                          stroke="currentColor"
                          strokeMiterlimit={10}
                          strokeWidth="1.5"
                        />
                        <line
                          x1="18"
                          y1="18"
                          x2="5"
                          y2="5"
                          fill="none"
                          stroke="currentColor"
                          strokeMiterlimit={10}
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                    <div className="btn-bubble-arrow__content">
                      <span className="btn-bubble-arrow__content-text">
                        {isEn ? "Read article" : "Lire l’article"}
                      </span>
                    </div>
                    <div
                      className="btn-bubble-arrow__arrow is--duplicate"
                      aria-hidden="true"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="100%"
                        className="btn-bubble-arrow__arrow-svg"
                      >
                        <polyline
                          points="18 8 18 18 8 18"
                          fill="none"
                          stroke="currentColor"
                          strokeMiterlimit={10}
                          strokeWidth="1.5"
                        />
                        <line
                          x1="18"
                          y1="18"
                          x2="5"
                          y2="5"
                          fill="none"
                          stroke="currentColor"
                          strokeMiterlimit={10}
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="section recent">
        <div className="container">
          <div className="recent__head">
            <h2 className="recent__title">
              {isEn ? "Latest publications" : "Dernières publications"}
            </h2>
            <div
              className="recent__filters"
              role="group"
              aria-label={
                isEn ? "Filter articles by topic" : "Filtrer les articles par thématique"
              }
            >
              {filterOptions.map((opt) => {
                const count =
                  opt.key === "all"
                    ? posts.length
                    : posts.filter((p) => p.filterKey === opt.key).length;
                const isActive = activeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    className="filter-btn"
                    data-filter-status={isActive ? "active" : "inactive"}
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(opt.key)}
                  >
                    {opt.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <p className="recent__empty">
              {isEn
                ? "No articles published in this category yet."
                : "Aucun article publié dans cette catégorie pour le moment."}
            </p>
          ) : (
            <ul className="recent__grid">
              {filteredPosts.map((post) => (
                <li key={post._id} className="filter-list__item">
                  <a className="post-card" href={post.href}>
                    <div
                      className={`post-card__media${
                        post.applyBlueDither ? " stigma-blue-dither" : ""
                      }`}
                    >
                      <img
                        className="post-card__img"
                        src={post.coverUrl}
                        alt={post.coverAlt}
                        width={1600}
                        height={1067}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="post-card__meta">
                      <span
                        className="post-card__tag"
                        data-tag={post.filterKey}
                      >
                        {post.categoryTitle}
                      </span>
                      <span className="post-card__date">
                        {formatDateByLang(post.publishedAt, lang)}
                      </span>
                    </div>
                    <h3 className="post-card__title">{post.title}</h3>
                    <p className="post-card__desc">{post.excerpt}</p>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
