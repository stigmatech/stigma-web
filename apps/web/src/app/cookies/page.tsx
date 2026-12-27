import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Politique relative aux témoins (Cookies) | Stigma Technologies",
  description:
    "Découvrez comment Stigma Technologies utilise les témoins (cookies) sur son site conformément aux normes de protection de la vie privée et à la Loi 25 du Québec.",
  alternates: {
    canonical: "https://stigmatech.ca/temoins",
    languages: {
      "fr-CA": "https://stigmatech.ca/temoins",
      "en-CA": "https://stigmatech.ca/en/cookies",
    },
  },
  openGraph: {
    url: "https://stigmatech.ca/temoins",
    locale: "fr_CA",
    type: "website",
  },
};

export default function CookiesPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/legal.css" />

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
                      <li><a className="nav__li" href="/ressources">Ressources & Guides</a></li>
                      <li><a className="nav__li" href="/contact">Nous joindre</a></li>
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
                        <p className="nav__eyebrow">Domaines d'expertise</p>
                        <div className="nav__services">
                          <div className="nav__group">
                            <span className="nav__group-label">Gestion TI & Infonuagique</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/informatique-geree">
                                <span className="nav__link-title">Services informatiques gérés (MIP)</span>
                                <span className="nav__link-blurb">
                                  Gestion proactive 24/7 avec la suite Stigma Sentinel et Stigma Assist.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/soutien-ti-24-7">
                                <span className="nav__link-title">Soutien TI & Helpdesk illimité</span>
                                <span className="nav__link-blurb">
                                  Assistance technique rapide pour vos employés au Québec et au Canada.
                                </span>
                              </a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Cybersécurité & Loi 25</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/cybersecurite-zero-trust">
                                <span className="nav__link-title">Cybersécurité adaptative Zero-Trust</span>
                                <span className="nav__link-blurb">
                                  Protection avancée des terminaux EDR/XDR avec SentinelOne et Bitdefender.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/human-risk-management">
                                <span className="nav__link-title">Human Risk Management (HRM)</span>
                                <span className="nav__link-blurb">
                                  Score de risque humain, simulations d’hameçonnage, Dark Web et politiques Loi 25.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/conformite-loi-25">
                                <span className="nav__link-title">Conformité Loi 25 au Québec</span>
                                <span className="nav__link-blurb">
                                  Audit de gouvernance, protection des renseignements personnels et politiques.
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                        <div className="nav__book">
                          <p className="nav__book-title">Échangeons sur vos priorités technologiques.</p>
                          <a className="btn btn--white" href="/contact">
                            <span className="btn__label">Nous joindre</span>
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
          <a className="btn btn--blue nav__cta" href="/contact">
            <span className="btn__label">Nous joindre</span>
            <span className="btn__arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7" /><path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </header>

      <main id="main">
        <header className="legalhead">
          <div className="container">
            <span className="label">Légal & Témoins</span>
            <h1 className="legalhead__title">Politique relative aux témoins (Cookies)</h1>
            <p className="legalhead__updated">Dernière mise à jour : 18 novembre 2026</p>
          </div>
        </header>

        <section className="section legal">
          <div className="container">
            <div className="prose">
              <p>
                Cette politique explique comment <strong>Stigma Technologies Inc.</strong> utilise les fichiers témoins
                (cookies) et technologies similaires sur son site <strong>stigmatech.ca</strong>, conformément à la{" "}
                <strong>Loi 25 du Québec</strong>.
              </p>

              <h2>Qu'est-ce qu'un témoin de navigation ?</h2>
              <p>
                Un témoin (cookie) est un petit fichier texte déposé sur votre appareil lors de votre navigation. Certains
                témoins sont strictement nécessaires au fonctionnement technique du site, tandis que d’autres permettent de
                mesurer l'audience ou de faciliter la navigation.
              </p>

              <h2>Nos engagements selon la Loi 25</h2>
              <p>
                Au Québec, la Loi 25 exige que les témoins non essentiels soient désactivés par défaut :
              </p>
              <ul>
                <li>
                  <strong>Témoins strictement nécessaires :</strong> Ils sont indispensables pour mémoriser vos étapes dans
                  le formulaire de contact ou assurer la sécurité de la session. Ils ne nécessitent pas de consentement
                  préalable car le site ne pourrait pas fonctionner sans eux.
                </li>
                <li>
                  <strong>Témoins de mesure d'audience (Google Analytics) :</strong> Ils ne sont activés{" "}
                  <strong>que si vous cliquez sur « Tout accepter » ou les cochez dans vos préférences</strong>.
                </li>
                <li>
                  <strong>Témoins publicitaires (LinkedIn) :</strong> Désactivés par défaut, activés uniquement avec votre
                  accord explicite.
                </li>
              </ul>

              <h2>Modifier vos préférences à tout moment</h2>
              <p>
                Vous pouvez revoir vos choix en tout temps en cliquant sur le bouton ci-dessous ou sur le lien « Préférences
                de témoins » présent dans le pied de page de chaque page du site :
              </p>
              <p>
                <button type="button" className="btn btn--blue btn--sm" data-open-consent>
                  Modifier mes préférences de témoins
                </button>
              </p>

              <h2>Questions ou contact</h2>
              <p>
                Pour toute question concernant cette politique ou vos données personnelles, communiquez avec notre
                responsable à{" "}
                <a href="mailto:confidentialite@stigmatech.ca">confidentialite@stigmatech.ca</a>.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <section className="closer">
          <div className="closer__scene" aria-hidden="true"></div>
          <div className="closer__content">
            <div className="closer__mark">
              <img src="/assets/img/mark-white.svg" alt="" width="78" height="78" />
            </div>
            <h2 className="closer__title">Accélérez vos TI et protégez vos données dès aujourd’hui.</h2>
            <p className="closer__copy">
              Parlez à nos experts certifiés à Montréal. Nous évaluerons votre niveau de maturité technologique et
              vous orienterons vers les solutions adaptées et les subventions gouvernementales disponibles.
            </p>
            <a className="btn btn--white" href="/contact">
              <span className="btn__label">Prendre rendez-vous</span>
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
                <li><a href="/services/soutien-ti-24-7">Soutien technique 24/7</a></li>
                <li><a href="/services/migration-cloud-microsoft-365">Migration Cloud & Azure</a></li>
                <li><a href="/services/sauvegardes-continuite">Sauvegardes & Continuité Veeam</a></li>
                <li><a href="/services/reseautique-securisee">Réseautique & Pare-feu</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Cybersécurité">
              <h3>Cybersécurité<span className="footer__count">5</span></h3>
              <ul>
                <li><a href="/services/cybersecurite-zero-trust">Protection EDR/XDR SentinelOne</a></li>
                <li><a href="/services/conformite-loi-25">Conformité Loi 25 Québec</a></li>
                <li><a href="/services/securite-courriel-proofpoint">Protection courriel Proofpoint</a></li>
                <li><a href="/services/surveillance-soc-dark-web">Surveillance Dark Web & SOC</a></li>
                <li><a href="/services/audit-maturite-cyber-ia">Audit &amp; Indice Cyber &amp; IA</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Intelligence Artificielle">
              <h3>IA<span className="footer__count">3</span></h3>
              <ul>
                <li><a href="/services/fde">Ingénierie IA embarquée (FDE)</a></li>
                <li><a href="/services/agents-ia">Déploiement d&apos;agents IA</a></li>
                <li><a href="/modele-mip">Modèle MIP (Managed Intelligence)</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Financement">
              <h3>Financement<span className="footer__count">1</span></h3>
              <ul>
                <li><a href="/services/subventions-scale-ai-essor">Subventions Scale AI &amp; ESSOR</a></li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Secteurs d'activité">
              <h3>Secteurs<span className="footer__count">5</span></h3>
              <ul>
                <li><a href="/secteurs/services-financiers-fintech">Services financiers & FinTech</a></li>
                <li><a href="/secteurs/assurances-juridique">Assurances & Juridique</a></li>
                <li><a href="/secteurs/distribution-logistique">Distribution & Logistique</a></li>
                <li><a href="/secteurs/services-professionnels">Services professionnels</a></li>
                <li><a href="/secteurs/manufacturier-commerce">Manufacturier & Commerce</a></li>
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
