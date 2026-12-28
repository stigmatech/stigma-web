import type { Metadata } from "next";
import Script from "next/script";
import ContactHubClient from "./ContactHubClient";

export const metadata: Metadata = {
  title: "Nous joindre | Stigma Technologies — Managed Intelligence Provider (MIP)",
  description:
    "Écrivez-nous en 45 secondes ou réservez directement une rencontre de 30 minutes avec nos experts TI, cybersécurité Loi 25 et IA à Montréal. Ligne directe : +1 (844) 978-4462.",
  alternates: {
    canonical: "https://stigmatech.ca/contact",
    languages: {
      "fr-CA": "https://stigmatech.ca/contact",
      "en-CA": "https://stigmatech.ca/en/contact",
    },
  },
  openGraph: {
    title: "Nous joindre | Stigma Technologies",
    description:
      "Contact direct, message rapide en 1 étape ou prise de rendez-vous de 30 minutes en ligne avec Stigma Technologies à Montréal.",
    url: "https://stigmatech.ca/contact",
    locale: "fr_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-ti-247.jpg",
        width: 1200,
        height: 630,
        alt: "Nous joindre — Stigma Technologies Montréal",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Nous joindre — Stigma Technologies",
      url: "https://stigmatech.ca/contact",
      inLanguage: "fr-CA",
      description:
        "Contactez Stigma Technologies à Montréal par message rapide, prise de rendez-vous en ligne (30 min) ou ligne directe 24/7.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "fr-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://stigmatech.ca/" },
        { "@type": "ListItem", position: 2, name: "Nous joindre", item: "https://stigmatech.ca/contact" },
      ],
    },
  ],
};

export default function GetInTouchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />

      <a className="skip-link" href="#main">
        Passer au contenu principal
      </a>

      <header className="nav" data-nav>
        <div className="nav__wrap">
          <div className="nav__bar" data-nav-bar>
            <div className="nav__top">
              <a className="nav__logo" href="/" aria-label="Stigma Technologies accueil">
                <img src="/assets/img/logo.svg" alt="Stigma Technologies" width="231" height="57" />
              </a>
              <button
                className="nav__toggle"
                type="button"
                data-nav-toggle
                aria-expanded="false"
                aria-controls="nav-panel"
                aria-label="Ouvrir le menu"
              >
                <span className="nav__toggle-icon" aria-hidden="true">
                  <i></i>
                  <i></i>
                </span>
                <span className="nav__toggle-words" aria-hidden="true">
                  <span className="nav__toggle-word nav__toggle-word--menu">Menu</span>
                  <span className="nav__toggle-word nav__toggle-word--close">Fermer</span>
                </span>
              </button>
            </div>
            <div className="nav__panel" id="nav-panel">
              <div className="nav__panel-inner">
                <div className="nav__row">
                  <div className="nav__col nav__col--info">
                    <p className="nav__eyebrow">Navigation</p>
                    <ul className="nav__site-list">
                      <li><a className="nav__li" href="/">Accueil</a></li>
                      <li><a className="nav__li" href="/a-propos">À propos</a></li>
                      <li><a className="nav__li" href="/methode">Notre méthode</a></li>
                      <li><a className="nav__li" href="/modele-mip">Modèle MIP</a></li>
                      <li><a className="nav__li" href="/etudes-de-cas">Études de cas</a></li>
                      <li><a className="nav__li" href="/blog">Blogue</a></li>
                      <li><a className="nav__li" href="/ressources">Ressources &amp; Guides</a></li>
                      <li><a className="nav__li" href="/contact" aria-current="page">Nous joindre</a></li>
                    </ul>
                    <div className="nav__social">
                      <a href="https://www.linkedin.com/company/stigmatech/" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur LinkedIn" data-social="LinkedIn">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.98 9.19 8.5 8.64 8.5 7.95C8.48 7.24 7.98 6.71 7.17 6.71C6.36 6.71 5.83 7.24 5.83 7.95C5.83 8.64 6.34 9.19 7.13 9.19H7.15M18.04 17.34V13.23C18.04 11.03 16.87 10 15.3 10C14.03 10 13.47 10.71 13.15 11.2V10.17H10.77C10.8 10.84 10.77 17.34 10.77 17.34H13.15V13.34C13.15 13.13 13.17 12.91 13.23 12.76C13.4 12.33 13.79 11.89 14.44 11.89C15.29 11.89 15.66 12.54 15.66 13.49V17.34H18.04Z" /></svg>
                      </a>
                      <a href="https://x.com/StigmaTechno" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur X" data-social="X">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                      </a>
                      <a href="https://www.facebook.com/StigmaTechnologie" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur Facebook" data-social="Facebook">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25V9.6H7.4v3.2h2.78V21h3.32z" /></svg>
                      </a>
                      <a href="https://www.youtube.com/@Stigmatech" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur YouTube" data-social="YouTube">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" /></svg>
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
                      <span>Nos Services</span>
                      <span className="nav__acc-chip" aria-hidden="true">
                        <i></i>
                        <i></i>
                      </span>
                    </button>
                    <div className="nav__acc" id="nav-services" data-acc>
                      <div className="nav__acc-clip">
                        <p className="nav__eyebrow">Domaines d&apos;expertise</p>
                        <div className="nav__services">
                          <div className="nav__group">
                            <span className="nav__group-label">Gestion TI &amp; Infonuagique</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/informatique-geree">
                                <span className="nav__link-title">Services informatiques gérés</span>
                                <span className="nav__link-blurb">Gestion proactive 24/7 de vos postes, serveurs et réseaux d’entreprise.</span>
                              </a>
                              <a className="nav__link" href="/services/soutien-ti-24-7">
                                <span className="nav__link-title">Soutien TI &amp; Helpdesk illimité</span>
                                <span className="nav__link-blurb">Assistance technique rapide pour vos employés au Québec et au Canada.</span>
                              </a>
                              <a className="nav__link" href="/services/migration-cloud-microsoft-365">
                                <span className="nav__link-title">Migration Cloud &amp; Microsoft 365</span>
                                <span className="nav__link-blurb">Transition sécurisée vers le cloud souverain sans interruption de vos activités.</span>
                              </a>
                              <a className="nav__link" href="/services/sauvegardes-continuite">
                                <span className="nav__link-title">Sauvegardes &amp; Continuité des affaires</span>
                                <span className="nav__link-blurb">Protection contre les pannes et reprise après sinistre avec Veeam et Acronis.</span>
                              </a>
                              <a className="nav__link" href="/services/reseautique-securisee">
                                <span className="nav__link-title">Architecture réseau &amp; Wi-Fi sécurisé</span>
                                <span className="nav__link-blurb">Infrastructures résilientes, pare-feu gérés et connectivité haute vitesse.</span>
                              </a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Cybersécurité &amp; Loi 25</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/cybersecurite-zero-trust">
                                <span className="nav__link-title">Cybersécurité adaptative Zero-Trust</span>
                                <span className="nav__link-blurb">Protection avancée des terminaux EDR/XDR avec SentinelOne et Bitdefender.</span>
                              </a>
                              <a className="nav__link" href="/services/human-risk-management">
                                <span className="nav__link-title">Human Risk Management (HRM)</span>
                                <span className="nav__link-blurb">Score de risque humain, simulations d’hameçonnage, Dark Web et politiques Loi 25.</span>
                              </a>
                              <a className="nav__link" href="/services/conformite-loi-25">
                                <span className="nav__link-title">Conformité Loi 25 au Québec</span>
                                <span className="nav__link-blurb">Audit de gouvernance, protection des renseignements personnels et politiques.</span>
                              </a>
                              <a className="nav__link" href="/services/securite-courriel-proofpoint">
                                <span className="nav__link-title">Sécurité du courriel &amp; Sensibilisation</span>
                                <span className="nav__link-blurb">Filtrage anti-hameçonnage Proofpoint et simulations d&apos;attaques pour vos équipes.</span>
                              </a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Intelligence Artificielle &amp; Modèle MIP</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/fde">
                                <span className="nav__link-title">Ingénierie IA embarquée (FDE)</span>
                                <span className="nav__link-blurb">Audit opérationnel gratuit et déploiement IA économique en 30 jours.</span>
                              </a>
                              <a className="nav__link" href="/services/agents-ia">
                                <span className="nav__link-title">Déploiement d&apos;agents IA autonomes</span>
                                <span className="nav__link-blurb">Automatisation cognitive et optimisation de la productivité d&apos;affaires.</span>
                              </a>
                              <a className="nav__link" href="/services/subventions-scale-ai-essor">
                                <span className="nav__link-title">Subventions Scale AI &amp; ESSOR</span>
                                <span className="nav__link-blurb">Financement gouvernemental jusqu&apos;à 85 % de vos projets technologiques et IA.</span>
                              </a>
                              <a className="nav__link" href="/modele-mip">
                                <span className="nav__link-title">Modèle MIP</span>
                                <span className="nav__link-blurb">Orchestration intelligente des TI, de la sécurité Loi 25 et des agents IA.</span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="nav__book">
                          <p className="nav__book-title">Échangeons sur vos priorités technologiques.</p>
                          <a className="btn btn--white" href="/rendez-vous">
                            <span className="btn__label">Réserver 30 min</span>
                            <span className="btn__arrow" aria-hidden="true">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M7 17 17 7" /><path d="M8 7h9v9" />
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
          <a className="btn btn--blue nav__cta" href="/rendez-vous">
            <span className="btn__label">Réserver 30 min</span>
            <span className="btn__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7" /><path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </header>

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Nous joindre · Montréal, QC</span>
            <h1 className="svc-hero__title">
              Choisissez la façon la plus simple de <span>nous parler</span>.
            </h1>
            <p className="svc-hero__sub">
              Un message rapide en 45 secondes, un créneau de 30 minutes en
              direct sur notre agenda en ligne ou un appel immédiat avec nos
              experts TI, cybersécurité Loi 25 et IA à Montréal.
            </p>
            <div className="chub-hero__meta">
              <span className="chub-hero__status">
                <span className="chub-hero__dot" aria-hidden="true" />
                Équipe en ligne à Montréal · Réponse moyenne &lt; 2 h ouvrables
              </span>
            </div>
          </div>
        </section>

        <ContactHubClient />
      </main>

      <footer className="site-footer">
        <section className="closer">
          <div className="closer__scene" aria-hidden="true"></div>
          <div className="closer__content">
            <div className="closer__mark">
              <img src="/assets/img/mark-white.svg" alt="" width="78" height="78" />
            </div>
            <h2 className="closer__title">
              Besoin d&apos;un avis rapide sur votre posture TI ou Loi 25 ?
            </h2>
            <p className="closer__copy">
              Lancez notre auto-évaluation gratuite de conformité Loi 25 en 3
              minutes ou réservez directement 30 minutes avec un conseiller
              principal à Montréal.
            </p>
            <a className="btn btn--white" href="/diagnostic-loi-25">
              <span className="btn__label">Diagnostic Gratuit Loi 25</span>
              <span className="btn__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" /><path d="M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        <section className="footer">
          <div className="container footer__grid">
            <div className="footer__brand">
              <a className="footer__home" href="/" aria-label="Stigma Technologies accueil">
                <img className="footer__logo" src="/assets/img/logo-white.svg" alt="Stigma Technologies" width="441" height="115" />
              </a>
              <div className="footer__badge">
                <img src="/assets/img/badge-enterprise.svg" alt="Stigma Technologies — Managed Intelligence Provider (MIP)" width="225" height="33" loading="lazy" />
              </div>
            </div>
            <nav className="footer__col" aria-label="Gestion TI">
              <h3>Gestion TI<span className="footer__count">5</span></h3>
              <ul>
                <li><a href="/services/informatique-geree">Services informatiques gérés</a></li>
                <li><a href="/services/soutien-ti-24-7">Soutien TI 24/7</a></li>
                <li><a href="/services/migration-cloud-microsoft-365">Migration Cloud &amp; M365</a></li>
                <li><a href="/services/sauvegardes-continuite">Sauvegardes &amp; Continuité</a></li>
                <li><a href="/services/reseautique-securisee">Réseautique sécurisée</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Cybersécurité">
              <h3>Cybersécurité<span className="footer__count">6</span></h3>
              <ul>
                <li><a href="/services/cybersecurite-zero-trust">Cybersécurité Zero-Trust</a></li>
                <li><a href="/services/human-risk-management">Human Risk Management</a></li>
                <li><a href="/services/conformite-loi-25">Conformité Loi 25</a></li>
                <li><a href="/services/securite-courriel-proofpoint">Sécurité du courriel</a></li>
                <li><a href="/services/surveillance-soc-dark-web">Surveillance SOC &amp; Dark Web</a></li>
                <li><a href="/services/audit-maturite-cyber-ia">Audit Cyber &amp; IA</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Intelligence Artificielle">
              <h3>Intelligence IA<span className="footer__count">3</span></h3>
              <ul>
                <li><a href="/services/fde">Ingénierie IA (FDE)</a></li>
                <li><a href="/services/agents-ia">Agents IA autonomes</a></li>
                <li><a href="/modele-mip">Modèle MIP</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Financement">
              <h3>Financement<span className="footer__count">1</span></h3>
              <ul>
                <li><a href="/services/subventions-scale-ai-essor">Scale AI &amp; ESSOR</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Secteurs">
              <h3>Secteurs<span className="footer__count">5</span></h3>
              <ul>
                <li><a href="/secteurs/services-financiers-fintech">Services financiers &amp; FinTech</a></li>
                <li><a href="/secteurs/assurances-juridique">Assurances &amp; Juridique</a></li>
                <li><a href="/secteurs/distribution-logistique">Distribution &amp; Logistique</a></li>
                <li><a href="/secteurs/services-professionnels">Services professionnels</a></li>
                <li><a href="/secteurs/manufacturier-commerce">Manufacturier &amp; Commerce</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Entreprise">
              <h3>Entreprise<span className="footer__count">7</span></h3>
              <ul>
                <li><a href="/a-propos">À propos</a></li>
                <li><a href="/methode">Notre méthode</a></li>
                <li><a href="/etudes-de-cas">Études de cas</a></li>
                <li><a href="/blog">Blogue</a></li>
                <li><a href="/ressources">Ressources</a></li>
                <li><a href="/plan-du-site">Plan du site</a></li>
                <li><a href="/contact">Nous joindre</a></li>
              </ul>
              <p className="footer__place">Montréal, QC, Canada · +1 (844) 978-4462</p>
            </nav>
          </div>
          <div className="container footer__bottom">
            <p>© 2026 Stigma Technologies Inc. Tous droits réservés.</p>
            <div className="footer__legal">
              <a href="/confidentialite">Politique de confidentialité</a>
              <a href="/temoins">Politique de témoins (cookies)</a>
              <button className="footer__consent" type="button" data-open-consent>
                Préférences de témoins
              </button>
            </div>
          </div>
        </section>
      </footer>

      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
