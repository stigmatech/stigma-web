import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Privacy Policy (Law 25) | Stigma Technologies",
  description:
    "Stigma Technologies Inc. privacy policy compliant with Quebec Law 25 and PIPEDA. Contact our Privacy Officer and exercise your rights.",
  alternates: {
    canonical: "https://stigmatech.ca/en/privacy",
    languages: {
      "fr-CA": "https://stigmatech.ca/confidentialite",
      "en-CA": "https://stigmatech.ca/en/privacy",
    },
  },
};

export default function PrivacyEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <HeaderEn />

      <main id="main" className="legal-page">
        <div className="container legal-page__inner">
          <span className="label">Law 25 &amp; PIPEDA Governance</span>
          <h1>Privacy Policy</h1>
          <p className="legal-page__updated">
            Last updated: December 2026 · Stigma Technologies Inc. (Montreal,
            QC, Canada)
          </p>

          <section>
            <h2>1. Privacy Officer (Law 25)</h2>
            <p>
              In accordance with Quebec&apos;s Act Respecting the Protection of
              Personal Information in the Private Sector (Law 25), Stigma
              Technologies Inc. has designated a Privacy Officer responsible for
              personal data governance:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:confidentialite@stigmatech.ca">
                  confidentialite@stigmatech.ca
                </a>
              </li>
              <li>
                <strong>Phone:</strong> +1 (844) 978-4462
              </li>
              <li>
                <strong>Jurisdiction:</strong> Montreal, Quebec, Canada
              </li>
            </ul>
          </section>

          <section>
            <h2>2. Information We Collect &amp; Purposes</h2>
            <p>
              We collect only the information strictly necessary to respond to
              your requests (contact forms, 30-minute consultation bookings, Law
              25 diagnostic reports, or FDE ROI audits): full name, work email,
              company name, optional phone number, and project context.
            </p>
          </section>

          <section>
            <h2>3. Data Residency, Retention &amp; Security</h2>
            <p>
              Your data is never sold or rented. All communications and CRM
              records are protected with encryption in transit and at rest,
              multi-factor authentication, and role-based access controls.
            </p>
          </section>

          <section>
            <h2>4. Your Rights (Access, Correction, Portability, Withdrawal)</h2>
            <p>
              You may request access to, correction of, portability of, or
              deletion of your personal information at any time by writing to{" "}
              <a href="mailto:confidentialite@stigmatech.ca">
                confidentialite@stigmatech.ca
              </a>
              . We respond within 30 calendar days.
            </p>
          </section>
        </div>
      </main>

      <FooterEn />
    </>
  );
}
