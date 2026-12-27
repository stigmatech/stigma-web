import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { getAllBlogPosts } from "@/sanity/lib/fetchPosts";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";

export const metadata: Metadata = {
  title: "Sitemap | Stigma Technologies",
  description:
    "Complete index of pages on the official Stigma Technologies website: managed IT services, Law 25 cybersecurity, AI agents, case studies, blog, and resources.",
  openGraph: {
    title: "Sitemap | Stigma Technologies",
    description:
      "Complete index of pages on the official Stigma Technologies website: managed IT services, Law 25 cybersecurity, AI agents, case studies, blog, and resources.",
    url: "https://stigmatech.ca/en/sitemap",
    locale: "en_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/en/sitemap",
    languages: {
      "fr-CA": "https://stigmatech.ca/plan-du-site",
      "en-CA": "https://stigmatech.ca/en/sitemap",
    },
  },
};

const CORE_PAGES = [
  { href: "/en", label: "Home — Stigma Technologies (MIP Model)" },
  { href: "/en/about", label: "About Stigma Technologies" },
  { href: "/en/method", label: "Our Delivery Method" },
  { href: "/en/contact", label: "Contact Us (Request a Quote)" },
  {
    href: "/en/schedule",
    label: "Book a 30-Minute Strategic Consultation",
  },
  { href: "/en/privacy", label: "Privacy Policy (Law 25)" },
  { href: "/en/cookies", label: "Cookie Policy" },
];

const SERVICE_PAGES = [
  {
    href: "/en/services/managed-it",
    label: "Managed IT Services & MIP Model",
  },
  {
    href: "/en/services/it-support-24-7",
    label: "24/7 Unlimited IT Support & Helpdesk",
  },
  {
    href: "/en/services/cloud-migration-microsoft-365",
    label: "Cloud & Microsoft 365 Migration (Azure Canada)",
  },
  {
    href: "/en/services/backups-continuity",
    label: "Immutable Veeam Backups & Business Continuity",
  },
  {
    href: "/en/services/secure-networking",
    label: "Network Architecture, NGFW Firewalls & Secure Wi-Fi",
  },
  {
    href: "/en/services/zero-trust-cybersecurity",
    label: "Adaptive Zero-Trust Cybersecurity & EDR/XDR",
  },
  {
    href: "/en/services/human-risk-management",
    label: "Human Risk Management (HRM) & Phishing Simulations",
  },
  {
    href: "/en/services/law-25-compliance",
    label: "Quebec Law 25 Compliance & Governance",
  },
  {
    href: "/en/services/email-security-proofpoint",
    label: "Proofpoint Email Security & Anti-Phishing",
  },
  {
    href: "/en/services/soc-dark-web-monitoring",
    label: "24/7 SOC & Dark Web Monitoring",
  },
  {
    href: "/en/services/cyber-ai-maturity-audit",
    label: "Cybersecurity & AI Maturity Audit & Index",
  },
  {
    href: "/en/services/fde",
    label: "Embedded AI Engineering (FDE) & Free Operational Audit",
  },
  {
    href: "/en/services/ai-agents",
    label: "Autonomous AI Agents Deployment & Automation",
  },
  {
    href: "/en/services/scale-ai-essor-grants",
    label: "Scale AI, ESSOR Grants & MIP Governance",
  },
];

const INDUSTRY_PAGES = [
  {
    href: "/en/industries/financial-services-fintech",
    label: "Financial Services, FinTech & Accounting",
  },
  {
    href: "/en/industries/insurance-legal",
    label: "Insurance, InsurTech & Law Firms",
  },
  {
    href: "/en/industries/distribution-logistics",
    label: "Distribution, Supply Chain & Logistics",
  },
  {
    href: "/en/industries/professional-services",
    label: "Professional Services & Consulting Firms",
  },
  {
    href: "/en/industries/manufacturing-retail",
    label: "Advanced Manufacturing, Industry 4.0 & Retail",
  },
];

const RESOURCE_PAGES = [
  { href: "/en/resources", label: "Stigma Resources & Tools Hub" },
  {
    href: "/en/law-25-diagnostic",
    label: "Free Law 25 Compliance Diagnostic (Self-Assessment)",
  },
  {
    href: "/en/services/cloud-migration-microsoft-365",
    label: "Assessment Grid: Cloud & IT Modernization",
  },
  {
    href: "/en/services/ai-agents",
    label: "Data Engineering Guide for Enterprise AI",
  },
];

export default async function SitemapEnPage() {
  const [caseStudies, { posts }] = await Promise.all([
    getAllCaseStudies("en"),
    getAllBlogPosts("en"),
  ]);

  const caseStudyCount = caseStudies.length + 1;
  const blogCount = posts.length + 1;
  const totalPages =
    CORE_PAGES.length +
    SERVICE_PAGES.length +
    INDUSTRY_PAGES.length +
    RESOURCE_PAGES.length +
    caseStudyCount +
    blogCount;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"WebPage\", \"name\": \"Sitemap — Stigma Technologies\", \"url\": \"https://stigmatech.ca/en/sitemap\", \"inLanguage\": \"en-CA\"}, {\"@type\": \"BreadcrumbList\", \"inLanguage\": \"en-CA\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://stigmatech.ca/en\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Sitemap\", \"item\": \"https://stigmatech.ca/en/sitemap\"}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <HeaderEn activePath="/en/sitemap" />

      <main id="main">
        <header className="legalhead">
          <div className="container">
            <span className="label">Site Index</span>
            <h1 className="legalhead__title">Sitemap</h1>
            <p className="legalhead__updated">
              {totalPages} active pages organized by domain and area of
              expertise, synced with Sanity CMS.
            </p>
          </div>
        </header>

        <section className="section legal">
          <div className="container">
            <nav className="sm-nav" aria-label="Jump directly to a section">
              <a className="sm-nav__item" href="#pages">
                Core Pages
                <span className="sm-nav__count">{CORE_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#services">
                IT &amp; AI Services
                <span className="sm-nav__count">{SERVICE_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#industries">
                Industries
                <span className="sm-nav__count">{INDUSTRY_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#case-studies">
                Case Studies
                <span className="sm-nav__count">{caseStudyCount}</span>
              </a>
              <a className="sm-nav__item" href="#resources">
                Resources &amp; Tools
                <span className="sm-nav__count">{RESOURCE_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#journal">
                Blog &amp; Insights
                <span className="sm-nav__count">{blogCount}</span>
              </a>
            </nav>

            <div className="sm-groups">
              <section className="sm-group" id="pages">
                <h2 className="sm-group__title">
                  Core Pages
                  <span className="sm-group__count">{CORE_PAGES.length}</span>
                </h2>
                <ul className="sm-list">
                  {CORE_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Back to top</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group" id="services">
                <h2 className="sm-group__title">
                  IT, Cybersecurity &amp; AI Services
                  <span className="sm-group__count">
                    {SERVICE_PAGES.length}
                  </span>
                </h2>
                <ul className="sm-list">
                  {SERVICE_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Back to top</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group" id="industries">
                <h2 className="sm-group__title">
                  Industries
                  <span className="sm-group__count">
                    {INDUSTRY_PAGES.length}
                  </span>
                </h2>
                <ul className="sm-list">
                  {INDUSTRY_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Back to top</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group sm-group--wide" id="case-studies">
                <h2 className="sm-group__title">
                  Case Studies &amp; Client Outcomes
                  <span className="sm-group__count">{caseStudyCount}</span>
                </h2>
                <ul className="sm-list sm-list--wide">
                  <li>
                    <a href="/en/case-studies">All case studies</a>
                  </li>
                  {caseStudies.map((study) => (
                    <li key={study._id}>
                      <a href={`/en/case-studies/${study.slug}`}>
                        {study.clientName} — {study.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Back to top</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group" id="resources">
                <h2 className="sm-group__title">
                  Resources &amp; Practical Guides
                  <span className="sm-group__count">
                    {RESOURCE_PAGES.length}
                  </span>
                </h2>
                <ul className="sm-list">
                  {RESOURCE_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Back to top</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group sm-group--wide" id="journal">
                <h2 className="sm-group__title">
                  Blog, Publications &amp; IT Insights
                  <span className="sm-group__count">{blogCount}</span>
                </h2>
                <ul className="sm-list sm-list--wide">
                  <li>
                    <a href="/en/blog">Stigma Technologies Blog Index</a>
                  </li>
                  {posts.map((post) => (
                    <li key={post._id}>
                      <a href={post.href}>{post.title}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Back to top</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>
            </div>

            <p className="sm-note">
              Looking for information or a service not listed here?{" "}
              <a href="/en/contact">Contact our advisors</a>.
            </p>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Accelerate your IT and protect your data today."
        closerCopy="Talk to our certified experts in Montreal. We will analyze your technology maturity and guide you to the most advantageous solutions and grants."
        closerCtaLabel="Contact Us"
        closerCtaHref="/en/contact"
      />
    </>
  );
}
