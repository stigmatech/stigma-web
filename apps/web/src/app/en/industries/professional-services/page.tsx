import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Professional Services & Consulting Firms | Stigma Technologies",
  description:
    "Responsive 24/7 IT support, secure Microsoft 365 / Azure Canada environment, Law 25 compliance, and autonomous AI agents for consulting, engineering, and architecture firms in Montreal.",
  openGraph: {
    title: "Professional Services & Consulting Firms | Stigma Technologies",
    description:
      "Responsive 24/7 IT support, secure Microsoft 365 / Azure Canada environment, Law 25 compliance, and autonomous AI agents for consulting, engineering, and architecture firms in Montreal.",
    url: "https://stigmatech.ca/en/industries/professional-services",
    locale: "en_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/industries/professional-services",
    languages: {
      "fr-CA": "https://stigmatech.ca/secteurs/services-professionnels",
      "en-CA": "https://stigmatech.ca/en/industries/professional-services",
    },
  },
};

const content = `
  <main id="main">
    <section class="svc-hero">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Industries</span>
        <h1 class="svc-hero__title">Professional Services &amp; <span>Advisory Firms</span></h1>
        <p class="svc-hero__sub">In consulting firms, agencies, engineering practices, and architecture studios, your consultants and project directors bill by the hour—every IT outage erodes mandate profitability. Stigma Technologies deploys a modern Microsoft 365 collaboration environment, ultra-responsive technical support, and specialized AI agents to free your teams from repetitive work.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Consult an expert</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>
    </section>

    <section class="section evo">
      <div class="container">
        <div class="evo__head">
          <span class="label">Operational Obstacles</span>
          <h2 class="evo__heading">Where professional services firms lose time and mandates</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">The Problem</span>
              <span class="evo__coltitle">Ad-Hoc IT Management</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.25 4.75 6.1v5.4c0 4.2 2.9 7.6 7.25 9.25 4.35-1.65 7.25-5.05 7.25-9.25V6.1Z"></path><path d="m9 12.1 2.15 2.15L15.3 10.1"></path></svg>
                </span>
                <h3>Endless wait times for technical support</h3>
                <p>Your professionals lose valuable billable hours waiting for an access, printer, or cloud sync issue to be resolved right before a critical client deadline.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 20V19C1 15.134 4.13401 12 8 12V12C11.866 12 15 15.134 15 19V20"/><path d="M13 14V14C13 11.2386 15.2386 9 18 9V9C20.7614 9 23 11.2386 23 14V14.5"/><path d="M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z"/><path d="M18 9C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6C15 7.65685 16.3431 9 18 9Z"/></svg>
                </span>
                <h3>Shadow IT and intellectual property leaks</h3>
                <p>Without the right tools, employees rely on personal accounts (Dropbox, free ChatGPT, WhatsApp) to share confidential plans and reports, violating Law 25 and exposing trade secrets.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg>
                </span>
                <h3>Slow onboarding for new hires</h3>
                <p>Setting up a new employee takes days of manual configuration. Departures are not revoked immediately, leaving active credentials open to your confidential data.</p>
              </article>
            </div>
          </div>
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">The Solution</span>
              <span class="evo__coltitle evo__coltitle--brand">
                <img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57">
                <span>The Stigma MIP Model</span>
              </span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
                </span>
                <h3>Ultra-fast IT support &amp; Stigma Assist</h3>
                <p>Unlimited helpdesk for your teams with sub-15-minute response times, paired with our Stigma Assist AI agent that instantly resolves everyday requests (passwords, software access).</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.2718 10.445L18 2M9.31612 10.6323L5 2M12.7615 10.0479L8.835 2M14.36 2L13.32 4.5M6 16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16C18 12.6863 15.3137 10 12 10C8.68629 10 6 12.6863 6 16Z"/></svg>
                </span>
                <h3>Sovereign data protection &amp; Microsoft Purview</h3>
                <p>Automatic classification of client files, encryption of attachments, and blocking of unauthorized external transfers to guarantee strict Law 25 compliance.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg>
                </span>
                <h3>1-click automated onboarding &amp; offboarding</h3>
                <p>Zero-Touch Provisioning with Microsoft Autopilot and Apple Business Manager: new hires receive ready-to-work devices configured in minutes.</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section foundation">
      <div class="container">
        <div class="foundation__head">
          <div>
            <span class="label">Value Pillars</span>
            <h2 class="foundation__heading">Four commitments to power your firm’s productivity</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
            </span>
            <h3>Secure hybrid workplace</h3>
            <p>A seamless experience whether your consultants are in the office, on-site with a client, or working remotely—protected by multi-factor authentication (MFA) and conditional access.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
            </span>
            <h3>Unified Mac &amp; PC fleet management</h3>
            <p>Full support for mixed Apple macOS and Windows environments with standardized security policies and silent updates.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17.4V6.6C3 6.26863 3.26863 6 3.6 6H16.6789C16.8795 6 17.0668 6.10026 17.1781 6.26718L20.7781 11.6672C20.9125 11.8687 20.9125 12.1313 20.7781 12.3328L17.1781 17.7328C17.0668 17.8997 16.8795 18 16.6789 18H3.6C3.26863 18 3 17.7314 3 17.4Z" stroke-width="1.5"/></svg>
            </span>
            <h3>AI training and adoption (Copilot)</h3>
            <p>Hands-on workshops for your consultants on using generative AI responsibly and effectively in their analysis and drafting workflows.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H15M9 21V16M9 21H3.6C3.26863 21 3 20.7314 3 20.4V16.6C3 16.2686 3.26863 16 3.6 16H9M15 21V9M15 21H20.4C20.7314 21 21 20.7314 21 20.4V3.6C21 3.26863 20.7314 3 20.4 3H15.6C15.2686 3 15 3.26863 15 3.6V9M15 9H9.6C9.26863 9 9 9.26863 9 9.6V16" stroke-width="1.5"/></svg>
            </span>
            <h3>ESSOR &amp; Scale AI funding</h3>
            <p>Expert guidance to finance collaboration tool modernization and AI initiatives through Quebec and Canadian government grants.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section trust">
      <div class="container trust__inner">
        <div class="trust__head">
          <span class="label">Rigor &amp; Trust</span>
          <h2 class="dp__heading">The technological credibility your enterprise clients demand</h2>
          <p class="dp__sub">When an institutional prospect or large enterprise evaluates your service proposals, their security team reviews your digital maturity first.</p>
          <p class="trust__order">Four pillars audited during RFP evaluations:</p>
        </div>
        <ol class="trust__steps">
          <li class="trust__step">
            <span class="trust__num" aria-hidden="true">01</span>
            <div>
              <h3>Law 25 compliance and personal data protection</h3>
              <p>Documented governance policies, a designated Privacy Officer, and verifiable data destruction workflows at the end of client engagements.</p>
            </div>
          </li>
          <li class="trust__step">
            <span class="trust__num" aria-hidden="true">02</span>
            <div>
              <h3>Mobile device and remote laptop management</h3>
              <p>Full BitLocker and FileVault encryption across all laptops, with instant remote wipe in case of loss or theft.</p>
            </div>
          </li>
          <li class="trust__step">
            <span class="trust__num" aria-hidden="true">03</span>
            <div>
              <h3>Secure backups and seamless continuity</h3>
              <p>Immutable Veeam backup copies in sovereign Azure Canada cloud storage, ensuring no engagement data is ever lost.</p>
            </div>
          </li>
          <li class="trust__step">
            <span class="trust__num" aria-hidden="true">04</span>
            <div>
              <h3>Anti-phishing filtering and email protection</h3>
              <p>Advanced Proofpoint defense to neutralize partner impersonation attempts and protect your firm’s strategic communications.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="caseband">
      <div class="caseband__scene" aria-hidden="true"></div>
      <div class="container caseband__inner">
        <div class="caseband__content">
          <span class="label label--on-dark">Case Study</span>
          <h2 class="caseband__heading">Sovereign cloud migration and 24/7 support for an 85-employee engineering consulting firm.</h2>
          <p class="caseband__text">Full transition of on-premise file servers to Microsoft Azure Canada, hardening of engineering workstations with SentinelOne, and deployment of an unlimited helpdesk that cut downtime by 70%.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/case-studies">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Read the case study</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>
        <div class="caseband__media">
          <img src="/assets/img/covers/case-k2-group.jpg" alt="Consulting firm working on workstations secured by Stigma Technologies." width="1600" height="1067" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="ctaband">
      <div class="ctaband__scene" aria-hidden="true"></div>
      <div class="container ctaband__inner">
        <div class="ctaband__text">
          <span class="label label--on-dark">Audit &amp; Advisory</span>
          <h2 class="ctaband__heading">Review your firm’s IT efficiency and security posture</h2>
          <p class="ctaband__body">Book a 30-minute strategic consultation with our Montreal advisors to pinpoint your IT bottlenecks and maximize your grant funding.</p>
        </div>
        <div class="ctaband__side">
          <ul class="ctaband__points">
            <li>Analysis of your current technical support responsiveness and costs</li>
            <li>Law 25 compliance check on your collaboration tools</li>
            <li>Assessment of government grant opportunities (Scale AI &amp; ESSOR)</li>
          </ul>
          <div class="ctaband__actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book an appointment</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="ctaband__quiet" href="/en/services/managed-it">Explore our MIP managed services</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <div class="faq__head">
          <span class="label">Frequently Asked Questions</span>
          <h2 class="faq__heading">FAQ<br>Professional Services</h2>
        </div>
        <div class="faq__list" data-faq>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0">
                <span class="faq__q-text">Our consultants use both Macs and PCs. Can you manage both?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0">
              <div class="faq__panel-inner">
                <p>Yes, absolutely. We deliver unified management for hybrid macOS and Windows environments using Microsoft Intune and Jamf, with identical security standards and user experience across every platform.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1">
                <span class="faq__q-text">How do you prevent leaks of our clients’ strategic information?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1">
              <div class="faq__panel-inner">
                <p>We deploy Data Loss Prevention (DLP) policies, automatic encryption of confidential attachments, and restrict data downloads onto unauthorized personal devices.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2">
                <span class="faq__q-text">How long does it take to prepare a laptop for a new hire?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2">
              <div class="faq__panel-inner">
                <p>With automated cloud provisioning, the device can ship directly to the employee’s home. As soon as they power it on and sign in, their applications, profiles, and security policies install automatically in under 30 minutes.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3">
                <span class="faq__q-text">Do you offer fixed all-inclusive plans with no hidden fees?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3">
              <div class="faq__panel-inner">
                <p>Yes. Our MIP model operates on a predictable monthly per-user rate covering unlimited support, Zero-Trust cybersecurity, backups, and proactive Stigma Sentinel maintenance—with zero billing surprises.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
`;

export default function ProfessionalServicesEnPage() {
  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Professional Services\", \"item\": \"https://stigmatech.ca/en/industries/professional-services\"}]}, {\"@type\": \"Service\", \"name\": \"Professional Services\", \"serviceType\": \"Hybrid managed IT, Microsoft 365 governance, and private AI for professional services\", \"inLanguage\": \"en-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Quebec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/en/industries/professional-services\", \"description\": \"Secure hybrid IT, zero-touch Intune onboarding, and private AI knowledge assistants for accounting, engineering, and advisory firms.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"en-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Our consultants use both Macs and PCs. Can you manage both?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, absolutely. We deliver unified management for hybrid macOS and Windows environments using Microsoft Intune and Jamf, with identical security standards and user experience across every platform.\"}}, {\"@type\": \"Question\", \"name\": \"How do you prevent leaks of our clients\u2019 strategic information?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We deploy Data Loss Prevention (DLP) policies, automatic encryption of confidential attachments, and restrict data downloads onto unauthorized personal devices.\"}}, {\"@type\": \"Question\", \"name\": \"How long does it take to prepare a laptop for a new hire?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"With automated cloud provisioning, the device can ship directly to the employee\u2019s home. As soon as they power it on and sign in, their applications, profiles, and security policies install automatically in under 30 minutes.\"}}, {\"@type\": \"Question\", \"name\": \"Do you offer fixed all-inclusive plans with no hidden fees?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Our MIP model operates on a predictable monthly per-user rate covering unlimited support, Zero-Trust cybersecurity, backups, and proactive Stigma Sentinel maintenance\u2014with zero billing surprises.\"}}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link
        rel="stylesheet"
        href="/assets/css/industry-professional-services.css"
      />
      <HeaderEn activePath="/en/industries/professional-services" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <FooterEn />
    </>
  );
}
