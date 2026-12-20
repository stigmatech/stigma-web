import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Financial Services, FinTech & Accounting | Stigma Technologies",
  description:
    "Proactive IT management, Law 25 / OSFI compliance, Zero-Trust cybersecurity, and AI automation for financial institutions, fintechs, and accounting firms in Quebec.",
  openGraph: {
    title: "Financial Services, FinTech & Accounting | Stigma Technologies",
    description:
      "Proactive IT management, Law 25 / OSFI compliance, Zero-Trust cybersecurity, and AI automation for financial institutions, fintechs, and accounting firms in Quebec.",
    url: "https://stigmatech.ca/en/industries/financial-services-fintech",
    locale: "en_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/industries/financial-services-fintech",
    languages: {
      "fr-CA": "https://stigmatech.ca/secteurs/services-financiers-fintech",
      "en-CA": "https://stigmatech.ca/en/industries/financial-services-fintech",
    },
  },
};

const content = `
  <main id="main">
    <section class="svc-hero svc-hero--proof">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Industries</span>
        <h1 class="svc-hero__title">Financial Services, FinTech &amp; <span>Accounting</span></h1>
        <p class="svc-hero__sub">In Quebec and Canada’s financial sector, the slightest breach or operational failure creates major regulatory and financial exposure. Stigma Technologies deploys sovereign cloud infrastructure, proactive Zero-Trust cybersecurity, and specialized AI agents to audit, automate, and secure your operations 24/7.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Consult an IT expert</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">Strict regulatory compliance: Quebec Law 25, OSFI standards, SOC 2 Type II, and sovereign hosting in Canada. <a href="/en/case-studies">View our case studies ↗</a></p>
      </div>
    </section>

    <section class="section evo">
      <div class="container">
        <div class="evo__head">
          <span class="label">Challenges &amp; Risks</span>
          <h2 class="evo__heading">Where financial institutions and FinTechs expose themselves to penalties</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">The Problem</span>
              <span class="evo__coltitle">Traditional IT Provider (MSP)</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg>
                </span>
                <h3>Stressful Law 25 and OSFI compliance audits</h3>
                <p>Scattered data, no inventory of information assets, and no compliant incident register. During a CAI inspection, your firm risks financial penalties of up to $25M or 4% of worldwide turnover.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.80002 5.79999L4.60002 6.59998L6.60001 4.59999"/><path d="M3.80002 11.8L4.60002 12.6L6.60001 10.6"/><path d="M3.80002 17.8L4.60002 18.6L6.60001 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg>
                </span>
                <h3>Outdated perimeter security against ransomware</h3>
                <p>A basic workstation antivirus cannot detect sophisticated social engineering attacks, business email compromise (BEC), or banking data exfiltration.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2M15 4V6M15 4H10.5M3 10V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V10H3Z"/><path d="M3 10V6C3 4.89543 3.89543 4 5 4H7"/><path d="M7 2V6"/><path d="M21 10V6C21 4.89543 20.1046 4 19 4H18.5"/></svg>
                </span>
                <h3>Technical debt and time-consuming manual processes</h3>
                <p>Your professionals lose dozens of hours every week on bank reconciliations and manual entry in legacy software, without a safe path to integrate artificial intelligence.</p>
              </article>
            </div>
          </div>
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">The Solution</span>
              <span class="evo__coltitle evo__coltitle--brand">
                <img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57">
                <span>The Stigma MIP Approach</span>
              </span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
                </span>
                <h3>Automated Law 25 &amp; OSFI governance</h3>
                <p>Privacy Impact Assessments (PIAs), real-time incident register, end-to-end encryption, and sovereign Canadian hosting for verifiable compliance at any time.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.2718 10.445L18 2M9.31612 10.6323L5 2M12.7615 10.0479L8.835 2M14.36 2L13.32 4.5M6 16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16C18 12.6863 15.3137 10 12 10C8.68629 10 6 12.6863 6 16Z"/></svg>
                </span>
                <h3>Zero-Trust defense, EDR/XDR &amp; 24/7 SOC</h3>
                <p>SentinelOne and Bitdefender GravityZone on every endpoint, Proofpoint email gateway with link isolation, and strong MFA to block every intrusion attempt.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
                </span>
                <h3>Private AI agents &amp; Scale AI / ESSOR grants</h3>
                <p>Intelligent automation of your business workflows (reconciliations, document review, report generation) funded up to 85% through Quebec and federal government programs.</p>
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
            <span class="label">Industry Expertise</span>
            <h2 class="foundation__heading">Four technology pillars for financial services</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
            </span>
            <h3>Data sovereignty in Canada</h3>
            <p>Exclusive hosting on Microsoft Azure Canada Central (Toronto) and Canada East (Quebec City). Your financial data and client identities stay protected from foreign jurisdictions.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
            </span>
            <h3>Immutable backups &amp; Veeam continuity</h3>
            <p>Encrypted air-gapped backups and disaster recovery plans guaranteeing full restoration in under 15 minutes in the event of a cyberattack or outage.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
            </span>
            <h3>Stigma Sentinel: Predictive maintenance</h3>
            <p>Our proprietary AI monitors the health of your IT fleet 24/7, eliminates technical debt, and resolves over 80% of anomalies before they disrupt your team.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 15L5.5 15"/><path d="M16 4L8 4"/><path d="M9 4.5L9 10.2602C9 10.7376 8.82922 11.1992 8.51851 11.5617L3.48149 17.4383C3.17078 17.8008 3 18.2624 3 18.7398V19C3 20.1046 3.89543 21 5 21L19 21C20.1046 21 21 20.1046 21 19V18.7398C21 18.2624 20.8292 17.8008 20.5185 17.4383L15.4815 11.5617C15.1708 11.1992 15 10.7376 15 10.2602L15 4.5"/><path d="M12 9.01L12.01 8.99889"/><path d="M11 2.01L11.01 1.99889"/></svg>
            </span>
            <h3>Government grant optimization</h3>
            <p>End-to-end support to fund up to 85% of your digital transformation projects through Scale AI, Investissement Québec’s ESSOR program, and CDAP.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section dp">
      <div class="container dp__head">
        <span class="label">Regulation &amp; Trust</span>
        <h2 class="dp__heading">Regulatory compliance as a driver of institutional credibility</h2>
        <p class="dp__sub">In financial services, cybersecurity is not a mere technical line item—it is the foundation of trust for your clients, regulators, and institutional investors.</p>
      </div>
      <div class="container dp__cards">
        <article class="dp__card">
          <h3>End-to-end encryption &amp; biometric MFA</h3>
          <p>Strict identity management with Microsoft Entra ID, risk-based conditional access, and BitLocker/FileVault hardware encryption across all workstations.</p>
        </article>
        <article class="dp__card">
          <h3>Incident register and Law 25 reporting</h3>
          <p>Automated logging workflow and immediate notification process to Quebec’s Commission d’accès à l’information (CAI) in the event of a suspected breach.</p>
        </article>
        <article class="dp__card">
          <h3>Dark Web monitoring &amp; leak detection</h3>
          <p>Continuous monitoring of compromised credentials and data across underground networks, neutralizing account takeover risks before extortion attempts occur.</p>
        </article>
        <article class="dp__card">
          <h3>99.99% guaranteed availability</h3>
          <p>Redundant network infrastructure, high-performance managed firewalls, and secure connectivity for your offices and remote staff.</p>
        </article>
      </div>
    </section>

    <section class="section ans">
      <div class="container dp__head">
        <span class="label">Performance &amp; Key Figures</span>
        <h2 class="dp__heading">Measurable results supporting your growth</h2>
        <p class="dp__sub">Our financial-sector clients see an immediate drop in incidents and higher productivity through intelligent automation.</p>
      </div>
      <div class="container ans__stats">
        <article class="ans__stat">
          <span class="ans__num">99.99%</span>
          <span class="ans__what">guaranteed operational uptime</span>
          <span class="ans__src">Cloud and network infrastructure monitored 24/7</span>
        </article>
        <article class="ans__stat">
          <span class="ans__num">&lt; 15 min</span>
          <span class="ans__what">recovery time objective (RTO)</span>
          <span class="ans__src">Immutable backups and semi-annual tests</span>
        </article>
        <article class="ans__stat">
          <span class="ans__num">Up to 85%</span>
          <span class="ans__what">non-repayable grants</span>
          <span class="ans__src">Scale AI, ESSOR, and CDAP programs</span>
        </article>
        <article class="ans__stat">
          <span class="ans__num">100%</span>
          <span class="ans__what">data sovereignty in Canada</span>
          <span class="ans__src">Azure data centers in Montreal and Quebec City</span>
        </article>
      </div>
      <div class="container">
        <div class="ans__panel">
          <div class="ans__engines">
            <span class="label label--on-dark">Stigma Agentic Stack</span>
            <h3 class="ans__panel-heading">Automation of complex financial processes</h3>
            <ul class="ans__marks" aria-label="Integrated tools">
              <li>Microsoft Azure Canada</li>
              <li>SentinelOne XDR</li>
              <li>Proofpoint</li>
              <li>Veeam Backup</li>
            </ul>
            <p>Our dedicated AI agents extract, verify, and reconcile data from your financial statements, invoices, and regulatory reports with auditable precision.</p>
          </div>
          <div class="ans__how">
            <div class="ans__how-item">
              <h4>Zero leakage to public models</h4>
              <p>All of our artificial intelligence integrations run in private, isolated environments, ensuring your confidential data is never used to train third-party models.</p>
            </div>
            <div class="ans__how-item">
              <h4>Responsive technical support for your teams</h4>
              <p>Your brokers, portfolio managers, and accountants benefit from a direct, responsive support line staffed by our Montreal-based specialists.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="caseband">
      <div class="caseband__scene" aria-hidden="true"></div>
      <div class="container caseband__inner">
        <div class="caseband__content">
          <span class="label label--on-dark">Case Study</span>
          <h2 class="caseband__heading">Cloud modernization and Law 25 compliance for a Montreal firm.</h2>
          <p class="caseband__text">Full migration of aging on-premise servers to Microsoft 365 and Azure Canada Central, deployment of SentinelOne EDR/XDR protection, and automation of 45 hours per month of accounting reconciliation via Scale AI-funded AI agents.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/case-studies">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Explore our case studies</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>
        <div class="caseband__media">
          <img src="/assets/img/covers/aeo-vs-seo-what-changes-for-marketing-teams.jpg" alt="Modern workstation displaying the Stigma Sentinel dashboard." width="1600" height="1067" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="ctaband">
      <div class="ctaband__scene" aria-hidden="true"></div>
      <div class="container ctaband__inner">
        <div class="ctaband__text">
          <span class="label label--on-dark">Strategic Consultation</span>
          <h2 class="ctaband__heading">Assess your firm’s technology and regulatory maturity</h2>
          <p class="ctaband__body">Book a 30-minute call with our IT &amp; AI experts in Montreal to audit your Law 25 compliance, security posture, and eligible government grants.</p>
        </div>
        <div class="ctaband__side">
          <ul class="ctaband__points">
            <li>Rapid diagnostic of your Law 25 and OSFI compliance gaps</li>
            <li>Ransomware risk and endpoint vulnerability assessment</li>
            <li>Precise calculation of available Scale AI and ESSOR funding</li>
          </ul>
          <div class="ctaband__actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Schedule a 30-min call</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="ctaband__quiet" href="/en/services/law-25-compliance">Learn more about our Law 25 audit</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <div class="faq__head">
          <span class="label">Frequently Asked Questions</span>
          <h2 class="faq__heading">FAQ<br>Financial Services &amp; FinTech</h2>
        </div>
        <div class="faq__list" data-faq>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0">
                <span class="faq__q-text">How does Stigma Technologies ensure Quebec Law 25 compliance?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0">
              <div class="faq__panel-inner">
                <p>We implement a complete framework: rigorous inventory of personal information held, Privacy Impact Assessments (PIAs), automated security incident register, data retention and secure destruction policies, and ongoing support for your Privacy Officer.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1">
                <span class="faq__q-text">Does our financial data remain strictly hosted in Canada?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1">
              <div class="faq__panel-inner">
                <p>Absolutely. We configure your cloud environments exclusively in Canadian data centers (Azure Canada Central in Toronto and Azure Canada East in Quebec City). Your data never crosses borders and stays shielded from foreign extraterritorial laws.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2">
                <span class="faq__q-text">Which grants apply to our technology projects?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2">
              <div class="faq__panel-inner">
                <p>Quebec financial institutions, accounting firms, and fintechs can access the Scale AI program (funding up to 50% of eligible costs), Investissement Québec’s ESSOR program (digitization and productivity stream), as well as provincial tax credits for advanced technology integration.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3">
                <span class="faq__q-text">How fast is your response time during an emergency or incident?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3">
              <div class="faq__panel-inner">
                <p>Through our Stigma Sentinel platform and Montreal-based IT analyst team, critical alerts are handled in under 15 minutes. In addition, 80% of system anomalies are detected and resolved before they ever impact your staff’s work.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
`;

export default function FinancialServicesFintechEnPage() {
  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Financial Services & FinTech\", \"item\": \"https://stigmatech.ca/en/industries/financial-services-fintech\"}]}, {\"@type\": \"Service\", \"name\": \"Financial Services & FinTech\", \"serviceType\": \"Managed IT, Zero-Trust cybersecurity, and Law 25 compliance for financial firms\", \"inLanguage\": \"en-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Quebec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/en/industries/financial-services-fintech\", \"description\": \"Managed IT, Zero-Trust cybersecurity, and Law 25 / AMF compliance for financial services and FinTech organizations in Quebec.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"en-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How does Stigma Technologies ensure Quebec Law 25 compliance?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We implement a complete framework: rigorous inventory of personal information held, Privacy Impact Assessments (PIAs), automated security incident register, data retention and secure destruction policies, and ongoing support for your Privacy Officer.\"}}, {\"@type\": \"Question\", \"name\": \"Does our financial data remain strictly hosted in Canada?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Absolutely. We configure your cloud environments exclusively in Canadian data centers (Azure Canada Central in Toronto and Azure Canada East in Quebec City). Your data never crosses borders and stays shielded from foreign extraterritorial laws.\"}}, {\"@type\": \"Question\", \"name\": \"Which grants apply to our technology projects?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Quebec financial institutions, accounting firms, and fintechs can access the Scale AI program (funding up to 50% of eligible costs), Investissement Qu\u00e9bec\u2019s ESSOR program (digitization and productivity stream), as well as provincial tax credits for advanced technology integration.\"}}, {\"@type\": \"Question\", \"name\": \"How fast is your response time during an emergency or incident?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Through our Stigma Sentinel platform and Montreal-based IT analyst team, critical alerts are handled in under 15 minutes. In addition, 80% of system anomalies are detected and resolved before they ever impact your staff\u2019s work.\"}}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/industry-fintech-ai.css" />
      <HeaderEn activePath="/en/industries/financial-services-fintech" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <FooterEn />
    </>
  );
}
