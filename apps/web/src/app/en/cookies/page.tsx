import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Cookie Policy & Preferences | Stigma Technologies",
  description:
    "Manage your cookie and privacy consent preferences on stigmatech.ca in compliance with Quebec Law 25.",
  alternates: {
    canonical: "https://stigmatech.ca/en/cookies",
    languages: {
      "fr-CA": "https://stigmatech.ca/temoins",
      "en-CA": "https://stigmatech.ca/en/cookies",
    },
  },
};

export default function CookiesEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <HeaderEn />

      <main id="main" className="legal-page">
        <div className="container legal-page__inner">
          <span className="label">Transparency &amp; Consent · Law 25</span>
          <h1>Cookie Policy</h1>
          <p className="legal-page__updated">
            Last updated: December 2026 · Stigma Technologies Inc.
          </p>

          <section>
            <h2>1. What Cookies We Use</h2>
            <p>
              Under Quebec Law 25 (Privacy by Default, Sec. 9.1), non-essential
              cookies and tracking technologies remain disabled unless you
              explicitly opt in.
            </p>
            <ul>
              <li>
                <strong>Essential cookies (Always active):</strong> Required for
                session security, Cloudflare Turnstile anti-spam verification,
                and saving your consent choice.
              </li>
            </ul>
          </section>

          <section>
            <h2>2. Manage or Withdraw Consent Anytime</h2>
            <p>
              You can review or update your cookie preferences at any time using
              the button below or via the &ldquo;Cookie preferences&rdquo; link
              in the footer.
            </p>
            <p style={{ marginTop: "1rem" }}>
              <button
                type="button"
                className="btn btn--blue"
                data-open-consent
              >
                <span className="btn__label">Open cookie preferences</span>
              </button>
            </p>
          </section>
        </div>
      </main>

      <FooterEn />
    </>
  );
}
