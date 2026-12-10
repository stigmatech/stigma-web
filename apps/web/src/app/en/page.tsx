import type { Metadata } from "next";
import { FooterEn, HeaderEn } from "@/components/SiteChromeEn";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";
import { formatDateByLang, getAllBlogPosts } from "@/sanity/lib/fetchPosts";
import { getAllTestimonials } from "@/sanity/lib/fetchTestimonials";

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    "Stigma Technologies | Managed IT, Zero-Trust Cybersecurity & Applied AI (Montreal, QC)",
  description:
    "Quebec's Managed Intelligence Provider (MIP): 24/7 Managed IT, SentinelOne EDR/XDR, Quebec Law 25 compliance, immutable Veeam backups, and 30-day Forward-Deployed AI.",
  alternates: {
    canonical: "https://stigmatech.ca/en",
    languages: {
      "fr-CA": "https://stigmatech.ca/",
      "en-CA": "https://stigmatech.ca/en",
    },
  },
  openGraph: {
    title: "Stigma Technologies | Managed Intelligence Provider (MIP)",
    description:
      "24/7 Managed IT, Law 25 Cybersecurity, and 30-day Applied AI for Quebec and Canadian SMBs.",
    url: "https://stigmatech.ca/en",
    locale: "en_CA",
    type: "website",
  },
};

export default async function HomeEnPage() {
  const [caseStudies, { posts }, testimonials] = await Promise.all([
    getAllCaseStudies("en"),
    getAllBlogPosts("en"),
    getAllTestimonials("en"),
  ]);

  const featuredCases = caseStudies.slice(0, 2);
  const recentPosts = posts.slice(0, 3);

  return (
    <>
      <HeaderEn activePath="/en" />

      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="hero__stage">
            <div className="hero__art" aria-hidden="true">
              <canvas className="hero__canvas" data-glass></canvas>
              <div className="hero__fade"></div>
              <div className="hero__grain"></div>
            </div>
            <div className="container hero__inner">
              <div className="hero__badge">
                <span>Managed Intelligence Provider (MIP) · Montreal, QC</span>
              </div>
              <h1 className="hero__title">
                24/7 Managed IT, Zero-Trust Security &amp;{" "}
                <span>30-Day Applied AI</span>.
              </h1>
              <p className="hero__sub">
                We unify proactive IT support, Quebec Law 25 compliance,
                immutable Canadian backups, and Forward-Deployed AI engineers
                into one accountable Montreal partner.
              </p>
              <div className="hero__actions">
                <a className="btn btn--blue" href="/en/schedule">
                  <span className="btn__label">Book a 30-min call</span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </a>
                <a className="hero__ghost-cta" href="/en/law-25-diagnostic">
                  Free Law 25 Diagnostic (3 min) →
                </a>
              </div>
              <div className="hero__partners">
                <span className="hero__partners-label">
                  Certified enterprise stack &amp; Canadian hosting
                </span>
                <div className="hero__partners-row">
                  <span>Microsoft 365 &amp; Azure</span>
                  <span>SentinelOne EDR/XDR</span>
                  <span>Veeam Immutable</span>
                  <span>Proofpoint</span>
                  <span>Scale AI &amp; ESSOR</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three MIP Pillars */}
        <section className="section tiers">
          <div className="container">
            <div className="tiers__head">
              <div>
                <span className="label">The MIP Model</span>
                <h2 className="tiers__title">
                  Three integrated pillars. One accountable team.
                </h2>
              </div>
              <p className="tiers__intro">
                Stop coordinating separate IT helpdesk, cybersecurity audit, and
                AI consulting vendors. Stigma delivers end-to-end execution
                with measurable monthly SLAs.
              </p>
            </div>

            <div className="tiers__grid">
              <article className="tier">
                <div className="tier__top">
                  <span className="tier__num">01</span>
                  <h3>24/7 Managed IT &amp; Sovereign Cloud</h3>
                  <p>
                    Bilingual Montreal helpdesk (&lt; 15 min SLA), Microsoft
                    Intune zero-touch provisioning, and Canadian Veeam
                    3-2-1-1-0 backups.
                  </p>
                </div>
                <div className="tier__bottom">
                  <a href="/en/services/managed-it">
                    Explore Managed IT →
                  </a>
                </div>
              </article>

              <article className="tier tier--accent">
                <div className="tier__top">
                  <span className="tier__num">02</span>
                  <h3>Zero-Trust Security &amp; Law 25</h3>
                  <p>
                    24/7 SentinelOne SOC, Proofpoint anti-phishing, Human Risk
                    Management (HRM), and turnkey 90-day Quebec Law 25
                    compliance.
                  </p>
                </div>
                <div className="tier__bottom">
                  <a href="/en/law-25-diagnostic">
                    Take Law 25 Diagnostic →
                  </a>
                </div>
              </article>

              <article className="tier">
                <div className="tier__top">
                  <span className="tier__num">03</span>
                  <h3>Embedded AI (FDE) &amp; Grants</h3>
                  <p>
                    Free 5-day operational audit, production AI agents shipped
                    in 30 days, and Scale AI / ESSOR grant advisory covering up
                    to 85%.
                  </p>
                </div>
                <div className="tier__bottom">
                  <a href="/en/services/fde">
                    Calculate AI ROI →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="testimonials" data-testimonials>
          <div className="container">
            <div className="testimonials__head">
              <div>
                <span className="label">Client Trust</span>
                <h2>What Quebec &amp; Canadian leaders say</h2>
              </div>
              <div className="testimonials__controls">
                <span className="testimonials__position" data-position>
                  01 / 0{testimonials.length}
                </span>
                <button
                  type="button"
                  className="testimonials__btn"
                  data-prev
                  aria-label="Previous testimonial"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="testimonials__btn"
                  data-next
                  aria-label="Next testimonial"
                >
                  →
                </button>
              </div>
            </div>

            <div
              className="testimonials__track"
              data-track
              tabIndex={0}
              aria-label="Client testimonials"
            >
              {testimonials.map((t) => (
                <figure key={t._id} className="testimonials__slide">
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>
                    <span className="testimonials__person">
                      <span className="testimonials__name">{t.authorName}</span>
                      <span className="testimonials__role">
                        {t.authorRole} · {t.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Case Studies */}
        {featuredCases.length > 0 && (
          <section className="section work">
            <div className="container">
              <div className="recent__head" style={{ marginBottom: "2rem" }}>
                <div>
                  <span className="label">Proven Impact</span>
                  <h2>Selected Case Studies</h2>
                </div>
                <a href="/en/case-studies" style={{ fontWeight: 700, color: "#0004f6" }}>
                  View all case studies →
                </a>
              </div>

              <div className="work__grid">
                {featuredCases.map((cs) => (
                  <article key={cs._id} className="work-card">
                    <a
                      className="work-card__visual"
                      href={`/en/case-studies/${cs.slug}`}
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <img
                        className="case-visual"
                        src={cs.coverUrl}
                        alt={cs.title}
                        width={1440}
                        height={1008}
                        loading="lazy"
                      />
                    </a>
                    <div className="work-card__body">
                      <div className="work-card__identity">
                        <p className="work-card__client">{cs.clientName}</p>
                        <span className="work-card__industry">
                          {cs.industry}
                        </span>
                      </div>
                      <h3>
                        <a href={`/en/case-studies/${cs.slug}`}>{cs.title}</a>
                      </h3>
                      <p className="work-card__summary">{cs.summary}</p>
                      <div className="work-card__bottom">
                        <ul className="work-card__tags">
                          <li>{cs.industry}</li>
                          <li>MIP Model</li>
                        </ul>
                        <a
                          className="work-card__cta"
                          href={`/en/case-studies/${cs.slug}`}
                        >
                          <span>View case study →</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Recent Blog Posts */}
        {recentPosts.length > 0 && (
          <section className="section recent">
            <div className="container">
              <div className="recent__head">
                <div>
                  <span className="label">Stigma Journal</span>
                  <h2 className="recent__title">Latest Insights</h2>
                </div>
                <a href="/en/blog" style={{ fontWeight: 700, color: "#0004f6" }}>
                  Read all articles →
                </a>
              </div>
              <ul className="recent__grid">
                {recentPosts.map((post) => (
                  <li key={post._id} className="filter-list__item">
                    <a className="post-card" href={post.href}>
                      <div className="post-card__media">
                        <img
                          className="post-card__img"
                          src={post.coverUrl}
                          alt={post.coverAlt}
                          width={1600}
                          height={1067}
                          loading="lazy"
                        />
                      </div>
                      <div className="post-card__meta">
                        <span className="post-card__tag">
                          {post.categoryTitle}
                        </span>
                        <span className="post-card__date">
                          {formatDateByLang(post.publishedAt, "en")}
                        </span>
                      </div>
                      <h3 className="post-card__title">{post.title}</h3>
                      <p className="post-card__desc">{post.excerpt}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <FooterEn
        closerTitle="Ready to modernize your IT, Law 25 posture, and AI workflows?"
        closerCopy="Book a 30-minute architecture call with our Montreal engineers or start with our free 3-minute Law 25 diagnostic."
        closerCtaLabel="Free Law 25 Diagnostic"
        closerCtaHref="/en/law-25-diagnostic"
      />
    </>
  );
}
