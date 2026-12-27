import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Notre méthode d'intervention | Stigma Technologies",
  description:
    "Découvrez comment Stigma Technologies opère vos TI au quotidien : diagnostic d'infrastructure, surveillance proactive 24/7, conformité Loi 25, agents IA et gouvernance mensuelle transparente.",
  alternates: {
    canonical: "https://stigmatech.ca/methode",
    languages: {
      "fr-CA": "https://stigmatech.ca/methode",
      "en-CA": "https://stigmatech.ca/en/method",
    },
  },
  openGraph: {
    url: "https://stigmatech.ca/methode",
    locale: "fr_CA",
    type: "website",
  },
};

export default function HowWeWorkPage() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/how-we-work.css" />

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
                      <li><a className="nav__li" href="/methode" aria-current="page">Notre méthode</a></li>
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
                              <a className="nav__link" href="/services/migration-cloud-microsoft-365">
                                <span className="nav__link-title">Migration Cloud & Azure</span>
                                <span className="nav__link-blurb">
                                  Transition sécurisée vers le cloud souverain sans interruption de vos activités.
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
                          <div className="nav__group">
                            <span className="nav__group-label">Intelligence Artificielle & Modèle MIP</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/agents-ia">
                                <span className="nav__link-title">Déploiement d'agents IA autonomes</span>
                                <span className="nav__link-blurb">
                                  Automatisation cognitive et optimisation de la productivité d'affaires.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/subventions-scale-ai-essor">
                                <span className="nav__link-title">Subventions Scale AI & ESSOR</span>
                                <span className="nav__link-blurb">
                                  Financement gouvernemental jusqu'à 85% de vos projets technologiques et IA.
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
        <section className="hw-hero">
          <div className="hero__grain" aria-hidden="true"></div>
          <div className="container hw-hero__inner">
            <span className="label">Notre Méthode</span>
            <h1 className="hw-hero__title">
              Diagnostic, Sécurisation,<br /><span>Automatisation &amp; Gouvernance</span>
            </h1>
            <p className="hw-hero__sub">
              Un plan d'accompagnement clair et structuré pour vos infrastructures, votre cybersécurité et l'adoption
              de l'intelligence artificielle. Chaque mois, vous suivez les actions livrées, les résultats mesurés et les
              priorités à venir.
            </p>
            <a className="btn btn--blue" href="/contact">
              <span className="btn__label">Planifier une évaluation technologique</span>
              <span className="btn__arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" /><path d="M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        <section className="section loop">
          <div className="container">
            <div className="loop__head">
              <span className="label">La boucle opérationnelle MIP</span>
              <h2 className="loop__heading">
                Trois étapes clés,<br />opérées en continu
              </h2>
              <p className="loop__intro">
                Mettre à niveau votre informatique n'est que la première étape. Notre boucle MIP surveille, protège et
                optimise vos systèmes en continu, avec des livrables concrets que votre direction peut valider chaque mois.
              </p>
            </div>
            <div className="loop__row">
              <article className="loop-card">
                <div className="loop-card__top">
                  <span className="loop-card__chip" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.8"></rect>
                      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.8"></rect>
                      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.6" stroke="currentColor" strokeWidth="1.8"></rect>
                      <path d="M17.25 13.5v7.5M21 17.25h-7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                    </svg>
                  </span>
                  <span className="loop-card__n">01</span>
                </div>
                <h3 className="loop-card__name">Stabiliser & Protéger</h3>
                <p className="loop-card__title">Stigma Sentinel élimine la dette technique</p>
                <p className="loop-card__text">
                  Nous auditons votre parc, déployons la protection EDR/XDR SentinelOne, isolons les failles de sécurité
                  et automatisons les sauvegardes immuables. Vos employés travaillent sur des postes sains et sans ralentissements.
                </p>
              </article>

              <span className="loop__arrow" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 18 18" fill="none">
                  <path d="M2 9h13M10 3.5 15.5 9 10 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>

              <article className="loop-card">
                <div className="loop-card__top">
                  <span className="loop-card__chip" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M3.5 20.5h17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                      <path d="M6.5 20.5v-5M11 20.5V9M15.5 20.5v-8M20 20.5V4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                    </svg>
                  </span>
                  <span className="loop-card__n">02</span>
                </div>
                <h3 className="loop-card__name">Automatiser & Assister</h3>
                <p className="loop-card__title">Stigma Assist & Agents IA pour vos opérations</p>
                <p className="loop-card__text">
                  Soutien Helpdesk instantané pour vos équipes et déploiement d’agents IA sur mesure dans vos processus
                  d’affaires. Nous montons parallèlement vos dossiers de subvention Scale AI et ESSOR (jusqu’à 85% de financement).
                </p>
              </article>

              <span className="loop__arrow" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 18 18" fill="none">
                  <path d="M2 9h13M10 3.5 15.5 9 10 14.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>

              <article className="loop-card">
                <div className="loop-card__top">
                  <span className="loop-card__chip" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M6 2.5h7.5L19 8v13.5H6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"></path>
                      <path d="M13.5 2.5V8H19" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"></path>
                      <path d="M9 12.5h6M9 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"></path>
                    </svg>
                  </span>
                  <span className="loop-card__n">03</span>
                </div>
                <h3 className="loop-card__name">Gouverner & Mesurer</h3>
                <p className="loop-card__title">Un rapport mensuel clair et sans jargon</p>
                <p className="loop-card__text">
                  Chaque mois, vous recevez un tableau de bord standardisé : état de conformité Loi 25, menaces neutralisées,
                  temps de disponibilité des serveurs et plan d’action recommandé pour le mois suivant.
                </p>
              </article>
            </div>

            <p className="loop__return">
              <span aria-hidden="true" className="loop__return-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20 12a8 8 0 1 1-2.6-5.9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"></path>
                  <path d="M20 3.5V7h-3.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </span>
              Une boucle continue : les résultats de ce mois orientent les optimisations du mois suivant.
            </p>

            <div className="numbers">
              <h3 className="numbers__title">Ce que cela représente en chiffres concrets</h3>
              <div className="numbers__grid">
                <div className="stat">
                  <span className="stat__value">99.9%</span>
                  <span className="stat__label">Disponibilité garantie sur les infrastructures gérées</span>
                </div>
                <div className="stat">
                  <span className="stat__value">&lt; 15 min</span>
                  <span className="stat__label">Temps de prise en charge moyen pour le soutien Helpdesk</span>
                </div>
                <div className="stat">
                  <span className="stat__value">Jusqu’à 85%</span>
                  <span className="stat__label">Financement obtenu via les subventions Scale AI et ESSOR</span>
                </div>
                <div className="stat">
                  <span className="stat__value">100%</span>
                  <span className="stat__label">Conformité aux exigences de la Loi 25 au Québec</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section proc">
          <div className="container">
            <div className="proc__head">
              <span className="label">Gouvernance & Conformité</span>
              <h2 className="proc__heading">
                Une sécurité et une rigueur juridique<br />adaptées aux exigences d'entreprise
              </h2>
              <p className="proc__intro">
                Nous arrivons avec toute la structure nécessaire pour rassurer vos départements juridique, finance et
                sécurité dès la première prise de contact.
              </p>
            </div>
            <div className="proc__grid">
              <article className="proc-card">
                <h3>Posture de sécurité Zero-Trust</h3>
                <p>
                  Principe du moindre privilège, gestionnaire de secrets sécurisé et isolation stricte des accès.
                  Rien n'est déployé en production sans validation et tests préalables.
                </p>
              </article>
              <article className="proc-card">
                <h3>Conformité Loi 25 & Souveraineté des données</h3>
                <p>
                  Hébergement des données au Canada (Azure Canada), registre obligatoire des incidents de confidentialité
                  et politiques d’encadrement de l'IA pour vos équipes.
                </p>
              </article>
              <article className="proc-card">
                <h3>Contrats de service & Engagements clairs</h3>
                <p>
                  Entente de services maîtres (MSA) et énoncé des travaux (SOW) transparents, avec des engagements de niveau
                  de service (SLA) quantifiés et respectés.
                </p>
              </article>
              <article className="proc-card">
                <h3>Accompagnement aux subventions gouvernementales</h3>
                <p>
                  Notre équipe prend en charge la rédaction et le dépôt de vos demandes auprès de Scale AI, Investissement
                  Québec (ESSOR) et PCAN pour maximiser vos crédits d'impôt et subventions.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section shape">
          <div className="container">
            <div className="shape__grid">
              <div className="shape__left">
                <span className="label">Vos 30 premiers jours</span>
                <h2 className="shape__heading">
                  Comment se déroule<br />votre accueil chez Stigma
                </h2>
              </div>
              <ul className="shape__list">
                <li>
                  <h3>Semaine 1 : Audit & Cartographie</h3>
                  <p>
                    Inventaire complet de vos postes, serveurs, licences Microsoft 365 et flux de données pour établir
                    la ligne de départ de votre maturité TI et cybersécurité.
                  </p>
                </li>
                <li>
                  <h3>Semaine 2 : Déploiement de Stigma Sentinel</h3>
                  <p>
                    Installation de nos sondes proactives et de la protection SentinelOne sur l’ensemble de vos terminaux
                    pour stopper immédiatement les menaces actives.
                  </p>
                </li>
                <li>
                  <h3>Semaine 3 : Sauvegardes & Registre Loi 25</h3>
                  <p>
                    Vérification de l’étanchéité des sauvegardes immuables et mise en place du registre des renseignements
                    personnels requis par la législation québécoise.
                  </p>
                </li>
                <li>
                  <h3>Semaine 4 : Premier bilan stratégique</h3>
                  <p>
                    Présentation de votre premier rapport mensuel de gouvernance et alignement sur les projets prioritaires
                    (subventions Scale AI, agents IA, optimisation cloud).
                  </p>
                </li>
              </ul>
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
