import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Human Risk Management (Gestion du Risque Humain) & Loi 25 | Stigma Technologies",
  description:
    "Réduisez le risque cyber humain grâce au programme automatisé Human Risk Management de Stigma Technologies : score de risque individuel, micro-formations adaptatives, simulations d’hameçonnage, surveillance Dark Web et politiques signées conformes à la Loi 25.",
  alternates: {
    canonical: "https://stigmatech.ca/services/human-risk-management",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/human-risk-management",
      "en-CA": "https://stigmatech.ca/en/services/human-risk-management",
    },
  },
  openGraph: {
    title:
      "Human Risk Management (Gestion du Risque Humain) | Stigma Technologies",
    description:
      "Score de risque humain en direct, micro-formations adaptatives, simulations d’hameçonnage automatisées, surveillance Dark Web et gouvernance des politiques Loi 25.",
    url: "https://stigmatech.ca/services/human-risk-management",
    locale: "fr_CA",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Human Risk Management (Gestion du Risque Humain)",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: "CA-QC",
      url: "https://stigmatech.ca/services/human-risk-management",
      description:
        "Programme complet et automatisé de gestion du risque humain combinant score de risque individuel, formations adaptatives, simulations d’hameçonnage, surveillance Dark Web et attestations de politiques conformes à la Loi 25.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Qu’est-ce que le Human Risk Management (HRM) par rapport à une formation cybersécurité classique ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Une formation classique diffuse la même vidéo générique une fois par an. Le Human Risk Management mesure le risque réel de chaque employé en combinant ses lacunes de formation, ses réactions aux simulations d’hameçonnage, l’exposition de ses identifiants sur le Dark Web et ses privilèges Microsoft 365 pour cibler automatiquement les bons correctifs.",
          },
        },
        {
          "@type": "Question",
          name: "Combien de temps le programme demande-t-il à nos employés ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Moins de 5 à 10 minutes par mois. Les micro-formations sont courtes, interactives, disponibles en français et en anglais, et personnalisées selon les lacunes réelles de chaque utilisateur.",
          },
        },
        {
          "@type": "Question",
          name: "Est-ce compatible avec Microsoft 365 et Google Workspace ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. La synchronisation avec Microsoft Entra ID (Microsoft 365) et Google Workspace se fait en quelques minutes : les nouveaux employés sont inscrits automatiquement et les risques liés au MFA ou aux privilèges élevés remontent dans le score de risque.",
          },
        },
        {
          "@type": "Question",
          name: "Comment ce programme aide-t-il pour la Loi 25 et nos assurances cyber ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Les assureurs cyber et la CAI exigent des preuves tangibles de sensibilisation continue, de simulations d’hameçonnage et de politiques signées. Vous recevez chaque mois des rapports exécutifs et des attestations horodatées prêts pour vos audits.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "https://stigmatech.ca/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Human Risk Management (Gestion du Risque Humain)",
          item: "https://stigmatech.ca/services/human-risk-management",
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
                  <li><a class="nav__li" href="/modele-mip">Modèle MIP</a></li>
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
                          <a class="nav__link" href="/modele-mip"><span class="nav__link-title">Modèle MIP</span><span class="nav__link-blurb">Orchestration intelligente des TI, de la sécurité Loi 25 et des agents IA.</span></a>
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
        <span class="label">Human Risk Management (HRM) · Cybersécurité &amp; Loi 25</span>
        <h1 class="svc-hero__title"><span>Human Risk Management</span> : réduisez le risque humain</h1>
        <p class="svc-hero__sub">Plus de 80 % des cyberincidents impliquent une erreur humaine. Stigma Technologies déploie un programme automatisé de gestion du risque humain : score de risque individuel en continu, micro-formations adaptatives, simulations d’hameçonnage, surveillance Dark Web et signatures de politiques Loi 25.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=email-security">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Demander un rapport de risque humain</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">Synchronisation directe Microsoft 365 &amp; Google Workspace, preuves de diligence Loi 25 et conformité assurances cyber. <a href="/diagnostic-loi-25">Tester votre conformité Loi 25 ↗</a></p>
      </div>
    </section>

    <!-- 3 PILIERS HRM -->
    <section class="astro-services section" id="services" aria-labelledby="hrm-pillars-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Intelligence du risque humain</span>
          <h2 data-no-roll id="hrm-pillars-title">Transformez vos employés en véritable pare-feu humain.</h2>
          <p>Dépassez les formations annuelles génériques : mesurez le risque réel de chaque utilisateur, automatisez la sensibilisation ciblée et prouvez votre diligence raisonnable en continu.</p>
        </div>
        <div class="service-choices">
          <a class="service-choice" href="#score-risque">
            <span class="service-choice__top"><span>01 · Score &amp; Risques toxiques</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
            <h3>Identifiez vos profils exposés en direct.</h3>
            <p>Un score de risque humain individuel qui croise formation, clics d’hameçonnage, fuites Dark Web et privilèges Microsoft 365.</p>
            <span class="service-choice__link">Explorer le score de risque <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#formation-hameconnage">
            <span class="service-choice__top"><span>02 · Micro-learning &amp; Phishing</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span>
            <h3>Formations adaptatives &amp; simulations.</h3>
            <p>Parcours personnalisés de 5 min/mois et campagnes d’hameçonnage automatisées avec remédiation immédiate au clic.</p>
            <span class="service-choice__link">Explorer l’entraînement continu <span aria-hidden="true">↗</span></span>
          </a>
          <a class="service-choice" href="#darkweb-politiques">
            <span class="service-choice__top"><span>03 · Dark Web &amp; Politiques</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span>
            <h3>Identifiants surveillés &amp; preuves Loi 25.</h3>
            <p>Détection continue des mots de passe compromis et signature électronique traçable de vos politiques internes.</p>
            <span class="service-choice__link">Explorer la gouvernance <span aria-hidden="true">↗</span></span>
          </a>
        </div>
        <div class="client-proof">
          <p>Synchronisé avec votre environnement de sécurité</p>
          <img src="/assets/img/partners/Microsoft.png" alt="Microsoft 365 & Entra ID" width="132" height="32" loading="lazy" style="object-fit:contain;max-height:26px">
          <img src="/assets/img/partners/sentinelOne.png" alt="SentinelOne" width="140" height="32" loading="lazy" style="object-fit:contain;max-height:26px">
          <img src="/assets/img/partners/ProofPoint.png" alt="Proofpoint" width="128" height="32" loading="lazy" style="object-fit:contain;max-height:26px">
          <img src="/assets/img/partners/fortinet.svg" alt="Fortinet" width="124" height="24" loading="lazy" style="object-fit:contain;max-height:18px">
          <span>Microsoft Entra ID · Google Workspace · Conformité Loi 25</span>
        </div>
      </div>
    </section>

    <!-- 2 CLIENTÈLES CIBLES : GESTIONNAIRE TI vs PROPRIÉTAIRE DE PME -->
    <section class="section evo" id="pour-qui" aria-labelledby="hrm-audiences-title">
      <div class="container">
        <div class="evo__head">
          <span class="label">Deux modes d’accompagnement</span>
          <h2 class="evo__heading" id="hrm-audiences-title">Conçu autant pour le gestionnaire TI que pour le propriétaire de PME</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Mode co-géré · Avec votre équipe interne</span>
              <span class="evo__coltitle">Pour le Gestionnaire TI</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </span>
                <h3>Automatisez la sensibilisation sans alourdir votre équipe</h3>
                <p>Synchronisez Microsoft Entra ID ou Google Workspace en 15 minutes : inscription automatique des nouveaux employés, simulations d’hameçonnage en continu et micro-formations déclenchées sans gestion manuelle.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
                </span>
                <h3>Visibilité chirurgicale sur les combinaisons toxiques</h3>
                <p>Repérez immédiatement les comptes à privilèges élevés sans MFA strict ou exposés sur le Dark Web, et présentez chaque mois un rapport chiffré clair à votre comité de direction.</p>
              </article>
            </div>
          </div>

          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Mode 100 % clé en main · Sans équipe TI interne</span>
              <span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>Pour le Propriétaire de PME</span></span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                </span>
                <h3>Zéro jargon, zéro gestion : Stigma pilote tout pour vous</h3>
                <p>Pas de département TI à l’interne ? Notre équipe à Montréal configure vos campagnes, suit les résultats, intervient dès qu’un mot de passe fuite sur le Dark Web et accompagne vos employés en français.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/></svg>
                </span>
                <h3>Un seul score sur 100 et vos preuves Loi 25 prêtes</h3>
                <p>Vous recevez un résumé exécutif simple chaque mois pour savoir si vos équipes sont protégées, ainsi que toutes les attestations signées exigées par votre assureur cyber et la Loi 25.</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION DÉTAIL 1 : SCORE DE RISQUE HUMAIN & COMBINAISONS TOXIQUES (FOND CLAIR) -->
    <section class="astro-detail section" id="score-risque" aria-labelledby="score-risque-title">
      <div class="container detail-grid">
        <div class="detail-copy">
          <span class="label">Intelligence du risque humain</span>
          <h2 data-no-roll id="score-risque-title">Un score de risque humain en direct — jusqu’aux combinaisons toxiques.</h2>
          <p>Les pare-feu et antivirus ne suffisent plus lorsqu’un employé réutilise un mot de passe compromis ou clique sur une facture frauduleuse. Notre plateforme agrège en continu les comportements réels pour attribuer un <strong>score de risque humain dynamique</strong> à chaque utilisateur et à l’ensemble de votre organisation.</p>
          <p>En croisant vos annuaires Microsoft 365 ou Google Workspace, nous faisons immédiatement ressortir les <strong>combinaisons toxiques</strong> : par exemple, un dirigeant ou administrateur disposant d’accès privilégiés, sans MFA strict, dont le mot de passe a fuité sur le Dark Web.</p>
          <ul class="detail-list">
            <li>Score de risque global et individuel actualisé automatiquement en temps réel</li>
            <li>Détection des combinaisons toxiques (privilèges admin + fuite + échec phishing)</li>
            <li>Actions correctives guidées : activation MFA, réinitialisation et module ciblé</li>
            <li>Tableau de bord exécutif prêt pour votre conseil d’administration et vos assureurs</li>
          </ul>
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=email-security">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Évaluer votre risque humain</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>

        <div class="service-visual publishing-visual" role="img" aria-label="Aperçu illustratif de la console Human Risk Management Stigma affichant un indice de maturité humaine de 86 sur 100 et une réduction de 78 pour cent des clics d’hameçonnage en 90 jours.">
          <span class="visual-caption">Console Stigma HRM · données illustratives</span>
          <div class="launch-board">
            <div class="launch-heading">
              <img src="/assets/img/mark.svg" alt="" width="24" height="24" loading="lazy">
              <span>Stigma Human Risk</span>
              <span class="launch-status"><i></i>Analyse Entra ID active</span>
            </div>
            <div class="launch-page">
              <div class="launch-page__copy">
                <span>RISQUE HUMAIN EN DIRECT</span>
                <strong>Vos profils critiques,<br>détectés avant l’attaque.</strong>
                <div class="launch-lines"><i></i><i></i></div>
                <span class="launch-page__button">Rapport exécutif <span>↗</span></span>
              </div>
              <div class="launch-sections">
                <span class="launch-sections__label">Signaux corrélés</span>
                <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM3 8h14M11 8v8"></path></svg><span>Combinaisons toxiques</span><i>✓</i></div>
                <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 8h8M6 11h6"></path></svg><span>Fuites Dark Web</span><i>✓</i></div>
                <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 9h8v4H6z"></path></svg><span>Politiques Loi 25</span><i>✓</i></div>
                <span class="launch-sections__saved"><i></i>Remédiation automatisée active</span>
              </div>
            </div>
            <div class="launch-checks">
              <span><i>✓</i>Sync Microsoft 365</span>
              <span><i>✓</i>Français &amp; Anglais</span>
              <span><i>✓</i>Preuves assurances cyber</span>
            </div>
            <div class="launch-publish">
              <span>Piloté chaque mois par notre équipe à Montréal</span>
              <b>Score mensuel au CA <span aria-hidden="true">↗</span></b>
            </div>
          </div>
          <div class="launch-metrics">
            <div class="metric-widget">
              <span class="widget-label">Maturité humaine</span>
              <div class="metric-widget__value">
                <strong>86<small>/100</small></strong>
                <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="score-track" cx="22" cy="22" r="18"></circle><circle class="score-line" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="86 100"></circle></svg>
              </div>
              <p>+34 pts en 90 jours de programme</p>
              <div class="widget-bars" aria-hidden="true"><i style="--bar:44%;--delay:0s"></i><i style="--bar:56%;--delay:-0.4s"></i><i style="--bar:68%;--delay:-0.8s"></i><i style="--bar:75%;--delay:-1.2s"></i><i style="--bar:82%;--delay:-1.6s"></i><i style="--bar:92%;--delay:-2s"></i></div>
            </div>
            <div class="metric-widget metric-widget--ai">
              <span class="widget-label">Clics hameçonnage</span>
              <div class="metric-widget__value">
                <strong>-78<small>%</small></strong>
              </div>
              <p>Réduction moyenne après 3 simulations</p>
              <div class="widget-engines" style="color:#0004f6">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container proof-pair">
        <a href="/diagnostic-loi-25">
          <span class="proof-tag">Outil gratuit · 3 minutes</span>
          <h3>Évaluez votre conformité Loi 25 sur 100.</h3>
          <p>La sensibilisation documentée des employés est l’un des 4 piliers clés inspectés par la CAI et vos assureurs cyber.</p>
          <span class="text-link">Faire le diagnostic gratuit <span aria-hidden="true">↗</span></span>
        </a>
        <a href="/services/cybersecurite-zero-trust">
          <span class="proof-tag">Défense complète</span>
          <h3>Couplez HRM avec notre cybersécurité Zero-Trust.</h3>
          <p>Protégez vos terminaux avec SentinelOne EDR/XDR 24/7 et vos courriels avec Proofpoint pour une défense en profondeur.</p>
          <span class="text-link">Explorer Zero-Trust <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </section>

    <!-- SECTION DÉTAIL 2 : MICRO-FORMATIONS ADAPTATIVES & HAMEÇONNAGE (FOND SOMBRE) -->
    <section class="astro-detail astro-detail--dark section" id="formation-hameconnage" aria-labelledby="formation-title">
      <div class="container detail-grid detail-grid--reverse">
        <div class="detail-copy">
          <span class="label">Formation adaptative &amp; Simulations automatisées</span>
          <h2 data-no-roll id="formation-title">Micro-formations ciblées et simulations d’hameçonnage en pilote automatique.</h2>
          <p>Fini les séances annuelles de deux heures que personne ne retient. Chaque employé démarre par une courte évaluation diagnostique qui identifie ses lacunes précises, puis suit un parcours personnalisé de <strong>micro-modules interactifs (3 à 5 minutes par mois)</strong> en français ou en anglais.</p>
          <p>En parallèle, notre moteur automatisé lance des <strong>simulations d’hameçonnage réalistes</strong> (faux avis Microsoft 365, factures fournisseurs, RH, colis, ingénierie sociale IA). Tout employé qui clique ou saisit ses identifiants est inscrit instantanément à un micro-module correctif sans intervention manuelle de votre équipe TI.</p>
          <ul class="detail-list">
            <li>Plus de 400 gabarits d’hameçonnage réalistes et campagnes sur mesure au contexte québécois</li>
            <li>Parcours adaptatifs sur 12 mois avec relances automatiques et inscription des nouveaux employés</li>
            <li>Remédiation instantanée au moment exact où une erreur se produit (moment d’apprentissage optimal)</li>
            <li>Taux de clic et taux de signalement mesurés par département chaque mois</li>
          </ul>
          <div class="astro-actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=email-security">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Lancer un test d’hameçonnage</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="quiet-link" href="/services/securite-courriel-proofpoint">Sécurité du courriel Proofpoint <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div class="service-visual visibility-visual" role="img" aria-label="Tableau illustratif de sensibilisation et de résistance à l’hameçonnage : 94 pour cent de complétion des formations adaptatives et progression mesurée sur 4 volets.">
          <span class="visual-caption">Suivi mensuel des équipes · données illustratives</span>
          <div class="visibility-top">
            <div>
              <span class="widget-label">Taux de complétion &amp; vigilance</span>
              <strong>94<small>%</small></strong>
              <p>Employés formés et évalués en continu</p>
            </div>
            <svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle class="score-track" cx="50" cy="50" r="40"></circle>
              <circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="94 100"></circle>
              <path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path>
            </svg>
          </div>
          <div class="engine-breakdown">
            <div class="engine-breakdown__heading"><span>Volet HRM</span><span>Performance équipe</span></div>
            <div class="engine-metric" style="--delay:0s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              <span>Micro-learning</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:96%"></i></div>
              <b>96<small> %</small></b>
            </div>
            <div class="engine-metric" style="--delay:-1.4s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00e5ff" stroke-width="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <span>Anti-hameçonnage</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:92%"></i></div>
              <b>92<small> %</small></b>
            </div>
            <div class="engine-metric" style="--delay:-2.8s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <span>Politiques signées</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:98%"></i></div>
              <b>98<small> %</small></b>
            </div>
            <div class="engine-metric" style="--delay:-4.2s">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00e5ff" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>
              <span>Intégration RH</span>
              <div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div>
              <b>Auto</b>
            </div>
          </div>
          <div class="visibility-process">
            <span><i></i>Évaluer les lacunes</span><b aria-hidden="true">→</b>
            <span><i></i>Simuler l’attaque</span><b aria-hidden="true">→</b>
            <span><i></i>Corriger en 5 min</span>
          </div>
          <p class="visibility-footnote">Chaque réussite génère une attestation horodatée archivée dans votre dossier de conformité.</p>
        </div>
      </div>
    </section>

    <!-- SECTION DÉTAIL 3 : DARK WEB & GOUVERNANCE DES POLITIQUES LOI 25 (FOND CLAIR) -->
    <section class="astro-detail section" id="darkweb-politiques" aria-labelledby="darkweb-title">
      <div class="container detail-grid">
        <div class="detail-copy">
          <span class="label">Surveillance Dark Web &amp; Gouvernance des politiques</span>
          <h2 data-no-roll id="darkweb-title">Détectez les identifiants exposés et automatisez vos signatures de politiques.</h2>
          <p>Les pirates exploitent massivement les mots de passe professionnels issus d’anciennes fuites de données pour pénétrer vos comptes Microsoft 365 ou VPN. Notre surveillance Dark Web inspecte en continu vos domaines d’entreprise et relie chaque exposition directement au profil de risque de l’employé concerné pour déclencher une réinitialisation rapide.</p>
          <p>Côté gouvernance, vous diffusez en un clic vos politiques essentielles (confidentialité Loi 25, sécurité de l’information, utilisation de l’IA générative, télétravail) et suivez automatiquement les signatures et rappels jusqu’à 100 % d’adhésion.</p>
          <ul class="detail-list">
            <li>Surveillance continue du Dark Web sur l’ensemble de vos domaines corporatifs</li>
            <li>Alertes immédiates en cas d’exposition d’identifiants avec suivi de remédiation</li>
            <li>Bibliothèque de politiques prêtes à l’emploi et signature électronique horodatée</li>
            <li>Export instantané des preuves pour la CAI (Loi 25), SOC 2, ISO 27001 et assureurs cyber</li>
          </ul>
          <p class="detail-note">Votre Responsable de la protection des renseignements personnels (RPRP) dispose à tout moment d’un registre prouvant qui a lu et signé chaque politique, et à quelle date.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=loi-25">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Protéger vos équipes dès maintenant</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>

        <div class="service-visual application-visual" role="img" aria-label="Interface illustrative du portail de gouvernance des politiques et surveillance Dark Web affichant les signatures Loi 25 et les alertes d’identifiants.">
          <span class="visual-caption">Portail Dark Web &amp; Politiques · vue illustrative</span>
          <div class="app-window">
            <div class="app-sidebar">
              <span class="app-brand" aria-hidden="true">↗</span>
              <span class="active">Vue d’ensemble</span>
              <span>Dark Web</span>
              <span>Politiques</span>
              <span>Attestations</span>
            </div>
            <div class="app-content">
              <span class="app-greeting">GOUVERNANCE &amp; PREUVES</span>
              <strong>Chaque politique signée,<br>chaque fuite maîtrisée.</strong>
              <div class="session-card">
                <span>Campagne active</span>
                <b>Politique Loi 25 &amp; Usage IA</b>
                <div><span>Signature électronique</span><i>98 % validé</i></div>
                <span class="visual-button">Exporter l’audit PDF <span aria-hidden="true">↗</span></span>
              </div>
              <div class="progress-card">
                <span>Veille Dark Web continue</span>
                <div><i></i><i></i><i></i><i></i></div>
                <small>Domaines surveillés 24/7 · Alertes immédiates au SOC Stigma</small>
              </div>
            </div>
          </div>
          <div class="admin-slip">
            <span aria-hidden="true">✓</span>
            <div>
              <strong>Prêt pour la CAI &amp; vos assureurs cyber</strong>
              <span>Preuves horodatées de formation, simulations et politiques signées.</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DÉMARCHE EN 3 ÉTAPES -->
    <section class="astro-process section" aria-labelledby="hrm-process-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Déploiement clé en main</span>
          <h2 data-no-roll id="hrm-process-title">Opérationnel en moins d’une semaine, sans charge pour vos TI.</h2>
          <p>Nos spécialistes à Montréal configurent l’intégration, calibrent les campagnes et assurent le suivi mensuel auprès de votre direction.</p>
        </div>
        <ol class="process-grid">
          <li>
            <span class="process-number">01</span>
            <h3>Synchronisation &amp; Rapport initial</h3>
            <p>Connexion sécurisée à Microsoft 365 ou Google Workspace, scan Dark Web de votre domaine et établissement du premier score de risque humain.</p>
          </li>
          <li>
            <span class="process-number">02</span>
            <h3>Formations, Phishing &amp; Politiques</h3>
            <p>Lancement automatisé des parcours adaptatifs en français/anglais, des simulations d’hameçonnage continues et des signatures de politiques Loi 25.</p>
          </li>
          <li>
            <span class="process-number">03</span>
            <h3>Suivi continu &amp; Rapport exécutif</h3>
            <p>Remédiation proactive des combinaisons toxiques et remise mensuelle d’un rapport de progrès prêt pour le conseil d’administration et vos assureurs.</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- FAQ -->
    <section class="astro-faq section" aria-labelledby="hrm-faq-title">
      <div class="container faq-grid">
        <div>
          <span class="label">Questions fréquentes</span>
          <h2 data-no-roll id="hrm-faq-title">Tout savoir sur le Human Risk Management.</h2>
        </div>
        <div class="faq-items">
          <details>
            <summary><h3>Quelle est la différence entre le Human Risk Management et une formation annuelle classique ?</h3><span aria-hidden="true">+</span></summary>
            <p>Une formation classique diffuse le même contenu générique une fois par an sans savoir qui est réellement vulnérable. Le Human Risk Management mesure en continu le risque de chaque employé (lacunes, clics d’hameçonnage, fuites Dark Web, privilèges et MFA) pour concentrer l’effort exactement là où votre entreprise est exposée.</p>
          </details>
          <details>
            <summary><h3>Combien de temps cela demande-t-il à nos employés chaque mois ?</h3><span aria-hidden="true">+</span></summary>
            <p>En moyenne 5 à 10 minutes par mois. Les micro-modules sont courts, interactifs et immédiatement applicables au quotidien, ce qui garantit un taux de complétion supérieur à 90 % sans perturber la productivité.</p>
          </details>
          <details>
            <summary><h3>Les contenus et simulations sont-ils disponibles en français pour le Québec ?</h3><span aria-hidden="true">+</span></summary>
            <p>Oui. L’intégralité des micro-formations, des simulations d’hameçonnage, des politiques et des rapports de direction est disponible en français et en anglais, adaptée au contexte réglementaire québécois (Loi 25) et canadien.</p>
          </details>
          <details>
            <summary><h3>Comment ce service facilite-t-il le renouvellement de notre assurance cyber ?</h3><span aria-hidden="true">+</span></summary>
            <p>Les assureurs cyber exigent désormais la preuve documentée de formations annuelles, de tests d’hameçonnage réguliers et d’une surveillance des identifiants compromis. Nos rapports mensuels fournissent ces preuves clés en main et contribuent à éviter les surprimes ou refus de couverture.</p>
          </details>
          <details>
            <summary><h3>Pouvons-nous obtenir un premier rapport de risque humain avant de nous engager ?</h3><span aria-hidden="true">+</span></summary>
            <p>Absolument. Nous pouvons réaliser une analyse initiale de l’exposition de votre domaine sur le Dark Web et une démonstration complète de la console de risque humain avec votre équipe de direction.</p>
          </details>
        </div>
      </div>
    </section>

    <!-- BANDEAU DE CLÔTURE -->
    <section class="astro-close section">
      <div class="container close-grid">
        <div>
          <span class="label">Culture cybersécurité mesurable</span>
          <h2 data-no-roll>Mesurez et réduisez votre<br>risque humain dès ce mois-ci.</h2>
          <p>Obtenez votre premier scan d’exposition Dark Web et découvrez comment automatiser la sensibilisation, l’hameçonnage et les politiques Loi 25 pour vos équipes.</p>
        </div>
        <div class="close-action">
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=email-security">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Demander une démo HRM</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <p>Synchronisation Microsoft 365, formations bilingues et preuves Loi 25 incluses.</p>
          <a class="quiet-link" href="/rendez-vous">Préférez-vous planifier un appel direct (15 min) ? <span aria-hidden="true">↗</span></a>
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

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: (content.split("<footer class=\"site-footer\">")[0] ?? "") }} />
      <GrantCapsule lang="fr" variant="compliance" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: "<footer class=\"site-footer\">" + (content.split("<footer class=\"site-footer\">")[1] ?? "") }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
