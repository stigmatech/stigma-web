import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Distribution, Supply Chain & Logistics | Stigma Technologies",
  description:
    "24/7 IT monitoring, OT/IT network segmentation, business continuity, and predictive AI agents for distributors, wholesalers, and logistics centers in Quebec.",
  openGraph: {
    title: "Distribution, Supply Chain & Logistics | Stigma Technologies",
    description:
      "24/7 IT monitoring, OT/IT network segmentation, business continuity, and predictive AI agents for distributors, wholesalers, and logistics centers in Quebec.",
    url: "https://stigmatech.ca/en/industries/distribution-logistics",
    locale: "en_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/industries/distribution-logistics",
    languages: {
      "fr-CA": "https://stigmatech.ca/secteurs/distribution-logistique",
      "en-CA": "https://stigmatech.ca/en/industries/distribution-logistics",
    },
  },
};

const content = `
  <main id="main">
    <section class="svc-hero">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Industries</span>
        <h1 class="svc-hero__title">Distribution, Supply Chain &amp; <span>Logistics</span></h1>
        <p class="svc-hero__sub">In modern distribution and freight transport, your warehouses run 24 hours a day and every minute of IT downtime costs thousands of dollars. Stigma Technologies deploys high-availability industrial network architectures, airtight IT/OT segmentation, and flow-management AI agents funded up to 85% through Scale AI.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Optimize your IT operations</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>
    </section>

    <section class="section evo">
      <div class="container">
        <div class="evo__head">
          <span class="label">Field Realities</span>
          <h2 class="evo__heading">Where supply chain disruption starts at the IT layer</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">The Problem</span>
              <span class="evo__coltitle">Reactive IT Approach</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg>
                </span>
                <h3>WMS/ERP server outages blocking shipments</h3>
                <p>When your warehouse management system goes down during the night shift, trucks back up at the loading docks, late-delivery penalties pile up, and your clients are held hostage.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.00001 21L8.00001 21C6.89544 21 6.00001 20.1057 6.00001 19.0011C6.00001 17.4501 6.00001 15.3443 6 14C6 13 4.5 12 4.5 12C4.5 12 6.00001 11 6.00001 10C6.00001 8.827 6.00001 6.62207 6.00001 4.99914C6.00001 3.89457 6.89544 3 8.00001 3L9.00001 3"/><path d="M15 21L16 21C17.1046 21 18 20.1057 18 19.0011C18 17.4501 18 15.3443 18 14C18 13 19.5 12 19.5 12C19.5 12 18 11 18 10C18 8.827 18 6.62207 18 4.99914C18 3.89457 17.1046 3 16 3L15 3"/></svg>
                </span>
                <h3>Wi-Fi dead zones and mobile terminal dropouts</h3>
                <p>Poorly placed access points across warehouse aisles cause signal drops on barcode scanners and forklift tablets, slowing every order by 20%.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg>
                </span>
                <h3>Unsegmented networks exposing automation equipment</h3>
                <p>When office workstations and warehouse PLCs share the same network, a single ransomware infection through an administrative email can paralyze your entire distribution center.</p>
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
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
                </span>
                <h3>High availability &amp; predictive Stigma Sentinel</h3>
                <p>Continuous health monitoring of your servers, switches, and telecom links. Our agents detect network congestion and drive failures before they disrupt order picking.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg>
                </span>
                <h3>Industrial Wi-Fi architecture &amp; OT/IT segmentation</h3>
                <p>Complete RF site mapping to guarantee seamless wireless coverage in every aisle, isolated by next-generation NGFW firewalls to protect your PLCs and conveyors.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
                </span>
                <h3>Supply chain AI agents funded by Scale AI</h3>
                <p>Deployment of AI agents to automate delivery slip reconciliation, predictive demand analysis, and automatic replenishment, with up to 85% in grant coverage.</p>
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
            <span class="label">Advanced Technologies</span>
            <h2 class="foundation__heading">Four strategic advantages for your logistics centers</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 12.5C17.2761 12.5 17.5 12.2761 17.5 12C17.5 11.7239 17.2761 11.5 17 11.5C16.7239 11.5 16.5 11.7239 16.5 12C16.5 12.2761 16.7239 12.5 17 12.5Z" fill="currentColor"/><path d="M12 12.5C12.2761 12.5 12.5 12.2761 12.5 12C12.5 11.7239 12.2761 11.5 12 11.5C11.7239 11.5 11.5 11.7239 11.5 12C11.5 12.2761 11.7239 12.5 12 12.5Z" fill="currentColor"/><path d="M7 12.5C7.27614 12.5 7.5 12.2761 7.5 12C7.5 11.7239 7.27614 11.5 7 11.5C6.72386 11.5 6.5 11.7239 6.5 12C6.5 12.2761 6.72386 12.5 7 12.5Z" fill="currentColor"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.8214 2.48697 15.5291 3.33782 17L2.5 21.5L7 20.6622C8.47087 21.513 10.1786 22 12 22Z"/></svg>
            </span>
            <h3>24/7/365 technical support</h3>
            <p>Immediate response for your warehouse managers and dispatchers regardless of shift hours, with a dedicated bilingual point of contact.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg>
            </span>
            <h3>Managed mobile terminal fleet</h3>
            <p>Centralized deployment and hardening of your Zebra and Honeywell scanners and forklift tablets with automated, zero-downtime updates.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 15L5.5 15"/><path d="M16 4L8 4"/><path d="M9 4.5L9 10.2602C9 10.7376 8.82922 11.1992 8.51851 11.5617L3.48149 17.4383C3.17078 17.8008 3 18.2624 3 18.7398V19C3 20.1046 3.89543 21 5 21L19 21C20.1046 21 21 20.1046 21 19V18.7398C21 18.2624 20.8292 17.8008 20.5185 17.4383L15.4815 11.5617C15.1708 11.1992 15 10.7376 15 10.2602L15 4.5"/><path d="M12 9.01L12.01 8.99889"/><path d="M11 2.01L11.01 1.99889"/></svg>
            </span>
            <h3>Disaster Recovery Plan (DRP)</h3>
            <p>Restoration of your ERP and transactional databases in under 15 minutes thanks to air-gapped, immutable Veeam backups.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 20V4M17 4L20 7M17 4L14 7"/><path d="M7 4V20M7 20L10 17M7 20L4 17"/></svg>
            </span>
            <h3>Scale AI &amp; ESSOR grants</h3>
            <p>Maximize Quebec and Canadian funding programs to accelerate warehouse automation with up to 85% coverage.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section dp">
      <div class="container dp__head">
        <span class="label">Industrial Resilience</span>
        <h2 class="dp__heading">IT reliability as the foundation of your logistics chain</h2>
        <p class="dp__sub">In 3PL and distribution operations, a high-performing system guarantees inventory accuracy and on-time deliveries.</p>
      </div>
      <div class="container dp__cards">
        <article class="dp__card">
          <h3>Network isolation of PLCs (OT/IT VLANs)</h3>
          <p>Strict compartmentalization between office workstations and programmable controllers, sorters, and warehouse readers to block malware spread.</p>
        </article>
        <article class="dp__card">
          <h3>Bandwidth and multi-carrier redundancy</h3>
          <p>Automatic failover cellular backup links (LTE/5G) ensuring uninterrupted connectivity even during a fiber optic cut.</p>
        </article>
        <article class="dp__card">
          <h3>Proactive temperature and UPS monitoring</h3>
          <p>IoT environmental sensors in warehouse server rooms delivering immediate alerts during HVAC failures or power outages.</p>
        </article>
        <article class="dp__card">
          <h3>Law 25 compliance for customer and HR data</h3>
          <p>Certified protection for driver geolocation data, warehouse staff records, and recipient customer contact details.</p>
        </article>
      </div>
    </section>

    <section class="section dp dp--alt">
      <div class="container dp__head">
        <span class="label">Logistics Intelligence</span>
        <h2 class="dp__heading">AI agents to propel your supply chain efficiency</h2>
        <p class="dp__sub">Turn your warehouse and transportation data into concrete optimization levers with agentic AI.</p>
      </div>
      <div class="container dp__cards dp__cards--three">
        <article class="dp__card">
          <h3>Automated delivery slip reconciliation</h3>
          <p>AI agents extract and validate bills of lading and carrier invoices, instantly catching quantity discrepancies and overbilling.</p>
        </article>
        <article class="dp__card">
          <h3>Demand forecasting and replenishment</h3>
          <p>Anticipate stockouts by cross-referencing your sales history, seasonality, and supplier transit lead times.</p>
        </article>
        <article class="dp__card">
          <h3>Dynamic route optimization</h3>
          <p>Predictive routing factoring in real-time traffic, client delivery windows, and your fleet’s volumetric capacity.</p>
        </article>
      </div>
    </section>

    <section class="caseband">
      <div class="caseband__scene" aria-hidden="true"></div>
      <div class="container caseband__inner">
        <div class="caseband__content">
          <span class="label label--on-dark">Case Study</span>
          <h2 class="caseband__heading">99.99% uptime and industrial Wi-Fi for a 250,000 sq. ft. distribution center.</h2>
          <p class="caseband__text">Complete network architecture overhaul with 65 high-density access points, ERP migration to Azure Canada, and Stigma Sentinel integration to eliminate aisle scanner outages.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/case-studies">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Read the case study</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>
        <div class="caseband__media">
          <img src="/assets/img/covers/how-to-optimize-for-answer-engines-2026-guide.jpg" alt="Modern distribution center with high-performance network monitored by Stigma." width="1600" height="1067" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="ctaband">
      <div class="ctaband__scene" aria-hidden="true"></div>
      <div class="container ctaband__inner">
        <div class="ctaband__text">
          <span class="label label--on-dark">Infrastructure Diagnostic</span>
          <h2 class="ctaband__heading">Eliminate slowdowns and secure your warehouses</h2>
          <p class="ctaband__body">Meet with our industrial IT experts in Montreal to audit your warehouse Wi-Fi coverage, logistics server resilience, and Scale AI grant eligibility.</p>
        </div>
        <div class="ctaband__side">
          <ul class="ctaband__points">
            <li>Wireless coverage and packet-loss evaluation across your aisles</li>
            <li>Review of your disaster recovery plan for WMS and ERP systems</li>
            <li>Estimate of eligible Scale AI and ESSOR funding for your supply chain</li>
          </ul>
          <div class="ctaband__actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book a discovery call</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="ctaband__quiet" href="/en/services/24-7-it-support">Explore our 24/7 technical support</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <div class="faq__head">
          <span class="label">Frequently Asked Questions</span>
          <h2 class="faq__heading">FAQ<br>Distribution &amp; Logistics</h2>
        </div>
        <div class="faq__list" data-faq>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0">
                <span class="faq__q-text">How do you handle technical support for night shifts and weekends?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0">
              <div class="faq__panel-inner">
                <p>Our service desk operates 24/7/365. If a WMS server, label printer, or network switch stalls in the middle of the night, our on-call team intervenes immediately to keep production moving.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1">
                <span class="faq__q-text">Can you fix Wi-Fi interference issues in large warehouses?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1">
              <div class="faq__panel-inner">
                <p>Yes. Metal structures and dense racking create heavy RF reflections. We conduct predictive and active site surveys to deploy industrial directional antennas tailored to each aisle layout.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2">
                <span class="faq__q-text">How does Scale AI fund logistics projects in Quebec?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2">
              <div class="faq__panel-inner">
                <p>Scale AI is Canada’s global innovation cluster for AI in supply chains. It reimburses up to 50% of eligible expenses for AI adoption—and up to 85% when stacked with provincial ESSOR and CDAP programs.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3">
                <span class="faq__q-text">What happens if our primary Internet line is cut by roadwork?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3">
              <div class="faq__panel-inner">
                <p>We systematically configure dual-WAN connectivity (fiber optic plus managed LTE/5G cellular or enterprise satellite failover). Failover occurs in a fraction of a second without dropping active sessions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
`;

export default function DistributionLogisticsEnPage() {
  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Distribution & Logistics\", \"item\": \"https://stigmatech.ca/en/industries/distribution-logistics\"}]}, {\"@type\": \"Service\", \"name\": \"Distribution & Logistics\", \"serviceType\": \"Resilient networking, ERP continuity, and AI automation for distribution and logistics\", \"inLanguage\": \"en-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Quebec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/en/industries/distribution-logistics\", \"description\": \"High-availability warehouse Wi-Fi, ERP continuity, and Scale AI-eligible AI agents for distributors and logistics teams.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"en-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do you handle technical support for night shifts and weekends?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Our service desk operates 24/7/365. If a WMS server, label printer, or network switch stalls in the middle of the night, our on-call team intervenes immediately to keep production moving.\"}}, {\"@type\": \"Question\", \"name\": \"Can you fix Wi-Fi interference issues in large warehouses?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Metal structures and dense racking create heavy RF reflections. We conduct predictive and active site surveys to deploy industrial directional antennas tailored to each aisle layout.\"}}, {\"@type\": \"Question\", \"name\": \"How does Scale AI fund logistics projects in Quebec?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Scale AI is Canada\u2019s global innovation cluster for AI in supply chains. It reimburses up to 50% of eligible expenses for AI adoption\u2014and up to 85% when stacked with provincial ESSOR and CDAP programs.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if our primary Internet line is cut by roadwork?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We systematically configure dual-WAN connectivity (fiber optic plus managed LTE/5G cellular or enterprise satellite failover). Failover occurs in a fraction of a second without dropping active sessions.\"}}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/industry-fintech-ai.css" />
      <HeaderEn activePath="/en/industries/distribution-logistics" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <FooterEn />
    </>
  );
}
