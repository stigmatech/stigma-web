import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { EN_INDUSTRIES } from "@/lib/en-services-data";
import { FR_TO_EN_EXACT } from "@/lib/i18n-routes";

export function generateStaticParams() {
  return Object.keys(EN_INDUSTRIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = EN_INDUSTRIES[slug];
  if (!industry) return {};

  const frPath =
    Object.entries(FR_TO_EN_EXACT).find(
      ([, en]) => en === `/en/industries/${slug}`
    )?.[0] ?? `/secteurs/${slug}`;

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: {
      canonical: `https://stigmatech.ca/en/industries/${slug}`,
      languages: {
        "fr-CA": `https://stigmatech.ca${frPath}`,
        "en-CA": `https://stigmatech.ca/en/industries/${slug}`,
      },
    },
    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
      url: `https://stigmatech.ca/en/industries/${slug}`,
      locale: "en_CA",
      type: "website",
    },
  };
}

export default async function IndustryEnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = EN_INDUSTRIES[slug];
  if (!industry) notFound();

  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">{industry.eyebrow}</span>
            <h1 className="svc-hero__title">
              {industry.titlePrefix}
              <span>{industry.titleAccent}</span>.
            </h1>
            <p className="svc-hero__sub">{industry.subtitle}</p>
            <div className="svc-hero__cta">
              <a className="btn btn--white" href={industry.ctaHref}>
                <span className="btn__label">{industry.ctaLabel}</span>
                <span className="btn__arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" /><path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="page-brief">
          <div className="container page-brief__grid">
            <div>
              <span className="label">{industry.briefEyebrow}</span>
              <h2>{industry.briefHeading}</h2>
            </div>
            <div className="page-brief__copy">
              {industry.briefParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="evo">
          <div className="container">
            <div className="evo__head">
              <span className="label">Tailored Architecture</span>
              <h2>How we support your industry</h2>
            </div>
            <div className="evo__grid">
              {industry.pillars.map((pillar) => (
                <article key={pillar.num} className="evo__card">
                  <span className="evo__num">{pillar.num}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq">
          <div className="container faq__grid">
            <div>
              <span className="label">Sector Benchmarks &amp; FAQ</span>
              <h2>Observed outcomes</h2>
              <div className="page-brief__stats" style={{ marginTop: "1.5rem" }}>
                {industry.metrics.map((m, i) => (
                  <div key={i} style={{ marginBottom: "1rem" }}>
                    <strong style={{ fontSize: "1.75rem", display: "block", color: "#0004f6" }}>
                      {m.value}
                    </strong>
                    <span style={{ color: "#475569" }}>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="faq__list">
              {industry.faqs.map((item, i) => (
                <details key={i} className="faq__item" open={i === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FooterEn />
    </>
  );
}
