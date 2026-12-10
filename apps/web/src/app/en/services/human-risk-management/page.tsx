import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Human Risk Management (HRM) | Stigma Technologies",
  description:
    "Reduce employee cyber risk by 85% with continuous phishing simulations, dark web credential monitoring, personalized micro-training, and Law 25 policy tracking.",
  alternates: {
    canonical: "https://stigmatech.ca/en/services/human-risk-management",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/human-risk-management",
      "en-CA": "https://stigmatech.ca/en/services/human-risk-management",
    },
  },
  openGraph: {
    title: "Human Risk Management (HRM) | Stigma Technologies",
    description:
      "Turn your employees from your #1 breach vector into your strongest line of defense.",
    url: "https://stigmatech.ca/en/services/human-risk-management",
    locale: "en_CA",
    type: "website",
  },
};

export default function HumanRiskManagementEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Cybersecurity &amp; Law 25 · Human Layer</span>
            <h1 className="svc-hero__title">
              Human Risk Management: <span>measurable behavior change</span>.
            </h1>
            <p className="svc-hero__sub">
              Over 80% of breaches involve human error or stolen credentials.
              Our automated HRM platform combines realistic phishing
              simulations, dark web alerts, and 3-minute Law 25 micro-training
              with zero manual admin burden.
            </p>
            <div className="svc-hero__cta">
              <a className="btn btn--white" href="/en/schedule">
                <span className="btn__label">Request an HRM demo</span>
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
              <span className="label">Beyond Annual Checkboxes</span>
              <h2>Real-time Human Risk Scoring for every department</h2>
            </div>
            <div className="page-brief__copy">
              <p>
                Once-a-year PowerPoint training is forgotten within days. Stigma
                continuously calculates a dynamic Human Risk Score per employee
                and department, automatically assigning short, targeted lessons
                only when someone clicks a simulation or appears in a dark web
                breach.
              </p>
              <p>
                Everything is logged for Quebec Law 25 due diligence and cyber
                insurance renewals.
              </p>
            </div>
          </div>
        </section>

        <section className="evo">
          <div className="container">
            <div className="evo__head">
              <span className="label">4 Automated Pillars</span>
              <h2>How Stigma reduces human cyber risk</h2>
            </div>
            <div className="evo__grid">
              <article className="evo__card">
                <span className="evo__num">01</span>
                <h3>Adaptive Phishing Simulations</h3>
                <p>
                  Localized Quebec &amp; Canadian scenarios (Interac, Microsoft
                  365, CRA, Revenu Québec) tailored to each role.
                </p>
              </article>
              <article className="evo__card">
                <span className="evo__num">02</span>
                <h3>3-Minute Micro-Training</h3>
                <p>
                  Engaging French &amp; English modules covering Law 25,
                  deepfakes, password hygiene, and invoice fraud.
                </p>
              </article>
              <article className="evo__card">
                <span className="evo__num">03</span>
                <h3>Dark Web &amp; Policy Attestation</h3>
                <p>
                  Instant leaked credential alerts plus digital sign-off
                  tracking for your IT &amp; AI acceptable-use policies.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Ready to measure your team's Human Risk Score?"
        closerCopy="Book a 30-minute walkthrough or start with our free Law 25 diagnostic."
        closerCtaLabel="Free Law 25 Diagnostic"
        closerCtaHref="/en/law-25-diagnostic"
      />
    </>
  );
}
