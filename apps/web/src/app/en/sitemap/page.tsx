import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Sitemap | Stigma Technologies",
  description:
    "Complete directory of English and French pages on Stigma Technologies: Managed IT, Cybersecurity, Law 25, AI Agents, Industries, Case Studies, and Blog.",
  alternates: {
    canonical: "https://stigmatech.ca/en/sitemap",
    languages: {
      "fr-CA": "https://stigmatech.ca/plan-du-site",
      "en-CA": "https://stigmatech.ca/en/sitemap",
    },
  },
};

export default function SitemapEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <HeaderEn />

      <main id="main" className="legal-page">
        <div className="container legal-page__inner">
          <span className="label">Navigation Directory</span>
          <h1>Sitemap</h1>

          <section>
            <h2>Main Pages</h2>
            <ul>
              <li><a href="/en">Home</a></li>
              <li><a href="/en/about">About Stigma Technologies</a></li>
              <li><a href="/en/method">Our Method</a></li>
              <li><a href="/en/case-studies">Case Studies</a></li>
              <li><a href="/en/blog">Blog</a></li>
              <li><a href="/en/resources">Resources &amp; Guides</a></li>
              <li><a href="/en/law-25-diagnostic">Free Law 25 Diagnostic (3 min)</a></li>
              <li><a href="/en/schedule">Book a 30-Minute Consultation</a></li>
              <li><a href="/en/contact">Contact Us</a></li>
            </ul>
          </section>

          <section>
            <h2>IT, Cybersecurity &amp; AI Services</h2>
            <ul>
              <li><a href="/en/services/managed-it">Managed IT Services 24/7</a></li>
              <li><a href="/en/services/it-support-24-7">24/7 IT Support &amp; Helpdesk</a></li>
              <li><a href="/en/services/cloud-migration-microsoft-365">Cloud &amp; Microsoft 365 Migration</a></li>
              <li><a href="/en/services/backups-continuity">Veeam Backups &amp; Business Continuity</a></li>
              <li><a href="/en/services/secure-networking">Network Architecture &amp; Secure Wi-Fi</a></li>
              <li><a href="/en/services/zero-trust-cybersecurity">Adaptive Zero-Trust Cybersecurity</a></li>
              <li><a href="/en/services/human-risk-management">Human Risk Management (HRM)</a></li>
              <li><a href="/en/services/law-25-compliance">Quebec Law 25 Compliance</a></li>
              <li><a href="/en/services/email-security-proofpoint">Proofpoint Email Security</a></li>
              <li><a href="/en/services/soc-dark-web-monitoring">24/7 SOC &amp; Dark Web Monitoring</a></li>
              <li><a href="/en/services/cyber-ai-maturity-audit">Cyber &amp; AI Maturity Audit</a></li>
              <li><a href="/en/services/fde">Embedded AI Engineering (FDE) &amp; ROI Calculator</a></li>
              <li><a href="/en/services/ai-agents">Autonomous AI Agents Deployment</a></li>
              <li><a href="/en/services/scale-ai-essor-grants">Scale AI &amp; ESSOR Grants Advisory</a></li>
            </ul>
          </section>

          <section>
            <h2>Industries &amp; Legal</h2>
            <ul>
              <li><a href="/en/industries/financial-services-fintech">Financial Services &amp; FinTech</a></li>
              <li><a href="/en/industries/insurance-legal">Insurance &amp; Legal</a></li>
              <li><a href="/en/industries/distribution-logistics">Distribution &amp; Logistics</a></li>
              <li><a href="/en/industries/professional-services">Professional Services</a></li>
              <li><a href="/en/industries/manufacturing-retail">Manufacturing &amp; Retail</a></li>
              <li><a href="/en/privacy">Privacy Policy</a></li>
              <li><a href="/en/cookies">Cookie Policy</a></li>
              <li><a href="/">Version française (FR)</a></li>
            </ul>
          </section>
        </div>
      </main>

      <FooterEn />
    </>
  );
}
