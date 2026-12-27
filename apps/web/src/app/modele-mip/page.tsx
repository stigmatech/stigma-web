import type { Metadata } from "next";
import Script from "next/script";
import GrantCapsule from "@/components/GrantCapsule";

export const metadata: Metadata = {
  title:
    "Modèle MIP (Managed Intelligence Provider) | Stigma Technologies Québec",
  description:
    "Découvrez le modèle Managed Intelligence Provider (MIP) de Stigma Technologies : l’évolution au-delà du MSP et MSSP traditionnel grâce aux agents IA gouvernés, à la remédiation prédictive et aux résultats mesurables.",
  alternates: {
    canonical: "https://stigmatech.ca/modele-mip",
    languages: {
      "fr-CA": "https://stigmatech.ca/modele-mip",
      "en-CA": "https://stigmatech.ca/en/managed-intelligence-provider",
    },
  },
  openGraph: {
    title: "Modèle MIP — Managed Intelligence Provider | Stigma Technologies",
    description:
      "Passez d’un soutien TI réactif à une orchestration intelligente 24/7 : agents IA gouvernés, cybersécurité Zero-Trust Loi 25 et financement jusqu’à 85 %.",
    url: "https://stigmatech.ca/modele-mip",
    locale: "fr_CA",
    type: "website",
  },
};

const FAQ_ITEMS = [
  {
    q: "Quelle est la différence concrète entre un MSP traditionnel et un MIP ?",
    a: "Un MSP traditionnel maintient votre infrastructure et facture ou résout des billets après qu’un problème survienne. Un Managed Intelligence Provider (MIP) va plus loin : il déploie des agents IA gouvernés pour prévenir les incidents, automatiser vos processus d’affaires et piloter des résultats mesurables (productivité, résilience, conformité Loi 25) plutôt que le volume de billets.",
  },
  {
    q: "Faut-il remplacer tout notre parc TI ou notre équipe interne pour adopter le MIP ?",
    a: "Non. Le modèle MIP agit comme une couche d’orchestration intelligente au-dessus de vos outils existants (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne). Il peut opérer en mode complet ou en mode comanagé auprès de votre équipe TI interne, sans transition disruptive.",
  },
  {
    q: "Comment évitez-vous la « taxe fournisseur » et l’empilement d’abonnements IA ?",
    a: "Plutôt que d’empiler des licences captives à 500–2 000 $/mois qui se chevauchent, notre approche consolide vos outils de supervision et combine des briques open source frugales avec des API d’entreprise sécurisées. Vous payez l’intelligence réellement consommée, pas le bruit logiciel.",
  },
  {
    q: "Comment le modèle MIP respecte-t-il la Loi 25 au Québec ?",
    a: "Chaque agent IA est déployé dans un environnement d’entreprise cloisonné (Azure Canada, AWS ou sur site) sans entraînement de modèles publics. Les accès suivent le principe du moindre privilège (RBAC), les actions sensibles exigent une validation humaine et toutes les exécutions sont journalisées pour vos audits Loi 25 et cyberassurances.",
  },
  {
    q: "Les initiatives déployées sous le modèle MIP sont-elles subventionnables ?",
    a: "Oui. Les volets d’audit de maturité, d’agents IA et d’ingénierie embarquée (FDE) peuvent être admissibles à des subventions québécoises et canadiennes (Scale AI, ESSOR d’Investissement Québec, PCAN) couvrant jusqu’à 85 % des coûts admissibles selon le projet.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Modèle Managed Intelligence Provider (MIP)",
      serviceType: "Managed Intelligence Provider (MIP), AI Agents & Proactive IT",
      inLanguage: "fr-CA",
      url: "https://stigmatech.ca/modele-mip",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: "Québec" },
        { "@type": "Country", name: "Canada" },
      ],
      description:
        "Orchestration intelligente des TI, de la cybersécurité Zero-Trust Loi 25 et des agents IA autonomes sous un modèle gouverné axé sur les résultats.",
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "fr-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://stigmatech.ca/" },
        { "@type": "ListItem", position: 2, name: "Modèle MIP", item: "https://stigmatech.ca/modele-mip" },
      ],
    },
    {
      "@type": "FAQPage",
      inLanguage: "fr-CA",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

const headerHtml = `
  <a class="skip-link" href="#main">Passer au contenu principal</a>

  <header class="nav" data-nav>
    <div class="nav__wrap">
      <div class="nav__bar" data-nav-bar>
        <div class="nav__top">
          <a class="nav__logo" href="/" aria-label="Stigma Technologies accueil">
            <img src="/assets/img/logo.svg" alt="Stigma Technologies" width="231" height="57">
          </a>
          <button class="nav__toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="nav-panel" aria-label="Ouvrir le menu">
            <span class="nav__toggle-icon" aria-hidden="true"><i></i><i></i></span>
            <span class="nav__toggle-words" aria-hidden="true">
              <span class="nav__toggle-word nav__toggle-word--menu">Menu</span>
              <span class="nav__toggle-word nav__toggle-word--close">Fermer</span>
            </span>
          </button>
        </div>
        <div class="nav__panel" id="nav-panel">
          <div class="nav__panel-inner">
            <div class="nav__row">
              <div class="nav__col nav__col--info">
                <p class="nav__eyebrow">Navigation</p>
                <ul class="nav__site-list">
                  <li><a class="nav__li" href="/">Accueil</a></li>
                  <li><a class="nav__li" href="/a-propos">À propos</a></li>
                  <li><a class="nav__li" href="/methode">Notre méthode</a></li>
                  <li><a class="nav__li" href="/modele-mip" aria-current="page">Modèle MIP</a></li>
                  <li><a class="nav__li" href="/etudes-de-cas">Études de cas</a></li>
                  <li><a class="nav__li" href="/blog">Blogue</a></li>
                  <li><a class="nav__li" href="/ressources">Ressources &amp; Guides</a></li>
                  <li><a class="nav__li" href="/contact">Nous joindre</a></li>
                </ul>
                <div class="nav__social">
                  <a href="https://www.linkedin.com/company/stigmatech/" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur LinkedIn" data-social="LinkedIn">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.98 9.19 8.5 8.64 8.5 7.95C8.48 7.24 7.98 6.71 7.17 6.71C6.36 6.71 5.83 7.24 5.83 7.95C5.83 8.64 6.34 9.19 7.13 9.19H7.15M18.04 17.34V13.23C18.04 11.03 16.87 10 15.3 10C14.03 10 13.47 10.71 13.15 11.2V10.17H10.77C10.8 10.84 10.77 17.34 10.77 17.34H13.15V13.34C13.15 13.13 13.17 12.91 13.23 12.76C13.4 12.33 13.79 11.89 14.44 11.89C15.29 11.89 15.66 12.54 15.66 13.49V17.34H18.04Z"/></svg>
                  </a>
                  <a href="https://x.com/StigmaTechno" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur X" data-social="X">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                  </a>
                  <a href="https://www.facebook.com/StigmaTechnologie" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur Facebook" data-social="Facebook">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25V9.6H7.4v3.2h2.78V21h3.32z"/></svg>
                  </a>
                  <a href="https://www.youtube.com/@Stigmatech" target="_blank" rel="noopener noreferrer" aria-label="Stigma Technologies sur YouTube" data-social="YouTube">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>
                  </a>
                </div>
              </div>
              <div class="nav__col nav__col--services">
                <button class="nav__acc-head" type="button" data-acc-toggle aria-expanded="false" aria-controls="nav-services">
                  <span>Nos Services</span>
                  <span class="nav__acc-chip" aria-hidden="true"><i></i><i></i></span>
                </button>
                <div class="nav__acc" id="nav-services" data-acc>
                  <div class="nav__acc-clip">
                    <p class="nav__eyebrow">Domaines d’expertise</p>
                    <div class="nav__services">
                      <div class="nav__group">
                        <span class="nav__group-label">Gestion TI &amp; Infonuagique</span>
                        <div class="nav__group-list">
                          <a class="nav__link" href="/services/informatique-geree"><span class="nav__link-title">Services informatiques gérés</span><span class="nav__link-blurb">Gestion proactive 24/7 de vos postes, serveurs et réseaux d’entreprise.</span></a>
                          <a class="nav__link" href="/services/soutien-ti-24-7"><span class="nav__link-title">Soutien TI &amp; Helpdesk illimité</span><span class="nav__link-blurb">Assistance technique rapide pour vos employés au Québec et au Canada.</span></a>
                          <a class="nav__link" href="/services/migration-cloud-microsoft-365"><span class="nav__link-title">Migration Cloud &amp; Microsoft 365</span><span class="nav__link-blurb">Transition sécurisée vers le cloud sans interruption de vos activités.</span></a>
                          <a class="nav__link" href="/services/sauvegardes-continuite"><span class="nav__link-title">Sauvegardes &amp; Continuité des affaires</span><span class="nav__link-blurb">Protection contre les pannes et reprise après sinistre avec Veeam et Acronis.</span></a>
                          <a class="nav__link" href="/services/reseautique-securisee"><span class="nav__link-title">Architecture réseau &amp; Wi-Fi sécurisé</span><span class="nav__link-blurb">Infrastructures résilientes, pare-feu gérés et connectivité haute vitesse.</span></a>
                        </div>
                      </div>
                      <div class="nav__group">
                        <span class="nav__group-label">Cybersécurité &amp; Loi 25</span>
                        <div class="nav__group-list">
                          <a class="nav__link" href="/services/cybersecurite-zero-trust"><span class="nav__link-title">Cybersécurité adaptative Zero-Trust</span><span class="nav__link-blurb">Protection avancée des terminaux EDR/XDR avec SentinelOne et Bitdefender.</span></a>
                          <a class="nav__link" href="/services/human-risk-management"><span class="nav__link-title">Human Risk Management (HRM)</span><span class="nav__link-blurb">Score de risque humain, simulations d’hameçonnage, Dark Web et politiques Loi 25.</span></a>
                          <a class="nav__link" href="/services/conformite-loi-25"><span class="nav__link-title">Conformité Loi 25 au Québec</span><span class="nav__link-blurb">Audit de gouvernance, protection des renseignements personnels et politiques.</span></a>
                          <a class="nav__link" href="/services/securite-courriel-proofpoint"><span class="nav__link-title">Sécurité du courriel &amp; Sensibilisation</span><span class="nav__link-blurb">Filtrage anti-hameçonnage Proofpoint et simulations d’attaques pour vos équipes.</span></a>
                        </div>
                      </div>
                      <div class="nav__group">
                        <span class="nav__group-label">Intelligence Artificielle &amp; Modèle MIP</span>
                        <div class="nav__group-list">
                          <a class="nav__link" href="/services/fde"><span class="nav__link-title">Ingénierie IA embarquée (FDE)</span><span class="nav__link-blurb">Audit opérationnel gratuit et déploiement IA économique en 30 jours.</span></a>
                          <a class="nav__link" href="/services/agents-ia"><span class="nav__link-title">Déploiement d’agents IA autonomes</span><span class="nav__link-blurb">Automatisation intelligente des processus opérationnels et flux d’affaires.</span></a>
                          <a class="nav__link" href="/services/subventions-scale-ai-essor"><span class="nav__link-title">Subventions Scale AI &amp; ESSOR</span><span class="nav__link-blurb">Financement gouvernemental jusqu’à 85 % de vos projets technologiques et IA.</span></a>
                        </div>
                      </div>
                    </div>
                    <div class="nav__book">
                      <p class="nav__book-title">Échangeons sur vos priorités technologiques.</p>
                      <a class="btn btn--white" href="/contact">
                        <span class="btn__label">Nous joindre</span>
                        <span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a class="btn btn--blue nav__cta" href="/contact">
        <span class="btn__label">Nous joindre</span>
        <span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span>
      </a>
    </div>
  </header>
`;

const footerHtml = `
  <footer class="site-footer">
    <section class="closer">
      <div class="closer__scene" aria-hidden="true"></div>
      <div class="closer__content">
        <div class="closer__mark"><img src="/assets/img/mark-white.svg" alt="" width="78" height="78"></div>
        <h2 class="closer__title">Passez du support réactif au modèle MIP.</h2>
        <p class="closer__copy">Planifiez un échange exécutif de 30 minutes avec nos architectes à Montréal pour évaluer votre maturité TI, Loi 25 et IA.</p>
        <a class="btn btn--white" href="/rendez-vous"><span class="btn__label">Réserver 30 min</span><span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span></a>
      </div>
    </section>

    <section class="footer">
      <div class="container footer__grid">
        <div class="footer__brand">
          <a class="footer__home" href="/" aria-label="Stigma Technologies accueil">
            <img class="footer__logo" src="/assets/img/logo-white.svg" alt="Stigma Technologies" width="441" height="115">
          </a>
          <div class="footer__badge"><img src="/assets/img/badge-enterprise.svg" alt="Stigma Technologies — Managed Intelligence Provider (MIP)" width="225" height="33" loading="lazy"></div>
        </div>
        <nav class="footer__col" aria-label="Gestion TI">
          <h3>Gestion TI<span class="footer__count">5</span></h3>
          <ul>
            <li><a href="/services/informatique-geree">Services informatiques gérés</a></li>
            <li><a href="/services/soutien-ti-24-7">Soutien technique 24/7</a></li>
            <li><a href="/services/migration-cloud-microsoft-365">Migration Cloud &amp; Azure</a></li>
            <li><a href="/services/sauvegardes-continuite">Sauvegardes &amp; Continuité Veeam</a></li>
            <li><a href="/services/reseautique-securisee">Réseautique &amp; Pare-feu</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Cybersécurité">
          <h3>Cybersécurité<span class="footer__count">6</span></h3>
          <ul>
            <li><a href="/services/cybersecurite-zero-trust">Protection EDR/XDR SentinelOne</a></li>
            <li><a href="/services/human-risk-management">Human Risk Management (HRM)</a></li>
            <li><a href="/services/conformite-loi-25">Conformité Loi 25 Québec</a></li>
            <li><a href="/services/securite-courriel-proofpoint">Protection courriel Proofpoint</a></li>
            <li><a href="/services/surveillance-soc-dark-web">Surveillance Dark Web &amp; SOC</a></li>
            <li><a href="/services/audit-maturite-cyber-ia">Audit &amp; Indice Cyber &amp; IA</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Intelligence Artificielle">
          <h3>IA &amp; Financement<span class="footer__count">4</span></h3>
          <ul>
            <li><a href="/services/fde">Ingénierie IA embarquée (FDE)</a></li>
            <li><a href="/services/agents-ia">Déploiement d’agents IA</a></li>
            <li><a href="/modele-mip">Modèle MIP (Managed Intelligence)</a></li>
            <li><a href="/services/subventions-scale-ai-essor">Subventions Scale AI &amp; ESSOR</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Secteurs">
          <h3>Secteurs<span class="footer__count">5</span></h3>
          <ul>
            <li><a href="/secteurs/services-financiers-fintech">Services financiers &amp; FinTech</a></li>
            <li><a href="/secteurs/assurances-juridique">Assurances &amp; Juridique</a></li>
            <li><a href="/secteurs/distribution-logistique">Distribution &amp; Logistique</a></li>
            <li><a href="/secteurs/services-professionnels">Services professionnels</a></li>
            <li><a href="/secteurs/manufacturier-commerce">Manufacturier &amp; Commerce</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Entreprise">
          <h3>Entreprise<span class="footer__count">7</span></h3>
          <ul>
            <li><a href="/a-propos">À propos</a></li>
            <li><a href="/methode">Notre méthode</a></li>
            <li><a href="/etudes-de-cas">Études de cas</a></li>
            <li><a href="/blog">Blogue</a></li>
            <li><a href="/ressources">Ressources</a></li>
            <li><a href="/plan-du-site">Plan du site</a></li>
            <li><a href="/contact">Nous joindre</a></li>
          </ul>
          <p class="footer__place">Montréal, QC, Canada · +1 (844) 978-4462</p>
        </nav>
      </div>
      <div class="container footer__bottom">
        <p>© 2026 Stigma Technologies Inc. Tous droits réservés.</p>
        <div class="footer__legal">
          <a href="/confidentialite">Politique de confidentialité</a>
          <a href="/temoins">Politique de témoins (cookies)</a>
          <button class="footer__consent" type="button" data-open-consent>Préférences de témoins</button>
        </div>
      </div>
    </section>
  </footer>
`;

const arrow = (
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
);

export default function ModeleMipPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/mip.css" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: headerHtml }}
      />

      <main id="main">
        {/* HERO */}
        <section className="mip-hero">
          <div className="mip-hero__tex" aria-hidden="true" />
          <div className="container mip-hero__grid">
            <div>
              <span className="mip-hero__pill">
                <span className="mip-hero__pill-dot" aria-hidden="true" />
                Le point d’inflexion agentique · Québec &amp; Canada
              </span>
              <h1 className="mip-hero__title">
                Managed <span>Intelligence</span> Provider.
              </h1>
              <p className="mip-hero__sub">
                Les fournisseurs TI traditionnels gèrent vos billets. Un{" "}
                <strong>Managed Intelligence Provider (MIP)</strong> orchestre
                vos opérations, votre cybersécurité Zero-Trust Loi 25 et vos
                agents IA autonomes pour livrer des résultats d’affaires
                mesurables — sans empiler de licences coûteuses.
              </p>
              <div className="mip-hero__actions">
                <a className="btn btn--blue" href="/rendez-vous">
                  <span className="btn__label">Planifier un diagnostic MIP</span>
                  {arrow}
                </a>
                <a className="mip-hero__link" href="#evolution-msp-mip">
                  Comparer MSP vs MSSP vs MIP ↓
                </a>
              </div>
            </div>

            <aside
              className="mip-hero__card"
              aria-label="Architecture d’évolution MSP vers MIP"
            >
              <div className="mip-hero__card-head">
                <span className="mip-hero__card-title">
                  Évolution opérationnelle
                </span>
                <span className="mip-hero__card-badge">MIP · QC</span>
              </div>
              <div className="mip-stack">
                <div className="mip-stack__row">
                  <span className="mip-stack__num">01</span>
                  <div className="mip-stack__label">
                    <strong>MSP classique</strong>
                    <span>Correctifs, matériel et file de billets</span>
                  </div>
                  <span className="mip-stack__tag">Réactif</span>
                </div>
                <div className="mip-stack__row">
                  <span className="mip-stack__num">02</span>
                  <div className="mip-stack__label">
                    <strong>MSSP sécurité</strong>
                    <span>EDR, pare-feu et détection d’alertes</span>
                  </div>
                  <span className="mip-stack__tag">Défensif</span>
                </div>
                <div className="mip-stack__row mip-stack__row--active">
                  <span className="mip-stack__num">03</span>
                  <div className="mip-stack__label">
                    <strong>Stigma MIP</strong>
                    <span>Agents IA, remédiation prédictive &amp; ROI</span>
                  </div>
                  <span className="mip-stack__tag">● Autonome</span>
                </div>
              </div>
              <div className="mip-hero__metrics">
                <div className="mip-hero__metric">
                  <strong>24/7</strong>
                  <span>Supervision &amp; agents actifs</span>
                </div>
                <div className="mip-hero__metric">
                  <strong>30 j</strong>
                  <span>Déploiement FDE en production</span>
                </div>
                <div className="mip-hero__metric">
                  <strong>85 %</strong>
                  <span>Subventions IA admissibles</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* EVOLUTION TABLE: MSP -> MSSP -> MIP */}
        <section className="section mip-section--white" id="evolution-msp-mip">
          <div className="container">
            <div className="mip-head">
              <span className="label">Au-delà du soutien TI traditionnel</span>
              <h2 className="mip-head__title">
                De la maintenance réactive à la main-d’œuvre numérique gouvernée.
              </h2>
              <p className="mip-head__sub">
                Les PME n’ont plus besoin d’un simple revendeur de licences ni
                d’un centre d’appels débordé de billets. Le modèle MIP agit
                comme une couche d’intelligence au-dessus de vos outils
                existants pour prévenir les pannes, réduire la friction humaine
                et mesurer l’impact financier réel.
              </p>
            </div>

            <div className="mip-table-wrap">
              <table className="mip-table">
                <thead>
                  <tr>
                    <th scope="col">Dimension</th>
                    <th scope="col">MSP traditionnel</th>
                    <th scope="col">MSSP sécurité</th>
                    <th scope="col">Stigma Technologies · MIP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Modèle opérationnel</td>
                    <td>Réactif — résolution après incident</td>
                    <td>Défensif — surveillance d’alertes</td>
                    <td>Prédictif &amp; autonome — remédiation avant impact</td>
                  </tr>
                  <tr>
                    <td>Indicateur de valeur</td>
                    <td>Nombre de billets fermés &amp; disponibilité</td>
                    <td>Alertes bloquées &amp; correctifs</td>
                    <td>Heures économisées, ROI &amp; continuité d’affaires</td>
                  </tr>
                  <tr>
                    <td>Rôle de l’IA</td>
                    <td>Licences revendues sans gouvernance</td>
                    <td>Détection comportementale isolée</td>
                    <td>Agents IA gouvernés (« ETP numériques ») intégrés ERP/CRM</td>
                  </tr>
                  <tr>
                    <td>Empilement logiciel</td>
                    <td>Outils cloisonnés facturés par poste</td>
                    <td>Multiples consoles à corréler</td>
                    <td>Orchestration consolidée, zéro taxe fournisseur inutile</td>
                  </tr>
                  <tr>
                    <td>Conformité Loi 25</td>
                    <td>Hors périmètre ou manuel</td>
                    <td>Contrôles techniques partiels</td>
                    <td>Gouvernance intégrée, registre 5 ans &amp; preuve mensuelle</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DUAL AGENT ARCHITECTURE (INSPIRED BY FLAMINGO) */}
        <section className="section mip-section--dark" id="architecture-agentique">
          <div className="container">
            <div className="mip-head">
              <span className="label">Architecture agentique unifiée</span>
              <h2 className="mip-head__title">
                Deux agents spécialisés, encadrés par nos ingénieurs seniors.
              </h2>
              <p className="mip-head__sub">
                Pour éliminer les goulets d’étranglement sans perdre le contrôle,
                notre couche opérationnelle MIP combine une assistance
                instantanée pour vos employés et un agent technique autonome
                avec validation humaine sur toute action sensible.
              </p>
            </div>

            <div className="mip-agents">
              <article className="mip-agent-card">
                <span className="mip-agent-card__eyebrow">
                  Agent Utilisateurs · Expérience employés
                </span>
                <h3>Stigma Assist</h3>
                <p>
                  L’agent de première ligne qui interagit directement avec vos
                  collaborateurs pour résoudre les demandes courantes en
                  quelques secondes, en français et en anglais, sans attente en
                  file de billets.
                </p>
                <ul>
                  <li>Réinitialisation d’accès, guides pratiques et dépannage guidé</li>
                  <li>Orientation immédiate vers nos techniciens seniors si critique</li>
                  <li>Intégré à Microsoft 365, Teams et vos politiques internes</li>
                  <li>Historique traçable pour le comité de direction et la Loi 25</li>
                </ul>
                <div className="mip-agent-card__foot">
                  <a className="mip-agent-card__link" href="/services/soutien-ti-24-7">
                    Voir Soutien TI &amp; Stigma Assist ↗
                  </a>
                </div>
              </article>

              <article className="mip-agent-card">
                <span className="mip-agent-card__eyebrow">
                  Agent Opérations · Télémétrie &amp; Remédiation
                </span>
                <h3>Stigma Sentinel</h3>
                <p>
                  L’agent technique qui inspecte en continu vos journaux,
                  correctifs, sauvegardes et postures de sécurité Zero-Trust
                  pour exécuter les correctifs éprouvés et soumettre les actions
                  à privilèges en un clic.
                </p>
                <ul>
                  <li>Corrélation proactive des anomalies avant panne de production</li>
                  <li>Validation humaine obligatoire (Human-in-the-Loop) sur action critique</li>
                  <li>Surveillance unifiée EDR/XDR, Veeam immuable &amp; DMARC</li>
                  <li>Réduction radicale de la dette logicielle et du bruit d’alertes</li>
                </ul>
                <div className="mip-agent-card__foot">
                  <a
                    className="mip-agent-card__link"
                    href="/services/cybersecurite-zero-trust"
                  >
                    Voir Cybersécurité Zero-Trust ↗
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 6 MIP PLAYS (INSPIRED BY PAX8 PLAYBOOK) */}
        <section className="section" id="six-piliers-mip">
          <div className="container">
            <div className="mip-head">
              <span className="label">Méthodologie exécutable en 6 temps</span>
              <h2 className="mip-head__title">
                Les 6 phases pour opérationnaliser l’intelligence dans votre PME.
              </h2>
              <p className="mip-head__sub">
                Inspiré des standards internationaux MIP et adapté au contexte
                réglementaire québécois (Loi 25, souveraineté des données,
                programmes de subventions).
              </p>
            </div>

            <div className="mip-plays">
              <article className="mip-play">
                <span className="mip-play__num">01 · Découvrir</span>
                <h3>Audit &amp; Indice de maturité</h3>
                <p>
                  Cartographie de vos processus, irritants TI et exposition Loi
                  25 pour isoler les tâches à plus fort potentiel de retour sur
                  investissement.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">02 · Aligner</span>
                <h3>Feuille de route &amp; Financement</h3>
                <p>
                  Transformation de la curiosité IA en plan budgétaire prévisible
                  appuyé par le montage Scale AI, ESSOR ou PCAN (jusqu’à 85 %).
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">03 · Sélectionner</span>
                <h3>Curateur de briques frugales</h3>
                <p>
                  Choix rigoureux de modèles souverains et d’outils éprouvés
                  (API certifiées SOC2/ISO, open source) pour éviter les
                  abonnements captifs.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">04 · Bâtir</span>
                <h3>Ingénierie FDE &amp; Agents sur mesure</h3>
                <p>
                  Un ingénieur embarqué connecte vos agents IA directement à vos
                  logiciels existants (ERP, CRM, Acomba, Avantage, SharePoint)
                  en 30 jours.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">05 · Déployer</span>
                <h3>Intégration &amp; Adoption humaine</h3>
                <p>
                  Mise en production sans interruption, formation pratique par
                  département (Copilot, ChatGPT Entreprise) et charte d’usage
                  sécurisée.
                </p>
              </article>
              <article className="mip-play">
                <span className="mip-play__num">06 · Gouverner</span>
                <h3>Pilotage mensuel &amp; Loi 25</h3>
                <p>
                  Suivi continu des coûts, des performances, de la sécurité
                  Zero-Trust et des journaux d’exécution présentable chaque mois
                  à la direction.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* BROKER + BUILDER MODEL */}
        <section className="section mip-section--white">
          <div className="container">
            <div className="mip-head">
              <span className="label">Deux modes de livraison complémentaires</span>
              <h2 className="mip-head__title">
                Courtier (Broker) et Bâtisseur (Builder) sous un même toit.
              </h2>
            </div>

            <div className="mip-dual">
              <article className="mip-dual__card">
                <span className="mip-dual__tag">Volet Courtier · Gains rapides</span>
                <h3>Solutions prêtes à opérer</h3>
                <p>
                  Sélection, sécurisation et administration de plateformes IA
                  d’entreprise éprouvées pour générer des économies dès la
                  première semaine.
                </p>
                <ul>
                  <li>Microsoft 365 Copilot &amp; ChatGPT Entreprise cloisonnés</li>
                  <li>Filtrage courriel Proofpoint &amp; sensibilisation HRM</li>
                  <li>Sauvegardes immuables Veeam hébergées au Canada</li>
                </ul>
              </article>

              <article className="mip-dual__card mip-dual__card--accent">
                <span className="mip-dual__tag">
                  Volet Bâtisseur · Avantage concurrentiel
                </span>
                <h3>Agents IA sur mesure (FDE)</h3>
                <p>
                  Conception et codage de connecteurs et d’agents autonomes
                  propres à vos opérations, avec propriété intellectuelle 100 %
                  client.
                </p>
                <ul>
                  <li>Automatisation factures, soumissions &amp; bons de commande</li>
                  <li>Agents RAG internes respectant vos droits SharePoint/RBAC</li>
                  <li>Code source propriétaire, hébergé dans votre Cloud privé</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <GrantCapsule lang="fr" variant="ai" />

        {/* FAQ */}
        <section className="section mip-section--white" aria-label="Questions fréquentes">
          <div className="container mip-faq">
            <div>
              <span className="label">Questions fréquentes</span>
              <h2 className="mip-head__title">
                Tout comprendre sur le modèle MIP.
              </h2>
              <p className="mip-head__sub">
                Des réponses directes pour les dirigeants, CFO et directeurs TI
                qui évaluent la transition vers un Managed Intelligence
                Provider.
              </p>
            </div>
            <div className="mip-faq__list">
              {FAQ_ITEMS.map((item, idx) => (
                <details
                  key={item.q}
                  className="mip-faq__item"
                  open={idx === 0}
                >
                  <summary>{item.q}</summary>
                  <p className="mip-faq__answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: footerHtml }}
      />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
