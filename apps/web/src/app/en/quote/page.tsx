import type { Metadata } from "next";
import QuoteFunnelClient from "@/components/QuoteFunnelClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Request a Quote & Free Evaluation | Stigma Technologies",
  description:
    "Select your plan (Essential, Advanced, or Enterprise MIP) and complete a free 2-minute evaluation. Receive a custom quote within 24 business hours.",
  alternates: {
    canonical: "https://stigmatech.ca/en/quote",
    languages: {
      "fr-CA": "https://stigmatech.ca/soumission",
      "en-CA": "https://stigmatech.ca/en/quote",
    },
  },
  openGraph: {
    title: "Request a Quote & Free Evaluation | Stigma Technologies",
    description:
      "Fast IT, Law 25 Cybersecurity & AI (MIP) evaluation funnel. Direct CRM intake and custom quote delivered within 24 business hours.",
    url: "https://stigmatech.ca/en/quote",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-ti-247.jpg",
        width: 1200,
        height: 630,
        alt: "Request a Quote — Stigma Technologies",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Free Evaluation & Quote — Stigma Technologies",
      url: "https://stigmatech.ca/en/quote",
      inLanguage: "en-CA",
      description:
        "Free evaluation and quote request funnel for Managed IT, Law 25 Cybersecurity, and AI (MIP) plans.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "en-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://stigmatech.ca/en" },
        { "@type": "ListItem", position: 2, name: "Quote", item: "https://stigmatech.ca/en/quote" },
      ],
    },
  ],
};

export default function QuoteEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/quote" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Free evaluation &amp; quote · Montreal, QC</span>
            <h1 className="svc-hero__title">
              Get your <span>custom quote</span> in 2 quick steps.
            </h1>
            <p className="svc-hero__sub">
              Pick your support plan (Essential, Advanced, or Enterprise MIP)
              and share your scope. Your profile enters our CRM directly so a
              Montreal advisor can send a tailored quote within 24 business
              hours.
            </p>
          </div>
        </section>

        <QuoteFunnelClient lang="en" />
      </main>

      <FooterEn />
    </>
  );
}
