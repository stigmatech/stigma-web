import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Cookie Policy | Stigma Technologies",
  description:
    "Learn how Stigma Technologies uses cookies on its website in compliance with privacy standards and Quebec's Law 25.",
  alternates: {
    canonical: "https://stigmatech.ca/en/cookies",
    languages: {
      "fr-CA": "https://stigmatech.ca/temoins",
      "en-CA": "https://stigmatech.ca/en/cookies",
    },
  },
  openGraph: {
    title: "Cookie Policy | Stigma Technologies",
    description:
      "Learn how Stigma Technologies uses cookies on its website in compliance with privacy standards and Quebec's Law 25.",
    url: "https://stigmatech.ca/en/cookies",
    locale: "en_CA",
    type: "website",
  },
};

export default function CookiesEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"name\": \"Cookie Policy — Stigma Technologies\", \"url\": \"https://stigmatech.ca/en/cookies\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Cookie Policy\", \"item\": \"https://stigmatech.ca/en/cookies\"}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <HeaderEn activePath="/en/cookies" />

      <main id="main">
        <header className="legalhead">
          <div className="container">
            <span className="label">Legal &amp; Cookies</span>
            <h1 className="legalhead__title">Cookie Policy</h1>
            <p className="legalhead__updated">Last updated: November 18, 2026</p>
          </div>
        </header>

        <section className="section legal">
          <div className="container">
            <div className="prose">
              <p>
                This policy explains how{" "}
                <strong>Stigma Technologies Inc.</strong> uses cookies and
                similar technologies on its website{" "}
                <strong>stigmatech.ca</strong>, in compliance with{" "}
                <strong>Quebec&apos;s Law 25</strong>.
              </p>

              <h2>What Is a Browser Cookie?</h2>
              <p>
                A cookie is a small text file stored on your device while you
                browse. Some cookies are strictly necessary for the technical
                operation of the website, while others help measure audience
                traffic or improve your browsing experience.
              </p>

              <h2>Our Commitments Under Law 25</h2>
              <p>
                In Quebec, Law 25 requires non-essential cookies to be disabled
                by default:
              </p>
              <ul>
                <li>
                  <strong>Strictly necessary cookies:</strong> Essential for
                  remembering your steps in the contact form or ensuring session
                  security. They do not require prior consent because the site
                  could not function without them.
                </li>
                <li>
                  <strong>Audience measurement cookies (Google Analytics):</strong>{" "}
                  Only activated{" "}
                  <strong>
                    if you click &ldquo;Accept all&rdquo; or enable them in your
                    preferences
                  </strong>
                  .
                </li>
                <li>
                  <strong>Advertising cookies (LinkedIn):</strong> Disabled by
                  default, and enabled only with your explicit consent.
                </li>
              </ul>

              <h2>Update Your Preferences at Any Time</h2>
              <p>
                You can review your choices at any time by clicking the button
                below or the &ldquo;Cookie preferences&rdquo; link in the footer
                of every page on the site:
              </p>
              <p>
                <button
                  type="button"
                  className="btn btn--blue btn--sm"
                  data-open-consent
                >
                  Update my cookie preferences
                </button>
              </p>

              <h2>Questions or Contact</h2>
              <p>
                For any questions regarding this policy or your personal data,
                contact our Privacy Officer at{" "}
                <a href="mailto:confidentialite@stigmatech.ca">
                  confidentialite@stigmatech.ca
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Talk to our certified experts in Montreal. We will assess your technology maturity and guide you toward the right solutions and available government grants."
        closerCtaLabel="Book an appointment"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
