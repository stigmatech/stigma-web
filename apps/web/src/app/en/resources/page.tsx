import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Resources & IT Tools Hub | Stigma Technologies",
  description:
    "Free interactive tools, checklists, and practical guides: 100-point Law 25 Diagnostic, Embedded AI (FDE) ROI Calculator, Azure cloud modernization, and Scale AI / ESSOR grants.",
  openGraph: {
    title: "Resources & IT Tools Hub | Stigma Technologies",
    description:
      "Free interactive tools, checklists, and practical guides: 100-point Law 25 Diagnostic, Embedded AI (FDE) ROI Calculator, Azure cloud modernization, and Scale AI / ESSOR grants.",
    url: "https://stigmatech.ca/en/resources",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/covers/res-diagnostic-loi25.jpg",
        width: 1200,
        height: 760,
        alt: "Resources & IT Tools Hub — Stigma Technologies",
      },
    ],
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/resources",
    languages: {
      "fr-CA": "https://stigmatech.ca/ressources",
      "en-CA": "https://stigmatech.ca/en/resources",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Resources & IT Tools Hub — Stigma Technologies",
      url: "https://stigmatech.ca/en/resources",
      inLanguage: "en-CA",
      description:
        "Free Law 25 self-assessment tools, embedded AI (FDE) ROI calculator, cloud audit grids, and practical guides for Quebec SMBs.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "en-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://stigmatech.ca/en" },
        { "@type": "ListItem", position: 2, name: "Resources & Tools", item: "https://stigmatech.ca/en/resources" },
      ],
    },
  ],
};

const content = `
  <main id="main">
    <header class="reshead">
      <div class="container">
        <span class="label">Resources &amp; Tools</span>
        <h1 class="reshead__title">Practical tools to assess<br>your IT and your compliance</h1>
        <p class="reshead__sub">The audit grids, checklists, and methodology guides used every day by our certified experts in Montreal. Freely available, with no registration required.</p>
      </div>
    </header>

    <section class="section reslist">
      <div class="container">
        <ul class="reslist__grid">
          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/covers/res-diagnostic-loi25.webp" alt="Free Law 25 Diagnostic out of 100 — Stigma Technologies" width="1200" height="760" loading="eager" decoding="async">
              <span class="res-card__kind">Interactive tool · 3 min</span>
              <h2 class="res-card__title"><a href="/en/law-25-diagnostic">Free Law 25 (Quebec) Diagnostic: your score out of 100</a></h2>
              <p class="res-card__desc">Evaluate your organization against 16 official CAI criteria across 4 pillars (Privacy Officer, consent, IT security, incidents &amp; PIA) and instantly receive your action plan.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/law-25-diagnostic">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Launch the diagnostic</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>

          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/covers/res-calculateur-fde.webp" alt="Embedded AI (FDE) ROI Calculator — Stigma Technologies" width="1200" height="760" loading="lazy" decoding="async">
              <span class="res-card__kind">ROI calculator</span>
              <h2 class="res-card__title"><a href="/en/services/fde">ROI Calculator: Embedded AI Engineering (FDE) in 30 days</a></h2>
              <p class="res-card__desc">Simulate hours saved per week, net annual savings, and the payback period for a first AI agent deployed directly in your operations.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--black" href="/en/services/fde">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Estimate my ROI</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>

          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/covers/res-grille-cloud.webp" alt="Assessment grid for Cloud &amp; Azure Canada modernization" width="1200" height="760" loading="lazy" decoding="async">
              <span class="res-card__kind">Checklist</span>
              <h2 class="res-card__title"><a href="/en/services/cloud-migration-microsoft-365">Twelve essential questions before migrating your infrastructure to the Cloud</a></h2>
              <p class="res-card__desc">The complete assessment grid to audit your data sovereignty, true Azure Canada hosting costs, and the integrity of your immutable backups.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--black" href="/en/services/cloud-migration-microsoft-365">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">View the checklist</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>

          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/covers/res-donnees-ia.webp" alt="Data preparation guide for AI agents" width="1200" height="760" loading="lazy" decoding="async">
              <span class="res-card__kind">Practical guide</span>
              <h2 class="res-card__title"><a href="/en/services/ai-agents">How to prepare and clean your data to deploy AI agents</a></h2>
              <p class="res-card__desc">The proven method to structure your internal knowledge bases, eliminate hallucination risks, and secure access before deploying Copilot or private agents.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--black" href="/en/services/ai-agents">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Read the guide</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>

          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/covers/res-indice-cyber-ia.webp" alt="2026 Cybersecurity &amp; AI Maturity Index in Quebec" width="1200" height="760" loading="lazy" decoding="async">
              <span class="res-card__kind">2026 study · 63 SMBs</span>
              <h2 class="res-card__title"><a href="/en/services/cyber-ai-maturity-audit">Cybersecurity, Law 25 &amp; AI Maturity Index in Quebec</a></h2>
              <p class="res-card__desc">Compare your SMB against the 63 Quebec organizations audited on a 100-point scale: results by industry, critical gaps, and MIP remediation methodology.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--black" href="/en/services/cyber-ai-maturity-audit">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">View the 2026 study</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>

          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/covers/res-subventions-scale-ai.webp" alt="Guide to Scale AI, ESSOR, and CDAP grants for AI projects" width="1200" height="760" loading="lazy" decoding="async">
              <span class="res-card__kind">Funding guide</span>
              <h2 class="res-card__title"><a href="/en/blog/scale-ai-essor-grants-financing-ai-projects">Scale AI, ESSOR &amp; CDAP Grants: fund up to 85% of your AI projects</a></h2>
              <p class="res-card__desc">Comparison table of coverage rates, eligibility criteria, and expert advice to structure your AI funding application in Quebec before the first dollar is invested.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--black" href="/en/blog/scale-ai-essor-grants-financing-ai-projects">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">View the guide</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>

          <li>
            <article class="res-card">
              <img class="res-card__img" src="/assets/img/separates-agents-ia.jpg" alt="MSP vs MSSP vs MIP Model comparison — Stigma Technologies" width="1200" height="760" loading="lazy" decoding="async">
              <span class="res-card__kind">Comparison · MIP Model</span>
              <h2 class="res-card__title"><a href="/en/resources/msp-vs-mssp-vs-mip">MSP vs MSSP vs MIP: which model fits your SMB?</a></h2>
              <p class="res-card__desc">Side-by-side matrix across 8 key dimensions: primary goal, operating mode, AI approach, Zero-Trust security, Law 25 governance, commercial model, IP ownership, and monthly reporting.</p>
              <div class="res-card__cta">
                <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/resources/msp-vs-mssp-vs-mip">
                  <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                  <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Compare models</span></div>
                  <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
                </a>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>
  </main>
`;

export default function ResourcesEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/resources.css" />
      <HeaderEn activePath="/en/resources" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />
      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Talk to our certified experts in Montreal. We will analyze your technology maturity and guide you to the most advantageous solutions and grants."
        closerCtaLabel="Contact Us"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
