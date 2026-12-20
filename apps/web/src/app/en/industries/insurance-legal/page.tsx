import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Insurance, InsurTech & Law Firms | Stigma Technologies",
  description:
    "Zero-Trust cybersecurity, Law 25 / AMF compliance, ransomware protection, and AI automation for insurance brokers and law firms in Quebec.",
  openGraph: {
    title: "Insurance, InsurTech & Law Firms | Stigma Technologies",
    description:
      "Zero-Trust cybersecurity, Law 25 / AMF compliance, ransomware protection, and AI automation for insurance brokers and law firms in Quebec.",
    url: "https://stigmatech.ca/en/industries/insurance-legal",
    locale: "en_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/industries/insurance-legal",
    languages: {
      "fr-CA": "https://stigmatech.ca/secteurs/assurances-juridique",
      "en-CA": "https://stigmatech.ca/en/industries/insurance-legal",
    },
  },
};

const content = `
  <main id="main">
    <section class="svc-hero">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Industries</span>
        <h1 class="svc-hero__title">Insurance, InsurTech &amp; <span>Law Firms</span></h1>
        <p class="svc-hero__sub">Insurance brokers, underwriters, lawyers, and notaries handle highly sensitive personal information and privileged records every day. Stigma Technologies safeguards your reputation with impenetrable Zero-Trust cybersecurity, strict Law 25 compliance, and AI agents designed to accelerate document analysis with zero risk of leakage.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Speak with an advisor</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>
    </section>

    <section class="section evo">
      <div class="container">
        <div class="evo__head">
          <span class="label">Sector Risks</span>
          <h2 class="evo__heading">Why insurance agencies and law firms are cybercriminals’ #1 target</h2>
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
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg>
                </span>
                <h3>Critical exposure to ransomware and double extortion</h3>
                <p>Attackers target firms to steal litigation files, insurance claims, and banking identities, threatening to publish confidential records on the Dark Web unless a ransom is paid.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.80002 5.79999L4.60002 6.59998L6.60001 4.59999"/><path d="M3.80002 11.8L4.60002 12.6L6.60001 10.6"/><path d="M3.80002 17.8L4.60002 18.6L6.60001 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg>
                </span>
                <h3>Legal liability under Law 25 and professional orders</h3>
                <p>A data breach exposes your firm to AMF sanctions, investigations by the Commission d’accès à l’information (CAI), complaints to the Barreau du Québec or Chambre des notaires, and permanent loss of client mandates.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2M15 4V6M15 4H10.5M3 10V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V10H3Z"/><path d="M3 10V6C3 4.89543 3.89543 4 5 4H7"/><path d="M7 2V6"/><path d="M21 10V6C21 4.89543 20.1046 4 19 4H18.5"/></svg>
                </span>
                <h3>Document overload and slow research</h3>
                <p>Your professionals spend up to 35% of their time searching for supporting exhibits, reviewing insurance policies, or drafting recurring clauses without adequate technological support.</p>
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
                <h3>Instant anti-ransomware recovery</h3>
                <p>SentinelOne XDR with 1-click rollback to neutralize any malicious encryption attempt, paired with airtight immutable Veeam backups.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.2718 10.445L18 2M9.31612 10.6323L5 2M12.7615 10.0479L8.835 2M14.36 2L13.32 4.5M6 16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16C18 12.6863 15.3137 10 12 10C8.68629 10 6 12.6863 6 16Z"/></svg>
                </span>
                <h3>Certified Law 25 compliance framework</h3>
                <p>Proactive personal data governance, confidential file access logs, retention policies, and complete support during regulatory audits.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
                </span>
                <h3>Secure document-analysis AI agents</h3>
                <p>AI assistants tailored to your business templates, hosted exclusively inside your private Azure Canada tenant, to summarize contracts, compare policies, and extract critical clauses in seconds.</p>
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
            <span class="label">Technology Pillars</span>
            <h2 class="foundation__heading">Four commitments to secure your mandates and policies</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
            </span>
            <h3>Encryption and solicitor-client privilege</h3>
            <p>Communications protection with Proofpoint Encryption and automatic Microsoft Purview sensitivity labeling to safeguard the integrity of your legal files and claims.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
            </span>
            <h3>Immutable backups and resilience</h3>
            <p>Your backups are replicated off-site in ultra-secure data centers in Montreal and Quebec City, fully shielded against malicious tampering.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
            </span>
            <h3>Unlimited IT support for your teams</h3>
            <p>Fast, dedicated assistance for your lawyers, brokers, and assistants—on-site in Montreal or remotely—with a first-contact resolution rate above 85%.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H15M9 21V16M9 21H3.6C3.26863 21 3 20.7314 3 20.4V16.6C3 16.2686 3.26863 16 3.6 16H9M15 21V9M15 21H20.4C20.7314 21 21 20.7314 21 20.4V3.6C21 3.26863 20.7314 3 20.4 3H15.6C15.2686 3 15 3.26863 15 3.6V9M15 9H9.6C9.26863 9 9 9.26863 9 9.6V16" stroke-width="1.5"/></svg>
            </span>
            <h3>Scale AI &amp; ESSOR funding</h3>
            <p>We handle your grant applications end to end to finance workflow automation and AI adoption up to 85%.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section dp">
      <div class="container dp__head">
        <span class="label">Security &amp; Rigor</span>
        <h2 class="dp__heading">Tangible proof of compliance for your clients and regulators</h2>
        <p class="dp__sub">In the legal and insurance sectors, your partners and auditors verify your posture before sharing high-risk files.</p>
      </div>
      <div class="container dp__cards">
        <article class="dp__card">
          <h3>Guaranteed data residency</h3>
          <p>Data stored exclusively on Canadian soil under Quebec and federal jurisdiction, ensuring full compliance with professional ethics rules.</p>
        </article>
        <article class="dp__card">
          <h3>Role-based access control (RBAC)</h3>
          <p>Each file is accessible only to duly assigned professionals, with full audit trails of file opens, edits, and downloads.</p>
        </article>
        <article class="dp__card">
          <h3>Proactive mobile fleet management</h3>
          <p>Secure management of laptops and smartphones with Microsoft Intune: instant remote lock and wipe in case of loss or theft.</p>
        </article>
        <article class="dp__card">
          <h3>Continuous phishing simulations</h3>
          <p>Constructive training campaigns to help your staff spot fake wire requests, fraudulent claim notices, and identity spoofing traps.</p>
        </article>
      </div>
    </section>

    <section class="section dp dp--alt">
      <div class="container dp__head">
        <span class="label">Practical Innovation</span>
        <h2 class="dp__heading">AI built for the productivity of lawyers and underwriters</h2>
        <p class="dp__sub">Artificial intelligence does not replace your professional judgment—it eliminates repetitive work to free up high-value time.</p>
      </div>
      <div class="container dp__cards dp__cards--three">
        <article class="dp__card">
          <h3>Clause extraction and comparison</h3>
          <p>Our agents automatically compare insurance policies or complex agreements to highlight discrepancies, exclusions, and gray areas in seconds.</p>
        </article>
        <article class="dp__card">
          <h3>Intelligent synthesis of large files</h3>
          <p>Generate a structured, cited summary of hundreds of pages of supporting exhibits, medical assessments, or legal correspondence.</p>
        </article>
        <article class="dp__card">
          <h3>Hermetic security and total confidentiality</h3>
          <p>Your documents never leave your private perimeter. Zero sharing with public models, guaranteeing the strictest respect for professional secrecy.</p>
        </article>
      </div>
    </section>

    <section class="caseband">
      <div class="caseband__scene" aria-hidden="true"></div>
      <div class="container caseband__inner">
        <div class="caseband__content">
          <span class="label label--on-dark">Case Study</span>
          <h2 class="caseband__heading">Zero-Trust security and automation for a 60-lawyer law firm.</h2>
          <p class="caseband__text">Deployment of a secured Microsoft 365 E5 environment with SentinelOne, data loss prevention (DLP), and a private AI assistant for indexing internal case law.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/case-studies">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Read the case study</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>
        <div class="caseband__media">
          <img src="/assets/img/covers/5-trust-signals-every-b2b-homepage-needs.jpg" alt="Modern, secure workspace for lawyers and advisors." width="1600" height="1067" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="ctaband">
      <div class="ctaband__scene" aria-hidden="true"></div>
      <div class="container ctaband__inner">
        <div class="ctaband__text">
          <span class="label label--on-dark">Tailored Diagnostic</span>
          <h2 class="ctaband__heading">Protect your files and modernize your operations today</h2>
          <p class="ctaband__body">Meet with our Montreal specialists for a free diagnostic of your IT vulnerabilities, Law 25 compliance, and grants available to your firm.</p>
        </div>
        <div class="ctaband__side">
          <ul class="ctaband__points">
            <li>Comprehensive review of your sensitive data protection measures</li>
            <li>Assessment of your ransomware exposure level</li>
            <li>Roadmap to integrate sovereign, grant-funded AI tools</li>
          </ul>
          <div class="ctaband__actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book a consultation</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="ctaband__quiet" href="/en/services/zero-trust-cybersecurity">Explore our Zero-Trust protection</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <div class="faq__head">
          <span class="label">Frequently Asked Questions</span>
          <h2 class="faq__heading">FAQ<br>Insurance &amp; Legal</h2>
        </div>
        <div class="faq__list" data-faq>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0">
                <span class="faq__q-text">How do you guarantee compliance with professional secrecy?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0">
              <div class="faq__panel-inner">
                <p>Our architectures follow a Zero-Trust model: encryption of data at rest and in transit with keys managed by your organization, strict file segmentation, and binding confidentiality agreements with all our technical personnel.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1">
                <span class="faq__q-text">What happens if an employee clicks a malicious phishing link?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1">
              <div class="faq__panel-inner">
                <p>Our multi-layered security responds instantly: Proofpoint blocks the malicious page through browser isolation. If an active payload attempts to execute, SentinelOne isolates the endpoint from the local network in under 3 seconds to prevent any spread.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2">
                <span class="faq__q-text">Could artificial intelligence tools compromise our client data?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2">
              <div class="faq__panel-inner">
                <p>No, because we never rely on open consumer AI services. We deploy private, containerized models inside your own Azure Canada cloud environment, with a strict policy guaranteeing no client data is ever used to retrain models.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3">
                <span class="faq__q-text">Do you provide support for remote or traveling employees?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3">
              <div class="faq__panel-inner">
                <p>Yes. Our solutions protect workstations wherever they are—in court, at the office, or at home—through Zero-Trust VPNs, conditional access controls, and 24/7 technical support to resolve any issue without delay.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
`;

export default function InsuranceLegalEnPage() {
  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Insurance & Legal\", \"item\": \"https://stigmatech.ca/en/industries/insurance-legal\"}]}, {\"@type\": \"Service\", \"name\": \"Insurance & Legal\", \"serviceType\": \"Managed IT, confidentiality, and Human Risk Management for insurance and law firms\", \"inLanguage\": \"en-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Quebec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/en/industries/insurance-legal\", \"description\": \"Sensitive data protection, Human Risk Management (HRM), and Law 25 readiness for insurers, brokerages, and law firms.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"en-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How do you guarantee compliance with professional secrecy?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Our architectures follow a Zero-Trust model: encryption of data at rest and in transit with keys managed by your organization, strict file segmentation, and binding confidentiality agreements with all our technical personnel.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if an employee clicks a malicious phishing link?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Our multi-layered security responds instantly: Proofpoint blocks the malicious page through browser isolation. If an active payload attempts to execute, SentinelOne isolates the endpoint from the local network in under 3 seconds to prevent any spread.\"}}, {\"@type\": \"Question\", \"name\": \"Could artificial intelligence tools compromise our client data?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No, because we never rely on open consumer AI services. We deploy private, containerized models inside your own Azure Canada cloud environment, with a strict policy guaranteeing no client data is ever used to retrain models.\"}}, {\"@type\": \"Question\", \"name\": \"Do you provide support for remote or traveling employees?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Our solutions protect workstations wherever they are\u2014in court, at the office, or at home\u2014through Zero-Trust VPNs, conditional access controls, and 24/7 technical support to resolve any issue without delay.\"}}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/industry-fintech-ai.css" />
      <HeaderEn activePath="/en/industries/insurance-legal" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <FooterEn />
    </>
  );
}
