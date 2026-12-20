import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import { HeaderEn, FooterEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Cybersecurity & AI Maturity Audit & Index | Stigma Technologies",
  description:
    "100-point technology, cybersecurity (Law 25), and AI readiness maturity index for Quebec SMBs: audit methodology, industry benchmarks, risk scoring, and prioritized remediation roadmap.",
  alternates: {
    canonical: "https://stigmatech.ca/en/services/cyber-ai-maturity-audit",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/audit-maturite-cyber-ia",
      "en-CA": "https://stigmatech.ca/en/services/cyber-ai-maturity-audit",
    },
  },
  openGraph: {
    title: "Cybersecurity & AI Maturity Audit & Index | Stigma Technologies",
    description:
      "100-point technology, cybersecurity (Law 25), and AI readiness maturity index for Quebec SMBs: audit methodology, industry benchmarks, risk scoring, and prioritized remediation roadmap.",
    url: "https://stigmatech.ca/en/services/cyber-ai-maturity-audit",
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
      name: "Cybersecurity & AI Maturity Audit & Index",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Quebec, Canada" },
      url: "https://stigmatech.ca/en/services/cyber-ai-maturity-audit",
      description:
        "100-point audit benchmark evaluating Zero-Trust posture, Law 25 compliance, and data readiness for AI in SMBs.",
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
          name: "Cybersecurity & AI Maturity Audit & Index",
          item: "https://stigmatech.ca/en/services/cyber-ai-maturity-audit",
        },
      ],
    },
    {
      "@type": "FAQPage",
      inLanguage: "en-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Stigma’s Cybersecurity & AI Maturity Index?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Cybersecurity & AI Maturity Index is a 100-point audit benchmark developed by Stigma Technologies for Quebec SMBs. It simultaneously evaluates technical resilience (Zero-Trust, EDR/XDR, immutable backups), Law 25 compliance, and the data hygiene required before integrating AI agents or Microsoft 365 Copilot.",
          },
        },
        {
          "@type": "Question",
          name: "How is the score out of 100 calculated during an audit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our grid audits four domains: identity and endpoint security (25 points), network resilience and Veeam/cloud business continuity (25 points), Law 25 documentary and technical governance (25 points), and data structuring and segmentation for AI (25 points). Every control is verified with technical evidence without disrupting your operations.",
          },
        },
        {
          "@type": "Question",
          name: "How often should we reassess our maturity index?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For our Managed Intelligence Provider (MIP) clients, the score is updated continuously and formally reviewed every quarter during vCIO strategic sessions. A baseline audit establishes your starting point and objectively tracks posture gains at 30, 60, and 90 days.",
          },
        },
        {
          "@type": "Question",
          name: "How do I get the assessment and remediation plan for my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Simply schedule a diagnostic session with our Montreal experts. In 30 minutes, we review your priority challenges, benchmark your posture against your industry average, and pinpoint the three highest-ROI initiatives to secure your business and accelerate your AI projects.",
          },
        },
      ],
    },
  ],
};

const mainContent = `
<main id="main"><section class="svc-hero"><div class="svc-hero__tex" aria-hidden="true"></div><div class="container svc-hero__inner"><span class="label">Audit &amp; Research</span><h1 class="svc-hero__title">The <span>Cybersecurity &amp; AI</span> Maturity Index</h1><p class="svc-hero__sub">2026 findings across 63 Quebec SMBs audited on 100 points. The average overall maturity score stands at 42/100. Explore industry gaps, Law 25 posture, and our evaluation methodology.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#sector-results"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">View sector results</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div></section><section class="page-brief" id="sector-results"><div class="container page-brief__inner"><div><span class="label">2026 Edition · Quebec &amp; Canada</span><h2>Maturity scores by industry sector</h2></div><div class="page-brief__body"><p>Financial services and insurance firms post the highest scores among the 63 SMBs evaluated in this cohort. These scores out of 100 reflect real technical maturity observed during baseline audits prior to remediation.</p><table class="idx-results"><caption>2026 Cybersecurity, Law 25 &amp; AI Maturity Index: average scores of the 63 Quebec SMBs evaluated</caption><thead><tr><th scope="col">Industry sector</th><th scope="col">Cybersecurity &amp; Law 25 /100</th><th scope="col">AI Readiness /100</th></tr></thead><tbody><tr><th scope="row">Financial Services &amp; FinTech</th><td>78</td><td>68</td></tr><tr><th scope="row">Insurance &amp; Legal</th><td>64</td><td>55</td></tr><tr><th scope="row">Professional Services &amp; Engineering</th><td>51</td><td>49</td></tr><tr><th scope="row">Distribution &amp; Logistics</th><td>38</td><td>34</td></tr><tr><th scope="row">Manufacturing &amp; Industrial</th><td>33</td><td>29</td></tr><tr><th scope="row">Retail &amp; B2B Commerce</th><td>31</td><td class="idx-results__na">Below threshold</td></tr></tbody><tfoot><tr><th scope="row">Average of 63 audited SMBs</th><td>42</td><td>39</td></tr><tr><th scope="row">Median of 63 audited SMBs</th><td>38</td><td>35</td></tr></tfoot></table><p class="idx-source">Assessment conducted in 2026 by Stigma Technologies (Montreal, QC). Source: MIP audit grid covering Zero-Trust architecture (SentinelOne EDR/XDR), Law 25 governance, Veeam immutable backup resilience, and Microsoft 365 data governance for AI.</p><ul><li><a href="#index-methodology">Read the audit methodology<span aria-hidden="true"> ↗</span></a></li><li><a href="/en/law-25-diagnostic">Take the Free Law 25 Diagnostic (3 min)<span aria-hidden="true"> ↗</span></a></li><li><a href="/en/services/fde">Explore the Free FDE Operational Audit<span aria-hidden="true"> ↗</span></a></li><li><a href="/en/services/zero-trust-cybersecurity">Explore our Zero-Trust Cybersecurity services<span aria-hidden="true"> ↗</span></a></li></ul></div></div></section><section class="section idx-what" id="index-methodology"><div class="container"><span class="label">The Stigma Index</span><h2 class="idx-what__heading">What the Maturity Index measures</h2><p class="idx-what__intro">Before deploying AI agents or certifying regulatory compliance, Quebec SMB leaders need to know the exact state of their IT foundations. When a cyber insurer or enterprise client demands proof of control, only structured organizations respond without delay. This index evaluates four measurable pillars out of 100, complemented by our <a href="/en/services/soc-dark-web-monitoring">24/7 SOC monitoring and continuous control</a> service to sustain posture over the long term.</p><div class="idx-what__grid"><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 12.5C17.2761 12.5 17.5 12.2761 17.5 12C17.5 11.7239 17.2761 11.5 17 11.5C16.7239 11.5 16.5 11.7239 16.5 12C16.5 12.2761 16.7239 12.5 17 12.5Z" fill="currentColor"/><path d="M12 12.5C12.2761 12.5 12.5 12.2761 12.5 12C12.5 11.7239 12.2761 11.5 12 11.5C11.7239 11.5 11.5 11.7239 11.5 12C11.5 12.2761 11.7239 12.5 12 12.5Z" fill="currentColor"/><path d="M7 12.5C7.27614 12.5 7.5 12.2761 7.5 12C7.5 11.7239 7.27614 11.5 7 11.5C6.72386 11.5 6.5 11.7239 6.5 12C6.5 12.2761 6.72386 12.5 7 12.5Z" fill="currentColor"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.8214 2.48697 15.5291 3.33782 17L2.5 21.5L7 20.6622C8.47087 21.513 10.1786 22 12 22Z"/></svg></span><h3>Zero-Trust &amp; Endpoint Posture</h3><p>Inspection of identity controls (Entra ID conditional MFA), EDR/XDR telemetry across all workstations and servers, Proofpoint email filtering, and network segmentation.</p></article><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/><path d="M20.5 20.5L22 22"/><path d="M15 18C15 19.6569 16.3431 21 18 21C18.8299 21 19.581 20.663 20.1241 20.1185C20.6654 19.5758 21 18.827 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18Z"/><path d="M16 2V5.4C16 5.73137 16.2686 6 16.6 6H20"/></svg></span><h3>Governance &amp; Law 25</h3><p>Verification of personal information mapping, retention policies, confidentiality incident register, Privacy Impact Assessments (PIAs), and access permissions.</p></article><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg></span><h3>Risk Score /100</h3><p>Every technical and documentary control is weighted on a strict 0–100 scale aligned with NIST CSF 2.0, CIS Controls v8, and Canadian Centre for Cyber Security guidelines.</p></article><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.2718 10.445L18 2M9.31612 10.6323L5 2M12.7615 10.0479L8.835 2M14.36 2L13.32 4.5M6 16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16C18 12.6863 15.3137 10 12 10C8.68629 10 6 12.6863 6 16Z"/></svg></span><h3>AI Readiness &amp; Grants</h3><p>Assessment of SharePoint/OneDrive permission hygiene prior to activating Copilot or autonomous AI agents, plus eligibility screening for Scale AI and ESSOR funding programs.</p></article></div><p class="idx-what__caveats">A maturity index compares a defined cohort at the moment of the baseline audit, prior to executing our remediation plan. The starting score quantifies technical debt, prioritizes critical 30-, 60-, and 90-day fixes, and accelerates cyber insurance underwriting on favorable terms.</p></div></section><section class="section idx-findings"><div class="container"><span class="label">2026 Cohort Findings</span><h2 class="idx-findings__heading">What our Quebec audits reveal</h2><p class="idx-findings__intro">Baseline analysis of 63 Quebec SMBs (25 to 350 employees) highlights a frequent gap between leadership’s perception of security and the technical reality measured in the field.</p><div class="idx-stats"><div class="idx-stat"><span class="idx-stat__figure">42/100</span><span class="idx-stat__label">Average overall maturity score at baseline audit</span></div><div class="idx-stat"><span class="idx-stat__figure">9 of 63</span><span class="idx-stat__label">SMBs scoring above 65/100 initially</span></div><div class="idx-stat"><span class="idx-stat__figure">38</span><span class="idx-stat__label">Median score out of 100 before remediation</span></div><div class="idx-stat"><span class="idx-stat__figure">54 of 63</span><span class="idx-stat__label">Had overly permissive access rights for AI</span></div></div><div class="idx-findings__grid"><article class="idx-finding"><h3>Financial services lead cyber maturity.</h3><p>Averaging 78/100 in cybersecurity and Law 25, financial and FinTech SMBs clearly outpace the rest of the market thanks to recurring regulatory audits and widespread adoption of managed EDR/XDR.</p></article><article class="idx-finding"><h3>Data overexposure slows AI deployment.</h3><p>In 85% of audited companies, the lack of strict file segmentation in Microsoft 365 would expose payroll, legal, or client data if an AI agent or Copilot were connected without prior governance.</p></article><article class="idx-finding"><h3>Law 25 remains incomplete on the technical side.</h3><p>While most SMBs have designated a Privacy Officer, 51 of the 63 organizations had not yet automated obsolete data purging or encrypted all off-site backups.</p></article><article class="idx-finding"><h3>Manufacturing and logistics are the most exposed.</h3><p>With average baseline scores below 40/100, industrial environments often combine unsegmented legacy systems with backups lacking immutability against ransomware.</p></article></div><div class="idx-bands"><h3 class="idx-bands__title">Distribution of the 63 audited SMBs</h3><ul class="idx-bands__list"><li class="idx-band"><span class="idx-band__count">9</span><span class="idx-band__name">Advanced maturity (MIP Model)</span><span class="idx-band__range">65 and above</span></li><li class="idx-band"><span class="idx-band__count">18</span><span class="idx-band__name">Structured posture</span><span class="idx-band__range">45 to 64</span></li><li class="idx-band"><span class="idx-band__count">24</span><span class="idx-band__name">Partial foundations</span><span class="idx-band__range">30 to 44</span></li><li class="idx-band"><span class="idx-band__count">8</span><span class="idx-band__name">High vulnerability</span><span class="idx-band__range">20 to 29</span></li><li class="idx-band"><span class="idx-band__count">4</span><span class="idx-band__name">Immediate critical risk</span><span class="idx-band__range">under 20</span></li></ul></div><p class="idx-findings__source">Source: Cybersecurity, Law 25 &amp; AI Maturity Index (2026 Edition), Stigma Technologies Inc. Cohort of 63 Quebec SMBs evaluated during full diagnostic audits. Individual scores remain strictly confidential.</p></div></section><section class="section idx-programme"><div class="container idx-programme__inner"><span class="label">The MIP Audit Program</span><h2 class="idx-programme__heading">From risk measurement to remediation roadmap</h2><p>The Stigma Maturity Index is not a theoretical report: it is the operational starting point of our <em>Managed Intelligence Provider</em> (MIP) model. Every point lost on the grid corresponds to a specific vulnerability or a measurable obstacle to AI automation.</p><p>Our sector audits reflect the realities of local SMBs: Quebec Law 25 compliance, Canadian cyber insurer requirements, hybrid infrastructure hardening, and AI data readiness. Our engagements in <a href="/en/industries/financial-services-fintech">financial services and FinTech</a> rely directly on these benchmarks.</p><p>At the end of the assessment, your executive committee receives a costed, prioritized roadmap (30, 60, and 90 days) along with a government grant eligibility analysis to fund your modernization and AI initiatives.</p></div></section><section class="section idx-cta-band"><div class="container"><div class="idx-cta"><span class="label label--on-dark">Your score out of 100</span><h2 class="idx-cta__heading">Get your SMB’s maturity diagnostic</h2><p class="idx-cta__text">We will score your current posture out of 100, benchmark you against Quebec peers in your industry, and pinpoint the three priority actions to eliminate critical risks and prepare your data for AI. A 30-minute executive session, free and with zero obligation.</p><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/en/schedule"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Schedule my executive diagnostic (30 min)</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div></div></section><section class="section faq"><div class="container"><div class="faq__head"><span class="label">Frequently Asked Questions</span><h2 class="faq__heading">Frequently asked<br>questions</h2></div><div class="faq__list" data-faq><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">What is Stigma’s Cybersecurity &amp; AI Maturity Index?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>The Cybersecurity &amp; AI Maturity Index is a 100-point audit benchmark developed by Stigma Technologies for Quebec SMBs. It simultaneously evaluates technical resilience (Zero-Trust, EDR/XDR, immutable backups), Law 25 compliance, and the data hygiene required before integrating AI agents or Microsoft 365 Copilot.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">How is the score out of 100 calculated during an audit?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>Our grid audits four domains: identity and endpoint security (25 points), network resilience and Veeam/cloud business continuity (25 points), Law 25 documentary and technical governance (25 points), and data structuring and segmentation for AI (25 points). Every control is verified with technical evidence without disrupting your operations.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">How often should we reassess our maturity index?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>For our Managed Intelligence Provider (MIP) clients, the score is updated continuously and formally reviewed every quarter during vCIO strategic sessions. A baseline audit establishes your starting point and objectively tracks posture gains at 30, 60, and 90 days.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">How do I get the assessment and remediation plan for my business?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Simply schedule a diagnostic session with our Montreal experts. In 30 minutes, we review your priority challenges, benchmark your posture against your industry average, and pinpoint the three highest-ROI initiatives to secure your business and accelerate your AI projects.</p></div></div></div></div></div></section></main>
`;

export default function CyberAiMaturityAuditEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/ai-visibility-index.css" />
      <HeaderEn activePath="/en/services/cyber-ai-maturity-audit" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: mainContent }}
      />
      <GrantCapsule lang="en" variant="audit" />
      <FooterEn />
    </>
  );
}
