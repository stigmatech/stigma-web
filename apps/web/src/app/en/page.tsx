import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";
import { formatDateByLang, getAllBlogPosts } from "@/sanity/lib/fetchPosts";
import { getAllTestimonials } from "@/sanity/lib/fetchTestimonials";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Stigma Technologies | Managed Intelligence Provider (MIP), Cybersecurity & AI in Quebec",
  description:
    "Stigma Technologies simplifies IT in a complex world: 24/7 Managed IT Services, Zero-Trust Cybersecurity (Law 25), and AI agent deployment funded up to 85% via Scale AI & ESSOR.",
  alternates: {
    canonical: "https://stigmatech.ca/en",
    languages: {
      "fr-CA": "https://stigmatech.ca/",
      "en-CA": "https://stigmatech.ca/en",
    },
  },
  openGraph: {
    title:
      "Stigma Technologies | Managed Intelligence Provider (MIP), Cybersecurity & AI",
    description:
      "24/7 Managed IT, Law 25 Cybersecurity, and Forward-Deployed AI Engineering (FDE) for businesses across Quebec and Canada.",
    url: "https://stigmatech.ca/en",
    locale: "en_CA",
    type: "website",
  },
};

const TESTIMONIAL_LOGOS = [
  { src: "/assets/img/partners/Microsoft.png", alt: "Microsoft Cloud Partner" },
  { src: "/assets/img/partners/sentinelOne.png", alt: "SentinelOne EDR/XDR Partner" },
  { src: "/assets/img/partners/Acronis.png", alt: "Acronis Cyber Protect Partner" },
];

export default async function HomeEnPage() {
  const [caseStudies, { posts }, testimonials] = await Promise.all([
    getAllCaseStudies("en"),
    getAllBlogPosts("en"),
    getAllTestimonials("en"),
  ]);

  const featuredStudy = caseStudies[0];
  const recentCaseStudies = caseStudies.slice(0, 2);
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebSite\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca/en\", \"inLanguage\": \"en-CA\", \"description\": \"Managed Intelligence Provider (MIP): 24/7 Managed IT, Law 25 Zero-Trust cybersecurity, and autonomous AI agents in Quebec and Canada.\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}]}]}" }}
      />
      <HeaderEn activePath="/en" />

      <main id="main">
        <section className="hero">
          <div className="hero__stage">
            <div className="hero__art" aria-hidden="true">
              <canvas className="hero__canvas" data-glass></canvas>
              <div className="hero__fade"></div>
              <div className="hero__grain"></div>
            </div>
            <div className="container hero__inner">
              <div className="hero__badge">
                <a
                  href="/en/managed-intelligence-provider"
                  aria-label="Discover Stigma Technologies' Managed Intelligence Provider (MIP) model"
                >
                  <img
                    src="/assets/img/badge-enterprise.svg"
                    alt="Stigma Technologies — Managed Intelligence Provider (MIP)"
                    width="225"
                    height="33"
                  />
                </a>
              </div>
              <h1 className="hero__title">
                IT, Cybersecurity &amp; AI Services for <span>local businesses</span>.
              </h1>
              <p className="hero__sub">
                We simplify your IT: proactive infrastructure management, Law 25
                cybersecurity, and autonomous AI agent deployment. Government
                grants covering up to 85% via Scale AI, ESSOR, and CDAP.
              </p>
              <div className="hero__actions">
                <a className="btn btn--blue" href="/en/schedule">
                  <span className="btn__label">Book a meeting (30 min)</span>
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
                </a>
                <a className="hero__ghost-cta" href="/en/law-25-diagnostic">
                  <span>Free Law 25 Diagnostic (3 min)</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="hero__partners">
                <span className="hero__partners-label">
                  IT, Cybersecurity &amp; AI Model (LLM) Partners
                </span>
                <div className="logo-wall">
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/Microsoft.png" alt="Microsoft Cloud Partner" width="160" loading="lazy" />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/sentinelOne.png" alt="SentinelOne Autonomous AI" width="160" loading="lazy" />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/fortinet.svg" alt="Fortinet Cybersecurity & Networking" width="140" loading="lazy" style={{ maxHeight: "20px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/Acronis.png" alt="Acronis Cyber Protect" width="160" loading="lazy" />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/openai.svg" alt="OpenAI" width="130" loading="lazy" style={{ maxHeight: "28px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/anthropic.svg" alt="Anthropic Claude" width="150" loading="lazy" style={{ maxHeight: "20px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/google.svg" alt="Google Gemini" width="120" loading="lazy" style={{ maxHeight: "28px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/mistral.svg" alt="Mistral AI" width="110" loading="lazy" style={{ maxHeight: "30px" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section tiers">
          <div className="container">
            <div className="tiers__head">
              <span className="label">Support Tiers</span>
              <h2 className="tiers__title">
                IT, Security &amp; AI Services<br />built for your growth
              </h2>
              <p className="tiers__intro">
                Choose a comprehensive managed plan or entrust us with specific
                integration projects: proactive IT management, Law 25
                compliance, and sovereign AI agent deployment.
              </p>
              <p className="tiers__intro">
                Our Montreal-based certified engineers monitor your fleet 24/7,
                protect critical data, and maximize government grant funding.
              </p>
            </div>
            <div className="tiers__grid">
              <article className="tier">
                <div className="tier__head">
                  <span className="tier__chip">Essential</span>
                  <span className="tier__plus" aria-hidden="true"></span>
                </div>
                <h3 className="tier__title">
                  <button
                    className="tier__toggle"
                    type="button"
                    data-tier-toggle
                    aria-expanded="true"
                    aria-controls="tier-body-0"
                  >
                    Managed IT Services (Proactive IT)
                  </button>
                </h3>
                <div className="tier__body" id="tier-body-0">
                  <p className="tier__lead">What&apos;s included:</p>
                  <ul className="tier__list">
                    <li>
                      <span className="check" aria-hidden="true"></span>24/7 monitoring and preventive maintenance
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Fast, unlimited bilingual Helpdesk support
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Access, endpoint, and Microsoft 365 license management
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Automated daily verified backups
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Quarterly strategic review with your IT advisor
                    </li>
                  </ul>
                  <p className="tier__note">
                    For SMBs looking to delegate day-to-day IT operations to an
                    accountable Montreal partner.
                  </p>
                  <div className="tier__cta">
                    <a className="btn btn--blue btn--block" href="/en/quote?plan=essential">
                      <span className="btn__label">Request a quote</span>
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
                    </a>
                  </div>
                </div>
              </article>

              <article className="tier">
                <div className="tier__head">
                  <span className="tier__chip">Advanced</span>
                  <span className="tier__plus" aria-hidden="true"></span>
                </div>
                <h3 className="tier__title">
                  <button
                    className="tier__toggle"
                    type="button"
                    data-tier-toggle
                    aria-expanded="true"
                    aria-controls="tier-body-1"
                  >
                    Adaptive Cybersecurity &amp; Law 25 Compliance
                  </button>
                </h3>
                <div className="tier__body" id="tier-body-1">
                  <p className="tier__lead">Everything in Essential, plus:</p>
                  <ul className="tier__list">
                    <li>
                      <span className="check" aria-hidden="true"></span>Autonomous SentinelOne &amp; Bitdefender EDR/XDR defense
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Proofpoint advanced email security &amp; anti-phishing shield
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Law 25 compliance roadmap &amp; official incident register
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Proactive Dark Web monitoring &amp; vulnerability management
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Priority 24/7 emergency response for critical alerts
                    </li>
                  </ul>
                  <p className="tier__note">
                    For organizations handling sensitive client data that must
                    meet Quebec regulatory and insurer requirements.
                  </p>
                  <div className="tier__cta">
                    <a className="btn btn--blue btn--block" href="/en/quote?plan=advanced">
                      <span className="btn__label">Request a quote</span>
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
                    </a>
                  </div>
                </div>
              </article>

              <article className="tier tier--dark">
                <div className="tier__video" aria-hidden="true">
                  <video autoPlay muted loop playsInline preload="metadata" poster="/assets/video/donut-poster.jpg">
                    <source src="/assets/video/donut.mp4" type="video/mp4" />
                    <source src="/assets/video/donut.webm" type="video/webm" />
                  </video>
                  <div className="tier__video-shade"></div>
                </div>
                <div className="tier__head">
                  <span className="tier__chip">Enterprise (MIP)</span>
                  <span className="tier__plus" aria-hidden="true"></span>
                </div>
                <h3 className="tier__title">
                  <button
                    className="tier__toggle"
                    type="button"
                    data-tier-toggle
                    aria-expanded="true"
                    aria-controls="tier-body-2"
                  >
                    Artificial Intelligence &amp; MIP Model
                  </button>
                </h3>
                <div className="tier__body" id="tier-body-2">
                  <p className="tier__lead">Everything in Advanced, plus:</p>
                  <ul className="tier__list">
                    <li>
                      <span className="check" aria-hidden="true"></span>Custom AI agent deployment integrated with your business tools
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Secure corporate data governance &amp; structuring
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Continuous monitoring &amp; optimization of AI workflows
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>End-to-end Scale AI &amp; ESSOR grant dossier preparation
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Bi-weekly strategic alignment &amp; innovation reviews
                    </li>
                  </ul>
                  <p className="tier__note">
                    For companies ready to unlock AI productivity without
                    compromising data sovereignty or security.
                  </p>
                  <div className="tier__cta">
                    <a className="btn btn--white btn--block" href="/en/quote?plan=enterprise-mip">
                      <span className="btn__label">Request a quote</span>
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
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="grata-feature">
          <div className="container grata-feature__layout">
            <div className="grata-feature__identity">
              <span className="label label--on-dark">Featured Project</span>
              <img
                src="/assets/img/logo-white.svg"
                alt="Stigma Technologies — Data Sovereignty and Cybersecurity in Quebec"
                width="340"
                height="89"
                loading="lazy"
              />
            </div>
            <div className="grata-feature__content">
              <h2>
                {featuredStudy
                  ? featuredStudy.title
                  : "IT Modernization & Law 25 Compliance for a Quebec Firm"}
              </h2>
              <p>
                {featuredStudy?.summary ||
                  "We restructured a fast-growing Quebec enterprise's entire cloud infrastructure: migration to Microsoft Azure Canada, endpoint hardening with SentinelOne, and a complete Law 25 incident register."}
              </p>
              <p>
                {featuredStudy?.results ||
                  "Through our strategic advisory, the client secured major government grant funding and relies on 24/7 proactive monitoring across all systems."}
              </p>
              <a
                className="link-arrow"
                href={
                  featuredStudy
                    ? `/en/case-studies/${featuredStudy.slug}`
                    : "/en/case-studies"
                }
              >
                Read this case study <span aria-hidden="true">→</span>
              </a>
              <span className="grata-feature__credit">
                {featuredStudy?.clientName
                  ? `${featuredStudy.clientName} · Architecture, cybersecurity, and compliance by Stigma Technologies.`
                  : "Infrastructure architecture, cybersecurity, and compliance by Stigma Technologies."}
              </span>
            </div>
          </div>
        </section>

        <section className="testimonials" data-testimonials>
          <div className="container">
            <div className="testimonials__head">
              <h2>What our clients say</h2>
              <div className="testimonials__controls">
                <span className="testimonials__position" data-position>
                  1 / {testimonials.length}
                </span>
                <button type="button" data-prev aria-label="Previous testimonial">←</button>
                <button type="button" data-next aria-label="Next testimonial">→</button>
              </div>
            </div>
            <div className="testimonials__track" data-track tabIndex={0} aria-label="Client testimonials">
              {testimonials.map((t, idx) => {
                const badge = TESTIMONIAL_LOGOS[idx % TESTIMONIAL_LOGOS.length]!;
                return (
                  <figure key={t._id} className="testimonials__slide">
                    <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption>
                      <img
                        src={badge.src}
                        alt={badge.alt}
                        width="160"
                        height="52"
                        loading="lazy"
                      />
                      <span className="testimonials__person">
                        <span className="testimonials__name">{t.authorName}</span>
                        <span className="testimonials__role">
                          {t.authorRole}, {t.company}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section cases">
          <div className="container">
            <div className="cases__head">
              <h2 className="cases__title">Recent Mandates &amp; Case Studies</h2>
              <a className="cases__more" href="/en/case-studies">
                View all case studies →
              </a>
            </div>
            <div className="cases__grid">
              {recentCaseStudies.map((study) => (
                <article key={study._id} className="case-card">
                  <img
                    className="case-card__img"
                    src={study.coverUrl}
                    alt={study.title}
                    width="1200"
                    height="760"
                    loading="lazy"
                  />
                  {study.metrics.length > 0 && (
                    <div className="case-card__chips">
                      {study.metrics.slice(0, 2).map((metric, mIdx) => (
                        <span key={`${study._id}-m-${mIdx}`}>
                          <strong>{metric.value}</strong> {metric.label}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="case-card__context">{study.title}</p>
                  <div className="case-card__bar">
                    <span className="case-card__client">{study.industry}</span>
                    <a
                      className="btn btn--white btn--sm"
                      href={`/en/case-studies/${study.slug}`}
                    >
                      <span className="btn__label">Read case study</span>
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
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="arc" aria-label="The 4 pillars of Stigma Technologies' MIP model">
          <div className="container">
            <p className="arc__eyebrow">
              Managed Intelligence Provider (MIP) Model · Quebec &amp; Canada
            </p>
            <div className="arc__grid">
              <a className="arc__item" href="/en/services/managed-it">
                <span className="arc__num">01</span>
                <span className="arc__name">24/7 Managed IT</span>
                <span className="arc__sub">Proactive monitoring &amp; &lt; 15 min critical SLA</span>
              </a>
              <a className="arc__item" href="/en/services/zero-trust-cybersecurity">
                <span className="arc__num">02</span>
                <span className="arc__name">Cybersecurity &amp; Law 25</span>
                <span className="arc__sub">Zero-Trust EDR/XDR, HRM &amp; CAI compliance</span>
              </a>
              <a className="arc__item" href="/en/services/fde">
                <span className="arc__num">03</span>
                <span className="arc__name">Artificial Intelligence</span>
                <span className="arc__sub">Embedded AI Engineering (FDE) in 30 days</span>
              </a>
              <a className="arc__item" href="/en/services/scale-ai-essor-grants">
                <span className="arc__num">04</span>
                <span className="arc__name">Grants &amp; Funding</span>
                <span className="arc__sub">Up to 85% via Scale AI, ESSOR &amp; CDAP</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section team">
          <div className="container team__inner">
            <span className="label">Our Methodology</span>
            <h2 className="team__title">
              A structured approach<br />for your IT &amp; AI projects
            </h2>
            <div className="team__grid">
              <article className="sys-card">
                <span className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 11h18" />
                    <path d="M8 15h3" />
                  </svg>
                </span>
                <h3>Clear priorities and measurable deliverables</h3>
                <p>
                  We build a technology roadmap aligned with your business
                  objectives. Every initiative is scheduled, documented, and
                  backed by a strict Service Level Agreement (SLA).
                </p>
              </article>
              <article className="sys-card">
                <span className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <h3>Government grant advisory &amp; structuring</h3>
                <p>
                  Our specialists prepare and defend your funding applications
                  (Scale AI, ESSOR, CDAP) to reduce your technology adoption
                  costs by up to 85%.
                </p>
              </article>
              <article className="sys-card">
                <span className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                  </svg>
                </span>
                <h3>Monthly security &amp; governance reports</h3>
                <p>
                  Each month, leadership receives a clear executive scorecard:
                  server uptime, patches applied, threats neutralized, and
                  recommended next steps.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="separates">
          <div className="container">
            <h2 className="separates__title">
              Infrastructure, security<br />and operational intelligence
            </h2>
            <div className="separates__panel">
              <div className="separates__text-col">
                <div className="separates__item" role="button" tabIndex={0} aria-expanded="true">
                  <span className="separates__num">01</span>
                  <h3>Proactive Management &amp; 24/7 Support</h3>
                  <p>
                    We prevent outages before they disrupt your teams. Your
                    workstations, servers, and networks are monitored around the
                    clock and tuned for frictionless productivity.
                  </p>
                </div>
                <div className="separates__item" role="button" tabIndex={0} aria-expanded="false">
                  <span className="separates__num">02</span>
                  <h3>Zero-Trust Cybersecurity &amp; Law 25</h3>
                  <p>
                    We harden your data against ransomware and intrusions with
                    advanced EDR/XDR telemetry while keeping your organization
                    aligned with Quebec legal standards.
                  </p>
                </div>
                <div className="separates__item" role="button" tabIndex={0} aria-expanded="false">
                  <span className="separates__num">03</span>
                  <h3>Sovereign AI Agent Integration</h3>
                  <p>
                    Move from theory to results: we deploy specialized, secure
                    AI agents that automate core workflows and multiply your
                    team&apos;s output.
                  </p>
                </div>
                <a className="separates__item separates__item--link" href="/en/services/zero-trust-cybersecurity">
                  <span className="separates__num">04</span>
                  <h3>Data Sovereignty &amp; Hybrid Cloud <span aria-hidden="true">↗</span></h3>
                  <p>
                    Certified Canadian hosting, immutable backups, and tested
                    disaster recovery playbooks to safeguard your digital assets
                    at all times.
                  </p>
                </a>
              </div>
              <div className="separates__visuals" aria-hidden="true">
                <div className="separates__visual separates__visual--1 is-active">
                  <span className="separates__badge">01 · Proactive IT Management</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">24/7 Monitoring &amp; Support</p>
                    <span className="separates__metric">&lt; 15 min critical SLA · Montreal</span>
                  </div>
                </div>
                <div className="separates__visual separates__visual--2">
                  <span className="separates__badge">02 · Quebec Cybersecurity</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Zero-Trust &amp; Law 25</p>
                    <span className="separates__metric">SentinelOne EDR/XDR · CAI Register</span>
                  </div>
                </div>
                <div className="separates__visual separates__visual--3">
                  <span className="separates__badge">03 · MIP &amp; FDE Model</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Sovereign AI Agents</p>
                    <span className="separates__metric">30-day deployment · Scale AI / ESSOR</span>
                  </div>
                </div>
                <div className="separates__visual separates__visual--4">
                  <span className="separates__badge">04 · Canadian Resilience</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Hybrid Cloud &amp; Immutability</p>
                    <span className="separates__metric">Azure Canada East · Veeam 3-2-1-1-0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section blogteaser">
          <div className="container">
            <h2 className="blogteaser__title">
              Guides &amp; Insights<br />for local business leaders
            </h2>
            <div className="blogteaser__grid">
              {recentPosts.map((post) => (
                <article key={post._id} className="post-card">
                  <a
                    href={post.href}
                    className={`post-card__media${
                      post.applyBlueDither ? " stigma-blue-dither" : ""
                    }`}
                  >
                    <img
                      className="post-card__img"
                      src={post.coverUrl}
                      alt={post.coverAlt}
                      width="1440"
                      height="1008"
                      loading="lazy"
                    />
                  </a>
                  <div className="post-card__meta">
                    <span className="post-card__tag">{post.categoryTitle}</span>
                    <span>{formatDateByLang(post.publishedAt, "en")}</span>
                  </div>
                  <h3>
                    <a href={post.href}>{post.title}</a>
                  </h3>
                  <a className="post-card__link" href={post.href}>
                    Read article →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Speak with our certified Montreal experts. We will analyze your technology maturity and guide you toward the highest-impact solutions and grants."
        closerCtaLabel="Contact Us"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
