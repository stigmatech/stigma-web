"use client";

import { useMemo, useState } from "react";
import type { CaseStudyItem } from "@/sanity/lib/fetchCaseStudies";

type FilterKey = "all" | "cyber" | "cloud-ia";

function getCategory(cs: CaseStudyItem): "cyber" | "cloud-ia" {
  const hay = `${cs.title} ${cs.industry} ${cs.summary}`.toLowerCase();
  if (/loi 25|law 25|cyber|zero-trust|soc|hameçonnage|phishing|sécurité|security|dark web/.test(hay)) {
    return "cyber";
  }
  return "cloud-ia";
}

export default function CaseStudiesGridClient({
  studies,
  lang = "fr",
}: {
  studies: CaseStudyItem[];
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const baseHref = isEn ? "/en/case-studies" : "/etudes-de-cas";
  const [filter, setFilter] = useState<FilterKey>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return studies;
    return studies.filter((cs) => getCategory(cs) === filter);
  }, [studies, filter]);

  return (
    <section
      className="work section"
      aria-label={isEn ? "Client case studies" : "Études de cas clients"}
      data-case-gallery
    >
      <div className="container">
        <div className="work__toolbar">
          <div
            className="work__filters"
            role="group"
            aria-label={isEn ? "Filter by domain" : "Filtrer par domaine"}
            data-case-filters
          >
            <button
              type="button"
              aria-pressed={filter === "all"}
              aria-controls="case-grid"
              onClick={() => setFilter("all")}
            >
              {isEn ? "All case studies" : "Toutes les réalisations"}
            </button>
            <button
              type="button"
              aria-pressed={filter === "cyber"}
              aria-controls="case-grid"
              onClick={() => setFilter("cyber")}
            >
              {isEn ? "Cybersecurity & Law 25" : "Cybersécurité & Loi 25"}
            </button>
            <button
              type="button"
              aria-pressed={filter === "cloud-ia"}
              aria-controls="case-grid"
              onClick={() => setFilter("cloud-ia")}
            >
              {isEn ? "Managed IT, Cloud & AI" : "TI gérés, Cloud & IA"}
            </button>
          </div>
          <p className="work__count" aria-live="polite" aria-atomic="true">
            {filtered.length}{" "}
            {isEn
              ? `project${filtered.length > 1 ? "s" : ""}`
              : `projet${filtered.length > 1 ? "s" : ""}`}
          </p>
        </div>

        <div className="work__grid" id="case-grid">
          {filtered.map((cs, idx) => (
            <article key={cs._id} className="work-card">
              <a
                className="work-card__visual"
                href={`${baseHref}/${cs.slug}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  className="case-visual"
                  src={cs.coverUrl}
                  alt={cs.title}
                  width={1440}
                  height={1008}
                  loading={idx < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </a>
              <div className="work-card__body">
                <div className="work-card__identity">
                  <p className="work-card__client">{cs.clientName}</p>
                  <span className="work-card__industry">{cs.industry}</span>
                </div>
                <h2>
                  <a href={`${baseHref}/${cs.slug}`}>{cs.title}</a>
                </h2>
                <p className="work-card__summary">{cs.summary}</p>
                {cs.metrics.length > 0 && (
                  <dl className="work-card__stats">
                    {cs.metrics.slice(0, 3).map((m, i) => (
                      <div key={i}>
                        <dt>{m.label}</dt>
                        <dd>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="work-card__bottom">
                  <ul
                    className="work-card__tags"
                    aria-label={isEn ? "Industry" : "Secteur"}
                  >
                    <li>{cs.industry}</li>
                    <li>{isEn ? "MIP Model" : "Modèle MIP"}</li>
                  </ul>
                  <a className="work-card__cta" href={`${baseHref}/${cs.slug}`}>
                    <span>
                      {isEn ? "View case study" : "Voir l’étude de cas"}
                    </span>
                    <span className="work-card__cta-arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
