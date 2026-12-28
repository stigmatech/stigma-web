import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title:
    "Managed Intelligence Provider (MIP) Model | Stigma Technologies Quebec",
  description:
    "Discover Stigma Technologies' Managed Intelligence Provider (MIP) model: moving beyond reactive MSPs and MSSPs with governed AI agents, predictive remediation, and measurable business outcomes.",
  alternates: {
    canonical: "https://stigmatech.ca/en/managed-intelligence-provider",
    languages: {
      "fr-CA": "https://stigmatech.ca/modele-mip",
      "en-CA": "https://stigmatech.ca/en/managed-intelligence-provider",
    },
  },
  openGraph: {
    title: "Managed Intelligence Provider (MIP) Model | Stigma Technologies",
    description:
      "Move from reactive IT support to 24/7 managed intelligence: governed AI agents, Law 25 Zero-Trust security, and up to 85% grant funding.",
    url: "https://stigmatech.ca/en/managed-intelligence-provider",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
        width: 1200,
        height: 630,
        alt: "Managed Intelligence Provider (MIP) Model — Stigma Technologies",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Managed Intelligence Provider (MIP) Model",
      serviceType: "Managed Intelligence Provider (MIP), AI Agents & Proactive IT",
      inLanguage: "en-CA",
      url: "https://stigmatech.ca/en/managed-intelligence-provider",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Quebec" },
        { "@type": "Country", name: "Canada" },
      ],
      description:
        "Managed orchestration of IT, Zero-Trust Law 25 cybersecurity, and autonomous AI agents under a governed, outcome-driven model.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "en-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://stigmatech.ca/en" },
        {
          "@type": "ListItem",
          position: 2,
          name: "MIP Model",
          item: "https://stigmatech.ca/en/managed-intelligence-provider",
        },
      ],
    },
    {
      "@type": "FAQPage",
      inLanguage: "en-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the concrete difference between a traditional MSP and an MIP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A traditional MSP maintains infrastructure and resolves tickets after something breaks. A Managed Intelligence Provider (MIP) deploys governed AI agents to prevent incidents, automate business workflows, and manage measurable outcomes (productivity, resilience, Law 25 compliance) instead of ticket volume.",
          },
        },
        {
          "@type": "Question",
          name: "Do we need to replace our entire IT stack or internal team to adopt the MIP model?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The MIP model operates as an intelligent orchestration layer above your existing tools (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne). It can run fully managed or co-managed alongside your internal IT team with zero disruptive rip-and-replace.",
          },
        },
        {
          "@type": "Question",
          name: "How do you eliminate the “vendor tax” and overlapping AI subscriptions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rather than stacking $500–$2,000/month captive licenses, our approach consolidates monitoring and pairs frugal open-source building blocks with secure enterprise APIs. You pay for intelligence actually consumed—not redundant software bloat.",
          },
        },
        {
          "@type": "Question",
          name: "How does the MIP model comply with Quebec’s Law 25?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every AI agent runs inside an isolated enterprise environment (Azure Canada, AWS, or on-premises) with zero training on public models. Access follows least-privilege RBAC, sensitive actions require human approval, and all executions are logged for Law 25 audits and cyber insurers.",
          },
        },
        {
          "@type": "Question",
          name: "Are initiatives under the MIP model eligible for government grants?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Maturity assessments, AI agent deployments, and forward-deployed engineering (FDE) sprints can qualify for Quebec and Canadian funding programs (Scale AI, Investissement Québec ESSOR, CDAP) covering up to 85% of eligible costs depending on scope.",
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
        <span class="label">The Agentic Inflection Point · Quebec &amp; Canada</span>
        <h1 class="svc-hero__title"><span>Managed Intelligence Provider</span> (MIP) Model</h1>
        <p class="svc-hero__sub">Traditional IT providers manage tickets. A Managed Intelligence Provider (MIP) orchestrates your operations, Law 25 Zero-Trust cybersecurity, and autonomous AI agents to deliver measurable business outcomes—without stacking costly vendor licenses.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/schedule">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book an MIP diagnostic</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">24/7 monitoring · 30-day FDE deployment · Up to 85% AI grants. <a href="#msp-vs-mip">Compare MSP vs MSSP vs MIP ↗</a></p>
      </div>
    </section>

    <section class="astro-services section" id="mip-pillars" aria-labelledby="mip-pillars-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Beyond traditional MSPs</span>
          <h2 data-no-roll id="mip-pillars-title">Three pillars to move from reactivity to managed intelligence.</h2>
          <p>The MIP model sits as an orchestration layer above your existing software to prevent outages, deploy governed AI agents, and track real ROI every month.</p>
        </div>

        <div class="service-choices">
          <a class="service-choice" href="#msp-vs-mip">
            <span class="service-choice__top"><span>01 · MSP → MSSP → MIP</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
            <h3>Predictive remediation &amp; outcomes.</h3>
            <p>Fewer manual tickets, more impact: we manage hours reclaimed, operational resilience, and Law 25 compliance.</p>
            <span class="service-choice__link">Compare models <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#agentic-architecture">
            <span class="service-choice__top"><span>02 · Dual AI agents</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span>
            <h3>Stigma Assist &amp; Stigma Sentinel.</h3>
            <p>An end-user agent for instant support and an operations agent for telemetry and remediation with human approval.</p>
            <span class="service-choice__link">Explore architecture <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#six-plays">
            <span class="service-choice__top"><span>03 · Broker + Builder</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span>
            <h3>6 executable, sovereign plays.</h3>
            <p>Proven ready-to-run solutions and custom FDE AI agents hosted in your private cloud, 100% client-owned.</p>
            <span class="service-choice__link">See the 6 MIP plays <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>

    <section class="section evo evo--mip" id="msp-vs-mip">
      <div class="container">
        <div class="evo__head">
          <span class="label">MSP vs MIP</span>
          <h2 class="evo__heading">Why SMBs are moving past reactive MSP models</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Legacy model</span>
              <span class="evo__coltitle">Classic MSP / MSSP</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg></span>
                <h3>Reactive ticket queues</h3>
                <p>Support reacts mainly after an outage or complaint. Internal teams absorb downtime and queue delays.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.8 5.8L4.6 6.6L6.6 4.6"/><path d="M3.8 11.8L4.6 12.6L6.6 10.6"/><path d="M3.8 17.8L4.6 18.6L6.6 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg></span>
                <h3>“Vendor tax” &amp; siloed tools</h3>
                <p>Overlapping per-seat licenses and disconnected consoles drive up IT spend without proportional productivity gains.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>
                <h3>Ungoverned AI &amp; partial Law 25</h3>
                <p>Resold AI licenses with no usage policy, no incident register, and no monthly evidence for audits or cyber insurers.</p>
              </article>
            </div>
          </div>

          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">New standard</span>
              <span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>Stigma Technologies · MIP</span></span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg></span>
                <h3>Predictive remediation &amp; autonomous agents</h3>
                <p>Our agents detect and fix anomalies before downtime. Teams reclaim hours through governed digital labor (“digital FTEs”).</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg></span>
                <h3>Consolidated orchestration &amp; frugal costs</h3>
                <p>We operate above your existing software (ERP, CRM, Microsoft 365, Acomba, Avantage), combining open-source blocks with enterprise APIs—zero lock-in.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></span>
                <h3>Law 25 governance &amp; monthly ROI</h3>
                <p>Sovereign Canadian hosting, zero training on your data, human approval for sensitive actions, and an executive scorecard delivered every month.</p>
              </article>
            </div>
          </div>
        </div>

        <div class="mip-matrix-wrap">
          <table class="mip-matrix">
            <caption>Detailed comparison between MSP, MSSP, and Managed Intelligence Provider (MIP)</caption>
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
                <td class="is-mip">Prevent incidents, automate workflows, and deliver measurable business outcomes.</td>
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
                <th scope="row">Ownership &amp; reporting</th>
                <td>Closed-ticket count report.</td>
                <td>Alert and incident digest.</td>
                <td class="is-mip">Monthly ROI scorecard and 100% client-owned FDE agent code.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="astro-detail astro-detail--dark section" id="agentic-architecture" aria-labelledby="agents-title">
      <div class="container detail-grid detail-grid--reverse">
        <div class="detail-copy">
          <span class="label">Dual agentic architecture</span>
          <h2 data-no-roll id="agents-title">Two specialized AI agents, backed by senior engineers.</h2>
          <p>Inspired by modern AI-native infrastructure, our MIP model pairs two complementary agents to cut support delays dramatically while maintaining strict human oversight.</p>
          <ul class="detail-list">
            <li><strong>Stigma Assist (End-Users):</strong> resolves routine requests instantly in French and English (access resets, guides, Microsoft 365 / Teams) before they reach a ticket queue.</li>
            <li><strong>Stigma Sentinel (Operations):</strong> monitors logs, patches, SentinelOne EDR/XDR, immutable Veeam backups, and DMARC policies—routing privileged actions for one-tap approval.</li>
            <li><strong>Human-in-the-Loop:</strong> zero critical changes execute without documented, auditable human approval for Law 25 compliance.</li>
          </ul>
          <div class="astro-actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/services/it-support-24-7">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Explore Stigma Assist</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="quiet-link" href="/en/services/zero-trust-cybersecurity">Explore Stigma Sentinel &amp; Zero-Trust <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div class="service-visual visibility-visual" role="img" aria-label="MIP orchestration dashboard: Stigma Assist and Stigma Sentinel active 24/7 with human oversight and Law 25 compliance.">
          <span class="visual-caption">MIP operational layer · continuous oversight</span>
          <div class="visibility-top">
            <div>
              <span class="widget-label">Operational coverage</span>
              <strong>24<small>/7</small></strong>
              <p>Two governed agents + senior engineers in Montreal</p>
            </div>
            <svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle class="score-track" cx="50" cy="50" r="40"></circle>
              <circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="99 100"></circle>
              <path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path>
            </svg>
          </div>
          <div class="engine-breakdown">
            <div class="engine-breakdown__heading"><span>MIP Capability</span><span>Supervised automation</span></div>
            <div class="engine-metric" style="--delay:0s">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>Stigma Assist (L1)</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:86%"></i></div>
              <b>&lt; 2<small> min</small></b>
            </div>
            <div class="engine-metric" style="--delay:-1.4s">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <span>Stigma Sentinel (Ops)</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:94%"></i></div>
              <b>24/7</b>
            </div>
            <div class="engine-metric" style="--delay:-2.8s">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              <span>Human approval</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div>
              <b>100<small> %</small></b>
            </div>
          </div>
          <div class="visibility-process">
            <span><i></i>Detect</span><b aria-hidden="true">→</b>
            <span><i></i>Diagnose</span><b aria-hidden="true">→</b>
            <span><i></i>Remediate</span>
          </div>
          <p class="visibility-footnote">Isolated execution on Azure Canada / AWS — zero public training.</p>
        </div>
      </div>
    </section>

    <section class="astro-process section" id="six-plays" aria-labelledby="mip-process-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Executable methodology · 6 MIP plays</span>
          <h2 data-no-roll id="mip-process-title">How we operationalize intelligence across your SMB.</h2>
          <p>Inspired by modern MIP industry frameworks and adapted to Quebec (Law 25, data sovereignty, public funding), combining two tracks: <strong>Broker</strong> (proven platforms) and <strong>Builder</strong> (custom FDE AI agents).</p>
        </div>
        <ol class="process-grid">
          <li>
            <span class="process-number">01</span>
            <h3>Discover</h3>
            <p>Free operational audit and Cyber &amp; AI maturity assessment to pinpoint bottlenecks, Law 25 gaps, and quick wins.</p>
          </li>
          <li>
            <span class="process-number">02</span>
            <h3>Align</h3>
            <p>Predictable budget roadmap backed by Scale AI, ESSOR, and CDAP grant advisory (up to 85% coverage).</p>
          </li>
          <li>
            <span class="process-number">03</span>
            <h3>Curate</h3>
            <p>Frugal stack selection: SOC2/ISO enterprise APIs, Copilot, Proofpoint, and immutable Veeam backups in Canada.</p>
          </li>
          <li>
            <span class="process-number">04</span>
            <h3>Build</h3>
            <p>Forward-deployed AI engineering (FDE): direct integration of autonomous agents into your ERP, CRM, Acomba, Avantage, and SharePoint in 30 days.</p>
          </li>
          <li>
            <span class="process-number">05</span>
            <h3>Implement</h3>
            <p>Zero-downtime rollout, role-based department training, and safe AI acceptable-use governance for your teams.</p>
          </li>
          <li>
            <span class="process-number">06</span>
            <h3>Govern</h3>
            <p>Monthly oversight of costs, performance, Zero-Trust security, and execution logs presented to leadership.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section foundation">
      <div class="container">
        <div class="foundation__head">
          <div>
            <span class="label">Broker + Builder under one roof</span>
            <h2 class="foundation__heading">Two complementary delivery tracks aligned with your goals</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="found-card__number">01 · Broker Track</span>
            <h3>Ready-to-run enterprise solutions</h3>
            <p>Isolated Microsoft 365 Copilot and ChatGPT Enterprise, Proofpoint email security, HRM awareness training, and immutable Veeam backups hosted in Canada.</p>
          </article>
          <article class="found-card">
            <span class="found-card__number">02 · Builder Track (FDE)</span>
            <h3>Custom AI agents &amp; 100% client-owned code</h3>
            <p>Automated invoicing, quotes, and purchase orders, internal RAG agents enforcing SharePoint/RBAC permissions, and private cloud deployment.</p>
          </article>
        </div>

        <div class="mip-cases" aria-label="Case studies linked to the MIP model">
          <a class="mip-case-card" href="/en/case-studies/law-25-zero-trust-financial-smb">
            <span class="mip-case-card__kicker">Case study · Zero-Trust &amp; Law 25</span>
            <h3>Consolidated security posture for a financial SMB</h3>
            <p>Unified access controls, EDR/XDR telemetry, and Law 25 compliance documentation without slowing down internal teams.</p>
            <span class="mip-case-card__link">Read case study <span aria-hidden="true">↗</span></span>
          </a>
          <a class="mip-case-card" href="/en/case-studies/immutable-veeam-backups-manufacturer">
            <span class="mip-case-card__kicker">Case study · Resilience &amp; Continuity</span>
            <h3>Immutable Veeam backups for manufacturing</h3>
            <p>Hardened backup architecture and verified recovery procedures aligned with cyber insurance and continuity standards.</p>
            <span class="mip-case-card__link">Read case study <span aria-hidden="true">↗</span></span>
          </a>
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
        <h2 class="ctaband__heading">Assess your IT, Law 25, and AI maturity</h2>
        <p class="ctaband__body">A 30-minute strategy session with our Montreal architects to map quick automation wins, strengthen your security posture, and estimate grant funding.</p>
      </div>
      <div class="ctaband__side">
        <ul class="ctaband__points">
          <li>Clear comparison of your current stack against the MIP model</li>
          <li>Identification of workflows to automate in Month 1 (FDE)</li>
          <li>Estimated eligibility for Scale AI, ESSOR, and CDAP grants</li>
        </ul>
        <div class="ctaband__actions">
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book 30 min</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <a class="ctaband__quiet" href="/en/services/fde">Free FDE audit</a>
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
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">What is the concrete difference between a traditional MSP and an MIP?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>A traditional MSP maintains infrastructure and resolves tickets after something breaks. A Managed Intelligence Provider (MIP) deploys governed AI agents to prevent incidents, automate business workflows, and manage measurable outcomes (productivity, resilience, Law 25 compliance) instead of ticket volume.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">Do we need to replace our entire IT stack or internal team to adopt the MIP model?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>No. The MIP model operates as an intelligent orchestration layer above your existing tools (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne). It can run fully managed or co-managed alongside your internal IT team with zero disruptive rip-and-replace.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">How do you eliminate the “vendor tax” and overlapping AI subscriptions?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>Rather than stacking $500–$2,000/month captive licenses, our approach consolidates monitoring and pairs frugal open-source building blocks with secure enterprise APIs. You pay for intelligence actually consumed—not redundant software bloat.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">How does the MIP model comply with Quebec’s Law 25?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Every AI agent runs inside an isolated enterprise environment (Azure Canada, AWS, or on-premises) with zero training on public models. Access follows least-privilege RBAC, sensitive actions require human approval, and all executions are logged for Law 25 audits and cyber insurers.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-4" id="faq-btn-4"><span class="faq__q-text">Are initiatives under the MIP model eligible for government grants?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-4" role="region" aria-labelledby="faq-btn-4"><div class="faq__panel-inner"><p>Yes. Maturity assessments, AI agent deployments, and forward-deployed engineering (FDE) sprints can qualify for Quebec and Canadian funding programs (Scale AI, Investissement Québec ESSOR, CDAP) covering up to 85% of eligible costs depending on scope.</p></div></div>
        </div>
      </div>
    </div>
  </section>
  </main>
`;

export default function ManagedIntelligenceProviderEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <HeaderEn activePath="/en/managed-intelligence-provider" />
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
