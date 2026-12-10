import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";

export const metadata: Metadata = {
  title: "Book a 30-Minute Consultation | Stigma Technologies",
  description:
    "Schedule a 30-minute discovery call directly with a senior IT, Law 25 cybersecurity, or AI engineer at Stigma Technologies in Montreal.",
  alternates: {
    canonical: "https://stigmatech.ca/en/schedule",
    languages: {
      "fr-CA": "https://stigmatech.ca/rendez-vous",
      "en-CA": "https://stigmatech.ca/en/schedule",
    },
  },
  openGraph: {
    title: "Book a 30-Minute Consultation | Stigma Technologies",
    description:
      "Pick a live 30-minute slot with our Montreal IT, cybersecurity, and AI experts.",
    url: "https://stigmatech.ca/en/schedule",
    locale: "en_CA",
    type: "website",
  },
};

export default function ScheduleEnPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/schedule.css" />
      <HeaderEn />

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">30-Minute Discovery Call · Montreal, QC</span>
            <h1 className="svc-hero__title">
              Pick your time slot <span>live</span>.
            </h1>
            <p className="svc-hero__sub">
              Thirty focused minutes with a Stigma Technologies senior advisor
              to review your Managed IT, Law 25 compliance, SentinelOne
              security, or 30-day FDE AI priorities.
            </p>
            <div className="sch-hero__pills">
              <span className="sch-hero__pill">
                <span className="sch-hero__dot" aria-hidden="true" />
                Instant confirmation · Video or phone
              </span>
              <span className="sch-hero__pill">No-obligation assessment</span>
            </div>
          </div>
        </section>

        <section className="sch" aria-label="Online calendar booking">
          <div className="container sch__grid">
            <aside className="sch__aside">
              <div className="sch__card">
                <span className="sch__kicker">What we cover in 30 min</span>
                <ul className="sch__agenda">
                  <li>
                    <strong>01 · Current IT &amp; Risk Snapshot</strong>
                    <span>
                      Review of your Microsoft 365, backups, endpoints, and
                      current pain points.
                    </span>
                  </li>
                  <li>
                    <strong>02 · Law 25 &amp; Cyber Insurance Check</strong>
                    <span>
                      Fast verification of encryption, MFA, incident register,
                      and insurer expectations.
                    </span>
                  </li>
                  <li>
                    <strong>03 · AI &amp; Grant Opportunities</strong>
                    <span>
                      Identify high-ROI workflows and Scale AI / ESSOR funding
                      eligibility.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="sch__card">
                <span className="sch__kicker">Prefer to write or call?</span>
                <p className="sch__alt-copy">
                  Our Montreal team answers direct calls 24/7 for urgent IT or
                  cybersecurity matters.
                </p>
                <div className="sch__alt-links">
                  <a href="tel:+18449784462">+1 (844) 978-4462</a>
                  <a href="mailto:bonjour@stigmatech.ca">
                    bonjour@stigmatech.ca
                  </a>
                  <a href="/en/contact">Open quick contact form →</a>
                </div>
              </div>
            </aside>

            <div className="sch__frame-wrap">
              <div className="sch__frame-head">
                <div>
                  <h2>Select a date and time</h2>
                  <p>
                    Eastern Time (Montreal) · Calendar invite sent automatically
                  </p>
                </div>
                <a
                  className="sch__ext-link"
                  href="https://cal.com/stigmatech/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in a new tab ↗
                </a>
              </div>
              <iframe
                className="sch__iframe"
                src="https://cal.com/stigmatech/30min?embed=true&layout=month_view&theme=light"
                title="Book a 30-minute consultation with Stigma Technologies"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>

      <FooterEn
        closerTitle="Want to benchmark your Law 25 readiness first?"
        closerCopy="Complete our 16-point self-assessment in 3 minutes and bring your score to our call."
        closerCtaLabel="Free Law 25 Diagnostic"
        closerCtaHref="/en/law-25-diagnostic"
      />
    </>
  );
}
