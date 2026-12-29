import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Privacy Policy (Law 25) | Stigma Technologies",
  description:
    "Personal information protection and privacy policy of Stigma Technologies Inc., compliant with Quebec's Law 25 requirements.",
  alternates: {
    canonical: "https://stigmatech.ca/en/privacy",
    languages: {
      "fr-CA": "https://stigmatech.ca/confidentialite",
      "en-CA": "https://stigmatech.ca/en/privacy",
    },
  },
  openGraph: {
    title: "Privacy Policy (Law 25) | Stigma Technologies",
    description:
      "Personal information protection and privacy policy of Stigma Technologies Inc., compliant with Quebec's Law 25 requirements.",
    url: "https://stigmatech.ca/en/privacy",
    locale: "en_CA",
    type: "website",
  },
};

export default function PrivacyEnPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"name\": \"Privacy Policy — Stigma Technologies\", \"url\": \"https://stigmatech.ca/en/privacy\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Privacy Policy\", \"item\": \"https://stigmatech.ca/en/privacy\"}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <HeaderEn activePath="/en/privacy" />

      <main id="main">
        <header className="legalhead">
          <div className="container">
            <span className="label">Legal &amp; Compliance</span>
            <h1 className="legalhead__title">Privacy Policy (Law 25)</h1>
            <p className="legalhead__updated">Last updated: December 29, 2026</p>
          </div>
        </header>

        <section className="section legal">
          <div className="container">
            <div className="prose">
              <p>
                This Privacy Policy sets out the practices of{" "}
                <strong>Stigma Technologies Inc.</strong> regarding the
                collection, use, disclosure, and retention of personal
                information collected through the website{" "}
                <strong>stigmatech.ca</strong>, in compliance with{" "}
                <strong>
                  Quebec&apos;s Act Respecting the Protection of Personal
                  Information in the Private Sector (Law 25)
                </strong>{" "}
                and applicable federal laws (PIPEDA).
              </p>

              <h2>1. Privacy Officer</h2>
              <p>
                Stigma Technologies Inc. is a company incorporated in Quebec,
                with its head office in Montreal, QC, Canada. We act as the
                controller responsible for the personal information we collect.
              </p>
              <p>
                For any questions, access or rectification requests, or
                complaints regarding your personal data, you may contact our
                Privacy Officer at:
              </p>
              <ul>
                <li>
                  <strong>Name and title:</strong> Nelly Kake — Privacy Officer (Responsable de la protection des renseignements personnels)
                </li>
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
                  <strong>Address:</strong> Stigma Technologies Inc., Montreal,
                  QC, Canada
                </li>
              </ul>

              <h2>2. Personal Information We Collect</h2>
              <p>
                We limit the collection of personal information to what is
                strictly necessary to respond to your requests for services,
                assessments, or technical support:
              </p>
              <ul>
                <li>
                  <strong>Assessment / Contact Form:</strong> Full name, work
                  email, company name, organization size, industry, website URL,
                  and a brief description of your IT needs.
                </li>
                <li>
                  <strong>Direct Correspondence:</strong> The content of your
                  emails or phone conversations when you communicate with our
                  team.
                </li>
                <li>
                  <strong>Technical Browsing Data:</strong> Anonymized IP
                  address, browser type, operating system, and pages visited
                  (through our anonymous audience measurement or Google
                  Analytics if consented).
                </li>
              </ul>

              <h2>3. Purposes for Using Your Information</h2>
              <p>Your personal information is collected and used to:</p>
              <ul>
                <li>
                  Analyze your needs and provide a tailored IT, cybersecurity,
                  or AI service proposal;
                </li>
                <li>
                  Assess your eligibility for grant programs (Scale AI, ESSOR,
                  CDAP);
                </li>
                <li>
                  Manage and fulfill our managed IT service contracts and
                  service level agreements (SLAs);
                </li>
                <li>
                  Ensure security, resilience, and fraud prevention across our
                  platforms;
                </li>
                <li>
                  Comply with our legal and regulatory obligations applicable in
                  Quebec.
                </li>
              </ul>

              <h2>4. Consent and Browser Cookies</h2>
              <p>
                In compliance with Law 25, non-essential cookies (Google
                Analytics audience measurement, LinkedIn campaigns) are{" "}
                <strong>disabled by default</strong>. They are only activated if
                you explicitly provide your consent through our cookie banner.
              </p>
              <p>
                You may update or withdraw your consent at any time by clicking
                the <strong>&ldquo;Cookie preferences&rdquo;</strong> link at
                the bottom of every page on our website.
              </p>

              <h2>5. Hosting, Data Sovereignty, and Transfers Outside Quebec (Law 25, s. 17)</h2>
              <p>
                Stigma Technologies enforces a strict data sovereignty
                principle. Our primary hosting environments and immutable
                backups are located in highly secure data centers in{" "}
                <strong>Canada</strong> (including Microsoft Azure Canada
                Central and Canada East regions).
              </p>
              <p>
                However, to operate <strong>stigmatech.ca</strong>, secure and
                route web form submissions, and provide online assistance,
                certain specialized third-party providers—including{" "}
                <strong>Vercel</strong> (web hosting and form processing),{" "}
                <strong>Cloudflare Turnstile</strong> (anti-bot protection),{" "}
                <strong>CustomerMates</strong> (CRM intake),{" "}
                <strong>c15t / Inth</strong> (consent logging), our online
                scheduling embed, and the <strong>VoiceStack</strong>{" "}
                conversational widget (<code>app.voicestack.pro/embed.js</code>
                )—may process, host, or transfer certain personal information{" "}
                <strong>outside Quebec</strong> (including in the United States
                or other jurisdictions where their servers operate).
              </p>
              <p>
                In accordance with <strong>section 17 of Law 25</strong>, any
                transfer outside Quebec occurs only after a{" "}
                <strong>Privacy Impact Assessment (PIA / ÉFVP)</strong> and
                with appropriate contractual and technical safeguards ensuring
                adequate protection. Our certified technology sub-processors
                (Microsoft, SentinelOne, Acronis, Veeam, Proofpoint) are also
                governed by strict confidentiality agreements.
              </p>

              <h2>6. Retention Period</h2>
              <p>
                We retain your personal information only for the period
                reasonably necessary to fulfill the purposes for which it was
                collected, or in accordance with applicable Canadian legal and
                tax requirements.
              </p>

              <h2>7. Your Rights Under Law 25</h2>
              <p>
                With respect to your personal information, you have the
                following rights:
              </p>
              <ul>
                <li>
                  <strong>Right of access:</strong> Obtain confirmation that we
                  hold personal information about you and receive an
                  intelligible copy of it;
                </li>
                <li>
                  <strong>Right of rectification:</strong> Request the
                  correction of any incomplete or inaccurate information;
                </li>
                <li>
                  <strong>Right to erasure:</strong> Request the destruction of
                  your information when its retention is no longer justified by
                  law;
                </li>
                <li>
                  <strong>Right to data portability:</strong> Receive the
                  computerized personal information you provided to us in a
                  structured, commonly used technological format;
                </li>
                <li>
                  <strong>Right to withdraw consent:</strong> Withdraw your
                  consent to the use or disclosure of your data at any time.
                </li>
              </ul>
              <p>
                To exercise any of these rights, write to{" "}
                <a href="mailto:confidentialite@stigmatech.ca">
                  confidentialite@stigmatech.ca
                </a>
                . If you believe your rights have not been respected, you also
                have the right to file a complaint with the{" "}
                <strong>
                  Commission d&apos;accès à l&apos;information du Québec (CAI)
                </strong>{" "}
                (cai.gouv.qc.ca).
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
