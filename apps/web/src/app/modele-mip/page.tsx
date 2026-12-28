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
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
        width: 1200,
        height: 630,
        alt: "Modèle Managed Intelligence Provider (MIP) — Stigma Technologies",
      },
    ],
  },
};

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
      mainEntity: [
        {
          "@type": "Question",
          name: "Quelle est la différence concrète entre un MSP traditionnel et un MIP ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Un MSP traditionnel maintient votre infrastructure et résout des billets après qu’un problème survienne. Un Managed Intelligence Provider (MIP) déploie des agents IA gouvernés pour prévenir les incidents, automatiser vos processus d’affaires et piloter des résultats mesurables (productivité, résilience, conformité Loi 25) plutôt que le volume de billets.",
          },
        },
        {
          "@type": "Question",
          name: "Faut-il remplacer tout notre parc TI ou notre équipe interne pour adopter le MIP ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non. Le modèle MIP agit comme une couche d’orchestration intelligente au-dessus de vos outils existants (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne). Il peut opérer en mode complet ou en mode comanagé auprès de votre équipe TI interne, sans transition disruptive.",
          },
        },
        {
          "@type": "Question",
          name: "Comment évitez-vous la « taxe fournisseur » et l’empilement d’abonnements IA ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Plutôt que d’empiler des licences captives à 500–2 000 $/mois qui se chevauchent, notre approche consolide vos outils de supervision et combine des briques open source frugales avec des API d’entreprise sécurisées. Vous payez l’intelligence réellement consommée, pas le bruit logiciel.",
          },
        },
        {
          "@type": "Question",
          name: "Comment le modèle MIP respecte-t-il la Loi 25 au Québec ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Chaque agent IA est déployé dans un environnement d’entreprise cloisonné (Azure Canada, AWS ou sur site) sans entraînement de modèles publics. Les accès suivent le principe du moindre privilège (RBAC), les actions sensibles exigent une validation humaine et toutes les exécutions sont journalisées pour vos audits Loi 25 et cyberassurances.",
          },
        },
        {
          "@type": "Question",
          name: "Les initiatives déployées sous le modèle MIP sont-elles subventionnables ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. Les volets d’audit de maturité, d’agents IA et d’ingénierie embarquée (FDE) peuvent être admissibles à des subventions québécoises et canadiennes (Scale AI, ESSOR d’Investissement Québec, PCAN) couvrant jusqu’à 85 % des coûts admissibles selon le projet.",
          },
        },
      ],
    },
  ],
};

const content = `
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
                          <a class="nav__link" href="/modele-mip" aria-current="page"><span class="nav__link-title">Modèle MIP</span><span class="nav__link-blurb">Orchestration intelligente des TI, de la sécurité Loi 25 et des agents IA.</span></a>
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

  <main id="main">
    <section class="svc-hero">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Le point d’inflexion agentique · Québec &amp; Canada</span>
        <h1 class="svc-hero__title">Modèle <span>Managed Intelligence Provider</span> (MIP)</h1>
        <p class="svc-hero__sub">Les fournisseurs TI traditionnels gèrent vos billets. Un Managed Intelligence Provider (MIP) orchestre vos opérations, votre cybersécurité Zero-Trust Loi 25 et vos agents IA autonomes pour livrer des résultats d’affaires mesurables — sans empiler de licences coûteuses.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/rendez-vous">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Planifier un diagnostic MIP</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">Supervision 24/7 · Déploiement FDE en 30 jours · Subventions IA jusqu’à 85 %. <a href="#msp-vs-mip">Comparer MSP vs MSSP vs MIP ↗</a></p>
      </div>
    </section>

    <section class="astro-services section" id="piliers-mip" aria-labelledby="mip-pillars-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Au-delà du MSP traditionnel</span>
          <h2 data-no-roll id="mip-pillars-title">Trois piliers pour passer de la réactivité à l’intelligence gérée.</h2>
          <p>Le modèle MIP agit comme une couche d’orchestration au-dessus de vos logiciels existants pour prévenir les pannes, déployer des agents IA gouvernés et mesurer votre ROI chaque mois.</p>
        </div>

        <div class="service-choices">
          <a class="service-choice" href="#msp-vs-mip">
            <span class="service-choice__top"><span>01 · MSP → MSSP → MIP</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
            <h3>Remédiation prédictive &amp; résultats.</h3>
            <p>Moins de billets manuels, plus d’impact : nous pilotons vos heures économisées, votre résilience et votre conformité Loi 25.</p>
            <span class="service-choice__link">Comparer les modèles <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#architecture-agentique">
            <span class="service-choice__top"><span>02 · Double agent IA</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span>
            <h3>Stigma Assist &amp; Stigma Sentinel.</h3>
            <p>Un agent utilisateurs pour le support instantané et un agent opérations pour la télémétrie et la remédiation avec validation humaine.</p>
            <span class="service-choice__link">Explorer l’architecture <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#six-phases">
            <span class="service-choice__top"><span>03 · Courtier + Bâtisseur</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span>
            <h3>6 phases exécutables &amp; souveraines.</h3>
            <p>Solutions éprouvées prêtes à opérer et agents IA sur mesure FDE hébergés dans votre Cloud privé, 100 % propriété client.</p>
            <span class="service-choice__link">Voir les 6 phases MIP <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>

    <section class="section evo evo--mip" id="msp-vs-mip">
      <div class="container">
        <div class="evo__head">
          <span class="label">MSP vs MIP</span>
          <h2 class="evo__heading">Pourquoi les PME dépassent le modèle MSP réactif</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Ancien modèle</span>
              <span class="evo__coltitle">MSP / MSSP classique</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg></span>
                <h3>Gestion réactive des billets</h3>
                <p>Le fournisseur intervient surtout après une panne ou une plainte. Les équipes internes subissent les interruptions et les délais de file d’attente.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.8 5.8L4.6 6.6L6.6 4.6"/><path d="M3.8 11.8L4.6 12.6L6.6 10.6"/><path d="M3.8 17.8L4.6 18.6L6.6 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg></span>
                <h3>« Taxe fournisseur » &amp; outils cloisonnés</h3>
                <p>Empilement de licences redondantes facturées par poste et de consoles déconnectées qui font exploser vos coûts TI sans gain de productivité proportionnel.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span>
                <h3>IA non gouvernée &amp; Loi 25 partielle</h3>
                <p>Revente de licences IA sans politique d’usage, sans registre d’incidents ni preuve mensuelle exploitable pour vos audits de conformité ou cyberassurances.</p>
              </article>
            </div>
          </div>

          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Nouveau standard</span>
              <span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>Stigma Technologies · MIP</span></span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg></span>
                <h3>Remédiation prédictive &amp; agents autonomes</h3>
                <p>Nos agents détectent et corrigent les anomalies avant tout arrêt de service. Vos équipes récupèrent des heures productives grâce à une véritable main-d’œuvre numérique (« ETP numériques »).</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg></span>
                <h3>Orchestration consolidée &amp; coûts frugaux</h3>
                <p>Nous opérons au-dessus de vos logiciels existants (ERP, CRM, Microsoft 365, Acomba, Avantage) en combinant briques open source et API d’entreprise sécurisées — sans abonnement captif.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></span>
                <h3>Gouvernance Loi 25 &amp; ROI mensuel</h3>
                <p>Hébergement souverain au Canada, zéro entraînement sur vos données, validation humaine des actions sensibles et tableau de bord exécutif livré chaque mois à la direction.</p>
              </article>
            </div>
          </div>
        </div>

        <div class="mip-matrix-wrap">
          <table class="mip-matrix">
            <caption>Comparatif détaillé entre MSP, MSSP et Managed Intelligence Provider (MIP)</caption>
            <thead>
              <tr>
                <th scope="col">Critère</th>
                <th scope="col">MSP classique<span class="mip-matrix__sub">Gestion TI</span></th>
                <th scope="col">MSSP<span class="mip-matrix__sub">Sécurité gérée</span></th>
                <th scope="col" class="is-mip">Stigma · MIP<span class="mip-matrix__sub">Intelligence gérée</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Objectif principal</th>
                <td>Maintenir les postes, serveurs et réseaux opérationnels.</td>
                <td>Détecter les menaces et surveiller les alertes de sécurité.</td>
                <td class="is-mip">Prévenir les incidents, automatiser les processus et livrer des résultats mesurables.</td>
              </tr>
              <tr>
                <th scope="row">Mode d’intervention</th>
                <td>Réactif, piloté par file de billets.</td>
                <td>Surveillance 24/7, escalade manuelle vers vos équipes TI.</td>
                <td class="is-mip">Remédiation prédictive par agents IA avec validation humaine en un clic.</td>
              </tr>
              <tr>
                <th scope="row">Approche IA</th>
                <td>Aucune ou simple revente de licences Copilot sans cadre.</td>
                <td>Algorithmes internes limités à la corrélation d’alertes.</td>
                <td class="is-mip">Double architecture (Stigma Assist + Sentinel) et agents FDE sur mesure.</td>
              </tr>
              <tr>
                <th scope="row">Gouvernance Loi 25</th>
                <td>Partielle (souvent hors périmètre contractuel).</td>
                <td>Journaux de sécurité techniques uniquement.</td>
                <td class="is-mip">Hébergement Canada, RBAC, zéro entraînement public et preuves mensuelles d’audit.</td>
              </tr>
              <tr>
                <th scope="row">Modèle économique</th>
                <td>Forfait par utilisateur / poste, outils empilés.</td>
                <td>Forfait par terminal + licences SIEM propriétaires.</td>
                <td class="is-mip">Couche consolidée frugale, subventionnable jusqu’à 85 % (Scale AI, ESSOR, PCAN).</td>
              </tr>
              <tr>
                <th scope="row">Propriété &amp; livrables</th>
                <td>Rapport de billets fermés.</td>
                <td>Rapport d’alertes et d’incidents.</td>
                <td class="is-mip">Tableau de bord ROI mensuel et code des agents FDE 100 % propriété client.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="astro-detail astro-detail--dark section" id="architecture-agentique" aria-labelledby="agents-title">
      <div class="container detail-grid detail-grid--reverse">
        <div class="detail-copy">
          <span class="label">Double architecture agentique</span>
          <h2 data-no-roll id="agents-title">Deux agents IA spécialisés, encadrés par nos ingénieurs seniors.</h2>
          <p>Inspiré des meilleures infrastructures IA-natives modernes, notre modèle MIP déploie deux agents complémentaires afin de réduire drastiquement les délais de soutien tout en conservant un contrôle humain strict.</p>
          <ul class="detail-list">
            <li><strong>Stigma Assist (Utilisateurs) :</strong> résout instantanément les demandes courantes en français et en anglais (accès, guides, dépannage Microsoft 365 / Teams) avant qu’elles n’atteignent une file de billets.</li>
            <li><strong>Stigma Sentinel (Opérations) :</strong> surveille les journaux, correctifs, EDR/XDR SentinelOne, sauvegardes Veeam immuables et politiques DMARC, et soumet toute action à privilèges pour approbation en un clic.</li>
            <li><strong>Human-in-the-Loop :</strong> aucune modification critique ne s’exécute sans validation humaine documentée et journalisée pour vos audits Loi 25.</li>
          </ul>
          <div class="astro-actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/services/soutien-ti-24-7">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Voir Stigma Assist</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="quiet-link" href="/services/cybersecurite-zero-trust">Voir Stigma Sentinel &amp; Zero-Trust <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div class="service-visual visibility-visual" role="img" aria-label="Tableau d’orchestration MIP : Stigma Assist et Stigma Sentinel actifs 24/7 avec supervision humaine et conformité Loi 25.">
          <span class="visual-caption">Couche opérationnelle MIP · supervision continue</span>
          <div class="visibility-top">
            <div>
              <span class="widget-label">Couverture opérationnelle</span>
              <strong>24<small>/7</small></strong>
              <p>Deux agents gouvernés + ingénieurs seniors à Montréal</p>
            </div>
            <svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle class="score-track" cx="50" cy="50" r="40"></circle>
              <circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="99 100"></circle>
              <path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path>
            </svg>
          </div>
          <div class="engine-breakdown">
            <div class="engine-breakdown__heading"><span>Capacité MIP</span><span>Automatisation supervisée</span></div>
            <div class="engine-metric" style="--delay:0s">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>Stigma Assist (N1)</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:86%"></i></div>
              <b>&lt; 2<small> min</small></b>
            </div>
            <div class="engine-metric" style="--delay:-1.4s">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <span>Stigma Sentinel (Ops)</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:94%"></i></div>
              <b>24/7</b>
            </div>
            <div class="engine-metric" style="--delay:-2.8s">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              <span>Validation humaine</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div>
              <b>100<small> %</small></b>
            </div>
          </div>
          <div class="visibility-process">
            <span><i></i>Détecter</span><b aria-hidden="true">→</b>
            <span><i></i>Diagnostiquer</span><b aria-hidden="true">→</b>
            <span><i></i>Remédier</span>
          </div>
          <p class="visibility-footnote">Exécution cloisonnée sur Azure Canada / AWS — zéro entraînement public.</p>
        </div>
      </div>
    </section>

    <section class="astro-process section" id="six-phases" aria-labelledby="mip-process-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Méthodologie exécutable · 6 phases MIP</span>
          <h2 data-no-roll id="mip-process-title">Comment nous opérationnalisons l’intelligence dans votre PME.</h2>
          <p>Inspiré des standards internationaux MIP et adapté au Québec (Loi 25, souveraineté des données, financement public), avec deux volets complémentaires : <strong>Courtier</strong> (solutions éprouvées) et <strong>Bâtisseur</strong> (agents IA sur mesure FDE).</p>
        </div>
        <ol class="process-grid">
          <li>
            <span class="process-number">01</span>
            <h3>Découvrir</h3>
            <p>Audit opérationnel gratuit et indice de maturité Cyber &amp; IA pour isoler vos goulots d’étranglement, risques Loi 25 et gains rapides.</p>
          </li>
          <li>
            <span class="process-number">02</span>
            <h3>Aligner</h3>
            <p>Feuille de route budgétaire prévisible appuyée par le montage des subventions Scale AI, ESSOR et PCAN (jusqu’à 85 %).</p>
          </li>
          <li>
            <span class="process-number">03</span>
            <h3>Sélectionner</h3>
            <p>Curateur de briques frugales : API d’entreprise certifiées SOC2/ISO, Copilot, Proofpoint et Veeam immuable au Canada.</p>
          </li>
          <li>
            <span class="process-number">04</span>
            <h3>Bâtir</h3>
            <p>Ingénierie IA embarquée (FDE) : connexion directe de vos agents autonomes à votre ERP, CRM, Acomba, Avantage et SharePoint en 30 jours.</p>
          </li>
          <li>
            <span class="process-number">05</span>
            <h3>Déployer</h3>
            <p>Mise en production sans interruption, formation pratique par département et charte d’usage IA sécurisée pour vos équipes.</p>
          </li>
          <li>
            <span class="process-number">06</span>
            <h3>Gouverner</h3>
            <p>Pilotage mensuel des coûts, des performances, de la sécurité Zero-Trust et des journaux d’exécution pour votre comité de direction.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section foundation">
      <div class="container">
        <div class="foundation__head">
          <div>
            <span class="label">Courtier + Bâtisseur sous un même toit</span>
            <h2 class="foundation__heading">Deux modes de livraison complémentaires selon vos priorités</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="found-card__number">01 · Volet Courtier</span>
            <h3>Solutions éprouvées prêtes à opérer</h3>
            <p>Microsoft 365 Copilot et ChatGPT Entreprise cloisonnés, filtrage courriel Proofpoint, sensibilisation HRM et sauvegardes immuables Veeam hébergées au Canada.</p>
          </article>
          <article class="found-card">
            <span class="found-card__number">02 · Volet Bâtisseur (FDE)</span>
            <h3>Agents IA sur mesure &amp; code 100 % client</h3>
            <p>Automatisation des factures, soumissions et bons de commande, agents RAG internes respectant vos droits SharePoint/RBAC et déploiement dans votre Cloud privé.</p>
          </article>
        </div>

        <div class="mip-cases" aria-label="Études de cas liées au modèle MIP">
          <a class="mip-case-card" href="/etudes-de-cas/agents-ia-fde-scale-ai-distribution-logistique">
            <span class="mip-case-card__kicker">Étude de cas · Agents IA &amp; FDE</span>
            <h3>Automatisation logistique et financement Scale AI</h3>
            <p>Déploiement d’agents IA connectés aux opérations d’une PME québécoise en distribution, avec gouvernance et ROI mesuré dès le premier mois.</p>
            <span class="mip-case-card__link">Lire l’étude de cas <span aria-hidden="true">↗</span></span>
          </a>
          <a class="mip-case-card" href="/etudes-de-cas/conformite-loi-25-zero-trust-pme-financiere">
            <span class="mip-case-card__kicker">Étude de cas · Zero-Trust &amp; Loi 25</span>
            <h3>Posture de sécurité consolidée pour PME financière</h3>
            <p>Harmonisation des contrôles d’accès, de la télémétrie EDR/XDR et de la documentation de conformité Loi 25 sans friction pour les équipes.</p>
            <span class="mip-case-card__link">Lire l’étude de cas <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>
`;

const footerHtml = `
  <section class="ctaband">
    <div class="ctaband__scene" aria-hidden="true"></div>
    <div class="container ctaband__inner">
      <div class="ctaband__text">
        <span class="label label--on-dark">Diagnostic initial MIP</span>
        <h2 class="ctaband__heading">Évaluez votre maturité TI, Loi 25 et IA</h2>
        <p class="ctaband__body">Un échange stratégique de 30 minutes avec nos architectes à Montréal pour définir vos gains rapides en automatisation, sécuriser votre posture et estimer votre financement gouvernemental.</p>
      </div>
      <div class="ctaband__side">
        <ul class="ctaband__points">
          <li>Comparaison claire de votre pile actuelle avec le modèle MIP</li>
          <li>Identification des processus automatisables dès le premier mois (FDE)</li>
          <li>Estimation de votre admissibilité Scale AI, ESSOR et PCAN</li>
        </ul>
        <div class="ctaband__actions">
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/rendez-vous">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Réserver 30 min</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <a class="ctaband__quiet" href="/services/fde">Audit gratuit FDE</a>
          <a class="ctaband__quiet" href="/diagnostic-loi-25">Diagnostic Loi 25</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section faq">
    <div class="container">
      <div class="faq__head">
        <span class="label">Questions fréquentes</span>
        <h2 class="faq__heading">Foire aux<br>questions</h2>
      </div>
      <div class="faq__list" data-faq>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">Quelle est la différence concrète entre un MSP traditionnel et un MIP ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>Un MSP traditionnel maintient votre infrastructure et résout des billets après qu’un problème survienne. Un Managed Intelligence Provider (MIP) déploie des agents IA gouvernés pour prévenir les incidents, automatiser vos processus d’affaires et piloter des résultats mesurables (productivité, résilience, conformité Loi 25) plutôt que le volume de billets.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">Faut-il remplacer tout notre parc TI ou notre équipe interne pour adopter le MIP ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>Non. Le modèle MIP agit comme une couche d’orchestration intelligente au-dessus de vos outils existants (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne). Il peut opérer en mode complet ou en mode comanagé auprès de votre équipe TI interne, sans transition disruptive.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">Comment évitez-vous la « taxe fournisseur » et l’empilement d’abonnements IA ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>Plutôt que d’empiler des licences captives à 500–2 000 $/mois qui se chevauchent, notre approche consolide vos outils de supervision et combine des briques open source frugales avec des API d’entreprise sécurisées. Vous payez l’intelligence réellement consommée, pas le bruit logiciel.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">Comment le modèle MIP respecte-t-il la Loi 25 au Québec ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Chaque agent IA est déployé dans un environnement d’entreprise cloisonné (Azure Canada, AWS ou sur site) sans entraînement de modèles publics. Les accès suivent le principe du moindre privilège (RBAC), les actions sensibles exigent une validation humaine et toutes les exécutions sont journalisées pour vos audits Loi 25 et cyberassurances.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-4" id="faq-btn-4"><span class="faq__q-text">Les initiatives déployées sous le modèle MIP sont-elles subventionnables ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-4" role="region" aria-labelledby="faq-btn-4"><div class="faq__panel-inner"><p>Oui. Les volets d’audit de maturité, d’agents IA et d’ingénierie embarquée (FDE) peuvent être admissibles à des subventions québécoises et canadiennes (Scale AI, ESSOR d’Investissement Québec, PCAN) couvrant jusqu’à 85 % des coûts admissibles selon le projet.</p></div></div>
        </div>
      </div>
    </div>
  </section>
  </main>

  <footer class="site-footer">
    <section class="closer">
      <div class="closer__scene" aria-hidden="true"></div>
      <div class="closer__content">
        <div class="closer__mark"><img src="/assets/img/mark-white.svg" alt="" width="78" height="78"></div>
        <h2 class="closer__title">Accélérez vos TI et protégez vos données dès aujourd’hui.</h2>
        <p class="closer__copy">Parlez à nos experts certifiés à Montréal. Nous analyserons votre maturité technologique et vous guiderons vers les solutions et subventions les plus avantageuses.</p>
        <a class="btn btn--white" href="/contact"><span class="btn__label">Nous joindre</span><span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg></span></a>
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
            <li><a href="/services/soutien-ti-24-7">Soutien TI 24/7</a></li>
            <li><a href="/services/migration-cloud-microsoft-365">Migration Cloud &amp; M365</a></li>
            <li><a href="/services/sauvegardes-continuite">Sauvegardes &amp; Continuité</a></li>
            <li><a href="/services/reseautique-securisee">Réseautique sécurisée</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Cybersécurité">
          <h3>Cybersécurité<span class="footer__count">6</span></h3>
          <ul>
            <li><a href="/services/cybersecurite-zero-trust">Cybersécurité Zero-Trust</a></li>
            <li><a href="/services/human-risk-management">Human Risk Management</a></li>
            <li><a href="/services/conformite-loi-25">Conformité Loi 25</a></li>
            <li><a href="/services/securite-courriel-proofpoint">Sécurité du courriel</a></li>
            <li><a href="/services/surveillance-soc-dark-web">Surveillance SOC &amp; Dark Web</a></li>
            <li><a href="/services/audit-maturite-cyber-ia">Audit Cyber &amp; IA</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Intelligence Artificielle">
          <h3>Intelligence IA<span class="footer__count">3</span></h3>
          <ul>
            <li><a href="/services/fde">Ingénierie IA (FDE)</a></li>
            <li><a href="/services/agents-ia">Agents IA autonomes</a></li>
            <li><a href="/modele-mip">Modèle MIP</a></li>
          </ul>
        </nav>
        <nav class="footer__col" aria-label="Financement">
          <h3>Financement<span class="footer__count">1</span></h3>
          <ul>
            <li><a href="/services/subventions-scale-ai-essor">Scale AI &amp; ESSOR</a></li>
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

export default function ModeleMipPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: content }}
      />
      <GrantCapsule lang="fr" variant="ai" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: footerHtml }}
      />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
