import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Resources, Guides & Interactive Tools | Stigma Technologies",
  description:
    "Free tools and guides for Quebec and Canadian SMBs: 3-minute Law 25 Diagnostic, FDE AI ROI Calculator, and Scale AI / ESSOR grant guides.",
  alternates: {
    canonical: "https://stigmatech.ca/en/resources",
    languages: {
      "fr-CA": "https://stigmatech.ca/ressources",
      "en-CA": "https://stigmatech.ca/en/resources",
    },
  },
  openGraph: {
    title: "Resources & Guides | Stigma Technologies",
    description:
      "Self-serve IT, Law 25, and AI ROI tools built for Quebec business leaders.",
    url: "https://stigmatech.ca/en/resources",
    locale: "en_CA",
    type: "website",
  },
};

export default function ResourcesEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/resources.css" />
      <HeaderEn activePath="/en/resources" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Resources &amp; Interactive Tools</span>
            <h1 className="svc-hero__title">
              Practical tools to <span>measure and act</span>.
            </h1>
            <p className="svc-hero__sub">
              Evaluate your Quebec Law 25 posture, calculate your 30-day AI
              automation ROI, and explore our latest technical guides.
            </p>
          </div>
        </section>

        <section className="evo">
          <div className="container">
            <div className="evo__head">
              <span className="label">Free Self-Serve Suite</span>
              <h2>Interactive tools &amp; playbooks</h2>
            </div>
            <div className="evo__grid">
              <article className="evo__card">
                <span className="evo__num">TOOL 01</span>
                <h3>Quebec Law 25 Diagnostic (3 min)</h3>
                <p>
                  16-point assessment across Governance, Consent, IT Security, and
                  Incidents/PIA with an instant 100-point radar score.
                </p>
                <p style={{ marginTop: "1rem" }}>
                  <a href="/en/law-25-diagnostic" style={{ fontWeight: 700, color: "#0004f6" }}>
                    Launch diagnostic →
                  </a>
                </p>
              </article>

              <article className="evo__card">
                <span className="evo__num">TOOL 02</span>
                <h3>Embedded AI (FDE) ROI Calculator</h3>
                <p>
                  Estimate hours and annual payroll capacity unlocked within 30
                  days across Finance, Procurement, CRM, and Compliance.
                </p>
                <p style={{ marginTop: "1rem" }}>
                  <a href="/en/services/fde#calculateur-roi-fde" style={{ fontWeight: 700, color: "#0004f6" }}>
                    Open ROI calculator →
                  </a>
                </p>
              </article>

              <article className="evo__card">
                <span className="evo__num">PLAYBOOKS</span>
                <h3>Scale AI &amp; ESSOR Funding Guides</h3>
                <p>
                  Learn how Quebec SMBs finance 50% to 85% of supply-chain AI
                  and digital modernization projects.
                </p>
                <p style={{ marginTop: "1rem" }}>
                  <a href="/en/services/scale-ai-essor-grants" style={{ fontWeight: 700, color: "#0004f6" }}>
                    Explore grant advisory →
                  </a>
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <FooterEn />
    </>
  );
}
