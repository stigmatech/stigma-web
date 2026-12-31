import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
} from "@/sanity/lib/fetchCaseStudies";

export const revalidate = 60;

export async function generateStaticParams() {
  const studies = await getAllCaseStudies("en");
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug, "en");
  if (!study) {
    return {
      title: "Case study not found | Stigma Technologies",
    };
  }

  return {
    title: `${study.title} | Stigma Technologies`,
    description: study.summary,
    alternates: {
      canonical: `https://stigmatech.ca/en/case-studies/${study.slug}`,
      languages: {
        "fr-CA": `https://stigmatech.ca/etudes-de-cas/${study.slug}`,
        "en-CA": `https://stigmatech.ca/en/case-studies/${study.slug}`,
      },
    },
    openGraph: {
      title: `${study.title} | Stigma Technologies`,
      description: study.summary,
      url: `https://stigmatech.ca/en/case-studies/${study.slug}`,
      locale: "en_CA",
      type: "article",
      images: study.coverUrl ? [{ url: study.coverUrl }] : undefined,
    },
  };
}

export default async function CaseStudyEnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = await getAllCaseStudies("en");
  const idx = all.findIndex((item) => item.slug === slug);
  const cs = idx !== -1 ? all[idx]! : await getCaseStudyBySlug(slug, "en");
  if (!cs) notFound();

  const prev =
    idx !== -1 && all.length > 1
      ? all[(idx - 1 + all.length) % all.length]
      : undefined;
  const next =
    idx !== -1 && all.length > 1 ? all[(idx + 1) % all.length] : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: cs.title,
        description: cs.summary,
        inLanguage: "en-CA",
        url: `https://stigmatech.ca/en/case-studies/${cs.slug}`,
        image: cs.coverUrl,
        publisher: {
          "@type": "Organization",
          name: "Stigma Technologies",
          url: "https://stigmatech.ca",
        },
      },
      {
        "@type": "BreadcrumbList",
        inLanguage: "en-CA",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://stigmatech.ca/en" },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://stigmatech.ca/en/case-studies" },
          { "@type": "ListItem", position: 3, name: cs.title, item: `https://stigmatech.ca/en/case-studies/${cs.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeaderEn activePath="/en/case-studies" />

      <main id="main">
        <section className="cs-hero">
          <div className="container cs-hero__grid">
            <div className="cs-hero__lead">
              <span className="label">Case Study · {cs.industry}</span>
              <span className="cs-hero__client">{cs.clientName}</span>
              <h1 className="cs-hero__title">{cs.title}</h1>
              <aside className="side-card">
                <div className="side-card__top">
                  <h2 className="side-card__heading">Our Role</h2>
                  <span
                    className="icon-chip icon-chip--muted"
                    style={{ width: "44px", height: "44px" }}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                </div>
                <p className="side-card__text">{cs.summary}</p>
              </aside>
            </div>
            <figure className="cs-hero__media">
              <img
                className="case-visual"
                src={cs.coverUrl}
                alt={cs.title}
                width={1440}
                height={1008}
                loading="eager"
                decoding="async"
              />
              <figcaption>
                {cs.clientName} · {cs.industry}.
                <span className="cs-credit">
                  Deployed by Stigma Technologies (Montreal, QC).
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {cs.challenge && (
          <section className="challenge">
            <div className="container challenge__grid">
              <div>
                <span className="label">The Challenge</span>
                <h2 className="challenge__title">
                  Initial context &amp; operational stakes.
                </h2>
              </div>
              <div className="challenge__text">
                {cs.challenge.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </section>
        )}

        {cs.solution && (
          <section className="solution section">
            <div className="container solution__grid">
              <div className="solution__lead">
                <span className="label">The Solution</span>
                <h2 className="solution__title">
                  The Stigma approach delivered.
                </h2>
              </div>
              <div className="solution__cards">
                <article className="sol-card">
                  <div className="sol-card__top">
                    <h3 className="sol-card__heading">
                      MIP Architecture &amp; Execution
                    </h3>
                    <span
                      className="icon-chip icon-chip--muted"
                      style={{ width: "44px", height: "44px" }}
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    </span>
                  </div>
                  {cs.solution.split("\n\n").map((para, i) => (
                    <p key={i} className="sol-card__text">
                      {para}
                    </p>
                  ))}
                </article>
                {cs.phases && cs.phases.length > 0 && (
                  <article className="sol-card">
                    <div className="sol-card__top">
                      <h3 className="sol-card__heading">90-Day Execution Roadmap</h3>
                      <span
                        className="icon-chip icon-chip--muted"
                        style={{ width: "44px", height: "44px" }}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: "14px", marginTop: "8px" }}>
                      {cs.phases.map((phase) => (
                        <div
                          key={phase.period}
                          style={{
                            padding: "14px 16px",
                            borderRadius: "10px",
                            background: "#f7f8fc",
                            borderLeft: "3px solid var(--blue)",
                          }}
                        >
                          <div
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              textTransform: "uppercase",
                              letterSpacing: "0.04em",
                              color: "var(--blue)",
                              marginBottom: "4px",
                            }}
                          >
                            {phase.period}
                          </div>
                          <div
                            style={{
                              fontWeight: 600,
                              color: "#201d1d",
                              marginBottom: "4px",
                            }}
                          >
                            {phase.title}
                          </div>
                          <p
                            style={{
                              margin: 0,
                              fontSize: "0.92rem",
                              lineHeight: 1.55,
                              color: "#4a4c5e",
                            }}
                          >
                            {phase.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                )}
                {cs.deliverables && cs.deliverables.length > 0 && (
                  <article className="sol-card">
                    <div className="sol-card__top">
                      <h3 className="sol-card__heading">Key Controls &amp; Deliverables</h3>
                      <span
                        className="icon-chip icon-chip--muted"
                        style={{ width: "44px", height: "44px" }}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 11l3 3L22 4" />
                          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                        </svg>
                      </span>
                    </div>
                    <ul
                      style={{
                        listStyle: "none",
                        margin: "8px 0 0",
                        padding: 0,
                        display: "grid",
                        gap: "8px",
                        fontSize: "0.94rem",
                        lineHeight: 1.5,
                        color: "#373745",
                      }}
                    >
                      {cs.deliverables.map((item) => (
                        <li
                          key={item}
                          style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}
                        >
                          <span style={{ color: "var(--blue)", fontWeight: 700 }}>✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                )}
                {cs.quote && (
                  <article className="sol-card">
                    <div className="sol-card__top">
                      <h3 className="sol-card__heading">Client Testimonial</h3>
                      <span
                        className="icon-chip icon-chip--muted"
                        style={{ width: "44px", height: "44px" }}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                      </span>
                    </div>
                    <p className="sol-card__text">
                      &ldquo;{cs.quote}&rdquo;
                      {cs.quoteAuthor ? ` — ${cs.quoteAuthor}` : ""}
                    </p>
                  </article>
                )}
              </div>
            </div>
          </section>
        )}

        <section className="outcome">
          <div className="container">
            <div className="outcome__head">
              <span className="label label--on-dark">The Results</span>
              <h2 className="outcome__title">Measured impact in production.</h2>
            </div>
            <div className="outcome__grid">
              {cs.metrics.map((m, i) => (
                <article key={i} className="out-card">
                  <div className="out-card__top">
                    <h3 className="out-card__heading">{m.value}</h3>
                    <span
                      className="icon-chip icon-chip--muted"
                      style={{ width: "44px", height: "44px" }}
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20 20H4V4" />
                        <path d="M4 16.5L12 9L15 12L19.5 7.5" />
                      </svg>
                    </span>
                  </div>
                  <p className="out-card__text">{m.label}</p>
                </article>
              ))}
              {cs.results && (
                <article className="out-card">
                  <div className="out-card__top">
                    <h3 className="out-card__heading">Operational Summary</h3>
                    <span
                      className="icon-chip icon-chip--muted"
                      style={{ width: "44px", height: "44px" }}
                      aria-hidden="true"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                  </div>
                  {cs.results.split("\n\n").map((para, i) => (
                    <p key={i} className="out-card__text">
                      {para}
                    </p>
                  ))}
                </article>
              )}
            </div>
          </div>
        </section>

        {all.length > 1 && prev && next && (
          <nav className="case-pager" aria-label="Case study navigation">
            <div className="container case-pager__inner">
              <a
                className="case-pager__link case-pager__link--prev"
                href={`/en/case-studies/${prev.slug}`}
              >
                <span className="case-pager__eyebrow">
                  ← Previous case study
                </span>
                <span className="case-pager__title">{prev.title}</span>
              </a>
              <a
                className="case-pager__link case-pager__link--next"
                href={`/en/case-studies/${next.slug}`}
              >
                <span className="case-pager__eyebrow">Next case study →</span>
                <span className="case-pager__title">{next.title}</span>
              </a>
            </div>
          </nav>
        )}
      </main>

      <FooterEn />
    </>
  );
}
