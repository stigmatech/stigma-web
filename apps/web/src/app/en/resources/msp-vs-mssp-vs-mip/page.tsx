import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title:
    "MSP vs MSSP vs MIP Comparison: which model fits your SMB? | Stigma Technologies",
  description:
    "Complete comparison table between classic MSP, MSSP, and Managed Intelligence Provider (MIP) across 8 key criteria: governed AI, Law 25 Zero-Trust security, costs, reporting, and code ownership.",
  alternates: {
    canonical: "https://stigmatech.ca/en/resources/msp-vs-mssp-vs-mip",
    languages: {
      "fr-CA": "https://stigmatech.ca/ressources/comparatif-msp-mssp-mip",
      "en-CA": "https://stigmatech.ca/en/resources/msp-vs-mssp-vs-mip",
    },
  },
  openGraph: {
    title: "MSP vs MSSP vs MIP Comparison | Stigma Technologies",
    description:
      "Objectively compare MSP, MSSP, and Managed Intelligence Provider (MIP) to choose the right IT, Law 25 security, and AI model for your Quebec SMB.",
    url: "https://stigmatech.ca/en/resources/msp-vs-mssp-vs-mip",
    locale: "en_CA",
    type: "article",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
        width: 1200,
        height: 630,
        alt: "MSP vs MSSP vs MIP Comparison — Stigma Technologies",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "MSP vs MSSP vs MIP Comparison: which model fits your Quebec SMB?",
      description:
        "Detailed comparison between classic MSP, MSSP, and Managed Intelligence Provider (MIP) across productivity, Zero-Trust security, Law 25 compliance, and costs.",
      inLanguage: "en-CA",
      url: "https://stigmatech.ca/en/resources/msp-vs-mssp-vs-mip",
      image: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
      author: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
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
        { "@type": "ListItem", position: 2, name: "Resources", item: "https://stigmatech.ca/en/resources" },
        {
          "@type": "ListItem",
          position: 3,
          name: "MSP vs MSSP vs MIP Comparison",
          item: "https://stigmatech.ca/en/resources/msp-vs-mssp-vs-mip",
        },
      ],
    },
    {
      "@type": "FAQPage",
      inLanguage: "en-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does an MIP replace both an MSP and an MSSP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The Managed Intelligence Provider (MIP) model combines the managed IT foundations of an MSP, the Zero-Trust security posture of an MSSP, and a governed AI orchestration layer that automates business workflows.",
          },
        },
        {
          "@type": "Question",
          name: "Do we need to replace our current software stack to adopt the MIP model?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The MIP acts as an intelligent layer above your existing tools (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne) and can work alongside your internal IT team in a co-managed model.",
          },
        },
        {
          "@type": "Question",
          name: "Is an MIP more expensive than a traditional MSP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No—it eliminates overlapping vendor licenses, and AI initiatives may qualify for up to 85% grant funding through Scale AI, ESSOR, or CDAP in Quebec and Canada.",
          },
        },
      ],
    },
  ],
};

const mainContent = `
  <main id="main">
    <section class="svc-hero">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label"><a href="/en/resources" style="color:inherit;text-decoration:none">Resources</a> · Comparison guide</span>
        <h1 class="svc-hero__title"><span>MSP vs MSSP vs MIP</span>: which model fits your SMB?</h1>
        <p class="svc-hero__sub">A clear, objective guide to understand the difference between classic IT management (MSP), managed security (MSSP), and AI-driven orchestration (MIP)—and pick the right fit for your Law 25 risks and growth goals.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#comparison-table">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">View comparison table</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">8 dimensions compared · Aligned with Quebec Law 25 · <a href="/en/managed-intelligence-provider">Explore the full MIP model ↗</a></p>
      </div>
    </section>

    <section class="astro-services section" aria-labelledby="definitions-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">The 3 generations of IT services</span>
          <h2 data-no-roll id="definitions-title">Three models, three levels of operational maturity.</h2>
          <p>Each generation serves a real need. The gap comes down to prevention, data governance, and turning IT into a measurable productivity engine.</p>
        </div>
        <div class="service-choices">
          <article class="service-choice">
            <span class="service-choice__top"><span>01 · Classic MSP</span><span class="service-choice__symbol" aria-hidden="true">⚙</span></span>
            <h3>Managed Service Provider</h3>
            <p>Maintains workstations, servers, backups, and Microsoft 365 licenses. Reliable for baseline uptime, but operates mainly via reactive ticket queues.</p>
            <span class="service-choice__link">Best for: baseline IT upkeep</span>
          </article>
          <article class="service-choice">
            <span class="service-choice__top"><span>02 · MSSP</span><span class="service-choice__symbol" aria-hidden="true">🛡</span></span>
            <h3>Managed Security Service Provider</h3>
            <p>Adds specialized threat detection, SOC monitoring, and security alerts. Protects the perimeter without automating business workflows.</p>
            <span class="service-choice__link">Best for: threat monitoring</span>
          </article>
          <article class="service-choice" style="border-color:var(--blue);background:#f2f4ff">
            <span class="service-choice__top"><span>03 · Stigma · MIP</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
            <h3>Managed Intelligence Provider</h3>
            <p>Unifies managed IT, Law 25 Zero-Trust cybersecurity, and governed AI agents to prevent incidents, automate work, and track monthly ROI.</p>
            <span class="service-choice__link">Best for: growth &amp; compliance</span>
          </article>
        </div>
      </div>
    </section>

    <section class="section evo evo--mip" id="comparison-table">
      <div class="container">
        <div class="evo__head">
          <span class="label">Comparison matrix</span>
          <h2 class="evo__heading">MSP vs MSSP vs MIP across 8 key criteria</h2>
        </div>

        <div class="mip-matrix-wrap">
          <table class="mip-matrix">
            <caption>Detailed comparison between classic MSP, MSSP, and Managed Intelligence Provider (MIP) across 8 criteria</caption>
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">Classic MSP<span class="mip-matrix__sub">IT Management</span></th>
                <th scope="col">MSSP<span class="mip-matrix__sub">Managed Security</span></th>
                <th scope="col" class="is-mip">Stigma · MIP<span class="mip-matrix__sub">Managed Intelligence</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Primary goal</th>
                <td>Keep workstations, servers, and networks running.</td>
                <td>Detect threats and monitor security alerts.</td>
                <td class="is-mip">Prevent incidents, automate workflows, and deliver measurable outcomes.</td>
              </tr>
              <tr>
                <th scope="row">Operating mode</th>
                <td>Reactive, driven by ticket queues.</td>
                <td>24/7 monitoring with manual escalation to your team.</td>
                <td class="is-mip">Predictive remediation by AI agents with one-tap human approval.</td>
              </tr>
              <tr>
                <th scope="row">AI approach</th>
                <td>None, or reselling Copilot seats without governance.</td>
                <td>Internal engines limited to alert correlation.</td>
                <td class="is-mip">Dual architecture (Stigma Assist + Sentinel) and custom FDE agents.</td>
              </tr>
              <tr>
                <th scope="row">Zero-Trust security</th>
                <td>Basic antivirus and firewall upkeep.</td>
                <td>Advanced SOC/SIEM detection, often siloed from daily IT.</td>
                <td class="is-mip">Integrated SentinelOne EDR/XDR, Proofpoint, HRM, and immutable backups.</td>
              </tr>
              <tr>
                <th scope="row">Law 25 governance</th>
                <td>Partial (often out of contract scope).</td>
                <td>Technical security logs only.</td>
                <td class="is-mip">Canadian hosting, RBAC, zero public training, and monthly audit evidence.</td>
              </tr>
              <tr>
                <th scope="row">Commercial model</th>
                <td>Per-seat fee with stacked vendor tools.</td>
                <td>Per-endpoint fee plus proprietary SIEM licenses.</td>
                <td class="is-mip">Consolidated frugal layer, eligible for up to 85% grants (Scale AI, ESSOR, CDAP).</td>
              </tr>
              <tr>
                <th scope="row">IP &amp; ownership</th>
                <td>No business automation delivered.</td>
                <td>Proprietary vendor detection rules.</td>
                <td class="is-mip">Custom FDE agent code and workflows 100% client-owned.</td>
              </tr>
              <tr>
                <th scope="row">Monthly reporting</th>
                <td>Closed-ticket count report.</td>
                <td>Alert and blocked-incident digest.</td>
                <td class="is-mip">ROI scorecard, hours reclaimed, risk score, and Law 25 evidence.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="astro-process section" id="which-model" aria-labelledby="decision-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Decision guide</span>
          <h2 data-no-roll id="decision-title">How to choose the right model for your organization</h2>
          <p>You do not need to overhaul everything overnight. Here is how to map your current stage.</p>
        </div>
        <ol class="process-grid">
          <li>
            <span class="process-number">01</span>
            <h3>Choose an MSP if…</h3>
            <p>You are a small team with low-sensitivity data, few repetitive workflows, and basic Microsoft 365 helpdesk needs.</p>
          </li>
          <li>
            <span class="process-number">02</span>
            <h3>Add an MSSP if…</h3>
            <p>You already have a strong internal IT team and need 24/7 threat monitoring against ransomware and cyber insurance requirements.</p>
          </li>
          <li>
            <span class="process-number">03</span>
            <h3>Move to an MIP if…</h3>
            <p>You want managed IT, Law 25 Zero-Trust security, and profitable AI agents unified under one accountable partner.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section foundation">
      <div class="container">
        <div class="foundation__head">
          <div>
            <span class="label">Zero-disruption transition</span>
            <h2 class="foundation__heading">Moving from MSP to MIP in 2 practical phases</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="found-card__number">Phase 01 · Weeks 1–2</span>
            <h3>IT, Law 25 &amp; quick-win audit</h3>
            <p>Full diagnostic of your current posture and identification of the 2–3 manual workflows creating the biggest bottlenecks.</p>
          </article>
          <article class="found-card">
            <span class="found-card__number">Phase 02 · Day 30</span>
            <h3>Hardening &amp; first AI agent live</h3>
            <p>Zero-Trust controls enabled, sovereign Canadian hosting, and your first AI agent connected to existing tools (ERP, CRM, M365).</p>
          </article>
        </div>
      </div>
    </section>
`;

const postGrantContent = `
  <section class="ctaband">
    <div class="ctaband__scene" aria-hidden="true"></div>
    <div class="container ctaband__inner">
      <div class="ctaband__text">
        <span class="label label--on-dark">Initial MIP diagnostic</span>
        <h2 class="ctaband__heading">Benchmark your SMB on the MSP → MIP scale</h2>
        <p class="ctaband__body">Speak for 30 minutes with a Montreal architect to compare current spend, Law 25 gaps, and quick AI automation wins.</p>
      </div>
      <div class="ctaband__side">
        <ul class="ctaband__points">
          <li>Clear review of your current IT stack (overlaps and blind spots)</li>
          <li>Objective recommendation between MSP, co-managed, and MIP</li>
          <li>Estimated eligibility for Scale AI, ESSOR, and CDAP grants</li>
        </ul>
        <div class="ctaband__actions">
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book 30 min</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <a class="ctaband__quiet" href="/en/managed-intelligence-provider">Explore the MIP model</a>
          <a class="ctaband__quiet" href="/en/law-25-diagnostic">Law 25 Diagnostic</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section faq">
    <div class="container">
      <div class="faq__head">
        <span class="label">Frequently Asked Questions</span>
        <h2 class="faq__heading">Frequently asked<br>questions</h2>
      </div>
      <div class="faq__list" data-faq>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">Does an MIP replace both an MSP and an MSSP?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>Yes. The Managed Intelligence Provider (MIP) model combines the managed IT foundations of an MSP, the Zero-Trust security posture of an MSSP, and a governed AI orchestration layer that automates business workflows.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">Do we need to replace our current software stack to adopt the MIP model?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>No. The MIP acts as an intelligent layer above your existing tools (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne) and can work alongside your internal IT team in a co-managed model.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">Is an MIP more expensive than a traditional MSP?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>No—it eliminates overlapping vendor licenses, and AI initiatives may qualify for up to 85% grant funding through Scale AI, ESSOR, or CDAP in Quebec and Canada.</p></div></div>
        </div>
      </div>
    </div>
  </section>
  </main>
`;

export default function MspVsMsspVsMipEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <HeaderEn activePath="/en/resources/msp-vs-mssp-vs-mip" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: mainContent }}
      />
      <GrantCapsule lang="en" variant="ai" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: postGrantContent }}
      />
      <FooterEn />
    </>
  );
}
