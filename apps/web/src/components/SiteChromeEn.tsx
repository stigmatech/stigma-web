import Script from "next/script";

interface HeaderEnProps {
  activePath?: string;
}

export function HeaderEn({ activePath }: HeaderEnProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="nav" data-nav>
        <div className="nav__wrap">
          <div className="nav__bar" data-nav-bar>
            <div className="nav__top">
              <a
                className="nav__logo"
                href="/en"
                aria-label="Stigma Technologies home"
              >
                <img
                  src="/assets/img/logo.svg"
                  alt="Stigma Technologies"
                  width="231"
                  height="57"
                />
              </a>
              <button
                className="nav__toggle"
                type="button"
                data-nav-toggle
                aria-expanded="false"
                aria-controls="nav-panel"
                aria-label="Open menu"
              >
                <span className="nav__toggle-icon" aria-hidden="true">
                  <i></i>
                  <i></i>
                </span>
                <span className="nav__toggle-words" aria-hidden="true">
                  <span className="nav__toggle-word nav__toggle-word--menu">
                    Menu
                  </span>
                  <span className="nav__toggle-word nav__toggle-word--close">
                    Close
                  </span>
                </span>
              </button>
            </div>

            <div className="nav__panel" id="nav-panel">
              <div className="nav__panel-inner">
                <div className="nav__row">
                  <div className="nav__col nav__col--info">
                    <p className="nav__eyebrow">Navigation</p>
                    <ul className="nav__site-list">
                      <li>
                        <a
                          className="nav__li"
                          href="/en"
                          aria-current={activePath === "/en" ? "page" : undefined}
                        >
                          Home
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/about"
                          aria-current={
                            activePath === "/en/about" ? "page" : undefined
                          }
                        >
                          About
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/method"
                          aria-current={
                            activePath === "/en/method" ? "page" : undefined
                          }
                        >
                          Our Method
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/managed-intelligence-provider"
                          aria-current={
                            activePath === "/en/managed-intelligence-provider"
                              ? "page"
                              : undefined
                          }
                        >
                          MIP Model
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/case-studies"
                          aria-current={
                            activePath === "/en/case-studies" ? "page" : undefined
                          }
                        >
                          Case Studies
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/blog"
                          aria-current={
                            activePath === "/en/blog" ? "page" : undefined
                          }
                        >
                          Blog
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/resources"
                          aria-current={
                            activePath === "/en/resources" ? "page" : undefined
                          }
                        >
                          Resources &amp; Guides
                        </a>
                      </li>
                      <li>
                        <a
                          className="nav__li"
                          href="/en/contact"
                          aria-current={
                            activePath === "/en/contact" ? "page" : undefined
                          }
                        >
                          Contact Us
                        </a>
                      </li>
                    </ul>
                    <div className="nav__social">
                      <a
                        href="https://www.linkedin.com/company/stigmatech/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Stigma Technologies on LinkedIn"
                        data-social="LinkedIn"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.98 9.19 8.5 8.64 8.5 7.95C8.48 7.24 7.98 6.71 7.17 6.71C6.36 6.71 5.83 7.24 5.83 7.95C5.83 8.64 6.34 9.19 7.13 9.19H7.15M18.04 17.34V13.23C18.04 11.03 16.87 10 15.3 10C14.03 10 13.47 10.71 13.15 11.2V10.17H10.77C10.8 10.84 10.77 17.34 10.77 17.34H13.15V13.34C13.15 13.13 13.17 12.91 13.23 12.76C13.4 12.33 13.79 11.89 14.44 11.89C15.29 11.89 15.66 12.54 15.66 13.49V17.34H18.04Z" />
                        </svg>
                      </a>
                      <a
                        href="https://x.com/StigmaTechno"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Stigma Technologies on X"
                        data-social="X"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </a>
                      <a
                        href="https://www.facebook.com/StigmaTechnologie"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Stigma Technologies on Facebook"
                        data-social="Facebook"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25V9.6H7.4v3.2h2.78V21h3.32z" />
                        </svg>
                      </a>
                      <a
                        href="https://www.youtube.com/@Stigmatech"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Stigma Technologies on YouTube"
                        data-social="YouTube"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  <div className="nav__col nav__col--services">
                    <button
                      className="nav__acc-head"
                      type="button"
                      data-acc-toggle
                      aria-expanded="false"
                      aria-controls="nav-services"
                    >
                      <span>Our Services</span>
                      <span className="nav__acc-chip" aria-hidden="true">
                        <i></i>
                        <i></i>
                      </span>
                    </button>
                    <div className="nav__acc" id="nav-services" data-acc>
                      <div className="nav__acc-clip">
                        <p className="nav__eyebrow">Areas of Expertise</p>
                        <div className="nav__services">
                          <div className="nav__group">
                            <span className="nav__group-label">
                              IT Management &amp; Cloud
                            </span>
                            <div className="nav__group-list">
                              <a
                                className="nav__link"
                                href="/en/services/managed-it"
                              >
                                <span className="nav__link-title">
                                  Managed IT Services
                                </span>
                                <span className="nav__link-blurb">
                                  24/7 proactive management of endpoints, servers,
                                  and corporate networks.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/it-support-24-7"
                              >
                                <span className="nav__link-title">
                                  24/7 IT Support &amp; Helpdesk
                                </span>
                                <span className="nav__link-blurb">
                                  Fast bilingual technical support for teams across
                                  Quebec and Canada.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/cloud-migration-microsoft-365"
                              >
                                <span className="nav__link-title">
                                  Cloud &amp; Microsoft 365 Migration
                                </span>
                                <span className="nav__link-blurb">
                                  Zero-downtime transition to sovereign Canadian
                                  cloud infrastructure.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/backups-continuity"
                              >
                                <span className="nav__link-title">
                                  Backups &amp; Business Continuity
                                </span>
                                <span className="nav__link-blurb">
                                  Immutable 3-2-1-1-0 backups and disaster
                                  recovery with Veeam &amp; Acronis.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/secure-networking"
                              >
                                <span className="nav__link-title">
                                  Network Architecture &amp; Secure Wi-Fi
                                </span>
                                <span className="nav__link-blurb">
                                  Resilient infrastructure, managed firewalls,
                                  and high-speed connectivity.
                                </span>
                              </a>
                            </div>
                          </div>

                          <div className="nav__group">
                            <span className="nav__group-label">
                              Cybersecurity &amp; Law 25
                            </span>
                            <div className="nav__group-list">
                              <a
                                className="nav__link"
                                href="/en/services/zero-trust-cybersecurity"
                              >
                                <span className="nav__link-title">
                                  Adaptive Zero-Trust Cybersecurity
                                </span>
                                <span className="nav__link-blurb">
                                  Advanced EDR/XDR endpoint defense with
                                  SentinelOne and Bitdefender.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/human-risk-management"
                              >
                                <span className="nav__link-title">
                                  Human Risk Management (HRM)
                                </span>
                                <span className="nav__link-blurb">
                                  Human risk scoring, phishing simulations, Dark
                                  Web monitoring, and Law 25 policies.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/law-25-compliance"
                              >
                                <span className="nav__link-title">
                                  Quebec Law 25 Compliance
                                </span>
                                <span className="nav__link-blurb">
                                  Governance audits, Privacy Officer setup, and
                                  personal data protection.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/email-security-proofpoint"
                              >
                                <span className="nav__link-title">
                                  Email Security &amp; Awareness
                                </span>
                                <span className="nav__link-blurb">
                                  Proofpoint anti-phishing filtering and attack
                                  simulations for your teams.
                                </span>
                              </a>
                            </div>
                          </div>

                          <div className="nav__group">
                            <span className="nav__group-label">
                              Artificial Intelligence &amp; MIP Model
                            </span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/en/services/fde">
                                <span className="nav__link-title">
                                  Embedded AI Engineering (FDE)
                                </span>
                                <span className="nav__link-blurb">
                                  Free operational audit and cost-effective AI
                                  deployment in 30 days.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/ai-agents"
                              >
                                <span className="nav__link-title">
                                  Autonomous AI Agents Deployment
                                </span>
                                <span className="nav__link-blurb">
                                  Cognitive workflow automation and measurable
                                  business productivity.
                                </span>
                              </a>
                              <a
                                className="nav__link"
                                href="/en/services/scale-ai-essor-grants"
                              >
                                <span className="nav__link-title">
                                  Scale AI &amp; ESSOR Grants
                                </span>
                                <span className="nav__link-blurb">
                                  Government funding covering up to 85% of your
                                  IT and AI projects.
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>

                        <div className="nav__book">
                          <p className="nav__book-title">
                            Let&apos;s discuss your technology priorities.
                          </p>
                          <a className="btn btn--white" href="/en/schedule">
                            <span className="btn__label">Book 30 min</span>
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
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a className="btn btn--blue nav__cta" href="/en/schedule">
            <span className="btn__label">Book 30 min</span>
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
        </div>
      </header>
    </>
  );
}

interface FooterEnProps {
  closerTitle?: string;
  closerCopy?: string;
  closerCtaLabel?: string;
  closerCtaHref?: string;
}

export function FooterEn({
  closerTitle = "Ready to secure your IT and accelerate with AI?",
  closerCopy = "Run our free 3-minute Law 25 compliance self-assessment or book a 30-minute architecture call with a senior advisor in Montreal.",
  closerCtaLabel = "Free Law 25 Diagnostic",
  closerCtaHref = "/en/law-25-diagnostic",
}: FooterEnProps) {
  return (
    <>
      <footer className="site-footer">
        <section className="closer">
          <div className="closer__scene" aria-hidden="true"></div>
          <div className="closer__content">
            <div className="closer__mark">
              <img
                src="/assets/img/mark-white.svg"
                alt=""
                width="78"
                height="78"
              />
            </div>
            <h2 className="closer__title">{closerTitle}</h2>
            <p className="closer__copy">{closerCopy}</p>
            <a className="btn btn--white" href={closerCtaHref}>
              <span className="btn__label">{closerCtaLabel}</span>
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
          </div>
        </section>

        <section className="footer">
          <div className="container footer__grid">
            <div className="footer__brand">
              <a
                className="footer__home"
                href="/en"
                aria-label="Stigma Technologies home"
              >
                <img
                  className="footer__logo"
                  src="/assets/img/logo-white.svg"
                  alt="Stigma Technologies"
                  width="441"
                  height="115"
                />
              </a>
              <div className="footer__badge">
                <img
                  src="/assets/img/badge-enterprise.svg"
                  alt="Stigma Technologies — Managed Intelligence Provider (MIP)"
                  width="225"
                  height="33"
                  loading="lazy"
                />
              </div>
            </div>

            <nav className="footer__col" aria-label="IT Management">
              <h3>
                IT Management<span className="footer__count">5</span>
              </h3>
              <ul>
                <li>
                  <a href="/en/services/managed-it">Managed IT Services</a>
                </li>
                <li>
                  <a href="/en/services/it-support-24-7">24/7 IT Support</a>
                </li>
                <li>
                  <a href="/en/services/cloud-migration-microsoft-365">
                    Cloud &amp; Azure Migration
                  </a>
                </li>
                <li>
                  <a href="/en/services/backups-continuity">
                    Veeam Backups &amp; Continuity
                  </a>
                </li>
                <li>
                  <a href="/en/services/secure-networking">
                    Networking &amp; Firewalls
                  </a>
                </li>
              </ul>
            </nav>

            <nav className="footer__col" aria-label="Cybersecurity">
              <h3>
                Cybersecurity<span className="footer__count">6</span>
              </h3>
              <ul>
                <li>
                  <a href="/en/services/zero-trust-cybersecurity">
                    SentinelOne EDR/XDR Protection
                  </a>
                </li>
                <li>
                  <a href="/en/services/human-risk-management">
                    Human Risk Management (HRM)
                  </a>
                </li>
                <li>
                  <a href="/en/services/law-25-compliance">
                    Quebec Law 25 Compliance
                  </a>
                </li>
                <li>
                  <a href="/en/services/email-security-proofpoint">
                    Proofpoint Email Security
                  </a>
                </li>
                <li>
                  <a href="/en/services/soc-dark-web-monitoring">
                    Dark Web &amp; SOC Monitoring
                  </a>
                </li>
                <li>
                  <a href="/en/services/cyber-ai-maturity-audit">
                    Cyber &amp; AI Maturity Audit
                  </a>
                </li>
              </ul>
            </nav>

            <nav className="footer__col" aria-label="Artificial Intelligence">
              <h3>
                AI<span className="footer__count">3</span>
              </h3>
              <ul>
                <li>
                  <a href="/en/services/fde">Embedded AI Engineering (FDE)</a>
                </li>
                <li>
                  <a href="/en/services/ai-agents">AI Agents Deployment</a>
                </li>
                <li>
                  <a href="/en/managed-intelligence-provider">
                    MIP Model (Managed Intelligence)
                  </a>
                </li>
              </ul>
            </nav>

            <nav className="footer__col" aria-label="Grants & Funding">
              <h3>
                Grants<span className="footer__count">1</span>
              </h3>
              <ul>
                <li>
                  <a href="/en/services/scale-ai-essor-grants">
                    Scale AI &amp; ESSOR Grants
                  </a>
                </li>
              </ul>
            </nav>

            <nav className="footer__col" aria-label="Industries">
              <h3>
                Industries<span className="footer__count">5</span>
              </h3>
              <ul>
                <li>
                  <a href="/en/industries/financial-services-fintech">
                    Financial Services &amp; FinTech
                  </a>
                </li>
                <li>
                  <a href="/en/industries/insurance-legal">
                    Insurance &amp; Legal
                  </a>
                </li>
                <li>
                  <a href="/en/industries/distribution-logistics">
                    Distribution &amp; Logistics
                  </a>
                </li>
                <li>
                  <a href="/en/industries/professional-services">
                    Professional Services
                  </a>
                </li>
                <li>
                  <a href="/en/industries/manufacturing-retail">
                    Manufacturing &amp; Retail
                  </a>
                </li>
              </ul>
            </nav>

            <nav className="footer__col" aria-label="Company">
              <h3>
                Company<span className="footer__count">7</span>
              </h3>
              <ul>
                <li>
                  <a href="/en/about">About</a>
                </li>
                <li>
                  <a href="/en/method">Our Method</a>
                </li>
                <li>
                  <a href="/en/case-studies">Case Studies</a>
                </li>
                <li>
                  <a href="/en/blog">Blog</a>
                </li>
                <li>
                  <a href="/en/resources">Resources</a>
                </li>
                <li>
                  <a href="/en/sitemap">Sitemap</a>
                </li>
                <li>
                  <a href="/en/contact">Contact Us</a>
                </li>
              </ul>
              <p className="footer__place">
                Montreal, QC, Canada · +1 (844) 978-4462
              </p>
            </nav>
          </div>

          <div className="container footer__bottom">
            <p>© 2026 Stigma Technologies Inc. All rights reserved.</p>
            <div className="footer__legal">
              <a href="/en/privacy">Privacy Policy</a>
              <a href="/en/cookies">Cookie Policy</a>
              <button className="footer__consent" type="button" data-open-consent>
                Cookie preferences
              </button>
            </div>
          </div>
        </section>
      </footer>

      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
