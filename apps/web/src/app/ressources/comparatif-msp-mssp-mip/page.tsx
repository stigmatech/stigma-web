import type { Metadata } from "next";
import Script from "next/script";
import GrantCapsule from "@/components/GrantCapsule";

export const metadata: Metadata = {
  title:
    "Comparatif MSP vs MSSP vs MIP : quel modèle pour votre PME ? | Stigma Technologies",
  description:
    "Tableau comparatif complet entre MSP classique, MSSP et Managed Intelligence Provider (MIP) sur 8 critères clés : IA gouvernée, cybersécurité Zero-Trust Loi 25, coûts, livrables et propriété du code.",
  alternates: {
    canonical: "https://stigmatech.ca/ressources/comparatif-msp-mssp-mip",
    languages: {
      "fr-CA": "https://stigmatech.ca/ressources/comparatif-msp-mssp-mip",
      "en-CA": "https://stigmatech.ca/en/resources/msp-vs-mssp-vs-mip",
    },
  },
  openGraph: {
    title: "Comparatif MSP vs MSSP vs MIP | Stigma Technologies",
    description:
      "Comparez objectivement MSP, MSSP et Managed Intelligence Provider (MIP) pour choisir le bon modèle TI, cybersécurité Loi 25 et IA au Québec.",
    url: "https://stigmatech.ca/ressources/comparatif-msp-mssp-mip",
    locale: "fr_CA",
    type: "article",
    images: [
      {
        url: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
        width: 1200,
        height: 630,
        alt: "Comparatif MSP vs MSSP vs MIP — Stigma Technologies",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline:
        "Comparatif MSP vs MSSP vs MIP : quel modèle choisir pour votre PME au Québec ?",
      description:
        "Analyse comparative détaillée entre MSP classique, MSSP et Managed Intelligence Provider (MIP) sur la productivité, la cybersécurité Zero-Trust, la Loi 25 et les coûts.",
      inLanguage: "fr-CA",
      url: "https://stigmatech.ca/ressources/comparatif-msp-mssp-mip",
      image: "https://stigmatech.ca/assets/img/separates-agents-ia.jpg",
      author: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      publisher: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "fr-CA",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://stigmatech.ca/" },
        { "@type": "ListItem", position: 2, name: "Ressources", item: "https://stigmatech.ca/ressources" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Comparatif MSP vs MSSP vs MIP",
          item: "https://stigmatech.ca/ressources/comparatif-msp-mssp-mip",
        },
      ],
    },
    {
      "@type": "FAQPage",
      inLanguage: "fr-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "Un MIP remplace-t-il à la fois un MSP et un MSSP ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. Le modèle Managed Intelligence Provider (MIP) réunit les fondations TI gérées d’un MSP, la posture de sécurité Zero-Trust d’un MSSP et une couche d’orchestration par agents IA gouvernés qui automatise vos processus d’affaires.",
          },
        },
        {
          "@type": "Question",
          name: "Faut-il changer tous nos logiciels actuels pour passer au modèle MIP ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non. Le MIP agit comme une couche intelligente au-dessus de vos outils existants (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne) et peut collaborer avec votre équipe TI interne en mode comanagé.",
          },
        },
        {
          "@type": "Question",
          name: "Le modèle MIP coûte-t-il plus cher qu’un MSP classique ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Non, car il évite l’empilement de licences redondantes et les projets d’IA peuvent être subventionnés jusqu’à 85 % via Scale AI, ESSOR ou le PCAN au Québec et au Canada.",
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
                  <li><a class="nav__li" href="/modele-mip">Modèle MIP</a></li>
                  <li><a class="nav__li" href="/etudes-de-cas">Études de cas</a></li>
                  <li><a class="nav__li" href="/blog">Blogue</a></li>
                  <li><a class="nav__li" href="/ressources" aria-current="page">Ressources &amp; Guides</a></li>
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
        <span class="label"><a href="/ressources" style="color:inherit;text-decoration:none">Ressources</a> · Guide comparatif</span>
        <h1 class="svc-hero__title"><span>MSP vs MSSP vs MIP</span> : quel modèle pour votre PME ?</h1>
        <p class="svc-hero__sub">Un guide clair et objectif pour comprendre la différence entre la gestion TI classique (MSP), la sécurité gérée (MSSP) et l’orchestration intelligente par agents IA (MIP) — et choisir le bon niveau selon vos risques Loi 25 et vos objectifs de croissance.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#tableau-comparatif">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Voir le tableau comparatif</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">8 critères analysés · Aligné sur la Loi 25 au Québec · <a href="/modele-mip">Découvrir le modèle MIP complet ↗</a></p>
      </div>
    </section>

    <section class="astro-services section" aria-labelledby="definitions-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Les 3 générations de services TI</span>
          <h2 data-no-roll id="definitions-title">Trois modèles, trois niveaux de maturité opérationnelle.</h2>
          <p>Chaque génération répond à un besoin réel. La différence se joue sur la prévention, la gouvernance des données et la capacité à transformer vos TI en levier de productivité.</p>
        </div>
        <div class="service-choices">
          <article class="service-choice">
            <span class="service-choice__top"><span>01 · MSP classique</span><span class="service-choice__symbol" aria-hidden="true">⚙</span></span>
            <h3>Managed Service Provider</h3>
            <p>Maintient vos postes, serveurs, sauvegardes et licences Microsoft 365. Efficace pour la stabilité de base, mais fonctionne surtout par file de billets après un incident.</p>
            <span class="service-choice__link">Idéal : maintien TI de base</span>
          </article>
          <article class="service-choice">
            <span class="service-choice__top"><span>02 · MSSP</span><span class="service-choice__symbol" aria-hidden="true">🛡</span></span>
            <h3>Managed Security Service Provider</h3>
            <p>Ajoute une couche spécialisée en détection de menaces, surveillance SOC et alertes de cybersécurité. Protège le périmètre, sans automatiser vos opérations d’affaires.</p>
            <span class="service-choice__link">Idéal : surveillance des menaces</span>
          </article>
          <article class="service-choice" style="border-color:var(--blue);background:#f2f4ff">
            <span class="service-choice__top"><span>03 · Stigma · MIP</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
            <h3>Managed Intelligence Provider</h3>
            <p>Réunit gestion TI, cybersécurité Zero-Trust Loi 25 et agents IA gouvernés pour prévenir les incidents, automatiser les tâches et piloter votre ROI chaque mois.</p>
            <span class="service-choice__link">Idéal : croissance &amp; conformité</span>
          </article>
        </div>
      </div>
    </section>

    <section class="section evo evo--mip" id="tableau-comparatif">
      <div class="container">
        <div class="evo__head">
          <span class="label">Tableau comparatif</span>
          <h2 class="evo__heading">MSP vs MSSP vs MIP sur 8 critères clés</h2>
        </div>

        <div class="mip-matrix-wrap">
          <table class="mip-matrix">
            <caption>Comparatif détaillé entre MSP classique, MSSP et Managed Intelligence Provider (MIP) sur 8 critères</caption>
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
                <th scope="row">Cybersécurité Zero-Trust</th>
                <td>Antivirus et pare-feu de base.</td>
                <td>Détection SOC/SIEM avancée, souvent séparée du support quotidien.</td>
                <td class="is-mip">EDR/XDR SentinelOne, courriel Proofpoint, HRM et sauvegardes immuables intégrés.</td>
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
                <th scope="row">Propriété intellectuelle</th>
                <td>Aucune automatisation métier livrée.</td>
                <td>Règles de détection propriétaires au fournisseur.</td>
                <td class="is-mip">Code et workflows des agents FDE 100 % propriété du client.</td>
              </tr>
              <tr>
                <th scope="row">Livrables mensuels</th>
                <td>Volume de billets fermés.</td>
                <td>Digest d’alertes et d’incidents bloqués.</td>
                <td class="is-mip">Tableau de bord ROI, heures économisées, score de risque et preuves Loi 25.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="astro-process section" id="quel-modele" aria-labelledby="decision-title">
      <div class="container">
        <div class="section-heading">
          <span class="label">Guide de décision</span>
          <h2 data-no-roll id="decision-title">Comment savoir quel modèle convient à votre organisation ?</h2>
          <p>Il n’est pas nécessaire de tout transformer du jour au lendemain. Voici comment situer votre entreprise aujourd’hui.</p>
        </div>
        <ol class="process-grid">
          <li>
            <span class="process-number">01</span>
            <h3>Choisissez un MSP si…</h3>
            <p>Vous avez une petite équipe sans données sensibles, peu de tâches répétitives à automatiser et un besoin simple de dépannage bureautique Microsoft 365.</p>
          </li>
          <li>
            <span class="process-number">02</span>
            <h3>Ajoutez un MSSP si…</h3>
            <p>Vous disposez déjà d’une équipe TI interne solide mais devez surveiller un environnement critique 24/7 face aux rançongiciels et exigences de cyberassurance.</p>
          </li>
          <li>
            <span class="process-number">03</span>
            <h3>Passez au MIP si…</h3>
            <p>Vous voulez regrouper gestion TI, sécurité Zero-Trust Loi 25 et agents IA rentables sous un seul partenaire responsable de vos résultats mesurables.</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section foundation">
      <div class="container">
        <div class="foundation__head">
          <div>
            <span class="label">Transition sans rupture</span>
            <h2 class="foundation__heading">Passer du MSP au MIP en 2 phases progressives</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="found-card__number">Étape 01 · Semaine 1–2</span>
            <h3>Audit TI, Loi 25 &amp; repérage des gains rapides</h3>
            <p>Diagnostic complet de votre posture actuelle et identification des 2 ou 3 processus manuels qui freinent le plus vos équipes.</p>
          </article>
          <article class="found-card">
            <span class="found-card__number">Étape 02 · Jour 30</span>
            <h3>Sécurisation &amp; premier agent IA en production</h3>
            <p>Activation des contrôles Zero-Trust, hébergement souverain au Canada et mise en ligne d’un premier agent IA connecté à vos outils existants (ERP, CRM, M365).</p>
          </article>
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
        <h2 class="ctaband__heading">Situez votre PME sur l’échelle MSP → MIP</h2>
        <p class="ctaband__body">Échangez 30 minutes avec un architecte à Montréal pour comparer vos coûts actuels, vos risques Loi 25 et vos premiers gains rapides en automatisation IA.</p>
      </div>
      <div class="ctaband__side">
        <ul class="ctaband__points">
          <li>Analyse claire de votre pile TI actuelle (doublons et angles morts)</li>
          <li>Recommandation objective entre MSP, comanagé et MIP</li>
          <li>Estimation de votre admissibilité Scale AI, ESSOR et PCAN</li>
        </ul>
        <div class="ctaband__actions">
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/rendez-vous">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Réserver 30 min</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <a class="ctaband__quiet" href="/modele-mip">Explorer le modèle MIP</a>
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
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">Un MIP remplace-t-il à la fois un MSP et un MSSP ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>Oui. Le modèle Managed Intelligence Provider (MIP) réunit les fondations TI gérées d’un MSP, la posture de sécurité Zero-Trust d’un MSSP et une couche d’orchestration par agents IA gouvernés qui automatise vos processus d’affaires.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">Faut-il changer tous nos logiciels actuels pour passer au modèle MIP ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>Non. Le MIP agit comme une couche intelligente au-dessus de vos outils existants (Microsoft 365, ERP, CRM, Acomba, Avantage, Azure, SentinelOne) et peut collaborer avec votre équipe TI interne en mode comanagé.</p></div></div>
        </div>
        <div class="faq__item">
          <h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">Le modèle MIP coûte-t-il plus cher qu’un MSP classique ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3>
          <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>Non, car il évite l’empilement de licences redondantes et les projets d’IA peuvent être subventionnés jusqu’à 85 % via Scale AI, ESSOR ou le PCAN au Québec et au Canada.</p></div></div>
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

export default function ComparatifMspMsspMipPage() {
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
