import type { Metadata } from "next";
import FdeRoiCalculator from "@/components/FdeRoiCalculator";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Embedded AI Engineering (FDE) & ROI Calculator | Stigma Technologies",
  description:
    "Deploy cost-effective AI automations in 30 days with a Forward-Deployed Engineer (FDE). Start with a free 5-day operational audit and estimate your annual ROI.",
  alternates: {
    canonical: "https://stigmatech.ca/en/services/fde",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/fde",
      "en-CA": "https://stigmatech.ca/en/services/fde",
    },
  },
  openGraph: {
    title: "Embedded AI Engineering (FDE) | Stigma Technologies",
    description:
      "Production AI workflows in 30 days without hiring a $180k/year internal AI team.",
    url: "https://stigmatech.ca/en/services/fde",
    locale: "en_CA",
    type: "website",
  },
};

export default function FdeEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">
              Managed Intelligence · Forward-Deployed Engineer
            </span>
            <h1 className="svc-hero__title">
              Embedded AI Engineering: <span>production workflows in 30 days</span>.
            </h1>
            <p className="svc-hero__sub">
              No theoretical slide decks. Our Forward-Deployed Engineers (FDE)
              embed with your operations team, start with a free 5-day audit,
              and ship measurable AI automations connected to your ERP and CRM.
            </p>
            <div className="svc-hero__cta">
              <a className="btn btn--white" href="#calculateur-roi-fde">
                <span className="btn__label">Calculate my AI ROI</span>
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
              <span className="label">The FDE Difference</span>
              <h2>Why pay $180k/year before proving ROI?</h2>
            </div>
            <div className="page-brief__copy">
              <p>
                Most SMBs struggle to adopt AI because traditional agencies sell
                strategy decks while full-time AI engineers cost $150k–$200k per
                year. Stigma&apos;s FDE model eliminates that barrier.
              </p>
              <p>
                We audit your repetitive workflows for free, deploy your first
                secure Canadian-hosted AI agent in 30 days, and help structure
                Scale AI or ESSOR grants to cover 50% to 85% of eligible costs.
              </p>
            </div>
          </div>
        </section>

        <FdeRoiCalculator lang="en" />
      </main>

      <FooterEn
        closerTitle="Ready to automate your highest-cost bottleneck?"
        closerCopy="Book a 30-minute call with a Stigma FDE engineer to scope your free 5-day operational audit."
        closerCtaLabel="Book FDE Discovery Call"
        closerCtaHref="/en/schedule"
      />
    </>
  );
}
