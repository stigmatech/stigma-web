import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Advanced Manufacturing, Industry 4.0 & Retail | Stigma Technologies",
  description:
    "Industrial SCADA/IoT cybersecurity, 99.99% critical uptime, Stigma Sentinel predictive maintenance, and ESSOR / Scale AI grants in Quebec.",
  openGraph: {
    title: "Advanced Manufacturing, Industry 4.0 & Retail | Stigma Technologies",
    description:
      "Industrial SCADA/IoT cybersecurity, 99.99% critical uptime, Stigma Sentinel predictive maintenance, and ESSOR / Scale AI grants in Quebec.",
    url: "https://stigmatech.ca/en/industries/manufacturing-retail",
    locale: "en_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/industries/manufacturing-retail",
    languages: {
      "fr-CA": "https://stigmatech.ca/secteurs/manufacturier-commerce",
      "en-CA": "https://stigmatech.ca/en/industries/manufacturing-retail",
    },
  },
};

const content = `
  <main id="main">
    <section class="svc-hero">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Industries</span>
        <h1 class="svc-hero__title">Advanced Manufacturing, Industry 4.0 &amp; <span>Retail</span></h1>
        <p class="svc-hero__sub">In smart factories and omnichannel retail businesses, the boundary between administrative IT and operational technology (OT) is disappearing. A cyberattack on your office workstations can bring production lines and online stores to a standstill. Stigma Technologies protects your plants with airtight segmentation, 99.99% guaranteed uptime, and ESSOR / Scale AI grants covering up to 85%.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Secure your plants &amp; systems</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>
    </section>

    <section class="section evo">
      <div class="container">
        <div class="evo__head">
          <span class="label">Industrial Vulnerabilities</span>
          <h2 class="evo__heading">Why manufacturing SMBs and retailers have become prime targets</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">The Problem</span>
              <span class="evo__coltitle">Traditional IT Management</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
                </span>
                <h3>Full plant shutdown caused by ransomware</h3>
                <p>Cybercriminals know that a halted factory costs tens of thousands of dollars per day. They exploit flat, unsegmented networks to encrypt both your ERP servers and SCADA controllers.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H15M9 21V16M9 21H3.6C3.26863 21 3 20.7314 3 20.4V16.6C3 16.2686 3.26863 16 3.6 16H9M15 21V9M15 21H20.4C20.7314 21 21 20.7314 21 20.4V3.6C21 3.26863 20.7314 3 20.4 3H15.6C15.2686 3 15 3.26863 15 3.6V9M15 9H9.6C9.26863 9 9 9.26863 9 9.6V16" stroke-width="1.5"/></svg>
                </span>
                <h3>Shop floor tied to an outdated network</h3>
                <p>Legacy industrial machinery running unpatched, vulnerable versions of Windows, and PLCs exposed externally without a secured gateway.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.80002 5.79999L4.60002 6.59998L6.60001 4.59999"/><path d="M3.80002 11.8L4.60002 12.6L6.60001 10.6"/><path d="M3.80002 17.8L4.60002 18.6L6.60001 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg>
                </span>
                <h3>Automation gap and slow AI adoption</h3>
                <p>Difficulty recruiting skilled labor, manual inventory workflows, and lack of predictive maintenance causing unplanned mechanical breakdowns.</p>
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
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
                </span>
                <h3>Airtight OT/IT micro-segmentation &amp; Zero-Trust</h3>
                <p>Industrial NGFW firewalls hermetically isolating SCADA/PLC production lines from the office network, stopping malware from ever jumping from a desktop to a machine tool.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg>
                </span>
                <h3>Stigma Sentinel: 24/7 predictive maintenance</h3>
                <p>Continuous monitoring of manufacturing servers, network links, and quality-control stations. Hardware and load anomalies are addressed before causing downtime.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14V6M14 14L20.1023 17.487C20.5023 17.7156 21 17.4268 21 16.9661V3.03391C21 2.57321 20.5023 2.28439 20.1023 2.51296L14 6M14 14H7C4.79086 14 3 12.2091 3 10V10C3 7.79086 4.79086 6 7 6H14" stroke-width="1.5"/><path d="M7.75716 19.3001L7 14H11L11.6772 18.7401C11.8476 19.9329 10.922 21 9.71716 21C8.73186 21 7.8965 20.2755 7.75716 19.3001Z" stroke-width="1.5"/></svg>
                </span>
                <h3>ESSOR and Scale AI funding up to 85%</h3>
                <p>Turnkey support to secure Investissement Québec (ESSOR) and federal (Scale AI) grants to finance your Industry 4.0 plant modernization.</p>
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
            <span class="label">Industrial Expertise</span>
            <h2 class="foundation__heading">Four concrete solutions for manufacturers and retailers</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
            </span>
            <h3>Shop-floor systems security (OT/SCADA)</h3>
            <p>Controlled remote access for equipment vendors via Zero-Trust gateways, without ever exposing your production network.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 20V4M17 4L20 7M17 4L14 7"/><path d="M7 4V20M7 20L10 17M7 20L4 17"/></svg>
            </span>
            <h3>99.99% guaranteed uptime for e-commerce</h3>
            <p>Resilient cloud architectures built to absorb traffic surges during seasonal sales and promotions without ever slowing checkout.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H15M9 21V16M9 21H3.6C3.26863 21 3 20.7314 3 20.4V16.6C3 16.2686 3.26863 16 3.6 16H9M15 21V9M15 21H20.4C20.7314 21 21 20.7314 21 20.4V3.6C21 3.26863 20.7314 3 20.4 3H15.6C15.2686 3 15 3.26863 15 3.6V9M15 9H9.6C9.26863 9 9 9.26863 9 9.6V16" stroke-width="1.5"/></svg>
            </span>
            <h3>Immutable backups and local redundancy</h3>
            <p>3-2-1 backup strategy with local copies for immediate plant recovery, combined with encrypted replication in Microsoft Azure Canada.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg>
            </span>
            <h3>AI agents for quality control</h3>
            <p>Automated analysis of production rejects, order compliance checks, and raw-material replenishment forecasts.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section dp">
      <div class="container dp__head">
        <span class="label">Plant Continuity</span>
        <h2 class="dp__heading">Operational resilience as a profitability driver</h2>
        <p class="dp__sub">In manufacturing, every minute an assembly line stands idle directly erodes your bottom line.</p>
      </div>
      <div class="container dp__cards">
        <article class="dp__card">
          <h3>EDR/XDR filtering on shop-floor terminals</h3>
          <p>SentinelOne protection tuned for CNC computers, supervisory consoles, and inspection terminals without impacting performance.</p>
        </article>
        <article class="dp__card">
          <h3>ERP server recovery in under 15 minutes</h3>
          <p>In the event of hardware failure or cyberattack, our infrastructure guarantees near-instant recovery so shipments never stop.</p>
        </article>
        <article class="dp__card">
          <h3>Law 25 compliance for B2B and consumer clients</h3>
          <p>Protection of order databases, buyer contact records, and payment data in strict compliance with Quebec privacy standards.</p>
        </article>
        <article class="dp__card">
          <h3>On-site and remote technical support</h3>
          <p>Responsive technicians who understand manufacturing constraints and intervene without interrupting shift teams.</p>
        </article>
      </div>
    </section>

    <section class="caseband">
      <div class="caseband__scene" aria-hidden="true"></div>
      <div class="container caseband__inner">
        <div class="caseband__content">
          <span class="label label--on-dark">Case Study</span>
          <h2 class="caseband__heading">Industrial hardening and continuity for a 120-employee parts manufacturer.</h2>
          <p class="caseband__text">Implementation of OT/IT network segmentation, SentinelOne deployment across 140 workstations and manufacturing servers, and an Investissement Québec ESSOR grant covering 50% of project costs.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/case-studies">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Read the case study</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>
        <div class="caseband__media">
          <img src="/assets/img/covers/case-veeam-manufacturier-qc.jpg" alt="Modern factory and production floor secured by Stigma Technologies." width="1600" height="1067" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="ctaband">
      <div class="ctaband__scene" aria-hidden="true"></div>
      <div class="container ctaband__inner">
        <div class="ctaband__text">
          <span class="label label--on-dark">Industrial Diagnostic</span>
          <h2 class="ctaband__heading">Protect your production line and fund your 4.0 initiatives</h2>
          <p class="ctaband__body">Book a 30-minute call with our Montreal experts to audit your plant security, verify system resilience, and calculate your ESSOR grants.</p>
        </div>
        <div class="ctaband__side">
          <ul class="ctaband__points">
            <li>Assessment of isolation between your office network and shop floor</li>
            <li>Audit of your backups and ERP disaster recovery times</li>
            <li>Immediate estimate of eligible government grant amounts</li>
          </ul>
          <div class="ctaband__actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Schedule a consultation</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="ctaband__quiet" href="/en/services/zero-trust-cybersecurity">Explore our Zero-Trust approach</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <div class="faq__head">
          <span class="label">Frequently Asked Questions</span>
          <h2 class="faq__heading">FAQ<br>Manufacturing &amp; Retail</h2>
        </div>
        <div class="faq__list" data-faq>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0">
                <span class="faq__q-text">Why is it dangerous to connect the plant directly to office Internet?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0">
              <div class="faq__panel-inner">
                <p>Shop-floor equipment (PLCs, sensors, controllers) often lacks advanced defense mechanisms. If an office employee opens an infected attachment, ransomware spreads across the internal network in seconds and paralyzes your machine tools.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1">
                <span class="faq__q-text">How does Investissement Québec’s ESSOR funding program work?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1">
              <div class="faq__panel-inner">
                <p>ESSOR’s productivity and digitization stream provides non-repayable financial contributions covering up to 50% of eligible expenses for digital diagnostics, cybersecurity plans, and advanced technology integration.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2">
                <span class="faq__q-text">Can you guarantee that updates will not halt our operations?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2">
              <div class="faq__panel-inner">
                <p>Yes. All maintenance, security patching, and reboots are strictly scheduled during agreed maintenance windows (e.g., nights or weekends), with systematic pre- and post-deployment validation tests.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3">
                <span class="faq__q-text">What if our industrial equipment runs on older versions of Windows?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3">
              <div class="faq__panel-inner">
                <p>When a PLC or machine tool cannot be upgraded, we isolate that endpoint in a dedicated network zone (strict micro-segmentation) protected by an industrial firewall, with no direct access to the Internet or administrative workstations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
`;

export default function ManufacturingRetailEnPage() {
  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Manufacturing & Retail\", \"item\": \"https://stigmatech.ca/en/industries/manufacturing-retail\"}]}, {\"@type\": \"Service\", \"name\": \"Manufacturing & Retail\", \"serviceType\": \"IT/OT segmentation, immutable Veeam backups, and AI automation for manufacturing\", \"inLanguage\": \"en-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Quebec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/en/industries/manufacturing-retail\", \"description\": \"Plant and ERP ransomware protection, immutable Canadian backups, and ESSOR / Scale AI-eligible automation for manufacturers.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"en-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Why is it dangerous to connect the plant directly to office Internet?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Shop-floor equipment (PLCs, sensors, controllers) often lacks advanced defense mechanisms. If an office employee opens an infected attachment, ransomware spreads across the internal network in seconds and paralyzes your machine tools.\"}}, {\"@type\": \"Question\", \"name\": \"How does Investissement Qu\u00e9bec\u2019s ESSOR funding program work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"ESSOR\u2019s productivity and digitization stream provides non-repayable financial contributions covering up to 50% of eligible expenses for digital diagnostics, cybersecurity plans, and advanced technology integration.\"}}, {\"@type\": \"Question\", \"name\": \"Can you guarantee that updates will not halt our operations?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. All maintenance, security patching, and reboots are strictly scheduled during agreed maintenance windows (e.g., nights or weekends), with systematic pre- and post-deployment validation tests.\"}}, {\"@type\": \"Question\", \"name\": \"What if our industrial equipment runs on older versions of Windows?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"When a PLC or machine tool cannot be upgraded, we isolate that endpoint in a dedicated network zone (strict micro-segmentation) protected by an industrial firewall, with no direct access to the Internet or administrative workstations.\"}}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/industry-fintech-ai.css" />
      <HeaderEn activePath="/en/industries/manufacturing-retail" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <FooterEn />
    </>
  );
}
