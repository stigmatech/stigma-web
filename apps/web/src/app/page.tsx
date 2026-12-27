import type { Metadata } from "next";
import Script from "next/script";
import { formatFrenchDate, getAllBlogPosts } from "@/sanity/lib/fetchPosts";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";
import { getAllTestimonials } from "@/sanity/lib/fetchTestimonials";

export const metadata: Metadata = {
  title:
    "Stigma Technologies | Managed Intelligence Provider (MIP), Cybersécurité & IA au Québec",
  description:
    "Stigma Technologies simplifie les TI dans un monde complexe : services informatiques gérés 24/7, cybersécurité Zero-Trust (Loi 25) et déploiement d'agents IA financés jusqu'à 85 % via Scale AI & ESSOR.",
  alternates: {
    canonical: "https://stigmatech.ca",
    languages: {
      "fr-CA": "https://stigmatech.ca",
      "en-CA": "https://stigmatech.ca/en",
    },
  },
  openGraph: {
    title:
      "Stigma Technologies | Managed Intelligence Provider (MIP), Cybersécurité & IA",
    description:
      "Services TI gérés 24/7, cybersécurité Loi 25 et ingénierie IA embarquée (FDE) pour les entreprises du Québec et du Canada.",
    url: "https://stigmatech.ca",
    locale: "fr_CA",
    type: "website",
  },
};

const TESTIMONIAL_LOGOS = [
  { src: "/assets/img/partners/Microsoft.png", alt: "Partenaire Microsoft Cloud" },
  { src: "/assets/img/partners/sentinelOne.png", alt: "Partenaire SentinelOne EDR/XDR" },
  { src: "/assets/img/partners/Acronis.png", alt: "Partenaire Acronis Cyber Protect" },
];

export default async function HomePage() {
  const [caseStudies, { posts }, testimonials] = await Promise.all([
    getAllCaseStudies(),
    getAllBlogPosts(),
    getAllTestimonials(),
  ]);

  const featuredStudy = caseStudies[0];
  const recentCaseStudies = caseStudies.slice(0, 2);
  const recentPosts = posts.slice(0, 3);

  return (
    <>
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
                        <a className="nav__li" href="/" aria-current="page">Accueil</a>
                      </li>
                      <li>
                        <a className="nav__li" href="/a-propos">À propos</a>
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
                        <a className="nav__li" href="/ressources">Ressources & Guides</a>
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
                        <p className="nav__eyebrow">Domaines d'expertise</p>
                        <div className="nav__services">
                          <div className="nav__group">
                            <span className="nav__group-label">Gestion TI & Infonuagique</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/informatique-geree">
                                <span className="nav__link-title">Services informatiques gérés</span>
                                <span className="nav__link-blurb">
                                  Gestion proactive 24/7 de vos postes, serveurs et réseaux d’entreprise.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/soutien-ti-24-7">
                                <span className="nav__link-title">Soutien TI & Helpdesk illimité</span>
                                <span className="nav__link-blurb">
                                  Assistance technique rapide pour vos employés au Québec et au Canada.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/migration-cloud-microsoft-365">
                                <span className="nav__link-title">Migration Cloud & Microsoft 365</span>
                                <span className="nav__link-blurb">
                                  Transition sécurisée vers le cloud sans interruption de vos activités.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/sauvegardes-continuite">
                                <span className="nav__link-title">Sauvegardes & Continuité des affaires</span>
                                <span className="nav__link-blurb">
                                  Protection contre les pannes et reprise après sinistre avec Veeam et Acronis.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/reseautique-securisee">
                                <span className="nav__link-title">Architecture réseau & Wi-Fi sécurisé</span>
                                <span className="nav__link-blurb">
                                  Infrastructures résilientes, pare-feu gérés et connectivité haute vitesse.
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
                              <a className="nav__link" href="/services/securite-courriel-proofpoint">
                                <span className="nav__link-title">Sécurité du courriel & Sensibilisation</span>
                                <span className="nav__link-blurb">
                                  Filtrage anti-hameçonnage Proofpoint et simulations d'attaques pour vos équipes.
                                </span>
                              </a>
                            </div>
                          </div>
                          <div className="nav__group">
                            <span className="nav__group-label">Intelligence Artificielle & Modèle MIP</span>
                            <div className="nav__group-list">
                              <a className="nav__link" href="/services/fde">
                                <span className="nav__link-title">Ingénierie IA embarquée (FDE)</span>
                                <span className="nav__link-blurb">
                                  Audit opérationnel gratuit et déploiement IA économique en 30 jours.
                                </span>
                              </a>
                              <a className="nav__link" href="/services/agents-ia">
                                <span className="nav__link-title">Déploiement d'agents IA autonomes</span>
                                <span className="nav__link-blurb">
                                  Automatisation intelligente des processus opérationnels et flux d'affaires.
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
        <section className="hero">
          <div className="hero__stage">
            <div className="hero__art" aria-hidden="true">
              <canvas className="hero__canvas" data-glass></canvas>
              <div className="hero__fade"></div>
              <div className="hero__grain"></div>
            </div>
            <div className="container hero__inner">
              <div className="hero__badge">
                <a
                  href="/modele-mip"
                  aria-label="Découvrir le modèle Managed Intelligence Provider (MIP) de Stigma Technologies"
                >
                  <img
                    src="/assets/img/badge-enterprise.svg"
                    alt="Stigma Technologies — Managed Intelligence Provider (MIP)"
                    width="225"
                    height="33"
                  />
                </a>
              </div>
              <h1 className="hero__title">
                Services TI, Cybersécurité et IA pour <span>les entreprises d’ici</span>.
              </h1>
              <p className="hero__sub">
                Nous simplifions vos TI : gestion proactive de vos infrastructures, cybersécurité Loi 25 et
                déploiement d’agents IA. Financement gouvernemental jusqu’à 85 % via Scale AI, ESSOR et PCAN.
              </p>
              <div className="hero__actions">
                <a className="btn btn--blue" href="/rendez-vous">
                  <span className="btn__label">Réserver une rencontre (30 min)</span>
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
                <a className="hero__ghost-cta" href="/diagnostic-loi-25">
                  <span>Diagnostic Gratuit Loi 25 (3 min)</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="hero__partners">
                <span className="hero__partners-label">
                  Partenaires TI, Cybersécurité &amp; Modèles IA (LLM)
                </span>
                <div className="logo-wall">
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/Microsoft.png" alt="Microsoft Cloud Partner" width="160" loading="lazy" />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/sentinelOne.png" alt="SentinelOne Autonomous AI" width="160" loading="lazy" />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/fortinet.svg" alt="Fortinet Cybersécurité & Réseau" width="140" loading="lazy" style={{ maxHeight: "20px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/Acronis.png" alt="Acronis Cyber Protect" width="160" loading="lazy" />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/openai.svg" alt="OpenAI" width="130" loading="lazy" style={{ maxHeight: "28px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/anthropic.svg" alt="Anthropic Claude" width="150" loading="lazy" style={{ maxHeight: "20px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/google.svg" alt="Google Gemini" width="120" loading="lazy" style={{ maxHeight: "28px" }} />
                  </div>
                  <div className="logo-wall__item">
                    <img src="/assets/img/partners/mistral.svg" alt="Mistral AI" width="110" loading="lazy" style={{ maxHeight: "30px" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section tiers">
          <div className="container">
            <div className="tiers__head">
              <span className="label">Forfaits d'accompagnement</span>
              <h2 className="tiers__title">
                Services TI, Sécurité & IA<br />adaptés à votre croissance
              </h2>
              <p className="tiers__intro">
                Choisissez un forfait d’accompagnement complet ou confiez-nous vos projets d’intégration spécifiques :
                infogérance proactive, mise en conformité Loi 25 et déploiement d’agents IA souverains.
              </p>
              <p className="tiers__intro">
                Nos experts certifiés basés à Montréal veillent sur vos parcs informatiques, protègent vos données
                critiques et maximisent vos subventions gouvernementales.
              </p>
            </div>
            <div className="tiers__grid">
              <article className="tier">
                <div className="tier__head">
                  <span className="tier__chip">Essentiel</span>
                  <span className="tier__plus" aria-hidden="true"></span>
                </div>
                <h3 className="tier__title">
                  <button
                    className="tier__toggle"
                    type="button"
                    data-tier-toggle
                    aria-expanded="true"
                    aria-controls="tier-body-0"
                  >
                    Services Informatiques Gérés (TI Proactive)
                  </button>
                </h3>
                <div className="tier__body" id="tier-body-0">
                  <p className="tier__lead">Ce qui est inclus :</p>
                  <ul className="tier__list">
                    <li>
                      <span className="check" aria-hidden="true"></span>Surveillance 24/7 et maintenance préventive
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Soutien technique Helpdesk rapide et illimité
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Gestion des accès, postes et licences Microsoft 365
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Sauvegardes automatisées et vérifiées au quotidien
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Revue stratégique trimestrielle avec votre conseiller TI
                    </li>
                  </ul>
                  <p className="tier__note">
                    Pour les PME qui souhaitent déléguer la gestion opérationnelle de leurs TI à un partenaire de confiance.
                  </p>
                  <div className="tier__cta">
                    <a className="btn btn--blue btn--block" href="/contact">
                      <span className="btn__label">Demander une soumission</span>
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
              </article>

              <article className="tier">
                <div className="tier__head">
                  <span className="tier__chip">Avancé</span>
                  <span className="tier__plus" aria-hidden="true"></span>
                </div>
                <h3 className="tier__title">
                  <button
                    className="tier__toggle"
                    type="button"
                    data-tier-toggle
                    aria-expanded="true"
                    aria-controls="tier-body-1"
                  >
                    Cybersécurité Adaptative & Conformité Loi 25
                  </button>
                </h3>
                <div className="tier__body" id="tier-body-1">
                  <p className="tier__lead">Tout le forfait Essentiel, plus :</p>
                  <ul className="tier__list">
                    <li>
                      <span className="check" aria-hidden="true"></span>Protection EDR/XDR autonome SentinelOne & Bitdefender
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Sécurité avancée du courriel et rempart anti-hameçonnage Proofpoint
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Plan de mise en conformité Loi 25 et registre des incidents
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Surveillance proactive Dark Web et gestion des vulnérabilités
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Intervention d’urgence prioritaire 24/7 en cas d'alerte critique
                    </li>
                  </ul>
                  <p className="tier__note">
                    Pour les organisations manipulant des données clients confidentielles devant répondre aux exigences légales québécoises.
                  </p>
                  <div className="tier__cta">
                    <a className="btn btn--blue btn--block" href="/contact">
                      <span className="btn__label">Demander une soumission</span>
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
              </article>

              <article className="tier tier--dark">
                <div className="tier__video" aria-hidden="true">
                  <video autoPlay muted loop playsInline preload="metadata" poster="/assets/video/donut-poster.jpg">
                    <source src="/assets/video/donut.mp4" type="video/mp4" />
                    <source src="/assets/video/donut.webm" type="video/webm" />
                  </video>
                  <div className="tier__video-shade"></div>
                </div>
                <div className="tier__head">
                  <span className="tier__chip">Entreprise (MIP)</span>
                  <span className="tier__plus" aria-hidden="true"></span>
                </div>
                <h3 className="tier__title">
                  <button
                    className="tier__toggle"
                    type="button"
                    data-tier-toggle
                    aria-expanded="true"
                    aria-controls="tier-body-2"
                  >
                    Intelligence Artificielle & Modèle MIP
                  </button>
                </h3>
                <div className="tier__body" id="tier-body-2">
                  <p className="tier__lead">Tout le forfait Avancé, plus :</p>
                  <ul className="tier__list">
                    <li>
                      <span className="check" aria-hidden="true"></span>Déploiement d’agents IA sur mesure intégrés à vos outils d'affaires
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Gouvernance et structuration sécurisée des données d'entreprise
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Supervision continue et optimisation des flux d'intelligence artificielle
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Montage complet de vos dossiers de subventions Scale AI et ESSOR
                    </li>
                    <li>
                      <span className="check" aria-hidden="true"></span>Rencontres bimensuelles d'alignement stratégique et d'innovation
                    </li>
                  </ul>
                  <p className="tier__note">
                    Pour les entreprises prêtes à exploiter le plein potentiel de l’intelligence artificielle sans compromettre leur sécurité.
                  </p>
                  <div className="tier__cta">
                    <a className="btn btn--white btn--block" href="/contact">
                      <span className="btn__label">Demander une soumission</span>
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
              </article>
            </div>
          </div>
        </section>

        <section className="grata-feature">
          <div className="container grata-feature__layout">
            <div className="grata-feature__identity">
              <span className="label label--on-dark">Projet phare</span>
              <img
                src="/assets/img/logo-white.svg"
                alt="Stigma Technologies — Souveraineté des données et cybersécurité au Québec"
                width="340"
                height="89"
                loading="lazy"
              />
            </div>
            <div className="grata-feature__content">
              <h2>
                {featuredStudy
                  ? featuredStudy.title
                  : "Modernisation TI & Conformité Loi 25 pour une entreprise québécoise"}
              </h2>
              <p>
                {featuredStudy?.summary ||
                  "Nous avons restructuré l’ensemble de l'infrastructure infonuagique d'une entreprise québécoise en pleine croissance : migration vers Microsoft Azure Canada, sécurisation des postes de travail avec SentinelOne et mise en place d'un registre complet selon la Loi 25."}
              </p>
              <p>
                {featuredStudy?.results ||
                  "Grâce à notre accompagnement stratégique, le client a obtenu un financement gouvernemental majeur et bénéficie d'une supervision 24/7 de ses systèmes."}
              </p>
              <a
                className="link-arrow"
                href={
                  featuredStudy
                    ? `/etudes-de-cas/${featuredStudy.slug}`
                    : "/etudes-de-cas"
                }
              >
                Lire cette étude de cas <span aria-hidden="true">→</span>
              </a>
              <span className="grata-feature__credit">
                {featuredStudy?.clientName
                  ? `${featuredStudy.clientName} · Architecture, cybersécurité et conformité par Stigma Technologies.`
                  : "Architecture d'infrastructure, cybersécurité et conformité par Stigma Technologies."}
              </span>
            </div>
          </div>
        </section>

        <section className="testimonials" data-testimonials>
          <div className="container">
            <div className="testimonials__head">
              <h2>Ce que disent nos clients</h2>
              <div className="testimonials__controls">
                <span className="testimonials__position" data-position>
                  1 / {testimonials.length}
                </span>
                <button type="button" data-prev aria-label="Témoignage précédent">←</button>
                <button type="button" data-next aria-label="Témoignage suivant">→</button>
              </div>
            </div>
            <div className="testimonials__track" data-track tabIndex={0} aria-label="Témoignages de nos clients">
              {testimonials.map((t, idx) => {
                const badge = TESTIMONIAL_LOGOS[idx % TESTIMONIAL_LOGOS.length]!;
                return (
                  <figure key={t._id} className="testimonials__slide">
                    <blockquote>« {t.quote} »</blockquote>
                    <figcaption>
                      <img
                        src={badge.src}
                        alt={badge.alt}
                        width="160"
                        height="52"
                        loading="lazy"
                      />
                      <span className="testimonials__person">
                        <span className="testimonials__name">{t.authorName}</span>
                        <span className="testimonials__role">
                          {t.authorRole}, {t.company}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section cases">
          <div className="container">
            <div className="cases__head">
              <h2 className="cases__title">Mandats récents & Réalisations</h2>
              <a className="cases__more" href="/etudes-de-cas">
                Voir toutes les études de cas →
              </a>
            </div>
            <div className="cases__grid">
              {recentCaseStudies.map((study) => (
                <article key={study._id} className="case-card">
                  <img
                    className="case-card__img"
                    src={study.coverUrl}
                    alt={study.title}
                    width="1200"
                    height="760"
                    loading="lazy"
                  />
                  {study.metrics.length > 0 && (
                    <div className="case-card__chips">
                      {study.metrics.slice(0, 2).map((metric, mIdx) => (
                        <span key={`${study._id}-m-${mIdx}`}>
                          <strong>{metric.value}</strong> {metric.label}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="case-card__context">{study.title}</p>
                  <div className="case-card__bar">
                    <span className="case-card__client">{study.industry}</span>
                    <a
                      className="btn btn--white btn--sm"
                      href={`/etudes-de-cas/${study.slug}`}
                    >
                      <span className="btn__label">Lire l’étude de cas</span>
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
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="arc" aria-label="Les 4 piliers du modèle MIP Stigma Technologies">
          <div className="container">
            <p className="arc__eyebrow">
              Modèle Managed Intelligence Provider (MIP) · Québec &amp; Canada
            </p>
            <div className="arc__grid">
              <a className="arc__item" href="/services/informatique-geree">
                <span className="arc__num">01</span>
                <span className="arc__name">Services TI Gérés 24/7</span>
                <span className="arc__sub">Supervision proactive &amp; SLA critique &lt; 15 min</span>
              </a>
              <a className="arc__item" href="/services/cybersecurite-zero-trust">
                <span className="arc__num">02</span>
                <span className="arc__name">Cybersécurité &amp; Loi 25</span>
                <span className="arc__sub">EDR/XDR Zero-Trust, HRM &amp; conformité CAI</span>
              </a>
              <a className="arc__item" href="/services/fde">
                <span className="arc__num">03</span>
                <span className="arc__name">Intelligence Artificielle</span>
                <span className="arc__sub">Ingénierie IA embarquée (FDE) en 30 jours</span>
              </a>
              <a className="arc__item" href="/services/subventions-scale-ai-essor">
                <span className="arc__num">04</span>
                <span className="arc__name">Financement &amp; Subventions</span>
                <span className="arc__sub">Jusqu&apos;à 85 % via Scale AI, ESSOR &amp; PCAN</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section team">
          <div className="container team__inner">
            <span className="label">Notre méthodologie</span>
            <h2 className="team__title">
              Une approche structurée<br />pour vos projets TI & IA
            </h2>
            <div className="team__grid">
              <article className="sys-card">
                <span className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 11h18" />
                    <path d="M8 15h3" />
                  </svg>
                </span>
                <h3>Priorités claires et livrables mesurables</h3>
                <p>
                  Nous définissons un plan de match technologique aligné sur vos objectifs d’affaires. Chaque intervention
                  est planifiée, documentée et couverte par un engagement de niveau de service (SLA) rigoureux.
                </p>
              </article>
              <article className="sys-card">
                <span className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
                <h3>Accompagnement aux subventions gouvernementales</h3>
                <p>
                  Nos spécialistes montent et défendent vos dossiers de financement (Scale AI, ESSOR, PCAN) pour réduire
                  vos coûts d'adoption technologique jusqu’à 85%.
                </p>
              </article>
              <article className="sys-card">
                <span className="icon-chip" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                  </svg>
                </span>
                <h3>Rapports mensuels de sécurité & gouvernance</h3>
                <p>
                  Chaque mois, vous recevez un tableau de bord limpide : disponibilité des serveurs, correctifs appliqués,
                  menaces neutralisées et priorités d’évolution recommandées.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="separates">
          <div className="container">
            <h2 className="separates__title">
              Infrastructures, sécurité<br />et intelligence opérationnelle
            </h2>
            <div className="separates__panel">
              <div className="separates__text-col">
                <div className="separates__item" role="button" tabIndex={0} aria-expanded="true">
                  <span className="separates__num">01</span>
                  <h3>Gestion proactive & soutien 24/7</h3>
                  <p>
                    Nous anticipons les pannes avant qu'elles n'interrompent vos équipes. Vos postes de travail, serveurs
                    et réseaux sont surveillés en continu et optimisés pour une productivité sans friction.
                  </p>
                </div>
                <div className="separates__item" role="button" tabIndex={0} aria-expanded="false">
                  <span className="separates__num">02</span>
                  <h3>Cybersécurité Zero-Trust & Loi 25</h3>
                  <p>
                    Nous blindons vos données contre les rançongiciels et intrusions avec les technologies EDR/XDR les plus
                    avancées, tout en assurant votre conformité avec les exigences légales du Québec.
                  </p>
                </div>
                <div className="separates__item" role="button" tabIndex={0} aria-expanded="false">
                  <span className="separates__num">03</span>
                  <h3>Intégration d’agents IA souverains</h3>
                  <p>
                    Passez de la théorie aux résultats : nous déployons des agents IA spécialisés et sécurisés qui automatisent
                    vos processus d'affaires et décuplent l'efficacité de vos équipes.
                  </p>
                </div>
                <a className="separates__item separates__item--link" href="/services/cybersecurite-zero-trust">
                  <span className="separates__num">04</span>
                  <h3>Souveraineté des données & Cloud hybride <span aria-hidden="true">↗</span></h3>
                  <p>
                    Hébergement canadien certifié, sauvegardes immuables et stratégies de reprise après sinistre pour
                    garantir l'intégrité de vos actifs numériques en tout temps.
                  </p>
                </a>
              </div>
              <div className="separates__visuals" aria-hidden="true">
                <div className="separates__visual separates__visual--1 is-active">
                  <span className="separates__badge">01 · Gestion TI proactive</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Supervision &amp; Soutien 24/7</p>
                    <span className="separates__metric">SLA critique &lt; 15 min · Montréal</span>
                  </div>
                </div>
                <div className="separates__visual separates__visual--2">
                  <span className="separates__badge">02 · Cybersécurité Québec</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Zero-Trust &amp; Loi 25</p>
                    <span className="separates__metric">EDR/XDR SentinelOne · Registre CAI</span>
                  </div>
                </div>
                <div className="separates__visual separates__visual--3">
                  <span className="separates__badge">03 · Modèle MIP &amp; FDE</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Agents IA Souverains</p>
                    <span className="separates__metric">Déploiement 30 j · Scale AI / ESSOR</span>
                  </div>
                </div>
                <div className="separates__visual separates__visual--4">
                  <span className="separates__badge">04 · Résilience Canada</span>
                  <div className="separates__vbody">
                    <p className="separates__vtitle">Cloud Hybride &amp; Immuabilité</p>
                    <span className="separates__metric">Azure Canada Est · Veeam 3-2-1-1-0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section blogteaser">
          <div className="container">
            <h2 className="blogteaser__title">
              Guides & Analyses<br />pour les dirigeants d'ici
            </h2>
            <div className="blogteaser__grid">
              {recentPosts.map((post) => (
                <article key={post._id} className="post-card">
                  <a
                    href={post.href}
                    className={`post-card__media${
                      post.applyBlueDither ? " stigma-blue-dither" : ""
                    }`}
                  >
                    <img
                      className="post-card__img"
                      src={post.coverUrl}
                      alt={post.coverAlt}
                      width="1440"
                      height="1008"
                      loading="lazy"
                    />
                  </a>
                  <div className="post-card__meta">
                    <span className="post-card__tag">{post.categoryTitle}</span>
                    <span>{formatFrenchDate(post.publishedAt)}</span>
                  </div>
                  <h3>
                    <a href={post.href}>{post.title}</a>
                  </h3>
                  <a className="post-card__link" href={post.href}>
                    Lire l&apos;article →
                  </a>
                </article>
              ))}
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
            <a className="btn btn--white" href="/rendez-vous">
              <span className="btn__label">Prendre rendez-vous (30 min)</span>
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
              <h3>Cybersécurité<span className="footer__count">6</span></h3>
              <ul>
                <li><a href="/services/cybersecurite-zero-trust">Protection EDR/XDR SentinelOne</a></li>
                <li><a href="/services/human-risk-management">Human Risk Management (HRM)</a></li>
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
