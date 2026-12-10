import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Our Method | Stigma Technologies — 30-Day MIP Execution",
  description:
    "Discover Stigma Technologies' 3-phase Managed Intelligence methodology: 5-day audit, 30-day stabilization & AI deployment, and 24/7 continuous governance.",
  alternates: {
    canonical: "https://stigmatech.ca/en/method",
    languages: {
      "fr-CA": "https://stigmatech.ca/methode",
      "en-CA": "https://stigmatech.ca/en/method",
    },
  },
  openGraph: {
    title: "Our Method | Stigma Technologies",
    description:
      "Clear priorities, measurable deliverables, and monthly executive scorecards.",
    url: "https://stigmatech.ca/en/method",
    locale: "en_CA",
    type: "website",
  },
};

export default function MethodEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/method" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Our Methodology · MIP Framework</span>
            <h1 className="svc-hero__title">
              A structured path from <span>IT chaos to AI velocity</span>.
            </h1>
            <p className="svc-hero__sub">
              Every onboarding follows a disciplined 90-day cadence: stabilize
              infrastructure and Law 25 security first, then deploy high-ROI AI
              workflows with clear monthly KPIs.
            </p>
          </div>
        </section>

        <section className="evo">
          <div className="container">
            <div className="evo__head">
              <span className="label">Three Execution Phases</span>
              <h2>Predictable, documented, and SLA-backed</h2>
            </div>
            <div className="evo__grid">
              <article className="evo__card">
                <span className="evo__num">01 · Days 1–10</span>
                <h3>360° Audit &amp; Quick Wins</h3>
                <p>
                  Full inventory of M365, endpoints, backups, and Law 25 gaps.
                  Immediate enforcement of MFA, BitLocker, and SentinelOne EDR.
                </p>
              </article>
              <article className="evo__card">
                <span className="evo__num">02 · Days 11–30</span>
                <h3>Stabilization &amp; First AI Agent</h3>
                <p>
                  Immutable Canadian Veeam backups deployed, helpdesk telemetry
                  live, and first FDE AI workflow shipped to production.
                </p>
              </article>
              <article className="evo__card">
                <span className="evo__num">03 · Ongoing</span>
                <h3>Monthly Executive Governance</h3>
                <p>
                  Quarterly vCIO reviews, monthly uptime &amp; security
                  scorecards, continuous HRM phishing drills, and Scale AI
                  grant tracking.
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
