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
  },
};

const FAQ_ITEMS = [
  {
    q: "What is the concrete difference between a traditional MSP and an MIP?",
    a: "A traditional MSP maintains infrastructure and resolves tickets after something breaks. A Managed Intelligence Provider (MIP) goes further: it deploys governed AI agents to prevent incidents, automate business workflows, and manage measurable outcomes (productivity, resilience, Law 25 compliance) instead of ticket volume.",
  },
  {
    q: "Do we need to replace our entire IT stack or internal team to adopt the MIP model?",
    a: "No. The MIP model operates as an intelligent orchestration layer above your existing tools (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne). It can run fully managed or co-managed alongside your internal IT team with zero disruptive rip-and-replace.",
  },
  {
    q: "How do you eliminate the “vendor tax” and overlapping AI subscriptions?",
    a: "Rather than stacking $500–$2,000/month captive licenses, our approach consolidates monitoring and pairs frugal open-source building blocks with secure enterprise APIs. You pay for intelligence actually consumed—not redundant software bloat.",
  },
  {
    q: "How does the MIP model comply with Quebec’s Law 25?",
    a: "Every AI agent runs inside an isolated enterprise environment (Azure Canada, AWS, or on-premises) with zero training on public models. Access follows least-privilege RBAC, sensitive actions require human approval, and all executions are logged for Law 25 audits and cyber insurers.",
  },
  {
    q: "Are initiatives under the MIP model eligible for government grants?",
    a: "Yes. Maturity assessments, AI agent deployments, and forward-deployed engineering (FDE) sprints can qualify for Quebec and Canadian funding programs (Scale AI, Investissement Québec ESSOR, CDAP) covering up to 85% of eligible costs depending on scope.",
  },
];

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
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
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

export default function ManagedIntelligenceProviderEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/mip.css" />
      <HeaderEn activePath="/en/managed-intelligence-provider" />

      <main id="main">
        {/* HERO */}
        <section className="mip-hero">
          <div className="mip-hero__tex" aria-hidden="true" />
          <div className="container mip-hero__grid">
            <div>
              <span className="mip-hero__pill">
                <span className="mip-hero__pill-dot" aria-hidden="true" />
                The Agentic Inflection Point · Quebec &amp; Canada
              </span>
              <h1 className="mip-hero__title">
                Managed <span>Intelligence</span> Provider.
              </h1>
              <p className="mip-hero__sub">
                Traditional IT providers manage tickets. A{" "}
                <strong>Managed Intelligence Provider (MIP)</strong>{" "}
                orchestrates your operations, Law 25 Zero-Trust cybersecurity,
                and autonomous AI agents to deliver measurable business
                outcomes—without stacking costly vendor licenses.
              </p>
              <div className="mip-hero__actions">
                <a className="btn btn--blue" href="/en/schedule">
                  <span className="btn__label">Book an MIP diagnostic</span>
                  {arrow}
                </a>
                <a className="mip-hero__link" href="#msp-vs-mssp-vs-mip">
                  Compare MSP vs MSSP vs MIP ↓
                </a>
              </div>
            </div>

            <aside
              className="mip-hero__card"
              aria-label="Operational evolution from MSP to MIP"
            >
              <div className="mip-hero__card-head">
                <span className="mip-hero__card-title">
                  Operational evolution
                </span>
                <span className="mip-hero__card-badge">MIP · QC</span>
              </div>
              <div className="mip-stack">
                <div className="mip-stack__row">
                  <span className="mip-stack__num">01</span>
                  <div className="mip-stack__label">
                    <strong>Classic MSP</strong>
                    <span>Patching, hardware, and ticket queues</span>
                  </div>
                  <span className="mip-stack__tag">Reactive</span>
                </div>
                <div className="mip-stack__row">
                  <span className="mip-stack__num">02</span>
                  <div className="mip-stack__label">
                    <strong>Security MSSP</strong>
                    <span>EDR, firewalls, and alert monitoring</span>
                  </div>
                  <span className="mip-stack__tag">Defensive</span>
                </div>
                <div className="mip-stack__row mip-stack__row--active">
                  <span className="mip-stack__num">03</span>
                  <div className="mip-stack__label">
                    <strong>Stigma MIP</strong>
                    <span>AI agents, predictive remediation &amp; ROI</span>
                  </div>
                  <span className="mip-stack__tag">● Autonomous</span>
                </div>
              </div>
              <div className="mip-hero__metrics">
                <div className="mip-hero__metric">
                  <strong>24/7</strong>
                  <span>Active monitoring &amp; agents</span>
                </div>
                <div className="mip-hero__metric">
                  <strong>30 d</strong>
                  <span>FDE production deployment</span>
                </div>
                <div className="mip-hero__metric">
                  <strong>85%</strong>
                  <span>Eligible AI grants</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* EVOLUTION TABLE */}
        <section className="section mip-section--white" id="msp-vs-mssp-vs-mip">
          <div className="container">
            <div className="mip-head">
              <span className="label">Beyond traditional IT support</span>
              <h2 className="mip-head__title">
                From reactive maintenance to governed digital labor.
              </h2>
              <p className="mip-head__sub">
                SMBs no longer need another license reseller or an overwhelmed
                ticket desk. The MIP model sits as an intelligence layer above
                your existing tools to prevent outages, eliminate manual
                friction, and prove financial impact every month.
              </p>
            </div>

            <div className="mip-table-wrap">
              <table className="mip-table">
                <thead>
                  <tr>
                    <th scope="col">Dimension</th>
                    <th scope="col">Traditional MSP</th>
                    <th scope="col">Security MSSP</th>
                    <th scope="col">Stigma Technologies · MIP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Operating model</td>
                    <td>Reactive — fix after failure</td>
                    <td>Defensive — alert monitoring</td>
                    <td>Predictive &amp; autonomous — remediate before impact</td>
                  </tr>
                  <tr>
                    <td>Value metric</td>
                    <td>Closed ticket count &amp; uptime</td>
                    <td>Blocked alerts &amp; patches</td>
                    <td>Hours reclaimed, ROI &amp; business continuity</td>
                  </tr>
                  <tr>
                    <td>Role of AI</td>
                    <td>Resold licenses without governance</td>
                    <td>Isolated behavioral detection</td>
                    <td>Governed AI agents (“digital FTEs”) wired to ERP/CRM</td>
                  </tr>
                  <tr>
                    <td>Software stack</td>
                    <td>Siloed per-seat vendor tools</td>
                    <td>Multiple consoles to correlate</td>
                    <td>Consolidated orchestration, zero unnecessary vendor tax</td>
                  </tr>
                  <tr>
                    <td>Law 25 compliance</td>
                    <td>Out of scope or manual</td>
                    <td>Partial technical controls</td>
                    <td>Built-in governance, 5-year register &amp; monthly proof</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DUAL AGENT ARCHITECTURE */}
        <section className="section mip-section--dark" id="agentic-architecture">
          <div className="container">
            <div className="mip-head">
              <span className="label">Unified agentic architecture</span>
              <h2 className="mip-head__title">
                Two specialized agents, backed by senior engineers.
              </h2>
              <p className="mip-head__sub">
                To eliminate bottlenecks without sacrificing control, our MIP
                operational layer pairs instant end-user assistance with an
                autonomous operations agent featuring human-in-the-loop approval
                for privileged actions.
              </p>
            </div>

            <div className="mip-agents">
              <article className="mip-agent-card">
                <span className="mip-agent-card__eyebrow">
                  End-User Agent · Employee Experience
                </span>
                <h3>Stigma Assist</h3>
                <p>
                  The frontline agent that works directly with employees to
                  resolve everyday requests in seconds—in French and
                  English—with zero waiting in a ticket queue.
                </p>
                <ul>
                  <li>Access resets, how-to guidance, and instant troubleshooting</li>
                  <li>Seamless escalation to senior engineers for critical issues</li>
                  <li>Integrated with Microsoft 365, Teams, and internal policies</li>
                  <li>Fully auditable history for leadership and Law 25 compliance</li>
                </ul>
                <div className="mip-agent-card__foot">
                  <a className="mip-agent-card__link" href="/en/services/24-7-it-support">
                    Explore 24/7 IT Support &amp; Stigma Assist ↗
                  </a>
                </div>
              </article>

              <article className="mip-agent-card">
                <span className="mip-agent-card__eyebrow">
                  Operations Agent · Telemetry &amp; Remediation
                </span>
                <h3>Stigma Sentinel</h3>
                <p>
                  The technical agent that continuously monitors logs, patches,
                  backups, and Zero-Trust posture—running proven fixes
                  automatically and routing privileged actions for one-tap
                  approval.
                </p>
                <ul>
                  <li>Proactive anomaly correlation before production downtime</li>
                  <li>Mandatory human-in-the-loop approval on critical changes</li>
                  <li>Unified EDR/XDR, immutable Veeam &amp; DMARC oversight</li>
                  <li>Dramatically lower tool bloat and alert fatigue</li>
                </ul>
                <div className="mip-agent-card__foot">
                  <a
                    className="mip-agent-card__link"
                    href="/en/services/zero-trust-cybersecurity"
                  >
                    Explore Zero-Trust Cybersecurity ↗
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 6 MIP PLAYS */}
        <section className="section" id="six-mip-plays">
          <div className="container">
            <div className="mip-head">
              <span className="label">6-stage executable methodology</span>
              <h2 className="mip-head__title">
                The 6 plays to operationalize intelligence in your SMB.
              </h2>
              <p className="mip-head__sub">
                Inspired by modern MIP industry frameworks and adapted to
                Quebec’s regulatory landscape (Law 25, data sovereignty, and
                government grants).
              </p>
            </div>

            <div className="mip-plays">
              <article className="mip-play">
                <span className="mip-play__num">01 · Discover</span>
                <h3>Maturity Assessment</h3>
                <p>
                  Map workflows, IT friction, and Law 25 exposure to isolate the
                  highest-ROI automation opportunities first.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">02 · Align</span>
                <h3>Roadmap &amp; Funding</h3>
                <p>
                  Turn AI curiosity into a predictable budget backed by Scale
                  AI, ESSOR, or CDAP grant advisory (up to 85% coverage).
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">03 · Curate</span>
                <h3>Frugal Stack Selection</h3>
                <p>
                  Vet sovereign models and proven building blocks (SOC2/ISO
                  APIs, open source) to avoid captive vendor lock-in.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">04 · Build</span>
                <h3>FDE Engineering &amp; Agents</h3>
                <p>
                  A forward-deployed engineer wires AI agents directly into your
                  existing ERP, CRM, Acomba, Avantage, or SharePoint in 30 days.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">05 · Implement</span>
                <h3>Rollout &amp; Human Adoption</h3>
                <p>
                  Zero-downtime launch, role-based team training (Copilot,
                  ChatGPT Enterprise), and safe acceptable-use governance.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">06 · Govern</span>
                <h3>Monthly Oversight &amp; Law 25</h3>
                <p>
                  Continuous cost control, performance tracking, Zero-Trust
                  security, and execution logs presented monthly to leadership.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* BROKER + BUILDER */}
        <section className="section mip-section--white">
          <div className="container">
            <div className="mip-head">
              <span className="label">Two complementary delivery tracks</span>
              <h2 className="mip-head__title">
                Broker and Builder under one accountable roof.
              </h2>
            </div>

            <div className="mip-dual">
              <article className="mip-dual__card">
                <span className="mip-dual__tag">Broker Track · Quick Wins</span>
                <h3>Ready-to-run enterprise solutions</h3>
                <p>
                  Sourcing, hardening, and managing proven AI and security
                  platforms to deliver measurable gains in Week 1.
                </p>
                <ul>
                  <li>Isolated Microsoft 365 Copilot &amp; ChatGPT Enterprise</li>
                  <li>Proofpoint email security &amp; HRM awareness training</li>
                  <li>Immutable Veeam backups hosted in Canada</li>
                </ul>
              </article>

              <article className="mip-dual__card mip-dual__card--accent">
                <span className="mip-dual__tag">
                  Builder Track · Competitive Edge
                </span>
                <h3>Custom AI agents (FDE)</h3>
                <p>
                  Designing and coding custom connectors and autonomous agents
                  tailored to your operations with 100% client-owned IP.
                </p>
                <ul>
                  <li>Automated invoicing, quotes &amp; purchase orders</li>
                  <li>Internal RAG agents enforcing SharePoint/RBAC permissions</li>
                  <li>Client-owned source code hosted in your private cloud</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <GrantCapsule lang="en" variant="ai" />

        {/* FAQ */}
        <section className="section mip-section--white" aria-label="Frequently Asked Questions">
          <div className="container mip-faq">
            <div>
              <span className="label">Frequently Asked Questions</span>
              <h2 className="mip-head__title">
                Everything about the MIP model.
              </h2>
              <p className="mip-head__sub">
                Direct answers for executives, CFOs, and IT leaders evaluating
                the shift to a Managed Intelligence Provider.
              </p>
            </div>
            <div className="mip-faq__list">
              {FAQ_ITEMS.map((item, idx) => (
                <details
                  key={item.q}
                  className="mip-faq__item"
                  open={idx === 0}
                >
                  <summary>{item.q}</summary>
                  <p className="mip-faq__answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Move from reactive support to the MIP model."
        closerCopy="Book a 30-minute executive call with our Montreal architects to assess your IT, Law 25, and AI maturity."
        closerCtaLabel="Book 30 min"
        closerCtaHref="/en/schedule"
      />
    </>
  );
}
