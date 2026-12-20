import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Book a Strategic IT & AI Consultation | Stigma Technologies",
  description: "Book 30 minutes with a Stigma Technologies senior advisor in Montreal to assess your IT operations, your Law 25 compliance and your Scale AI grants.",
  alternates: {
    canonical: "https://stigmatech.ca/en/schedule",
    languages: {
      "fr-CA": "https://stigmatech.ca/rendez-vous",
      "en-CA": "https://stigmatech.ca/en/schedule",
    },
  },
  openGraph: {
    title: "Book a Strategic IT & AI Consultation | Stigma Technologies",
    description: "Book 30 minutes with a Stigma Technologies senior advisor in Montreal to assess your IT operations, your Law 25 compliance and your Scale AI grants.",
    url: "https://stigmatech.ca/en/schedule",
    locale: "en_CA",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": "Book a Strategic IT & AI Consultation — Stigma Technologies",
      "url": "https://stigmatech.ca/en/schedule",
      "inLanguage": "en-CA",
      "description": "Book a 30-minute consultation with a Stigma Technologies senior advisor in Montreal."
    },
    {
      "@type": "BreadcrumbList",
      "inLanguage": "en-CA",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://stigmatech.ca/en"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Schedule (30 min)",
          "item": "https://stigmatech.ca/en/schedule"
        }
      ]
    }
  ]
};

const content = `
  <main id="main">
    <section class="contact">
      <div class="contact__art" aria-hidden="true"></div>
      <div class="contact__layout">
        <div class="contact__intro">
          <div class="hero__badge">
            <a class="contact__brand-pill" href="/en/method" aria-label="Discover the Managed Intelligence Provider (MIP) model">
              <img src="/assets/img/mark-white.svg" alt="" width="16" height="16">
              <span>Managed Intelligence</span>
              <span class="contact__brand-tag">MIP · QC</span>
            </a>
          </div>
          <span class="contact__pill">
            <span class="contact__pill-dot" aria-hidden="true"></span>
            Video call · 30 min · Free &amp; no obligation
          </span>
          <h1 class="contact__title">Book a strategic consultation.</h1>
          <p class="contact__sub">Speak directly with a Stigma Technologies senior advisor in Montreal:</p>
          <ul class="contact__agenda">
            <li><span class="contact__agenda-check" aria-hidden="true">✓</span><span><strong>IT &amp; Law 25 status review</strong>: spot your priority risks and critical gaps.</span></li>
            <li><span class="contact__agenda-check" aria-hidden="true">✓</span><span><strong>Quick AI wins (FDE)</strong>: identify the processes you can automate in 30 days.</span></li>
            <li><span class="contact__agenda-check" aria-hidden="true">✓</span><span><strong>Scale AI &amp; ESSOR grants</strong>: estimate your funding of up to 85%.</span></li>
          </ul>
          <p class="contact__alternative">Prefer to write, or to take stock on your own? <a href="/en/contact">Quick form <span aria-hidden="true">↗</span></a> · <a href="/en/law-25-diagnostic">Law 25 Diagnostic <span aria-hidden="true">↗</span></a></p>
        </div>
        <div class="contact__proof">
          <p class="contact__caption">Certified technology partners &amp; recognized expertise</p>
          <div class="contact__logos">
            <div class="schedule-logos">
              <img src="/assets/img/partners/Microsoft.png" alt="Microsoft Cloud &amp; Azure" loading="lazy">
              <img src="/assets/img/partners/sentinelOne.png" alt="SentinelOne EDR/XDR" loading="lazy">
              <img src="/assets/img/partners/fortinet.svg" alt="Fortinet Cybersecurity" loading="lazy">
              <img src="/assets/img/partners/openai.svg" alt="OpenAI &amp; AI" loading="lazy">
            </div>
          </div>
          <figure class="contact__quote">
            <blockquote>“Stigma transformed our IT management: with Stigma Sentinel and their MIP model, our incidents dropped by 80% and our Law 25 compliance went through without any friction.”</blockquote>
            <figcaption><strong>Marc-André Tremblay</strong><span>VP Operations &amp; Systems</span></figcaption>
          </figure>
        </div>
        <div class="contact__panel">
          <iframe
            class="contact__iframe"
            src="https://cal.com/stigmatech/30min?embed=true&amp;layout=month_view&amp;theme=light"
            title="Book a 30-minute consultation with Stigma Technologies"
            loading="lazy"
            allow="camera; microphone; fullscreen"
          ></iframe>
        </div>
      </div>
      <p class="contact__fallback">Calendar not showing? <a href="https://cal.com/stigmatech/30min" target="_blank" rel="noopener noreferrer">Open the calendar in a new tab ↗</a> · <a href="/en/contact">Send a quick message ↗</a> · Direct line: <a href="tel:+18449784462">+1 (844) 978-4462</a></p>
    </section>
  </main>
`;

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/schedule.css" />
      <HeaderEn activePath="/en/schedule" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />
      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Talk to our certified experts in Montreal. We will analyze your technology maturity and guide you to the most advantageous solutions and grants."
        closerCtaLabel="Get in touch"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
