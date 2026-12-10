import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "About Stigma Technologies | Managed Intelligence Provider (MIP)",
  description:
    "Based in Montreal, Stigma Technologies unites 24/7 Managed IT, Zero-Trust cybersecurity, Law 25 governance, and applied AI for Quebec and Canadian SMBs.",
  alternates: {
    canonical: "https://stigmatech.ca/en/about",
    languages: {
      "fr-CA": "https://stigmatech.ca/a-propos",
      "en-CA": "https://stigmatech.ca/en/about",
    },
  },
  openGraph: {
    title: "About Stigma Technologies",
    description:
      "Quebec's Managed Intelligence Provider (MIP) combining IT resilience, cybersecurity, and 30-day AI deployment.",
    url: "https://stigmatech.ca/en/about",
    locale: "en_CA",
    type: "website",
  },
};

export default function AboutEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <HeaderEn activePath="/en/about" />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">About Us · Montreal, QC</span>
            <h1 className="svc-hero__title">
              From reactive IT support to{" "}
              <span>Managed Intelligence Provider</span>.
            </h1>
            <p className="svc-hero__sub">
              Stigma Technologies was built in Montreal to close the gap between
              everyday IT operations, Zero-Trust cybersecurity, Quebec Law 25
              compliance, and practical AI automation.
            </p>
          </div>
        </section>

        <section className="page-brief">
          <div className="container page-brief__grid">
            <div>
              <span className="label">Our Mission</span>
              <h2>Technology that compounds your competitiveness</h2>
            </div>
            <div className="page-brief__copy">
              <p>
                SMBs shouldn&apos;t have to coordinate three disconnected
                vendors—one for helpdesk, one for cybersecurity audits, and
                another for AI experiments. Stigma acts as one accountable
                engineering partner.
              </p>
              <p>
                We anchor every client on Canadian-hosted cloud infrastructure,
                24/7 SentinelOne SOC defense, and measurable 30-day Forward-Deployed
                AI workflows backed by Scale AI and ESSOR funding.
              </p>
            </div>
          </div>
        </section>

        <section className="evo">
          <div className="container">
            <div className="evo__head">
              <span className="label">Why Organizations Choose Stigma</span>
              <h2>Four commitments behind every engagement</h2>
            </div>
            <div className="evo__grid">
              <article className="evo__card">
                <span className="evo__num">01</span>
                <h3>Sovereign Canadian Hosting</h3>
                <p>
                  Microsoft 365, Azure, Veeam, and AI endpoints configured strictly
                  in Canada for Law 25 readiness.
                </p>
              </article>
              <article className="evo__card">
                <span className="evo__num">02</span>
                <h3>Bilingual Montreal Team</h3>
                <p>
                  Direct access to senior engineers in French and English with
                  &lt; 15 min critical SLA response.
                </p>
              </article>
              <article className="evo__card">
                <span className="evo__num">03</span>
                <h3>Execution Over Slide Decks</h3>
                <p>
                  Every audit leads directly to production remediation, automated
                  monitoring, and 30-day AI delivery.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Meet the engineers behind Stigma Technologies"
        closerCopy="Book a 30-minute architecture call with our Montreal team to discuss your IT & AI roadmap."
        closerCtaLabel="Book 30 min"
        closerCtaHref="/en/schedule"
      />
    </>
  );
}
