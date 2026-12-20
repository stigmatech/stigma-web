import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import { HeaderEn, FooterEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Human Risk Management (HRM) & Law 25 | Stigma Technologies",
  description:
    "Reduce human cyber risk with Stigma Technologies’ automated Human Risk Management program: individual risk scoring, adaptive micro-training, phishing simulations, Dark Web monitoring, and signed Law 25 policies.",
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
      "Live human risk scoring, adaptive micro-training, automated phishing simulations, Dark Web monitoring, and Law 25 policy governance.",
    url: "https://stigmatech.ca/en/services/human-risk-management",
    locale: "en_CA",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      inLanguage: "en-CA",
      name: "Human Risk Management (HRM)",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: "CA-QC",
      url: "https://stigmatech.ca/en/services/human-risk-management",
      description:
        "Comprehensive automated Human Risk Management program combining individual risk scoring, adaptive training, phishing simulations, Dark Web monitoring, and Law 25-compliant policy attestations.",
    },
    {
      "@type": "FAQPage",
      inLanguage: "en-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Human Risk Management (HRM) compared to traditional cybersecurity training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Traditional training plays the same generic video once a year. Human Risk Management measures each employee’s real risk by combining training gaps, phishing simulation behavior, Dark Web credential exposure, and Microsoft 365 privileges to automatically trigger the right remediation.",
          },
        },
        {
          "@type": "Question",
          name: "How much time does the program require from our employees?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Less than 5 to 10 minutes per month. Micro-trainings are short, interactive, available in English and French, and personalized to each user’s actual gaps.",
          },
        },
        {
          "@type": "Question",
          name: "Is it compatible with Microsoft 365 and Google Workspace?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Syncing with Microsoft Entra ID (Microsoft 365) and Google Workspace takes minutes: new hires are enrolled automatically and risks related to MFA or elevated privileges feed directly into the risk score.",
          },
        },
        {
          "@type": "Question",
          name: "How does this program help with Law 25 and cyber insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cyber insurers and the CAI require tangible proof of continuous awareness training, phishing simulations, and signed policies. You receive monthly executive reports and timestamped attestations ready for audits.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "en-CA",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://stigmatech.ca/en",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Human Risk Management (HRM)",
          item: "https://stigmatech.ca/en/services/human-risk-management",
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
        <span class="label">Human Risk Management (HRM) · Cybersecurity &amp; Law 25</span>
        <h1 class="svc-hero__title"><span>Human Risk Management</span>: reduce human cyber risk</h1>
        <p class="svc-hero__sub">Over 80% of cyber incidents involve human error. Stigma Technologies deploys an automated Human Risk Management program: continuous individual risk scoring, adaptive micro-training, phishing simulations, Dark Web monitoring, and signed Law 25 policies.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact?service=email-security">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Request a human risk report</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">Direct sync with Microsoft 365 &amp; Google Workspace, Law 25 due diligence proof, and cyber insurance compliance. <a href="/en/law-25-diagnostic">Test your Law 25 compliance ↗</a></p>
      </div>
    </section>

    <!-- 3 HRM PILLARS -->
    <section class="astro-services section" id="services" aria-labelledby="hrm-pillars-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Human Risk Intelligence</span>
          <h2 data-no-roll id="hrm-pillars-title">Turn your employees into a true human firewall.</h2>
          <p>Go beyond generic annual videos: measure every user’s real risk, automate targeted awareness, and prove continuous due diligence.</p>
        </div>
        <div class="service-choices">
          <a class="service-choice" href="#risk-score">
            <span class="service-choice__top"><span>01 · Risk Score &amp; Toxic Combinations</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
            <h3>Spot exposed profiles in real time.</h3>
            <p>An individual human risk score combining training, phishing clicks, Dark Web leaks, and Microsoft 365 privileges.</p>
            <span class="service-choice__link">Explore the risk score <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#training-phishing">
            <span class="service-choice__top"><span>02 · Micro-Learning &amp; Phishing</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span>
            <h3>Adaptive training &amp; simulations.</h3>
            <p>Personalized 5-min/month tracks and automated phishing campaigns with instant point-of-click remediation.</p>
            <span class="service-choice__link">Explore continuous training <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#darkweb-policies">
            <span class="service-choice__top"><span>03 · Dark Web &amp; Policies</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span>
            <h3>Monitored credentials &amp; Law 25 proof.</h3>
            <p>Continuous detection of compromised passwords and traceable e-signatures for your internal policies.</p>
            <span class="service-choice__link">Explore governance <span aria-hidden="true">↗</span></span>
          </a>
        </div>
        <div class="client-proof">
          <p>Synced with your security ecosystem</p>
          <img src="/assets/img/partners/Microsoft.png" alt="Microsoft 365 & Entra ID" width="132" height="32" loading="lazy" style="object-fit:contain;max-height:26px">
          <img src="/assets/img/partners/sentinelOne.png" alt="SentinelOne" width="140" height="32" loading="lazy" style="object-fit:contain;max-height:26px">
          <img src="/assets/img/partners/ProofPoint.png" alt="Proofpoint" width="128" height="32" loading="lazy" style="object-fit:contain;max-height:26px">
          <img src="/assets/img/partners/fortinet.svg" alt="Fortinet" width="124" height="24" loading="lazy" style="object-fit:contain;max-height:18px">
          <span>Microsoft Entra ID · Google Workspace · Law 25 Compliance</span>
        </div>
      </div>
    </section>

    <!-- 2 TARGET AUDIENCES: IT MANAGER vs SMB OWNER -->
    <section class="section evo" id="for-who" aria-labelledby="hrm-audiences-title">
      <div class="container">
        <div class="evo__head">
          <span class="label">Two delivery models</span>
          <h2 class="evo__heading" id="hrm-audiences-title">Built for both the IT Manager and the SMB Owner</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Co-managed mode · With your internal team</span>
              <span class="evo__coltitle">For the IT Manager</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </span>
                <h3>Automate awareness without burdening your team</h3>
                <p>Sync Microsoft Entra ID or Google Workspace in 15 minutes: automatic new-hire enrollment, continuous phishing simulations, and triggered micro-training with zero manual upkeep.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
                </span>
                <h3>Surgical visibility into toxic combinations</h3>
                <p>Instantly pinpoint high-privilege accounts lacking strict MFA or exposed on the Dark Web, and present a clear monthly scorecard to your executive committee.</p>
              </article>
            </div>
          </div>

          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">100% turnkey mode · No internal IT team needed</span>
              <span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>For the SMB Owner</span></span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </span>
                <h3>Zero jargon, zero admin: Stigma runs everything for you</h3>
                <p>No internal IT department? Our Montreal team configures your campaigns, monitors results, intervenes the moment a password leaks on the Dark Web, and supports your staff in English and French.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>
                </span>
                <h3>One score out of 100 and your Law 25 evidence ready</h3>
                <p>You receive a simple monthly executive summary showing whether your teams are protected, along with every signed attestation required by your cyber insurer and Law 25.</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DETAIL SECTION 1: HUMAN RISK SCORE & TOXIC COMBINATIONS -->
    <section class="astro-detail section" id="risk-score" aria-labelledby="score-risque-title">
      <div class="container detail-grid">
        <div class="detail-copy">
          <span class="label">Human Risk Intelligence</span>
          <h2 data-no-roll id="score-risque-title">A live human risk score — down to toxic combinations.</h2>
          <p>Firewalls and antivirus are not enough when an employee reuses a compromised password or clicks a fraudulent invoice. Our platform continuously aggregates real behaviors to assign a <strong>dynamic human risk score</strong> to each user and to your entire organization.</p>
          <p>By cross-referencing your Microsoft 365 or Google Workspace directories, we immediately surface <strong>toxic combinations</strong>—such as an executive or administrator with privileged access, weak MFA, and a password leaked on the Dark Web.</p>
          <ul class="detail-list">
            <li>Organization-wide and individual risk scores updated automatically in real time</li>
            <li>Detection of toxic combinations (admin privileges + leak + phishing failure)</li>
            <li>Guided remediation actions: MFA enforcement, password reset, and targeted module</li>
            <li>Executive dashboard ready for your board of directors and cyber insurers</li>
          </ul>
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact?service=email-security">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Assess your human risk</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>

        <div class="service-visual publishing-visual" role="img" aria-label="Illustrative preview of the Stigma Human Risk Management console showing a human maturity index of 86 out of 100 and a 78 percent reduction in phishing clicks within 90 days.">
          <span class="visual-caption">Stigma HRM Console · illustrative data</span>
          <div class="launch-board">
            <div class="launch-heading">
              <img src="/assets/img/mark.svg" alt="" width="24" height="24" loading="lazy">
              <span>Stigma Human Risk</span>
              <span class="launch-status"><i></i>Entra ID analysis active</span>
            </div>
            <div class="launch-page">
              <div class="launch-page__copy">
                <span>LIVE HUMAN RISK</span>
                <strong>Critical profiles,<br>flagged before an attack.</strong>
                <div class="launch-lines"><i></i><i></i></div>
                <span class="launch-page__button">Executive report <span>↗</span></span>
              </div>
              <div class="launch-sections">
                <span class="launch-sections__label">Correlated signals</span>
                <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM3 8h14M11 8v8"></path></svg><span>Toxic combinations</span><i>✓</i></div>
                <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 8h8M6 11h6"></path></svg><span>Dark Web leaks</span><i>✓</i></div>
                <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 9h8v4H6z"></path></svg><span>Law 25 policies</span><i>✓</i></div>
                <span class="launch-sections__saved"><i></i>Automated remediation active</span>
              </div>
            </div>
            <div class="launch-checks">
              <span><i>✓</i>Microsoft 365 Sync</span>
              <span><i>✓</i>English &amp; French</span>
              <span><i>✓</i>Cyber insurance proof</span>
            </div>
            <div class="launch-publish">
              <span>Managed monthly by our Montreal team</span>
              <b>Monthly board score <span aria-hidden="true">↗</span></b>
            </div>
          </div>
          <div class="launch-metrics">
            <div class="metric-widget">
              <span class="widget-label">Human maturity</span>
              <div class="metric-widget__value">
                <strong>86<small>/100</small></strong>
                <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="score-track" cx="22" cy="22" r="18"></circle><circle class="score-line" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="86 100"></circle></svg>
              </div>
              <p>+34 pts within 90 days of launch</p>
              <div class="widget-bars" aria-hidden="true"><i style="--bar:44%;--delay:0s"></i><i style="--bar:56%;--delay:-0.4s"></i><i style="--bar:68%;--delay:-0.8s"></i><i style="--bar:75%;--delay:-1.2s"></i><i style="--bar:82%;--delay:-1.6s"></i><i style="--bar:92%;--delay:-2s"></i></div>
            </div>
            <div class="metric-widget metric-widget--ai">
              <span class="widget-label">Phishing clicks</span>
              <div class="metric-widget__value">
                <strong>-78<small>%</small></strong>
              </div>
              <p>Average drop after 3 simulations</p>
              <div class="widget-engines" style="color:#0004f6">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container proof-pair">
        <a href="/en/law-25-diagnostic">
          <span class="proof-tag">Free tool · 3 minutes</span>
          <h3>Score your Law 25 compliance out of 100.</h3>
          <p>Documented employee awareness is one of the 4 core pillars inspected by the CAI and cyber insurers.</p>
          <span class="text-link">Take the free diagnostic <span aria-hidden="true">↗</span></span>
        </a>
        <a href="/en/services/zero-trust-cybersecurity">
          <span class="proof-tag">Defense in depth</span>
          <h3>Pair HRM with our Zero-Trust Cybersecurity.</h3>
          <p>Protect endpoints with 24/7 SentinelOne EDR/XDR and email with Proofpoint for layered protection.</p>
          <span class="text-link">Explore Zero-Trust <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </section>

    <!-- DETAIL SECTION 2: ADAPTIVE MICRO-TRAINING & PHISHING (DARK) -->
    <section class="astro-detail astro-detail--dark section" id="training-phishing" aria-labelledby="formation-title">
      <div class="container detail-grid detail-grid--reverse">
        <div class="detail-copy">
          <span class="label">Adaptive training &amp; Automated simulations</span>
          <h2 data-no-roll id="formation-title">Targeted micro-training and phishing simulations on autopilot.</h2>
          <p>Say goodbye to annual two-hour sessions nobody remembers. Every employee starts with a brief diagnostic that pinpoints their exact gaps, then follows a personalized track of <strong>interactive micro-modules (3 to 5 minutes per month)</strong> in English or French.</p>
          <p>In parallel, our automated engine runs <strong>realistic phishing simulations</strong> (fake Microsoft 365 alerts, vendor invoices, HR notices, parcel updates, AI social engineering). Anyone who clicks or enters credentials is immediately enrolled in a corrective micro-module with zero manual effort from IT.</p>
          <ul class="detail-list">
            <li>400+ realistic phishing templates and custom campaigns tailored to the Quebec context</li>
            <li>12-month adaptive learning paths with automatic reminders and new-hire onboarding</li>
            <li>Instant remediation at the exact moment a mistake occurs (peak teachable moment)</li>
            <li>Click rates and threat reporting rates tracked by department every month</li>
          </ul>
          <div class="astro-actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact?service=email-security">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Launch a phishing test</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="quiet-link" href="/en/services/email-security-proofpoint">Proofpoint Email Security <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div class="service-visual visibility-visual" role="img" aria-label="Illustrative awareness and phishing resilience board showing 94 percent completion of adaptive training and measured progress across 4 tracks.">
          <span class="visual-caption">Monthly team tracking · illustrative data</span>
          <div class="visibility-top">
            <div>
              <span class="widget-label">Completion &amp; vigilance rate</span>
              <strong>94<small>%</small></strong>
              <p>Employees trained and evaluated continuously</p>
            </div>
            <svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle class="score-track" cx="50" cy="50" r="40"></circle>
              <circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="94 100"></circle>
              <path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path>
            </svg>
          </div>
          <div class="engine-breakdown">
            <div class="engine-breakdown__heading"><span>HRM Track</span><span>Team performance</span></div>
            <div class="engine-metric" style="--delay:0s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              <span>Micro-learning</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:96%"></i></div>
              <b>96<small> %</small></b>
            </div>
            <div class="engine-metric" style="--delay:-1.4s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00e5ff" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>Anti-phishing</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:92%"></i></div>
              <b>92<small> %</small></b>
            </div>
            <div class="engine-metric" style="--delay:-2.8s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <span>Signed policies</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:98%"></i></div>
              <b>98<small> %</small></b>
            </div>
            <div class="engine-metric" style="--delay:-4.2s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00e5ff" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>
              <span>HR onboarding</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div>
              <b>Auto</b>
            </div>
          </div>
          <div class="visibility-process">
            <span><i></i>Assess gaps</span><b aria-hidden="true">→</b>
            <span><i></i>Simulate attacks</span><b aria-hidden="true">→</b>
            <span><i></i>Fix in 5 min</span>
          </div>
          <p class="visibility-footnote">Every completion generates a timestamped certificate archived in your compliance binder.</p>
        </div>
      </div>
    </section>

    <!-- DETAIL SECTION 3: DARK WEB & LAW 25 POLICY GOVERNANCE -->
    <section class="astro-detail section" id="darkweb-policies" aria-labelledby="darkweb-title">
      <div class="container detail-grid">
        <div class="detail-copy">
          <span class="label">Dark Web Monitoring &amp; Policy Governance</span>
          <h2 data-no-roll id="darkweb-title">Catch exposed credentials and automate policy sign-offs.</h2>
          <p>Attackers heavily exploit corporate passwords from past data breaches to break into Microsoft 365 or VPN accounts. Our Dark Web monitoring continuously scans your corporate domains and links every exposure directly to the affected employee’s risk profile to trigger rapid remediation.</p>
          <p>On the governance side, distribute essential policies in one click (Law 25 privacy, information security, generative AI usage, remote work) and automatically track e-signatures and reminders all the way to 100% completion.</p>
          <ul class="detail-list">
            <li>Continuous Dark Web monitoring across all your corporate domains</li>
            <li>Immediate alerts on credential exposure with remediation tracking</li>
            <li>Ready-to-use policy library with timestamped electronic signatures</li>
            <li>Instant audit export for the CAI (Law 25), SOC 2, ISO 27001, and cyber insurers</li>
          </ul>
          <p class="detail-note">Your Privacy Officer (RPRP) has an always-current register proving who read and signed every policy, and on which exact date.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact?service=loi-25">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Protect your teams today</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>

        <div class="service-visual application-visual" role="img" aria-label="Illustrative interface of the policy governance and Dark Web monitoring portal showing Law 25 signatures and credential alerts.">
          <span class="visual-caption">Dark Web &amp; Policies Portal · illustrative view</span>
          <div class="app-window">
            <div class="app-sidebar">
              <span class="app-brand" aria-hidden="true">↗</span>
              <span class="active">Overview</span>
              <span>Dark Web</span>
              <span>Policies</span>
              <span>Attestations</span>
            </div>
            <div class="app-content">
              <span class="app-greeting">GOVERNANCE &amp; PROOF</span>
              <strong>Every policy signed,<br>every leak contained.</strong>
              <div class="session-card">
                <span>Active campaign</span>
                <b>Law 25 &amp; AI Usage Policy</b>
                <div><span>Electronic signature</span><i>98% signed</i></div>
                <span class="visual-button">Export PDF audit <span aria-hidden="true">↗</span></span>
              </div>
              <div class="progress-card">
                <span>Continuous Dark Web watch</span>
                <div><i></i><i></i><i></i><i></i></div>
                <small>Domains monitored 24/7 · Immediate alerts to Stigma SOC</small>
              </div>
            </div>
          </div>
          <div class="admin-slip">
            <span aria-hidden="true">✓</span>
            <div>
              <strong>Ready for the CAI &amp; your cyber insurers</strong>
              <span>Timestamped proof of training, simulations, and signed policies.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3-STEP ROLLOUT -->
    <section class="astro-process section" aria-labelledby="hrm-process-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Turnkey rollout</span>
          <h2 data-no-roll id="hrm-process-title">Live in under a week, with zero burden on your IT team.</h2>
          <p>Our Montreal specialists handle integration setup, campaign calibration, and monthly executive reporting for your leadership team.</p>
        </div>
        <ol class="process-grid">
          <li>
            <span class="process-number">01</span>
            <h3>Sync &amp; Baseline Report</h3>
            <p>Secure connection to Microsoft 365 or Google Workspace, Dark Web domain scan, and your initial human risk score.</p>
          </li>
          <li>
            <span class="process-number">02</span>
            <h3>Training, Phishing &amp; Policies</h3>
            <p>Automated launch of bilingual adaptive learning paths, continuous phishing simulations, and Law 25 policy sign-offs.</p>
          </li>
          <li>
            <span class="process-number">03</span>
            <h3>Ongoing Tracking &amp; Executive Report</h3>
            <p>Proactive remediation of toxic combinations and a monthly progress report ready for your board and cyber insurers.</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- FAQ -->
    <section class="astro-faq section" aria-labelledby="hrm-faq-title">
      <div class="container faq-grid">
        <div>
          <span class="label">Frequently Asked Questions</span>
          <h2 data-no-roll id="hrm-faq-title">Everything about Human Risk Management.</h2>
        </div>
        <div class="faq-items">
          <details>
            <summary><h3>What is the difference between Human Risk Management and traditional annual training?</h3><span aria-hidden="true">+</span></summary>
            <p>Traditional training plays the same generic content once a year without knowing who is genuinely vulnerable. Human Risk Management continuously measures each employee’s risk (gaps, phishing clicks, Dark Web leaks, privileges, and MFA) to focus effort exactly where your business is exposed.</p>
          </details>
          <details>
            <summary><h3>How much time does it take for employees each month?</h3><span aria-hidden="true">+</span></summary>
            <p>An average of 5 to 10 minutes per month. Micro-modules are short, interactive, and immediately applicable to daily work—driving completion rates above 90% without disrupting productivity.</p>
          </details>
          <details>
            <summary><h3>Are training modules and simulations available in French and English for Quebec?</h3><span aria-hidden="true">+</span></summary>
            <p>Yes. All micro-trainings, phishing simulations, policies, and executive reports are available in both English and French, tailored to Quebec’s Law 25 and Canadian regulatory requirements.</p>
          </details>
          <details>
            <summary><h3>How does this service help with cyber insurance renewal?</h3><span aria-hidden="true">+</span></summary>
            <p>Cyber insurers now require documented proof of annual training, regular phishing tests, and monitoring of compromised credentials. Our monthly reports deliver turnkey evidence that helps prevent surcharges or coverage exclusions.</p>
          </details>
          <details>
            <summary><h3>Can we get an initial human risk report before committing?</h3><span aria-hidden="true">+</span></summary>
            <p>Absolutely. We can run an initial Dark Web exposure scan of your domain and walk your leadership team through a full live demo of the human risk console.</p>
          </details>
        </div>
      </div>
    </section>

    <!-- CLOSING BAND -->
    <section class="astro-close section">
      <div class="container close-grid">
        <div>
          <span class="label">Measurable cybersecurity culture</span>
          <h2 data-no-roll>Measure and reduce your<br>human risk starting this month.</h2>
          <p>Get your initial Dark Web exposure scan and see how to automate staff awareness, phishing simulations, and Law 25 policies for your teams.</p>
        </div>
        <div class="close-action">
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact?service=email-security">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Request an HRM demo</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <p>Microsoft 365 sync, bilingual training, and Law 25 evidence included.</p>
          <a class="quiet-link" href="/en/schedule">Prefer to schedule a direct 15-min call? <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  </main>
`;

export default function HumanRiskManagementEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeaderEn activePath="/en/services/human-risk-management" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: mainContent }}
      />
      <GrantCapsule lang="en" variant="compliance" />
      <FooterEn />
    </>
  );
}
