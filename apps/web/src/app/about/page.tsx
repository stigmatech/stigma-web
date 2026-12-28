import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "À propos de Stigma Technologies | Managed Intelligence Provider (MIP)",
  description:
    "Stigma Technologies est un Managed Intelligence Provider (MIP) basé à Montréal, au service des PME du Québec et du Canada. Services TI gérés, cybersécurité Loi 25 et agents IA.",
  alternates: {
    canonical: "https://stigmatech.ca/a-propos",
    languages: {
      "fr-CA": "https://stigmatech.ca/a-propos",
      "en-CA": "https://stigmatech.ca/en/about",
    },
  },
  openGraph: {
    title: "À propos de Stigma Technologies | Managed Intelligence Provider (MIP)",
    description:
      "Stigma Technologies est un Managed Intelligence Provider (MIP) basé à Montréal, au service des PME du Québec et du Canada. Services TI gérés, cybersécurité Loi 25 et agents IA.",
    url: "https://stigmatech.ca/a-propos",
    locale: "fr_CA",
    type: "website",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
        width: 1200,
        height: 630,
        alt: "À propos de Stigma Technologies — Managed Intelligence Provider (MIP)",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "À propos de Stigma Technologies",
      url: "https://stigmatech.ca/a-propos",
      inLanguage: "fr-CA",
      description:
        "Stigma Technologies est un Managed Intelligence Provider (MIP) basé à Montréal : infogérance 24/7, cybersécurité Zero-Trust Loi 25 et agents IA gouvernés.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "fr-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://stigmatech.ca/" },
        { "@type": "ListItem", position: 2, name: "À propos", item: "https://stigmatech.ca/a-propos" },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
                      <li>
                        <a className="nav__li" href="/">Accueil</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/a-propos" aria-current="page">À propos</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/methode">Notre méthode</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/modele-mip">Modèle MIP</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/etudes-de-cas">Études de cas</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/blog">Blogue</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/ressources">Ressources &amp; Guides</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/contact">Nous joindre</a>
                      </li>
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
                        <p className="nav__eyebrow">Domaines d’expertise</p>
                        <div className="nav__services">
                          <div className="nav__group">
                            <span className="nav__group-label">Gestion TI &amp; Infonuagique</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/informatique-geree">
                                <span className="nav__link-title">Services informatiques gérés</span>
                                <span className="nav__link-blurb">
                                  Gestion proactive 24/7 de vos postes, serveurs et réseaux d’entreprise.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/soutien-ti-24-7">
                                <span className="nav__link-title">Soutien TI &amp; Helpdesk illimité</span>
                                <span className="nav__link-blurb">
                                  Assistance technique rapide pour vos employés au Québec et au Canada.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/migration-cloud-microsoft-365">
                                <span className="nav__link-title">Migration Cloud &amp; Microsoft 365</span>
                                <span className="nav__link-blurb">
                                  Transition sécurisée vers le cloud sans interruption de vos activités.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/sauvegardes-continuite">
                                <span className="nav__link-title">Sauvegardes &amp; Continuité des affaires</span>
                                <span className="nav__link-blurb">
                                  Protection contre les pannes et reprise après sinistre avec Veeam et Acronis.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/reseautique-securisee">
                                <span className="nav__link-title">Architecture réseau &amp; Wi-Fi sécurisé</span>
                                <span className="nav__link-blurb">
                                  Infrastructures résilientes, pare-feu gérés et connectivité haute vitesse.
                                </span>
                              </a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Cybersécurité &amp; Loi 25</span>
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
                              <a className="nav__link" href="/services/securite-courriel-proofpoint">
                                <span className="nav__link-title">Sécurité du courriel &amp; Sensibilisation</span>
                                <span className="nav__link-blurb">
                                  Filtrage anti-hameçonnage Proofpoint et simulations d’attaques pour vos équipes.
                                </span>
                              </a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Intelligence Artificielle &amp; Modèle MIP</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/fde">
                                <span className="nav__link-title">Ingénierie IA embarquée (FDE)</span>
                                <span className="nav__link-blurb">
                                  Audit opérationnel gratuit et déploiement IA économique en 30 jours.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/agents-ia">
                                <span className="nav__link-title">Déploiement d’agents IA autonomes</span>
                                <span className="nav__link-blurb">
                                  Automatisation intelligente des processus opérationnels et flux d’affaires.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/subventions-scale-ai-essor">
                                <span className="nav__link-title">Subventions Scale AI &amp; ESSOR</span>
                                <span className="nav__link-blurb">
                                  Financement gouvernemental jusqu’à 85 % de vos projets technologiques et IA.
                                </span>
                              </a>
                              <a className="nav__link" href="/modele-mip">
                                <span className="nav__link-title">Modèle MIP</span>
                                <span className="nav__link-blurb">
                                  Orchestration intelligente des TI, de la sécurité Loi 25 et des agents IA.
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
          <a className="btn btn--blue nav__cta" href="/contact">
            <span className="btn__label">Nous joindre</span>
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

      <main id="main">
        <section className="about-hero">
          <div className="hero__art" aria-hidden="true">
            <canvas className="hero__canvas" data-glass="orbit"></canvas>
            <div className="hero__fade"></div>
            <div className="hero__grain"></div>
          </div>
          <div className="container about-hero__inner">
            <span className="label">À propos</span>
            <h1 className="about-hero__title">
              Votre partenaire<br /><span>TI &amp; IA</span>
            </h1>
            <p className="about-hero__sub">
              Stigma Technologies est un Managed Intelligence Provider (MIP) basé à Montréal, accompagnant les PME et
              organisations à travers le Québec et le Canada. Nous gérons vos infrastructures 24/7, assurons votre
              conformité Loi 25 et déployons vos agents IA avec un rapport de gouvernance chaque mois.
            </p>
            <a className="btn btn--blue" href="/etudes-de-cas">
              <span className="btn__label">Voir nos réalisations</span>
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

        <section className="section creds">
          <div className="container creds__grid">
            <div className="creds__left">
              <span className="label">Le Système</span>
              <p className="creds__intro">
                Infogérance proactive, cybersécurité Zero-Trust et intégration d’agents IA fonctionnent selon un plan
                mensuel unique, piloté par une seule équipe imputable. Vos demandes arrivent dans un canal partagé et
                sont exécutées selon des SLA garantis.
              </p>
              <ul className="creds__list">
                <li>
                  <h3 className="creds__item-title">Modèle MIP &amp; Suite Stigma Sentinel</h3>
                  <p>
                    Notre stack agentique propriétaire détecte et corrige les anomalies avant toute panne :{" "}
                    <strong>Stigma Sentinel</strong> pour la maintenance prédictive et <strong>Stigma Assist</strong>{" "}
                    pour le soutien intelligent aux utilisateurs.
                  </p>
                </li>
                <li>
                  <h3 className="creds__item-title">Diligence sécurité &amp; Loi 25 validées</h3>
                  <p>
                    Protection EDR/XDR SentinelOne, registre des incidents de confidentialité et hébergement souverain
                    au Canada. Vos auditeurs et assureurs obtiennent des preuves conformes dès le premier passage.
                  </p>
                </li>
                <li>
                  <h3 className="creds__item-title">Subventions Scale AI &amp; Contrats clés en main</h3>
                  <p>
                    Ententes MSA/SOW claires, facturation par bon de commande et montage complet de vos dossiers de
                    subventions (Scale AI, ESSOR, PCAN) pour financer jusqu’à 85 % de vos projets.
                  </p>
                </li>
              </ul>
            </div>
            <div className="creds__right">
              <h2 className="creds__title">
                Une équipe d’experts,<br />un seul système
              </h2>
              <div className="creds__panel">
                <div className="about-dither about-dither--badge" data-dither="badge" aria-hidden="true">
                  <canvas></canvas>
                </div>
                <a
                  className="badge-link"
                  href="/modele-mip"
                  aria-label="Découvrir le modèle Managed Intelligence Provider (MIP) de Stigma Technologies"
                >
                  <img
                    className="badge"
                    src="/assets/img/badge-enterprise.svg"
                    alt="Stigma Technologies — Managed Intelligence Provider (MIP)"
                    width="225"
                    height="33"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-separates">
          <div className="about-dither about-dither--band" data-dither="band" aria-hidden="true">
            <canvas></canvas>
          </div>
          <div className="container">
            <h2 className="about-separates__title">
              Ce qui change avec un seul<br />partenaire TI responsable
            </h2>
            <div className="about-separates__rows">
              <div className="about-separates__row">
                <span className="about-separates__num">01</span>
                <div>
                  <h3>Vos projets avancent au rythme de vos opérations</h3>
                  <p>
                    Ajout d’employés, migration Azure ou déploiement d’agents IA : vos demandes sont traitées dans un
                    canal partagé avec un délai d’exécution convenu, pour que vos TI ne freinent jamais vos ventes.
                  </p>
                </div>
              </div>
              <div className="about-separates__row">
                <span className="about-separates__num">02</span>
                <div>
                  <h3>Vous parlez directement aux ingénieurs qui bâtissent</h3>
                  <p>
                    La personne qui répond à votre billet est le spécialiste certifié qui opère votre infrastructure,
                    avec tout le contexte de vos systèmes en tête. Rien ne se perd entre deux niveaux de support.
                  </p>
                </div>
              </div>
              <div className="about-separates__row">
                <span className="about-separates__num">03</span>
                <div>
                  <h3>Vos équipes adoptent l’IA en toute autonomie</h3>
                  <p>
                    Chaque environnement est conçu comme un système sécurisé et documenté : agents IA encadrés,
                    formations Microsoft Copilot et sauvegardes immuables qui protègent durablement vos actifs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section pillars">
          <div className="container">
            <div className="pillars__head">
              <span className="label">Les Trois Piliers</span>
              <h2 className="pillars__title">
                Ce que chaque forfait<br />est conçu pour livrer
              </h2>
            </div>
            <div className="pillars__grid">
              <article className="pillar">
                <div className="pillar__top">
                  <h3>Surveillance proactive 24/7</h3>
                  <span className="icon-chip" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="10.5" cy="10.5" r="7" />
                      <path d="m20.5 20.5-4.9-4.9" />
                      <path d="M10.5 7.5v6M7.5 10.5h6" />
                    </svg>
                  </span>
                </div>
                <p>
                  Nos sondes SOC, SentinelOne et Stigma Sentinel neutralisent les vulnérabilités et tentatives
                  d’intrusion en temps réel, assurant 99,9 % de disponibilité sur l’ensemble de vos postes et serveurs.
                </p>
              </article>
              <article className="pillar">
                <div className="pillar__top">
                  <h3>Des preuves claires chaque mois</h3>
                  <span className="icon-chip" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                    </svg>
                  </span>
                </div>
                <p>
                  Un rapport mensuel uniforme et sans jargon : correctifs déployés, menaces bloquées, état de
                  conformité Loi 25 et prochaines priorités. Prêt à être présenté tel quel à votre direction.
                </p>
              </article>
              <article className="pillar">
                <div className="pillar__top">
                  <h3>Une architecture bâtie pour durer</h3>
                  <span className="icon-chip" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
                      <path d="m3 12 9 5 9-5" />
                      <path d="m3 16 9 5 9-5" />
                    </svg>
                  </span>
                </div>
                <p>
                  Passerelle systèmes existants (Legacy Bridging), infonuagique souveraine et agents IA évolutifs qui
                  accompagnent votre croissance, vos acquisitions et vos audits réglementaires sans tout reconstruire.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="quote">
          <div className="quote__scene" aria-hidden="true">
            <div className="about-dither about-dither--band" data-dither="band">
              <canvas></canvas>
            </div>
          </div>
          <div className="container quote__inner">
            <span className="label label--on-dark">Preuves</span>
            <h2 className="quote__title">
              Chaque chiffre sur ce site<br />repose sur des résultats réels
            </h2>
            <div className="quote__card">
              <p>
                Sur nos mandats de modernisation MIP au Québec, le suivi mensuel démontre une disponibilité moyenne de
                99,99 %, une réduction de 60 % des billets récurrents et un financement gouvernemental allant jusqu’à 85 %.
              </p>
              <p className="quote__source">
                Bilans opérationnels et audits de conformité Loi 25, Stigma Technologies, 2026.
              </p>
              <a className="quote__link" href="/etudes-de-cas">
                Consulter nos études de cas
              </a>
            </div>
          </div>
        </section>

        <section className="section blogteaser">
          <div className="container">
            <h2 className="blogteaser__title">
              Intelligence pour les<br />dirigeants d’ici
            </h2>
            <div className="blogteaser__grid">
              <article className="post-card">
                <div className="post-card__media">
                  <img
                    className="post-card__img"
                    src="/assets/img/covers/res-grille-cloud.jpg"
                    alt="Guide de conformité Loi 25 au Québec"
                    width="1440"
                    height="1008"
                    loading="lazy"
                  />
                </div>
                <div className="post-card__meta">
                  <span className="post-card__tag">Cybersécurité</span>
                  <span>Novembre 2026</span>
                </div>
                <h3>Loi 25 au Québec : La liste de contrôle essentielle pour protéger votre PME</h3>
                <a className="post-card__link" href="/blog/6-points-essentiels-loi-25-projet-loi-64-pme-quebec">
                  Lire l’article →
                </a>
              </article>
              <article className="post-card">
                <div className="post-card__media">
                  <img
                    className="post-card__img"
                    src="/assets/img/covers/res-subventions-scale-ai.jpg"
                    alt="Managed Intelligence Provider et IA en entreprise"
                    width="1440"
                    height="1008"
                    loading="lazy"
                  />
                </div>
                <div className="post-card__meta">
                  <span className="post-card__tag">Intelligence Artificielle</span>
                  <span>Novembre 2026</span>
                </div>
                <h3>Pourquoi le modèle MIP remplace les services informatiques traditionnels</h3>
                <a className="post-card__link" href="/ressources/comparatif-msp-mssp-mip">
                  Lire l’article →
                </a>
              </article>
              <article className="post-card">
                <div className="post-card__media">
                  <img
                    className="post-card__img"
                    src="/assets/img/covers/res-indice-cyber-ia.jpg"
                    alt="Financement de projets technologiques Scale AI et ESSOR"
                    width="1440"
                    height="1008"
                    loading="lazy"
                  />
                </div>
                <div className="post-card__meta">
                  <span className="post-card__tag">Subventions</span>
                  <span>Octobre 2026</span>
                </div>
                <h3>Programmes Scale AI &amp; ESSOR : Comment financer jusqu’à 85 % de votre transformation</h3>
                <a className="post-card__link" href="/blog/subventions-scale-ai-essor-pcan-projets-ia">
                  Lire l’article →
                </a>
              </article>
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
              Parlez à nos experts certifiés à Montréal. Nous analyserons votre maturité technologique et vous
              guiderons vers les solutions et subventions les plus avantageuses.
            </p>
            <a className="btn btn--white" href="/contact">
              <span className="btn__label">Nous joindre</span>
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
              <a className="footer__home" href="/" aria-label="Stigma Technologies accueil">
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
            <nav className="footer__col" aria-label="Gestion TI">
              <h3>
                Gestion TI<span className="footer__count">5</span>
              </h3>
              <ul>
                <li>
                  <a href="/services/informatique-geree">Services informatiques gérés</a>
                </li>
                <li>
                  <a href="/services/soutien-ti-24-7">Soutien TI 24/7</a>
                </li>
                <li>
                  <a href="/services/migration-cloud-microsoft-365">Migration Cloud &amp; M365</a>
                </li>
                <li>
                  <a href="/services/sauvegardes-continuite">Sauvegardes &amp; Continuité</a>
                </li>
                <li>
                  <a href="/services/reseautique-securisee">Réseautique sécurisée</a>
                </li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Cybersécurité">
              <h3>
                Cybersécurité<span className="footer__count">6</span>
              </h3>
              <ul>
                <li>
                  <a href="/services/cybersecurite-zero-trust">Cybersécurité Zero-Trust</a>
                </li>
                <li>
                  <a href="/services/human-risk-management">Human Risk Management</a>
                </li>
                <li>
                  <a href="/services/conformite-loi-25">Conformité Loi 25</a>
                </li>
                <li>
                  <a href="/services/securite-courriel-proofpoint">Sécurité du courriel</a>
                </li>
                <li>
                  <a href="/services/surveillance-soc-dark-web">Surveillance SOC &amp; Dark Web</a>
                </li>
                <li>
                  <a href="/services/audit-maturite-cyber-ia">Audit Cyber &amp; IA</a>
                </li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Intelligence Artificielle">
              <h3>
                Intelligence IA<span className="footer__count">3</span>
              </h3>
              <ul>
                <li>
                  <a href="/services/fde">Ingénierie IA (FDE)</a>
                </li>
                <li>
                  <a href="/services/agents-ia">Agents IA autonomes</a>
                </li>
                <li>
                  <a href="/modele-mip">Modèle MIP</a>
                </li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Financement">
              <h3>
                Financement<span className="footer__count">1</span>
              </h3>
              <ul>
                <li>
                  <a href="/services/subventions-scale-ai-essor">Scale AI &amp; ESSOR</a>
                </li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Secteurs">
              <h3>
                Secteurs<span className="footer__count">5</span>
              </h3>
              <ul>
                <li>
                  <a href="/secteurs/services-financiers-fintech">Services financiers &amp; FinTech</a>
                </li>
                <li>
                  <a href="/secteurs/assurances-juridique">Assurances &amp; Juridique</a>
                </li>
                <li>
                  <a href="/secteurs/distribution-logistique">Distribution &amp; Logistique</a>
                </li>
                <li>
                  <a href="/secteurs/services-professionnels">Services professionnels</a>
                </li>
                <li>
                  <a href="/secteurs/manufacturier-commerce">Manufacturier &amp; Commerce</a>
                </li>
              </ul>
            </nav>
            <nav className="footer__col" aria-label="Entreprise">
              <h3>
                Entreprise<span className="footer__count">7</span>
              </h3>
              <ul>
                <li>
                  <a href="/a-propos" aria-current="page">À propos</a>
                </li>
                <li>
                  <a href="/methode">Notre méthode</a>
                </li>
                <li>
                  <a href="/etudes-de-cas">Études de cas</a>
                </li>
                <li>
                  <a href="/blog">Blogue</a>
                </li>
                <li>
                  <a href="/ressources">Ressources</a>
                </li>
                <li>
                  <a href="/plan-du-site">Plan du site</a>
                </li>
                <li>
                  <a href="/contact">Nous joindre</a>
                </li>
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
