import type { Metadata } from "next";
import Script from "next/script";
import QuoteFunnelClient from "@/components/QuoteFunnelClient";

export const metadata: Metadata = {
  title:
    "Demander une soumission & évaluation gratuite | Stigma Technologies",
  description:
    "Choisissez votre forfait (Essentiel, Avancé ou Entreprise MIP) et complétez une évaluation gratuite en 2 minutes. Recevez votre soumission personnalisée sous 24 heures ouvrables.",
  alternates: {
    canonical: "https://stigmatech.ca/soumission",
    languages: {
      "fr-CA": "https://stigmatech.ca/soumission",
      "en-CA": "https://stigmatech.ca/en/quote",
    },
  },
  openGraph: {
    title: "Demander une soumission & évaluation gratuite | Stigma Technologies",
    description:
      "Tunnel rapide d’évaluation TI, Cybersécurité Loi 25 et IA (MIP). Enregistrement CRM direct et soumission sur mesure sous 24 h ouvrables.",
    url: "https://stigmatech.ca/soumission",
    locale: "fr_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-ti-247.jpg",
        width: 1200,
        height: 630,
        alt: "Demander une soumission — Stigma Technologies",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Évaluation gratuite & Soumission — Stigma Technologies",
      url: "https://stigmatech.ca/soumission",
      inLanguage: "fr-CA",
      description:
        "Tunnel d'évaluation gratuite et de demande de soumission pour les forfaits TI gérés, Cybersécurité Loi 25 et IA (MIP).",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "fr-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://stigmatech.ca/" },
        { "@type": "ListItem", position: 2, name: "Soumission", item: "https://stigmatech.ca/soumission" },
      ],
    },
  ],
};

export default function SoumissionPage() {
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
                      <li><a className="nav__li" href="/contact">Nous joindre</a></li>
                    </ul>
                  </div>
                  <div className="nav__col nav__col--services">
                    <button className="nav__acc-head" type="button" data-acc-toggle aria-expanded="false" aria-controls="nav-services">
                      <span>Nos Services</span>
                      <span className="nav__acc-chip" aria-hidden="true"><i></i><i></i></span>
                    </button>
                    <div className="nav__acc" id="nav-services" data-acc>
                      <div className="nav__acc-clip">
                        <p className="nav__eyebrow">Domaines d’expertise</p>
                        <div className="nav__services">
                          <div className="nav__group">
                            <span className="nav__group-label">Gestion TI &amp; Infonuagique</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/informatique-geree"><span className="nav__link-title">Services informatiques gérés</span><span className="nav__link-blurb">Gestion proactive 24/7 de vos postes, serveurs et réseaux d’entreprise.</span></a>
                              <a className="nav__link" href="/services/soutien-ti-24-7"><span className="nav__link-title">Soutien TI &amp; Helpdesk illimité</span><span className="nav__link-blurb">Assistance technique rapide pour vos employés au Québec et au Canada.</span></a>
                              <a className="nav__link" href="/services/migration-cloud-microsoft-365"><span className="nav__link-title">Migration Cloud &amp; Microsoft 365</span><span className="nav__link-blurb">Transition sécurisée vers le cloud sans interruption de vos activités.</span></a>
                              <a className="nav__link" href="/services/sauvegardes-continuite"><span className="nav__link-title">Sauvegardes &amp; Continuité des affaires</span><span className="nav__link-blurb">Protection contre les pannes et reprise après sinistre avec Veeam et Acronis.</span></a>
                              <a className="nav__link" href="/services/reseautique-securisee"><span className="nav__link-title">Architecture réseau &amp; Wi-Fi sécurisé</span><span className="nav__link-blurb">Infrastructures résilientes, pare-feu gérés et connectivité haute vitesse.</span></a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Cybersécurité &amp; Loi 25</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/cybersecurite-zero-trust"><span className="nav__link-title">Cybersécurité adaptative Zero-Trust</span><span className="nav__link-blurb">Protection avancée des terminaux EDR/XDR avec SentinelOne et Bitdefender.</span></a>
                              <a className="nav__link" href="/services/human-risk-management"><span className="nav__link-title">Human Risk Management (HRM)</span><span className="nav__link-blurb">Score de risque humain, simulations d’hameçonnage, Dark Web et politiques Loi 25.</span></a>
                              <a className="nav__link" href="/services/conformite-loi-25"><span className="nav__link-title">Conformité Loi 25 au Québec</span><span className="nav__link-blurb">Audit de gouvernance, protection des renseignements personnels et politiques.</span></a>
                              <a className="nav__link" href="/services/securite-courriel-proofpoint"><span className="nav__link-title">Sécurité du courriel &amp; Sensibilisation</span><span className="nav__link-blurb">Filtrage anti-hameçonnage Proofpoint et simulations d’attaques pour vos équipes.</span></a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Intelligence Artificielle &amp; Modèle MIP</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/fde"><span className="nav__link-title">Ingénierie IA embarquée (FDE)</span><span className="nav__link-blurb">Audit opérationnel gratuit et déploiement IA économique en 30 jours.</span></a>
                              <a className="nav__link" href="/services/agents-ia"><span className="nav__link-title">Déploiement d’agents IA autonomes</span><span className="nav__link-blurb">Automatisation intelligente des processus opérationnels et flux d’affaires.</span></a>
                              <a className="nav__link" href="/services/subventions-scale-ai-essor"><span className="nav__link-title">Subventions Scale AI &amp; ESSOR</span><span className="nav__link-blurb">Financement gouvernemental jusqu’à 85 % de vos projets technologiques et IA.</span></a>
                              <a className="nav__link" href="/modele-mip"><span className="nav__link-title">Modèle MIP</span><span className="nav__link-blurb">Orchestration intelligente des TI, de la sécurité Loi 25 et des agents IA.</span></a>
                            </div>
                          </div>
                        </div>
                        <div className="nav__book">
                          <p className="nav__book-title">Échangeons sur vos priorités technologiques.</p>
                          <a className="btn btn--white" href="/rendez-vous">
                            <span className="btn__label">Réserver 30 min</span>
                            <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg></span>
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
            <span className="btn__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7" /><path d="M8 7h9v9" /></svg></span>
          </a>
        </div>
      </header>

      <main id="main">
        <section className="svc-hero">
          <div className="svc-hero__tex" aria-hidden="true" />
          <div className="container svc-hero__inner">
            <span className="label">Évaluation gratuite &amp; soumission · Montréal, QC</span>
            <h1 className="svc-hero__title">
              Obtenez votre <span>soumission sur mesure</span> en 2 étapes.
            </h1>
            <p className="svc-hero__sub">
              Sélectionnez votre forfait d’accompagnement (Essentiel, Avancé ou
              Entreprise MIP) et précisez vos besoins. Votre dossier entre
              directement dans notre CRM pour qu’un conseiller vous prépare une
              soumission précise sous 24 heures ouvrables.
            </p>
          </div>
        </section>

        <QuoteFunnelClient lang="fr" />
      </main>

      <footer className="site-footer">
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
