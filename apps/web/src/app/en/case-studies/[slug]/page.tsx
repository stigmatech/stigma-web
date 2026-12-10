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
  if (!study) return {};

  return {
    title: `${study.title} | Stigma Technologies Case Study`,
    description: study.summary,
    alternates: {
      canonical: `https://stigmatech.ca/en/case-studies/${slug}`,
    },
    openGraph: {
      title: study.title,
      description: study.summary,
      url: `https://stigmatech.ca/en/case-studies/${slug}`,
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
  const study = await getCaseStudyBySlug(slug, "en");
  if (!study) notFound();

  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/case-studies" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">
              Case Study · {study.industry}
            </span>
            <h1 className="svc-hero__title">{study.title}</h1>
            <p className="svc-hero__sub">
              <strong>{study.clientName}</strong> — {study.summary}
            </p>
          </div>
        </section>

        <section className="page-brief">
          <div className="container">
            {study.coverUrl && (
              <div style={{ marginBottom: "2.5rem", borderRadius: "16px", overflow: "hidden" }}>
                <img
                  src={study.coverUrl}
                  alt={study.title}
                  width={1440}
                  height={1008}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            )}

            {study.metrics.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "1.25rem",
                  marginBottom: "2.5rem",
                }}
              >
                {study.metrics.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "1.25rem 1.5rem",
                      borderRadius: "12px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                    }}
                  >
                    <strong
                      style={{
                        display: "block",
                        fontSize: "1.75rem",
                        color: "#0004f6",
                      }}
                    >
                      {m.value}
                    </strong>
                    <span style={{ fontSize: "0.9rem", color: "#475569" }}>
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="evo__grid">
              {study.challenge && (
                <article className="evo__card">
                  <span className="evo__num">01</span>
                  <h3>The Challenge</h3>
                  <p>{study.challenge}</p>
                </article>
              )}
              {study.solution && (
                <article className="evo__card">
                  <span className="evo__num">02</span>
                  <h3>Stigma Solution</h3>
                  <p>{study.solution}</p>
                </article>
              )}
              {study.results && (
                <article className="evo__card">
                  <span className="evo__num">03</span>
                  <h3>Measured Results</h3>
                  <p>{study.results}</p>
                </article>
              )}
            </div>

            {study.quote && (
              <blockquote
                style={{
                  marginTop: "2.5rem",
                  padding: "2rem",
                  borderRadius: "16px",
                  background: "#0c1b2a",
                  color: "#ffffff",
                }}
              >
                <p style={{ fontSize: "1.2rem", lineHeight: 1.5, margin: 0 }}>
                  &ldquo;{study.quote}&rdquo;
                </p>
                {study.quoteAuthor && (
                  <footer
                    style={{
                      marginTop: "0.85rem",
                      fontSize: "0.92rem",
                      color: "#94a3b8",
                    }}
                  >
                    — {study.quoteAuthor}
                  </footer>
                )}
              </blockquote>
            )}

            <p style={{ marginTop: "2rem" }}>
              <a
                href="/en/case-studies"
                style={{ fontWeight: 700, color: "#0004f6" }}
              >
                ← Back to all case studies
              </a>
            </p>
          </div>
        </section>
      </main>

      <FooterEn />
    </>
  );
}
