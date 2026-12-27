import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Our Method | Stigma Technologies",
  description:
    "Discover how Stigma Technologies runs your IT day to day: infrastructure assessment, proactive 24/7 monitoring, Law 25 compliance, AI agents and transparent monthly governance.",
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
      "Discover how Stigma Technologies runs your IT day to day: infrastructure assessment, proactive 24/7 monitoring, Law 25 compliance, AI agents and transparent monthly governance.",
    url: "https://stigmatech.ca/en/method",
    locale: "en_CA",
    type: "website",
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

const loopArrow = (
  <span className="loop__arrow" aria-hidden="true">
    <svg width="26" height="26" viewBox="0 0 18 18" fill="none">
      <path
        d="M2 9h13M10 3.5 15.5 9 10 14.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
    </svg>
  </span>
);

export default function MethodEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"name\": \"Our Method — Managed Intelligence Provider (MIP)\", \"url\": \"https://stigmatech.ca/en/method\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Method\", \"item\": \"https://stigmatech.ca/en/method\"}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/how-we-work.css" />

      <HeaderEn activePath="/en/method" />

      <main id="main">
        <section className="hw-hero">
          <div className="hero__grain" aria-hidden="true"></div>
          <div className="container hw-hero__inner">
            <span className="label">Our Method</span>
            <h1 className="hw-hero__title">
              Assessment, Security,<br />
              <span>Automation &amp; Governance</span>
            </h1>
            <p className="hw-hero__sub">
              A clear, structured support plan for your infrastructure, your cybersecurity and your adoption of
              artificial intelligence. Every month, you follow the actions delivered, the results measured and the
              priorities ahead.
            </p>
            <a className="btn btn--blue" href="/en/contact">
              <span className="btn__label">Schedule a technology assessment</span>
              {arrow}
            </a>
          </div>
        </section>

        <section className="section loop">
          <div className="container">
            <div className="loop__head">
              <span className="label">The MIP Operating Loop</span>
              <h2 className="loop__heading">
                Three key steps,<br />run continuously
              </h2>
              <p className="loop__intro">
                Upgrading your IT is only the first step. Our MIP loop monitors, protects and optimizes your systems
                continuously, with concrete deliverables your leadership can validate every month.
              </p>
            </div>
            <div className="loop__row">
              <article className="loop-card">
                <div className="loop-card__top">
                  <span className="loop-card__chip" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.8"></rect>
                      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.8"></rect>
                      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.8"></rect>
                      <path d="M17.25 13.5v7.5M21 17.25h-7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                    </svg>
                  </span>
                  <span className="loop-card__n">01</span>
                </div>
                <h3 className="loop-card__name">Stabilize &amp; Protect</h3>
                <p className="loop-card__title">Stigma Sentinel eliminates technical debt</p>
                <p className="loop-card__text">
                  We audit your fleet, deploy SentinelOne EDR/XDR protection, isolate security gaps and automate
                  immutable backups. Your employees work on healthy, fast workstations.
                </p>
              </article>

              {loopArrow}

              <article className="loop-card">
                <div className="loop-card__top">
                  <span className="loop-card__chip" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M3.5 20.5h17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                      <path d="M6.5 20.5v-5M11 20.5V9M15.5 20.5v-8M20 20.5V4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                    </svg>
                  </span>
                  <span className="loop-card__n">02</span>
                </div>
                <h3 className="loop-card__name">Automate &amp; Assist</h3>
                <p className="loop-card__title">Stigma Assist &amp; AI Agents for your operations</p>
                <p className="loop-card__text">
                  Instant helpdesk support for your teams and custom AI agents deployed in your business processes. In
                  parallel, we build your Scale AI and ESSOR grant applications (up to 85% funding).
                </p>
              </article>

              {loopArrow}

              <article className="loop-card">
                <div className="loop-card__top">
                  <span className="loop-card__chip" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M6 2.5h7.5L19 8v13.5H6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"></path>
                      <path d="M13.5 2.5V8H19" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"></path>
                      <path d="M9 12.5h6M9 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                    </svg>
                  </span>
                  <span className="loop-card__n">03</span>
                </div>
                <h3 className="loop-card__name">Govern &amp; Measure</h3>
                <p className="loop-card__title">A clear, jargon-free monthly report</p>
                <p className="loop-card__text">
                  Every month, you receive a standardized dashboard: Law 25 compliance status, threats neutralized,
                  server uptime and the recommended action plan for the following month.
                </p>
              </article>
            </div>

            <p className="loop__return">
              <span aria-hidden="true" className="loop__return-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20 12a8 8 0 1 1-2.6-5.9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"></path>
                  <path d="M20 3.5V7h-3.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
              A continuous loop: this month&apos;s results guide next month&apos;s optimizations.
            </p>

            <div className="numbers">
              <h3 className="numbers__title">What this means in concrete numbers</h3>
              <div className="numbers__grid">
                <div className="stat">
                  <span className="stat__value">99.9%</span>
                  <span className="stat__label">Guaranteed availability on managed infrastructure</span>
                </div>
                <div className="stat">
                  <span className="stat__value">&lt; 15 min</span>
                  <span className="stat__label">Average response time for helpdesk support</span>
                </div>
                <div className="stat">
                  <span className="stat__value">Up to 85%</span>
                  <span className="stat__label">Funding secured through Scale AI and ESSOR grants</span>
                </div>
                <div className="stat">
                  <span className="stat__value">100%</span>
                  <span className="stat__label">Compliance with Quebec Law 25 requirements</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section proc">
          <div className="container">
            <div className="proc__head">
              <span className="label">Governance &amp; Compliance</span>
              <h2 className="proc__heading">
                Security and legal rigor<br />suited to enterprise requirements
              </h2>
              <p className="proc__intro">
                We arrive with all the structure needed to reassure your legal, finance and security departments from
                the very first contact.
              </p>
            </div>
            <div className="proc__grid">
              <article className="proc-card">
                <h3>Zero-Trust security posture</h3>
                <p>
                  Principle of least privilege, secure secrets manager and strict access isolation. Nothing is
                  deployed to production without prior validation and testing.
                </p>
              </article>
              <article className="proc-card">
                <h3>Law 25 Compliance &amp; Data Sovereignty</h3>
                <p>
                  Data hosted in Canada (Azure Canada), the mandatory privacy incident register and policies governing
                  the use of AI by your teams.
                </p>
              </article>
              <article className="proc-card">
                <h3>Service Contracts &amp; Clear Commitments</h3>
                <p>
                  Transparent Master Services Agreement (MSA) and Statement of Work (SOW), with quantified service
                  level agreement (SLA) commitments that are met.
                </p>
              </article>
              <article className="proc-card">
                <h3>Government Grant Support</h3>
                <p>
                  Our team handles the writing and filing of your applications with Scale AI, Investissement Québec
                  (ESSOR) and CDAP to maximize your tax credits and grants.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section shape">
          <div className="container">
            <div className="shape__grid">
              <div className="shape__left">
                <span className="label">Your First 30 Days</span>
                <h2 className="shape__heading">
                  How your onboarding<br />with Stigma unfolds
                </h2>
              </div>
              <ul className="shape__list">
                <li>
                  <h3>Week 1: Audit &amp; Mapping</h3>
                  <p>
                    Complete inventory of your workstations, servers, Microsoft 365 licenses and data flows to
                    establish the baseline of your IT and cybersecurity maturity.
                  </p>
                </li>
                <li>
                  <h3>Week 2: Stigma Sentinel Deployment</h3>
                  <p>
                    Installation of our proactive probes and SentinelOne protection across all your endpoints to
                    immediately stop active threats.
                  </p>
                </li>
                <li>
                  <h3>Week 3: Backups &amp; Law 25 Register</h3>
                  <p>
                    Verification of the integrity of your immutable backups and setup of the personal information
                    register required by Quebec legislation.
                  </p>
                </li>
                <li>
                  <h3>Week 4: First Strategic Review</h3>
                  <p>
                    Presentation of your first monthly governance report and alignment on priority projects (Scale AI
                    grants, AI agents, cloud optimization).
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Talk to our certified experts in Montreal. We will assess your technology maturity and guide you toward the most advantageous solutions and grants."
        closerCtaLabel="Book a meeting"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
