import type { Metadata } from "next";
import CaseStudiesGridClient from "@/app/case-studies/CaseStudiesGridClient";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "IT, Law 25 Cybersecurity & AI Case Studies | Stigma Technologies",
  description:
    "Explore measurable client results delivered by Stigma Technologies across Quebec and Canada: Law 25 compliance, immutable Veeam backups, Zero-Trust security, and AI deployment.",
  alternates: {
    canonical: "https://stigmatech.ca/en/case-studies",
    languages: {
      "fr-CA": "https://stigmatech.ca/etudes-de-cas",
      "en-CA": "https://stigmatech.ca/en/case-studies",
    },
  },
  openGraph: {
    title: "Case Studies | Stigma Technologies",
    description:
      "Measured IT transformations, Law 25 compliance, and AI deployments for Quebec businesses.",
    url: "https://stigmatech.ca/en/case-studies",
    locale: "en_CA",
    type: "website",
  },
};

export default async function CaseStudiesEnPage() {
  const studies = await getAllCaseStudies("en");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"CollectionPage\", \"name\": \"Case Studies — Stigma Technologies\", \"url\": \"https://stigmatech.ca/en/case-studies\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Case Studies\", \"item\": \"https://stigmatech.ca/en/case-studies\"}]}]}" }}
      />
      <HeaderEn activePath="/en/case-studies" />

      <main id="main">
        <section className="work-hero">
          <div className="container work-hero__inner">
            <div>
              <span className="label">Case Studies</span>
              <h1>
                Selected work<span>.</span>
              </h1>
            </div>
            <p>
              Managed IT infrastructures, Law 25 cybersecurity, immutable
              backups, and AI deployments delivered for local businesses.
            </p>
          </div>
        </section>

        <CaseStudiesGridClient studies={studies} lang="en" />
      </main>

      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Speak with our certified Montreal engineers. We will assess your technology maturity and guide you to the right architecture and grants."
        closerCtaLabel="Contact Us"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
