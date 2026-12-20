import type { Metadata } from "next";
import Loi25Diagnostic from "@/components/Loi25Diagnostic";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Free Quebec Law 25 Diagnostic (3 Min) | Stigma Technologies",
  description:
    "Assess your Quebec Law 25 compliance across 16 criteria in 3 minutes: Governance, Consent, IT Security, and Incidents/PIA. Instant radar score and prioritized action plan.",
  alternates: {
    canonical: "https://stigmatech.ca/en/law-25-diagnostic",
    languages: {
      "fr-CA": "https://stigmatech.ca/diagnostic-loi-25",
      "en-CA": "https://stigmatech.ca/en/law-25-diagnostic",
    },
  },
  openGraph: {
    title: "Free Quebec Law 25 Diagnostic | Stigma Technologies",
    description:
      "Measure your Law 25 compliance score out of 100 and get an instant remediation roadmap.",
    url: "https://stigmatech.ca/en/law-25-diagnostic",
    locale: "en_CA",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Free Quebec Law 25 Diagnostic — Stigma Technologies",
      url: "https://stigmatech.ca/en/law-25-diagnostic",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "en-CA",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "CAD",
      },
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      description:
        "Free interactive self-assessment tool for Quebec Law 25 compliance across 4 pillars and 16 key criteria.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "en-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://stigmatech.ca/en" },
        { "@type": "ListItem", position: 2, name: "Law 25 Compliance", item: "https://stigmatech.ca/en/services/law-25-compliance" },
        { "@type": "ListItem", position: 3, name: "Law 25 Diagnostic", item: "https://stigmatech.ca/en/law-25-diagnostic" },
      ],
    },
  ],
};

export default function Law25DiagnosticEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/law-25-diagnostic" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Free Self-Assessment · Quebec Law 25</span>
            <h1 className="svc-hero__title">
              Evaluate your <span>Law 25 compliance</span> in 3 minutes.
            </h1>
            <p className="svc-hero__sub">
              Answer 16 practical criteria across Governance, Consent, IT
              Security, and Incidents/PIA to get your instant maturity score out
              of 100 and a prioritized 90-day remediation plan.
            </p>
          </div>
        </section>

        <Loi25Diagnostic lang="en" />
      </main>

      <FooterEn
        closerTitle="Need hands-on support to close your Law 25 gaps?"
        closerCopy="Book a 30-minute session with our Montreal cybersecurity and compliance architects."
        closerCtaLabel="Book 30 min"
        closerCtaHref="/en/schedule"
      />
    </>
  );
}
