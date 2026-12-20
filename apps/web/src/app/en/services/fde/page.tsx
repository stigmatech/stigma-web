import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import { HeaderEn, FooterEn } from "@/components/SiteChromeEn";
import FdeRoiCalculator from "@/components/FdeRoiCalculator";

export const metadata: Metadata = {
  title:
    "Free Operational Audit & Forward-Deployed AI Engineering (FDE) | Stigma Technologies",
  description:
    "Get a 100% free, no-obligation operational audit. We pinpoint your bottlenecks, select cost-effective AI tools, and our senior FDE engineer deploys them inside your software in 30 days.",
  alternates: {
    canonical: "https://stigmatech.ca/en/services/fde",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/fde",
      "en-CA": "https://stigmatech.ca/en/services/fde",
    },
  },
  openGraph: {
    title:
      "Free Operational Audit & Forward-Deployed AI Engineering (FDE) | Stigma Technologies",
    description:
      "Workflow mapping, low-cost AI tools, 30-day deployment, zero data leakage, and 100% client-owned intellectual property.",
    url: "https://stigmatech.ca/en/services/fde",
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
      name: "Forward-Deployed AI Engineering (FDE) & Free Operational Audit",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: "CA-QC",
      url: "https://stigmatech.ca/en/services/fde",
      description:
        "Free, no-obligation operational audit and 30-day deployment of cost-effective AI automations by a senior FDE engineer, with full client ownership of the source code.",
    },
    {
      "@type": "FAQPage",
      inLanguage: "en-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is the operational audit truly 100% free with zero obligation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. We analyze your workflows and hand you a complete roadmap featuring the most cost-effective AI tools. You are completely free to implement it with us, in-house, or at a later date.",
          },
        },
        {
          "@type": "Question",
          name: "Why do you favor low-cost AI tools?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We configure frugal models and open-source building blocks that cost only a few cents per thousand requests—avoiding captive monthly SaaS subscriptions of $500 to $2,000/month.",
          },
        },
        {
          "@type": "Question",
          name: "How is this different from traditional consultants or developers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Consultants draw plans without writing code. Traditional developers code far from the operational floor. Our FDEs do both: they embed in your operations to design and code the most profitable solution themselves.",
          },
        },
        {
          "@type": "Question",
          name: "My software (Acomba, Avantage, ERP, CRM) is older—is it compatible?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The core mission of an FDE is to build secure bridges and connectors between your existing tools (Acomba, Avantage, Salesforce, HubSpot, email, Excel) and modern AI without forcing you to replace your infrastructure.",
          },
        },
        {
          "@type": "Question",
          name: "How do you guarantee the confidentiality of our data?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Everything is hosted inside your own private cloud (AWS, Azure, GCP) or local server using SOC2/ISO-certified enterprise endpoints. Your data is never used to train public models.",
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
          name: "Forward-Deployed AI Engineering (FDE)",
          item: "https://stigmatech.ca/en/services/fde",
        },
      ],
    },
  ],
};

const mainTopHtml = `
  <section class="svc-hero">
    <div class="svc-hero__tex" aria-hidden="true"></div>
    <div class="container svc-hero__inner">
      <span class="label">Free Operational Audit · Forward-Deployed AI Engineering (FDE)</span>
      <h1 class="svc-hero__title"><span>FDE AI Engineering</span> &amp; 30-day deployment</h1>
      <p class="svc-hero__sub">Get a complete, free, no-obligation diagnostic of your business workflows. We identify your bottlenecks, select the most cost-effective AI tools on the market, and our FDE engineer integrates them directly into your software in 30 days.</p>
      <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
        <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book my Free Audit</span></div>
        <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
      </a>
      <p class="svc-hero__proof">Zero cost · Zero obligation · Low-cost AI tools · 100% client-owned IP. <a href="#calculateur-roi-fde">Calculate my automation potential ↗</a></p>
    </div>
  </section>

  <!-- 3 FDE PILLARS -->
  <section class="astro-services section" id="services" aria-labelledby="fde-pillars-title">
    <div class="container">
      <div class="section-heading">
        <span class="label">Forward-Deployed Engineering Model</span>
        <h2 data-no-roll id="fde-pillars-title">Pragmatic AI integration, with zero hidden fees.</h2>
        <p>Replace $180,000/year hires and code-free strategy decks with a senior FDE engineer who audits, codes, and ships inside your software in 30 days.</p>
      </div>

      <div class="service-choices">
        <a class="service-choice" href="#free-audit">
          <span class="service-choice__top"><span>01 · 100% Free Audit</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
          <h3>Workflow mapping &amp; ROI included.</h3>
          <p>Zero fees, zero commitment: we pinpoint your time-consuming tasks and the most cost-effective AI tools.</p>
          <span class="service-choice__link">Explore the free audit <span aria-hidden="true">↗</span></span>
        </a>
        <a class="service-choice" href="#fde-integration">
          <span class="service-choice__top"><span>02 · 30-Day FDE Integration</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span>
          <h3>Connected to your real software.</h3>
          <p>A senior engineer embeds in your operations and codes bridges into your ERP, CRM, Acomba, Avantage, and email.</p>
          <span class="service-choice__link">Explore FDE integration <span aria-hidden="true">↗</span></span>
        </a>
        <a class="service-choice" href="#guarantees-autonomy">
          <span class="service-choice__top"><span>03 · Sovereignty &amp; Ownership</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span>
          <h3>100% proprietary &amp; private code.</h3>
          <p>Hosted in your private cloud, zero data leakage, zero vendor lock-in, and complete training for your teams.</p>
          <span class="service-choice__link">Explore the 3 guarantees <span aria-hidden="true">↗</span></span>
        </a>
      </div>

      <div class="client-proof">
        <p>Integrated AI, Cloud &amp; CRM Ecosystem</p>
        <img src="/assets/img/partners/openai.svg" alt="OpenAI" width="110" height="28" loading="lazy" style="object-fit:contain;max-height:24px">
        <img src="/assets/img/partners/anthropic.svg" alt="Anthropic" width="132" height="24" loading="lazy" style="object-fit:contain;max-height:18px">
        <img src="/assets/img/partners/Microsoft.png" alt="Microsoft 365 & Azure" width="130" height="30" loading="lazy" style="object-fit:contain;max-height:26px">
        <img src="/assets/img/partners/aws.svg" alt="Amazon Web Services" width="64" height="30" loading="lazy" style="object-fit:contain;max-height:26px">
        <img src="/assets/img/partners/hubspot.svg" alt="HubSpot" width="104" height="28" loading="lazy" style="object-fit:contain;max-height:24px">
        <img src="/assets/img/partners/salesforce.svg" alt="Salesforce" width="62" height="34" loading="lazy" style="object-fit:contain;max-height:30px">
      </div>
    </div>
  </section>

  <!-- DETAIL SECTION 1: 100% FREE OPERATIONAL AUDIT -->
  <section class="astro-detail section" id="free-audit" aria-labelledby="audit-title">
    <div class="container detail-grid">
      <div class="detail-copy">
        <span class="label">Step one · Zero cost · Zero obligation</span>
        <h2 data-no-roll id="audit-title">A complete operational audit before writing a single line of code.</h2>
        <p>Before you invest a single dollar, we observe how your teams work every day (accounting, billing, CRM, email, purchasing, HR) to isolate low-value repetitive tasks and avoidable transcription errors.</p>
        <p>We reject captive platforms charging $500–$2,000/month. We select ultra-frugal AI models (a few cents per thousand requests) and deliver a costed roadmap you are free to execute with us or on your own.</p>
        <ul class="detail-list">
          <li>Detailed mapping of your workflows and operational bottlenecks</li>
          <li>Tailored selection of the most cost-effective AI tools and models</li>
          <li>Quantified estimate of hours and dollars saved every month</li>
          <li>Technical integration architecture delivered with zero obligation to buy</li>
        </ul>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Request the free audit</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>

      <div class="service-visual publishing-visual" role="img" aria-label="Illustrative preview of the FDE operational audit deliverable: mapping of 3 time-consuming workflows, average savings of 20+ hours per week, and AI execution cost reduced to pennies per thousand requests.">
        <span class="visual-caption">Operational audit deliverable · real SMB example</span>
        <div class="launch-board">
          <div class="launch-heading">
            <img src="/assets/img/mark.svg" alt="" width="24" height="24" loading="lazy">
            <span>FDE Operational Audit</span>
            <span class="launch-status"><i></i>100% free</span>
          </div>
          <div class="launch-page">
            <div class="launch-page__copy">
              <span>MAPPING &amp; ROI</span>
              <strong>Bottlenecks isolated,<br>low-cost AI tools.</strong>
              <div class="launch-lines"><i></i><i></i></div>
              <span class="launch-page__button">Action roadmap <span>↗</span></span>
            </div>
            <div class="launch-sections">
              <span class="launch-sections__label">Audited workflows</span>
              <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM3 8h14M11 8v8"></path></svg><span>Invoices &amp; PDFs</span><i>✓</i></div>
              <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 8h8M6 11h6"></path></svg><span>CRM Quotes</span><i>✓</i></div>
              <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 9h8v4H6z"></path></svg><span>Support &amp; Triage</span><i>✓</i></div>
              <span class="launch-sections__saved"><i></i>Costed plan, zero obligation</span>
            </div>
          </div>
          <div class="launch-checks">
            <span><i>✓</i>Zero upfront fee</span>
            <span><i>✓</i>Frugal AI models</span>
            <span><i>✓</i>Measured ROI</span>
          </div>
          <div class="launch-publish">
            <span>Delivered after your 45-minute diagnostic session</span>
            <b>Custom estimate <span aria-hidden="true">↗</span></b>
          </div>
        </div>
        <div class="launch-metrics">
          <div class="metric-widget">
            <span class="widget-label">Time reclaimed (avg.)</span>
            <div class="metric-widget__value">
              <strong>20+<small>hrs/wk</small></strong>
              <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="score-track" cx="22" cy="22" r="18"></circle><circle class="score-line" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="92 100"></circle></svg>
            </div>
            <p>Paid back in under 6 weeks</p>
            <div class="widget-bars" aria-hidden="true"><i style="--bar:42%;--delay:0s"></i><i style="--bar:58%;--delay:-0.4s"></i><i style="--bar:70%;--delay:-0.8s"></i><i style="--bar:82%;--delay:-1.2s"></i><i style="--bar:90%;--delay:-1.6s"></i><i style="--bar:98%;--delay:-2s"></i></div>
          </div>
          <div class="metric-widget metric-widget--ai">
            <span class="widget-label">AI execution cost</span>
            <div class="metric-widget__value">
              <strong>&lt; 1<small>¢ / doc</small></strong>
            </div>
            <p>Open-source blocks &amp; frugal APIs</p>
            <div class="widget-engines" style="color:#0004f6">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- COMPARISON / TESTIMONIAL PAIR -->
    <div class="container proof-pair">
      <a href="#calculateur-roi-fde">
        <span class="proof-tag">SMB economic comparison</span>
        <h3>$150–200k/year full-time hire vs. fixed 30-day FDE sprint.</h3>
        <p>Consulting firms bill $40–80k for PDFs with zero code. Our FDE audits for free and delivers production code wired into your software.</p>
        <span class="text-link">Simulate my ROI in 30 seconds <span aria-hidden="true">↗</span></span>
      </a>
      <a href="/en/services/scale-ai-essor-grants">
        <span class="proof-tag">Testimonial · Marc-André R., Operations Director</span>
        <h3>“20+ hrs/week reclaimed, paid back in under 6 weeks.”</h3>
        <p>In a 45-minute free audit, 3 critical workflows at a manufacturing SMB were identified and then automated using cost-effective AI tools.</p>
        <span class="text-link">Also explore Quebec AI grants <span aria-hidden="true">↗</span></span>
      </a>
    </div>
  </section>

  <!-- DETAIL SECTION 2: FDE INTEGRATION & IMPACT DEPARTMENTS (DARK) -->
  <section class="astro-detail astro-detail--dark section" id="fde-integration" aria-labelledby="fde-impact-title">
    <div class="container detail-grid detail-grid--reverse">
      <div class="detail-copy">
        <span class="label">On-the-ground immersion · 4 impact departments</span>
        <h2 data-no-roll id="fde-impact-title">Your FDE engineer codes directly on top of your existing software.</h2>
        <p>Consultants draw plans without coding. Traditional developers code far from the operational floor. Our Forward-Deployed Engineer (FDE) does both: they embed in your operations to architect and build secure connectors between your existing tools and modern AI.</p>
        <p>Whether your data lives in Acomba, Avantage, QuickBooks, a manufacturing ERP, Salesforce, HubSpot, Microsoft 365, or Excel, we automate without forcing you to rip and replace your infrastructure.</p>
        <ul class="detail-list">
          <li><strong>Finance &amp; Accounting:</strong> automated PDF invoice entry, purchase orders, and bank reconciliations</li>
          <li><strong>Procurement &amp; Purchasing:</strong> purchase order validation and comparative supplier quote analysis</li>
          <li><strong>Sales, CRM &amp; Customer Service:</strong> instant lead qualification, quote drafts, and ticket triage (40% auto-resolved)</li>
          <li><strong>Compliance, HR &amp; Operations:</strong> document classification, Law 25 tracking, and proactive anomaly alerts</li>
        </ul>
        <div class="astro-actions">
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Estimate my savings</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <a class="quiet-link" href="/en/services/ai-agents">Explore our autonomous AI agents <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="service-visual visibility-visual" role="img" aria-label="FDE impact dashboard by department: 30-day production launch and observed automation gains across Finance, Purchasing, Sales CRM, and Operations.">
        <span class="visual-caption">FDE operational impact · observed SMB data</span>
        <div class="visibility-top">
          <div>
            <span class="widget-label">Guaranteed production launch</span>
            <strong>30<small>d</small></strong>
            <p>From free audit to production-integrated code</p>
          </div>
          <svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle class="score-track" cx="50" cy="50" r="40"></circle>
            <circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="100 100"></circle>
            <path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path>
          </svg>
        </div>
        <div class="engine-breakdown">
          <div class="engine-breakdown__heading"><span>Department</span><span>Manual workload automated</span></div>
          <div class="engine-metric" style="--delay:0s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            <span>Finance &amp; Invoices</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:88%"></i></div>
            <b>-15<small> h/wk</small></b>
          </div>
          <div class="engine-metric" style="--delay:-1.4s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            <span>Sales &amp; Quotes</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:76%"></i></div>
            <b>-10<small> h/wk</small></b>
          </div>
          <div class="engine-metric" style="--delay:-2.8s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>Support &amp; Triage</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:68%"></i></div>
            <b>40<small> %</small></b>
          </div>
          <div class="engine-metric" style="--delay:-4.2s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            <span>Purchasing &amp; Compliance</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:72%"></i></div>
            <b>100<small> %</small></b>
          </div>
        </div>
        <div class="visibility-process">
          <span><i></i>Audit operations</span><b aria-hidden="true">→</b>
          <span><i></i>Code AI bridges</span><b aria-hidden="true">→</b>
          <span><i></i>Ship in 30 days</span>
        </div>
        <p class="visibility-footnote">Secure connectors for Acomba, Avantage, ERP, CRM, SharePoint, and email inboxes.</p>
      </div>
    </div>
  </section>

  <!-- DETAIL SECTION 3: 3 CORE GUARANTEES & AUTONOMY -->
  <section class="astro-detail section" id="guarantees-autonomy" aria-labelledby="garanties-title">
    <div class="container detail-grid">
      <div class="detail-copy">
        <span class="label">Our SMB commitments · 3 core guarantees</span>
        <h2 data-no-roll id="garanties-title">Zero data leakage, 100% client-owned code, and full autonomy.</h2>
        <p>A successful AI integration must never create vendor lock-in or expose confidential records. Every automation built by our FDE is hosted inside your own private cloud (AWS, Azure, GCP) or local server using SOC2/ISO-certified endpoints.</p>
        <p>We never build black boxes: you hold full intellectual property over the source code and pipelines, with zero captive software subscriptions, and we train your staff to operate the solution independently.</p>
        <ul class="detail-list">
          <li><strong>Zero data leakage:</strong> your client and financial data is never used to train public models (Law 25 compliant)</li>
          <li><strong>Full intellectual property:</strong> 100% of the source code, scripts, and connectors belong to you</li>
          <li><strong>Post-sprint autonomy:</strong> clear technical documentation and hands-on team training included</li>
          <li><strong>Minimal recurring costs:</strong> frugal AI models billed on actual usage (pennies per thousand requests)</li>
        </ul>
        <p class="detail-note">Unlike rigid SaaS platforms that charge per seat every month, your AI infrastructure remains a durable asset owned by your company.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/en/contact?service=ai-agents">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Talk to an FDE engineer</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>

      <div class="service-visual application-visual" role="img" aria-label="Illustrative interface of the client private AI environment: private cloud deployment, 100 percent client source code ownership, and zero public model training.">
        <span class="visual-caption">Client private AI environment · illustrative view</span>
        <div class="app-window">
          <div class="app-sidebar">
            <span class="app-brand" aria-hidden="true">↗</span>
            <span class="active">Overview</span>
            <span>Connectors</span>
            <span>Law 25 Security</span>
            <span>Source Code</span>
          </div>
          <div class="app-content">
            <span class="app-greeting">YOUR PRIVATE CLOUD</span>
            <strong>100% client-owned code,<br>zero data leakage.</strong>
            <div class="session-card">
              <span>FDE Deployment</span>
              <b>AI Pipelines &amp; ERP/CRM Connectors</b>
              <div><span>Azure / AWS Canada</span><i>SOC2 / ISO</i></div>
              <span class="visual-button">Client Git repo <span aria-hidden="true">↗</span></span>
            </div>
            <div class="progress-card">
              <span>Autonomy handoff</span>
              <div><i></i><i></i><i></i><i></i></div>
              <small>Source code, documentation, and team training delivered</small>
            </div>
          </div>
        </div>
        <div class="admin-slip">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>100% client intellectual property</strong>
            <span>Zero captive software subscriptions · Zero public training.</span>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

const mainBottomHtml = `
  <!-- 3-STEP PROCESS -->
  <section class="astro-process section" aria-labelledby="fde-process-title">
    <div class="container">
      <div class="section-heading">
        <span class="label">Our 3-step approach</span>
        <h2 data-no-roll id="fde-process-title">From free audit to production in 30 days.</h2>
        <p>A pragmatic approach inspired by modern engineering best practices: you keep full control at every step, with zero hidden fees and zero wasted time.</p>
      </div>
      <ol class="process-grid">
        <li>
          <span class="process-number">01</span>
          <h3>Free Audit &amp; Diagnostic</h3>
          <p>Zero obligation. We analyze your real workflows alongside your teams, isolate bottlenecks, and hand you a costed roadmap featuring the most economical AI tools.</p>
        </li>
        <li>
          <span class="process-number">02</span>
          <h3>Tailored FDE Integration</h3>
          <p>Once you approve the plan, our senior FDE engineer embeds in your operations to program and connect AI directly to your software (ERP, CRM, Acomba, Avantage, email).</p>
        </li>
        <li>
          <span class="process-number">03</span>
          <h3>Autonomy &amp; 100% Owned Code</h3>
          <p>Production launch in 30 days inside your secure private environment, complete documentation, staff training, and full handoff of the source code.</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- FAQ -->
  <section class="astro-faq section" aria-labelledby="fde-faq-title">
    <div class="container faq-grid">
      <div>
        <span class="label">Executive FAQ</span>
        <h2 data-no-roll id="fde-faq-title">Everything about the free audit and FDE model.</h2>
      </div>
      <div class="faq-items">
        <details>
          <summary><h3>Is the operational audit truly 100% free with zero obligation?</h3><span aria-hidden="true">+</span></summary>
          <p>Absolutely. We perform a full analysis of your workflows and present automation opportunities using the most cost-effective AI tools. You receive the complete roadmap and are completely free to implement it with us, in-house, or later.</p>
        </details>
        <details>
          <summary><h3>Why do you favor “low-cost” AI tools?</h3><span aria-hidden="true">+</span></summary>
          <p>Many businesses get locked into AI platforms with steep recurring monthly subscriptions ($500 to $2,000/month). We configure frugal models and automations that cost only pennies per use, drastically reducing your ongoing IT spend.</p>
        </details>
        <details>
          <summary><h3>How is this different from traditional consultants or developers?</h3><span aria-hidden="true">+</span></summary>
          <p>Consultants draw plans but do not code. Traditional developers write code from specs without knowing the operational floor. Our FDEs do both: they embed in your operations to design and code the best-fit solution themselves.</p>
        </details>
        <details>
          <summary><h3>My software (accounting, ERP, CRM) is older—is it compatible?</h3><span aria-hidden="true">+</span></summary>
          <p>Yes. The core mission of an FDE is specifically to build secure bridges and connectors between your existing tools (Acomba, Avantage, Salesforce, HubSpot, email inboxes, Excel) and modern AI engines, without forcing you to replace your infrastructure.</p>
        </details>
        <details>
          <summary><h3>How do you guarantee the confidentiality of our data (Law 25)?</h3><span aria-hidden="true">+</span></summary>
          <p>Every application built is hosted on your own cloud or local infrastructure. We use SOC2/ISO-certified enterprise AI endpoints where your data is never stored or used to train public models.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- CLOSING BAND -->
  <section class="astro-close section">
    <div class="container close-grid">
      <div>
        <span class="label">100% Free Operational Audit</span>
        <h2 data-no-roll>Reclaim 20+ hours per week<br>with an FDE engineer.</h2>
        <p>Schedule your free operational audit session with a senior FDE engineer in Montreal. Cost-effective AI roadmap and ROI estimate delivered with zero obligation.</p>
      </div>
      <div class="close-action">
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Book my Free Audit</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p>Free no-obligation audit, 30-day deployment, and full intellectual property ownership.</p>
        <a class="quiet-link" href="/en/schedule">Prefer to schedule a direct 15-min call? <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
`;

export default function FdeEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeaderEn activePath="/en/services/fde" />

      <main id="main">
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{ __html: mainTopHtml }}
        />
        <FdeRoiCalculator lang="en" />
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{ __html: mainBottomHtml }}
        />
      </main>

      <GrantCapsule lang="en" variant="ai" />
      <FooterEn />
    </>
  );
}
