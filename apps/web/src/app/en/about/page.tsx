import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "About Stigma Technologies | Managed Intelligence Provider (MIP)",
  description:
    "Stigma Technologies is a Managed Intelligence Provider (MIP) based in Montreal, serving SMBs across Quebec and Canada. Managed IT services, Law 25 cybersecurity and AI agents.",
  alternates: {
    canonical: "https://stigmatech.ca/en/about",
    languages: {
      "fr-CA": "https://stigmatech.ca/a-propos",
      "en-CA": "https://stigmatech.ca/en/about",
    },
  },
  openGraph: {
    title: "About Stigma Technologies | Managed Intelligence Provider (MIP)",
    description:
      "Stigma Technologies is a Managed Intelligence Provider (MIP) based in Montreal, serving SMBs across Quebec and Canada. Managed IT services, Law 25 cybersecurity and AI agents.",
    url: "https://stigmatech.ca/en/about",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
        width: 1200,
        height: 630,
        alt: "About Stigma Technologies — Managed Intelligence Provider (MIP)",
      },
    ],
  },
};

const arrow = (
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
);

export default function AboutEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"AboutPage\", \"name\": \"About Stigma Technologies\", \"url\": \"https://stigmatech.ca/en/about\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"About\", \"item\": \"https://stigmatech.ca/en/about\"}]}]}" }}
      />
      <HeaderEn activePath="/en/about" />

      <main id="main">
        <section className="about-hero">
          <div className="hero__art" aria-hidden="true">
            <canvas className="hero__canvas" data-glass="orbit"></canvas>
            <div className="hero__fade"></div>
            <div className="hero__grain"></div>
          </div>
          <div className="container about-hero__inner">
            <span className="label">About</span>
            <h1 className="about-hero__title">
              Your IT &amp; AI<br />
              <span>partner</span>
            </h1>
            <p className="about-hero__sub">
              Stigma Technologies is a Managed Intelligence Provider (MIP) based in Montreal, supporting SMBs and
              organizations across Quebec and Canada. We manage your infrastructure 24/7, ensure your Law 25
              compliance and deploy your AI agents, with a governance report every month.
            </p>
            <a className="btn btn--blue" href="/en/case-studies">
              <span className="btn__label">See our work</span>
              {arrow}
            </a>
          </div>
        </section>

        <section className="section creds">
          <div className="container creds__grid">
            <div className="creds__left">
              <span className="label">The System</span>
              <p className="creds__intro">
                Proactive managed IT, Zero-Trust cybersecurity and AI agent integration run on a single monthly plan,
                driven by one accountable team. Your requests arrive in a shared channel and are carried out under
                guaranteed SLAs.
              </p>
              <ul className="creds__list">
                <li>
                  <h3 className="creds__item-title">MIP Model &amp; Stigma Sentinel Suite</h3>
                  <p>
                    Our proprietary agentic stack detects and fixes anomalies before any outage:{" "}
                    <strong>Stigma Sentinel</strong> for predictive maintenance and <strong>Stigma Assist</strong>{" "}
                    for intelligent user support.
                  </p>
                </li>
                <li>
                  <h3 className="creds__item-title">Validated Security &amp; Law 25 Diligence</h3>
                  <p>
                    SentinelOne EDR/XDR protection, a privacy incident register and sovereign hosting in Canada. Your
                    auditors and insurers get compliant evidence on the first pass.
                  </p>
                </li>
                <li>
                  <h3 className="creds__item-title">Scale AI Grants &amp; Turnkey Contracts</h3>
                  <p>
                    Clear MSA/SOW agreements, purchase-order billing and complete preparation of your grant
                    applications (Scale AI, ESSOR, CDAP) to fund up to 85% of your projects.
                  </p>
                </li>
              </ul>
            </div>
            <div className="creds__right">
              <h2 className="creds__title">
                A team of experts,<br />one system
              </h2>
              <div className="creds__panel">
                <div className="about-dither about-dither--badge" data-dither="badge" aria-hidden="true">
                  <canvas></canvas>
                </div>
                <a
                  className="badge-link"
                  href="https://stigmatech.ca"
                  target="_blank"
                  rel="noopener"
                  aria-label="Stigma Technologies — Managed Intelligence Provider (MIP)"
                >
                  <img
                    className="badge"
                    src="/assets/img/badge-enterprise.svg"
                    alt="Stigma Technologies — Managed Intelligence Provider (MIP)"
                    width="225"
                    height="33"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-separates">
          <div className="about-dither about-dither--band" data-dither="band" aria-hidden="true">
            <canvas></canvas>
          </div>
          <div className="container">
            <h2 className="about-separates__title">
              What changes with a single<br />accountable IT partner
            </h2>
            <div className="about-separates__rows">
              <div className="about-separates__row">
                <span className="about-separates__num">01</span>
                <div>
                  <h3>Your projects move at the pace of your operations</h3>
                  <p>
                    Adding employees, an Azure migration or deploying AI agents: your requests are handled in a shared
                    channel with an agreed turnaround time, so your IT never slows down your sales.
                  </p>
                </div>
              </div>
              <div className="about-separates__row">
                <span className="about-separates__num">02</span>
                <div>
                  <h3>You talk directly to the engineers who build</h3>
                  <p>
                    The person who answers your ticket is the certified specialist who operates your infrastructure,
                    with the full context of your systems in mind. Nothing gets lost between support tiers.
                  </p>
                </div>
              </div>
              <div className="about-separates__row">
                <span className="about-separates__num">03</span>
                <div>
                  <h3>Your teams adopt AI with full autonomy</h3>
                  <p>
                    Every environment is designed as a secure, documented system: governed AI agents, Microsoft
                    Copilot training and immutable backups that durably protect your assets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section pillars">
          <div className="container">
            <div className="pillars__head">
              <span className="label">The Three Pillars</span>
              <h2 className="pillars__title">
                What every plan<br />is designed to deliver
              </h2>
            </div>
            <div className="pillars__grid">
              <article className="pillar">
                <div className="pillar__top">
                  <h3>Proactive 24/7 monitoring</h3>
                  <span className="icon-chip" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="10.5" cy="10.5" r="7" />
                      <path d="m20.5 20.5-4.9-4.9" />
                      <path d="M10.5 7.5v6M7.5 10.5h6" />
                    </svg>
                  </span>
                </div>
                <p>
                  Our SOC probes, SentinelOne and Stigma Sentinel neutralize vulnerabilities and intrusion attempts in
                  real time, ensuring 99.9% availability across all your workstations and servers.
                </p>
              </article>
              <article className="pillar">
                <div className="pillar__top">
                  <h3>Clear evidence every month</h3>
                  <span className="icon-chip" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                    </svg>
                  </span>
                </div>
                <p>
                  A consistent, jargon-free monthly report: patches deployed, threats blocked, Law 25 compliance status
                  and upcoming priorities. Ready to present as-is to your leadership.
                </p>
              </article>
              <article className="pillar">
                <div className="pillar__top">
                  <h3>An architecture built to last</h3>
                  <span className="icon-chip" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                      <path d="m3 12 9 5 9-5" />
                      <path d="m3 16 9 5 9-5" />
                    </svg>
                  </span>
                </div>
                <p>
                  Legacy bridging, sovereign cloud and scalable AI agents that grow with your business, your
                  acquisitions and your regulatory audits without rebuilding everything.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="quote">
          <div className="quote__scene" aria-hidden="true">
            <div className="about-dither about-dither--band" data-dither="band">
              <canvas></canvas>
            </div>
          </div>
          <div className="container quote__inner">
            <span className="label label--on-dark">Proof</span>
            <h2 className="quote__title">
              Every number on this site<br />is backed by real results
            </h2>
            <div className="quote__card">
              <p>
                Across our MIP modernization engagements in Quebec, monthly tracking shows an average availability of
                99.99%, a 60% reduction in recurring tickets and government funding of up to 85%.
              </p>
              <p className="quote__source">
                Operational reviews and Law 25 compliance audits, Stigma Technologies, 2026.
              </p>
              <a className="quote__link" href="/en/case-studies">
                Read our case studies
              </a>
            </div>
          </div>
        </section>

        <section className="section blogteaser">
          <div className="container">
            <h2 className="blogteaser__title">
              Intelligence for<br />local leaders
            </h2>
            <div className="blogteaser__grid">
              <article className="post-card">
                <div className="post-card__media">
                  <img
                    className="post-card__img"
                    src="/assets/img/covers/res-grille-cloud.jpg"
                    alt="Law 25 compliance guide for Quebec"
                    width="1440"
                    height="1008"
                    loading="lazy"
                  />
                </div>
                <div className="post-card__meta">
                  <span className="post-card__tag">Cybersecurity</span>
                  <span>November 2026</span>
                </div>
                <h3>Law 25 in Quebec: The Essential Checklist to Protect Your SMB</h3>
                <a className="post-card__link" href="/en/blog">
                  Read the article →
                </a>
              </article>
              <article className="post-card">
                <div className="post-card__media">
                  <img
                    className="post-card__img"
                    src="/assets/img/covers/res-subventions-scale-ai.jpg"
                    alt="Managed Intelligence Provider and enterprise AI"
                    width="1440"
                    height="1008"
                    loading="lazy"
                  />
                </div>
                <div className="post-card__meta">
                  <span className="post-card__tag">Artificial Intelligence</span>
                  <span>November 2026</span>
                </div>
                <h3>Why the MIP Model Is Replacing Traditional IT Services</h3>
                <a className="post-card__link" href="/en/blog">
                  Read the article →
                </a>
              </article>
              <article className="post-card">
                <div className="post-card__media">
                  <img
                    className="post-card__img"
                    src="/assets/img/covers/res-indice-cyber-ia.jpg"
                    alt="Funding technology projects with Scale AI and ESSOR"
                    width="1440"
                    height="1008"
                    loading="lazy"
                  />
                </div>
                <div className="post-card__meta">
                  <span className="post-card__tag">Grants</span>
                  <span>October 2026</span>
                </div>
                <h3>Scale AI &amp; ESSOR Programs: How to Fund Up to 85% of Your Transformation</h3>
                <a className="post-card__link" href="/en/blog">
                  Read the article →
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Talk to our certified experts in Montreal. We will assess your technology maturity and guide you toward the most advantageous solutions and grants."
        closerCtaLabel="Contact us"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
