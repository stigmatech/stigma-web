import type { Metadata } from "next";
import ContactHubClient from "@/app/get-in-touch/ContactHubClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Contact Us | Stigma Technologies — Managed Intelligence Provider (MIP)",
  description:
    "Send a quick 45-second message or book a 30-minute consultation directly with our IT, Law 25 cybersecurity, and AI specialists in Montreal. Direct line: +1 (844) 978-4462.",
  alternates: {
    canonical: "https://stigmatech.ca/en/contact",
    languages: {
      "fr-CA": "https://stigmatech.ca/contact",
      "en-CA": "https://stigmatech.ca/en/contact",
    },
  },
  openGraph: {
    title: "Contact Us | Stigma Technologies",
    description:
      "Direct line, 1-step message, or live 30-minute consultation booking with Stigma Technologies in Montreal.",
    url: "https://stigmatech.ca/en/contact",
    locale: "en_CA",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact Us — Stigma Technologies",
      url: "https://stigmatech.ca/en/contact",
      inLanguage: "en-CA",
      description:
        "Contact Stigma Technologies in Montreal via quick message, live 30-minute online booking, or direct 24/7 phone line.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "en-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://stigmatech.ca/en" },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://stigmatech.ca/en/contact" },
      ],
    },
  ],
};

export default function ContactEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/contact" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Contact Us · Montreal, QC</span>
            <h1 className="svc-hero__title">
              Choose the easiest way to <span>talk with us</span>.
            </h1>
            <p className="svc-hero__sub">
              A 45-second quick message, a live 30-minute slot on our online
              calendar, or an immediate call with our IT, Law 25 cybersecurity,
              and AI specialists in Montreal.
            </p>
            <div className="chub-hero__meta">
              <span className="chub-hero__status">
                <span className="chub-hero__dot" aria-hidden="true" />
                Team online in Montreal · Average reply &lt; 2 business hours
              </span>
            </div>
          </div>
        </section>

        <ContactHubClient lang="en" />
      </main>

      <FooterEn
        closerTitle="Need a quick opinion on your IT or Law 25 posture?"
        closerCopy="Run our free 3-minute Law 25 compliance self-assessment or book 30 minutes directly with a senior advisor in Montreal."
        closerCtaLabel="Free Law 25 Diagnostic"
        closerCtaHref="/en/law-25-diagnostic"
      />
    </>
  );
}
