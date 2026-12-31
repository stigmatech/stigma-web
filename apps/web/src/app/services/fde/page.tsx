import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import Script from "next/script";
import FdeRoiCalculator from "@/components/FdeRoiCalculator";

export const metadata: Metadata = {
  title:
    "Audit Opérationnel Gratuit & Ingénierie IA Embarquée (FDE) | Stigma Technologies",
  description:
    "Bénéficiez d’un audit opérationnel 100 % gratuit et sans engagement. Nous identifions vos goulots d’étranglement, sélectionnons des outils IA économiques et notre ingénieur FDE les déploie dans vos logiciels en 30 jours.",
  alternates: {
    canonical: "https://stigmatech.ca/services/fde",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/fde",
      "en-CA": "https://stigmatech.ca/en/services/fde",
    },
  },
  openGraph: {
    title:
      "Audit Opérationnel Gratuit & Ingénierie IA Embarquée (FDE) | Stigma Technologies",
    description:
      "Cartographie de vos processus, outils IA low-cost, déploiement en 30 jours, zéro fuite de données et propriété intellectuelle 100 % client.",
    url: "https://stigmatech.ca/services/fde",
    locale: "fr_CA",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      inLanguage: "fr-CA",
      name: "Ingénierie IA Embarquée (Forward-Deployed Engineering · FDE) & Audit Opérationnel Gratuit",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: "CA-QC",
      url: "https://stigmatech.ca/services/fde",
      description:
        "Audit opérationnel gratuit sans engagement et déploiement d’automatisations IA économiques en 30 jours par un ingénieur FDE senior, avec propriété intellectuelle totale du code source.",
    },
    {
      "@type": "FAQPage",
      inLanguage: "fr-CA",
      mainEntity: [
        {
          "@type": "Question",
          name: "L’audit opérationnel est-il réellement 100 % gratuit et sans engagement ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolument. Nous analysons vos flux de travail et vous remettons une feuille de route complète avec les outils IA les plus économiques. Vous êtes totalement libre de la mettre en œuvre avec nous, en interne ou plus tard.",
          },
        },
        {
          "@type": "Question",
          name: "Pourquoi privilégiez-vous des outils IA à moindre coût ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nous configurons des modèles frugaux et des briques open source qui ne coûtent que quelques sous par millier de requêtes, évitant les abonnements mensuels captifs de 500 $ à 2 000 $/mois.",
          },
        },
        {
          "@type": "Question",
          name: "Quelle est la différence avec des consultants ou des développeurs classiques ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Les consultants dessinent des plans sans coder. Les développeurs classiques codent loin du terrain. Nos FDE font les deux : ils s’immergent dans vos opérations pour concevoir et coder eux-mêmes la solution la plus rentable.",
          },
        },
        {
          "@type": "Question",
          name: "Mes logiciels (Acomba, Avantage, ERP, CRM) sont anciens, est-ce compatible ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui. La mission première du FDE est de bâtir des ponts et connecteurs sécurisés entre vos outils existants (Acomba, Avantage, Salesforce, HubSpot, courriels, Excel) et l’IA moderne sans changer votre infrastructure.",
          },
        },
        {
          "@type": "Question",
          name: "Comment garantissez-vous la confidentialité de nos données ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tout est hébergé dans votre propre Cloud privé (AWS, Azure, GCP) ou serveur local via des points de terminaison d’entreprise certifiés SOC2/ISO. Vos données ne servent jamais à entraîner des modèles publics.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      inLanguage: "fr-CA",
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
          name: "Ingénierie IA Embarquée (FDE)",
          item: "https://stigmatech.ca/services/fde",
        },
      ],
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
`;

const mainTopHtml = `
  <section class="svc-hero">
    <div class="svc-hero__tex" aria-hidden="true"></div>
    <div class="container svc-hero__inner">
      <span class="label">Audit Opérationnel Gratuit · Ingénierie IA Embarquée (FDE)</span>
      <h1 class="svc-hero__title"><span>Ingénierie IA FDE</span> &amp; déploiement en 30 jours</h1>
      <p class="svc-hero__sub">Bénéficiez d’un diagnostic complet, gratuit et sans engagement de vos processus d’affaires. Nous identifions vos goulots d’étranglement, sélectionnons les outils IA les plus économiques du marché et notre ingénieur FDE les intègre directement dans vos logiciels en 30 jours.</p>
      <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
        <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Réserver mon Audit Gratuit</span></div>
        <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
      </a>
      <p class="svc-hero__proof">Zéro frais · Zéro engagement · Outils IA low-cost · Propriété intellectuelle 100 % client. <a href="#calculateur-roi-fde">Calculer mon potentiel d’automatisation ↗</a></p>
    </div>
  </section>

  <!-- 3 PILIERS FDE (MÊME UI QUE /services/sauvegardes-continuite) -->
  <section class="astro-services section" id="services" aria-labelledby="fde-pillars-title">
    <div class="container">
      <div class="section-heading">
        <span class="label">Modèle Forward-Deployed Engineering</span>
        <h2 data-no-roll id="fde-pillars-title">Une intégration IA pragmatique, sans frais cachés.</h2>
        <p>Remplacez les embauches à 180 000 $/an et les rapports théoriques sans code par un ingénieur FDE senior qui audite, code et livre dans vos logiciels en 30 jours.</p>
      </div>

      <div class="service-choices">
        <a class="service-choice" href="#audit-gratuit">
          <span class="service-choice__top"><span>01 · Audit 100 % gratuit</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span>
          <h3>Cartographie &amp; calcul de ROI offerts.</h3>
          <p>Zéro frais, zéro engagement : nous identifions vos tâches chronophages et les outils IA les plus économiques.</p>
          <span class="service-choice__link">Explorer l’audit gratuit <span aria-hidden="true">↗</span></span>
        </a>
        <a class="service-choice" href="#integration-fde">
          <span class="service-choice__top"><span>02 · Intégration FDE 30 jours</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span>
          <h3>Connecté à vos vrais logiciels.</h3>
          <p>Un ingénieur senior s’immerge dans vos opérations et code les ponts vers vos ERP, CRM, Acomba, Avantage et courriels.</p>
          <span class="service-choice__link">Explorer l’intégration FDE <span aria-hidden="true">↗</span></span>
        </a>
        <a class="service-choice" href="#garanties-autonomie">
          <span class="service-choice__top"><span>03 · Souveraineté &amp; Propriété</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span>
          <h3>Code 100 % propriétaire &amp; privé.</h3>
          <p>Hébergement dans votre Cloud privé, zéro fuite de données, zéro abonnement captif et formation complète de vos équipes.</p>
          <span class="service-choice__link">Explorer les 3 garanties <span aria-hidden="true">↗</span></span>
        </a>
      </div>

      <div class="client-proof">
        <p>Écosystème IA, Cloud &amp; CRM intégré</p>
        <img src="/assets/img/partners/openai.svg" alt="OpenAI" width="110" height="28" loading="lazy" style="object-fit:contain;max-height:24px">
        <img src="/assets/img/partners/anthropic.svg" alt="Anthropic" width="132" height="24" loading="lazy" style="object-fit:contain;max-height:18px">
        <img src="/assets/img/partners/Microsoft.png" alt="Microsoft 365 & Azure" width="130" height="30" loading="lazy" style="object-fit:contain;max-height:26px">
        <img src="/assets/img/partners/aws.svg" alt="Amazon Web Services" width="64" height="30" loading="lazy" style="object-fit:contain;max-height:26px">
        <img src="/assets/img/partners/hubspot.svg" alt="HubSpot" width="104" height="28" loading="lazy" style="object-fit:contain;max-height:24px">
        <img src="/assets/img/partners/salesforce.svg" alt="Salesforce" width="62" height="34" loading="lazy" style="object-fit:contain;max-height:30px">
      </div>
    </div>
  </section>

  <!-- SECTION DÉTAIL 1 : AUDIT OPÉRATIONNEL 100 % GRATUIT (FOND CLAIR + VISUAL MOCKUP) -->
  <section class="astro-detail section" id="audit-gratuit" aria-labelledby="audit-title">
    <div class="container detail-grid">
      <div class="detail-copy">
        <span class="label">Première étape · Zéro frais · Zéro engagement</span>
        <h2 data-no-roll id="audit-title">Un audit opérationnel complet avant la moindre ligne de code.</h2>
        <p>Avant d’investir un seul dollar, nous observons comment vos équipes travaillent au quotidien (comptabilité, facturation, CRM, courriels, achats, RH) afin d’isoler les tâches répétitives à faible valeur ajoutée et les erreurs de retranscription évitables.</p>
        <p>Nous refusons les plateformes captives à 500–2 000 $/mois. Nous sélectionnons des modèles d’IA ultra-frugaux (quelques sous par millier de requêtes) et vous remettons une feuille de route chiffrée que vous êtes libre d’exécuter avec nous ou seul.</p>
        <ul class="detail-list">
          <li>Cartographie détaillée de vos flux de travail et goulots d’étranglement</li>
          <li>Sélection personnalisée des outils et modèles IA les plus économiques</li>
          <li>Estimation chiffrée des heures et des dollars économisés chaque mois</li>
          <li>Architecture technique d’intégration remise sans obligation de souscription</li>
        </ul>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Demander l’audit gratuit</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>

      <div class="service-visual publishing-visual" role="img" aria-label="Aperçu illustratif du livrable d’audit opérationnel FDE : cartographie de 3 processus chronophages, économies moyennes de 20 heures par semaine et coût IA réduit à quelques sous par millier de requêtes.">
        <span class="visual-caption">Livrable d’audit opérationnel · exemple réel PME</span>
        <div class="launch-board">
          <div class="launch-heading">
            <img src="/assets/img/mark.svg" alt="" width="24" height="24" loading="lazy">
            <span>Audit Opérationnel FDE</span>
            <span class="launch-status"><i></i>100 % offert</span>
          </div>
          <div class="launch-page">
            <div class="launch-page__copy">
              <span>CARTOGRAPHIE &amp; ROI</span>
              <strong>Goulots isolés,<br>outils IA low-cost.</strong>
              <div class="launch-lines"><i></i><i></i></div>
              <span class="launch-page__button">Feuille de route <span>↗</span></span>
            </div>
            <div class="launch-sections">
              <span class="launch-sections__label">Processus audités</span>
              <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM3 8h14M11 8v8"></path></svg><span>Factures &amp; PDF</span><i>✓</i></div>
              <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 8h8M6 11h6"></path></svg><span>Soumissions CRM</span><i>✓</i></div>
              <div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 9h8v4H6z"></path></svg><span>Support &amp; Tri</span><i>✓</i></div>
              <span class="launch-sections__saved"><i></i>Plan chiffré sans engagement</span>
            </div>
          </div>
          <div class="launch-checks">
            <span><i>✓</i>Zéro frais initial</span>
            <span><i>✓</i>Modèles IA frugaux</span>
            <span><i>✓</i>ROI mesuré</span>
          </div>
          <div class="launch-publish">
            <span>Remis à l’issue de votre séance de 45 min</span>
            <b>Estimation personnalisée <span aria-hidden="true">↗</span></b>
          </div>
        </div>
        <div class="launch-metrics">
          <div class="metric-widget">
            <span class="widget-label">Temps récupéré (moy.)</span>
            <div class="metric-widget__value">
              <strong>20+<small>h/sem</small></strong>
              <svg viewBox="0 0 44 44" aria-hidden="true"><circle class="score-track" cx="22" cy="22" r="18"></circle><circle class="score-line" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="92 100"></circle></svg>
            </div>
            <p>Rentabilisé en moins de 6 semaines</p>
            <div class="widget-bars" aria-hidden="true"><i style="--bar:42%;--delay:0s"></i><i style="--bar:58%;--delay:-0.4s"></i><i style="--bar:70%;--delay:-0.8s"></i><i style="--bar:82%;--delay:-1.2s"></i><i style="--bar:90%;--delay:-1.6s"></i><i style="--bar:98%;--delay:-2s"></i></div>
          </div>
          <div class="metric-widget metric-widget--ai">
            <span class="widget-label">Coût d’exécution IA</span>
            <div class="metric-widget__value">
              <strong>&lt; 1<small>¢ / doc</small></strong>
            </div>
            <p>Briques open source &amp; API frugales</p>
            <div class="widget-engines" style="color:#0004f6">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PAIR DE COMPARATIF / TÉMOIGNAGE (PROOF-PAIR NATIF) -->
    <div class="container proof-pair">
      <a href="#calculateur-roi-fde">
        <span class="proof-tag">Comparatif économique PME</span>
        <h3>150–200 k$/an en embauche vs Sprint FDE fixe en 30 jours.</h3>
        <p>Un cabinet de conseil facture 40–80 k$ pour des PDF sans code. Notre FDE audite gratuitement et livre du code de production branché à vos logiciels.</p>
        <span class="text-link">Simuler mon ROI en 30 secondes <span aria-hidden="true">↗</span></span>
      </a>
      <a href="/services/subventions-scale-ai-essor">
        <span class="proof-tag">Témoignage · Marc-André R., Dir. Opérations</span>
        <h3>« +20 h/semaine récupérées, rentabilisé en moins de 6 semaines. »</h3>
        <p>En 45 minutes d’audit gratuit, 3 processus critiques d’une PME manufacturière ont été identifiés puis automatisés avec des outils IA économiques.</p>
        <span class="text-link">Voir aussi les subventions IA Québec <span aria-hidden="true">↗</span></span>
      </a>
    </div>
  </section>

  <!-- SECTION DÉTAIL 2 : INTÉGRATION FDE & DÉPARTEMENTS D'IMPACT (FOND SOMBRE) -->
  <section class="astro-detail astro-detail--dark section" id="integration-fde" aria-labelledby="fde-impact-title">
    <div class="container detail-grid detail-grid--reverse">
      <div class="detail-copy">
        <span class="label">Immersion terrain · 4 départements d’impact</span>
        <h2 data-no-roll id="fde-impact-title">Votre ingénieur FDE code directement sur vos logiciels existants.</h2>
        <p>Les consultants dessinent des plans mais ne codent pas. Les développeurs classiques codent loin du terrain. Notre Forward-Deployed Engineer (FDE) fait les deux : il s’immerge dans vos opérations pour concevoir et programmer les connecteurs sécurisés entre vos outils existants et l’IA moderne.</p>
        <p>Que vos données vivent dans Acomba, Avantage, QuickBooks, un ERP manufacturier, Salesforce, HubSpot, Microsoft 365 ou Excel, nous automatisons sans vous forcer à remplacer votre infrastructure.</p>
        <ul class="detail-list">
          <li><strong>Finance &amp; Comptabilité :</strong> saisie automatique de factures PDF, bons de commande et rapprochements bancaires</li>
          <li><strong>Achats &amp; Approvisionnement :</strong> validation des bons de commande et analyse comparative des devis fournisseurs</li>
          <li><strong>Ventes, CRM &amp; Service Client :</strong> qualification instantanée des leads, brouillons de soumissions et tri des requêtes (40 % résolues)</li>
          <li><strong>Conformité, RH &amp; Opérations :</strong> classement documentaire, suivi Loi 25 et alertes proactives d’anomalies</li>
        </ul>
        <div class="astro-actions">
          <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Estimer mes économies</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
          <a class="quiet-link" href="/services/agents-ia">Découvrir nos agents IA autonomes <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="service-visual visibility-visual" role="img" aria-label="Tableau d’impact FDE par département : mise en production en 30 jours et gains d’automatisation constatés en Finance, Achats, Ventes CRM et Opérations.">
        <span class="visual-caption">Impact opérationnel FDE · données observées PME</span>
        <div class="visibility-top">
          <div>
            <span class="widget-label">Mise en production garantie</span>
            <strong>30<small>j</small></strong>
            <p>De l’audit gratuit au code intégré en production</p>
          </div>
          <svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle class="score-track" cx="50" cy="50" r="40"></circle>
            <circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="100 100"></circle>
            <path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path>
          </svg>
        </div>
        <div class="engine-breakdown">
          <div class="engine-breakdown__heading"><span>Département</span><span>Gains manuels automatisés</span></div>
          <div class="engine-metric" style="--delay:0s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>
            <span>Finance &amp; Factures</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:88%"></i></div>
            <b>-15<small> h/s</small></b>
          </div>
          <div class="engine-metric" style="--delay:-1.4s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            <span>Ventes &amp; Soumissions</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:76%"></i></div>
            <b>-10<small> h/s</small></b>
          </div>
          <div class="engine-metric" style="--delay:-2.8s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>Support &amp; Tri</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:68%"></i></div>
            <b>40<small> %</small></b>
          </div>
          <div class="engine-metric" style="--delay:-4.2s">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            <span>Achats &amp; Conformité</span>
            <div class="engine-meter" aria-hidden="true"><i style="width:72%"></i></div>
            <b>100<small> %</small></b>
          </div>
        </div>
        <div class="visibility-process">
          <span><i></i>Auditer le terrain</span><b aria-hidden="true">→</b>
          <span><i></i>Coder les ponts IA</span><b aria-hidden="true">→</b>
          <span><i></i>Livrer en 30 j</span>
        </div>
        <p class="visibility-footnote">Connecteurs sécurisés sur Acomba, Avantage, ERP, CRM, SharePoint et boîtes courriels.</p>
      </div>
    </div>
  </section>

  <!-- SECTION DÉTAIL 3 : 3 GARANTIES FONDAMENTALES & AUTONOMIE (FOND CLAIR + APP WINDOW MOCKUP) -->
  <section class="astro-detail section" id="garanties-autonomie" aria-labelledby="garanties-title">
    <div class="container detail-grid">
      <div class="detail-copy">
        <span class="label">Nos engagements PME · 3 garanties fondamentales</span>
        <h2 data-no-roll id="garanties-title">Zéro fuite de données, code 100 % à vous et autonomie totale.</h2>
        <p>Une intégration IA réussie ne doit jamais créer de dépendance ni exposer vos renseignements confidentiels. Chaque automatisation développée par notre FDE est hébergée dans votre propre Cloud privé (AWS, Azure, GCP) ou serveur local via des points de terminaison certifiés SOC2/ISO.</p>
        <p>Nous ne créons pas de boîte noire : vous détenez la propriété intellectuelle complète du code source et des pipelines, sans aucun abonnement logiciel captif, et nous formons vos employés pour qu’ils maîtrisent la solution en toute indépendance.</p>
        <ul class="detail-list">
          <li><strong>Zéro fuite de données :</strong> vos données clients et financières ne servent jamais à entraîner des modèles publics (conforme Loi 25)</li>
          <li><strong>Propriété intellectuelle totale :</strong> 100 % du code source, des scripts et des connecteurs vous appartiennent</li>
          <li><strong>Autonomie post-mission :</strong> documentation technique claire et formation pratique de vos équipes incluses</li>
          <li><strong>Coûts récurrents minimaux :</strong> modèles IA frugaux facturés à l’usage réel (quelques sous par millier de requêtes)</li>
        </ul>
        <p class="detail-note">Contrairement aux plateformes SaaS rigides qui facturent par utilisateur chaque mois, votre infrastructure IA reste un actif durable de votre entreprise.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=ai-agents">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Parler à un ingénieur FDE</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
      </div>

      <div class="service-visual application-visual" role="img" aria-label="Interface illustrative de l’environnement IA privé du client : déploiement dans le Cloud privé, propriété du code source 100 pour cent client et zéro entraînement public.">
        <span class="visual-caption">Environnement IA privé client · vue illustrative</span>
        <div class="app-window">
          <div class="app-sidebar">
            <span class="app-brand" aria-hidden="true">↗</span>
            <span class="active">Vue d’ensemble</span>
            <span>Connecteurs</span>
            <span>Sécurité Loi 25</span>
            <span>Code source</span>
          </div>
          <div class="app-content">
            <span class="app-greeting">VOTRE CLOUD PRIVÉ</span>
            <strong>Code 100 % propriétaire,<br>zéro fuite de données.</strong>
            <div class="session-card">
              <span>Déploiement FDE</span>
              <b>Pipelines IA &amp; Connecteurs ERP/CRM</b>
              <div><span>Azure / AWS Canada</span><i>SOC2 / ISO</i></div>
              <span class="visual-button">Dépôt Git client <span aria-hidden="true">↗</span></span>
            </div>
            <div class="progress-card">
              <span>Transfert d’autonomie</span>
              <div><i></i><i></i><i></i><i></i></div>
              <small>Code source, documentation et formation équipe livrés</small>
            </div>
          </div>
        </div>
        <div class="admin-slip">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>Propriété intellectuelle 100 % client</strong>
            <span>Zéro abonnement logiciel captif · Zéro entraînement public.</span>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

const mainBottomHtml = `
  <!-- PROCESSUS EN 3 TEMPS (MÊME UI QUE /services/sauvegardes-continuite) -->
  <section class="astro-process section" aria-labelledby="fde-process-title">
    <div class="container">
      <div class="section-heading">
        <span class="label">Notre démarche en 3 temps</span>
        <h2 data-no-roll id="fde-process-title">De l’audit gratuit à la production en 30 jours.</h2>
        <p>Une approche pragmatique inspirée des meilleures pratiques d’ingénierie moderne : vous gardez le contrôle total à chaque étape, sans frais cachés ni perte de temps.</p>
      </div>
      <ol class="process-grid">
        <li>
          <span class="process-number">01</span>
          <h3>Audit &amp; Diagnostic Gratuit</h3>
          <p>Sans engagement. Nous analysons vos flux de travail réels avec vos équipes, isolons les frictions et vous remettons une feuille de route chiffrée avec les outils IA les plus économiques.</p>
        </li>
        <li>
          <span class="process-number">02</span>
          <h3>Intégration FDE sur Mesure</h3>
          <p>Si vous validez le plan, notre ingénieur FDE senior s’immerge dans vos opérations pour programmer et connecter l’IA directement à vos logiciels (ERP, CRM, Acomba, Avantage, courriels).</p>
        </li>
        <li>
          <span class="process-number">03</span>
          <h3>Autonomie &amp; Code 100 % Propriétaire</h3>
          <p>Mise en production en 30 jours dans votre environnement privé sécurisé, documentation complète, formation de vos employés et transmission intégrale du code source.</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- FAQ ACCORDÉON NATIF (MÊME UI QUE /services/sauvegardes-continuite) -->
  <section class="astro-faq section" aria-labelledby="fde-faq-title">
    <div class="container faq-grid">
      <div>
        <span class="label">Questions fréquentes des dirigeants</span>
        <h2 data-no-roll id="fde-faq-title">Tout savoir sur l’audit gratuit et le modèle FDE.</h2>
      </div>
      <div class="faq-items">
        <details>
          <summary><h3>L’audit opérationnel est-il réellement 100 % gratuit et sans engagement ?</h3><span aria-hidden="true">+</span></summary>
          <p>Absolument. Nous réalisons une analyse complète de vos flux de travail et vous présentons les opportunités d’automatisation avec les outils IA les plus économiques. Vous recevez la feuille de route complète et vous êtes totalement libre de la mettre en œuvre avec nous, en interne ou plus tard.</p>
        </details>
        <details>
          <summary><h3>Pourquoi privilégiez-vous des outils IA à « moindre coût » ?</h3><span aria-hidden="true">+</span></summary>
          <p>Beaucoup d’entreprises se font piéger par des plateformes d’IA avec des abonnements mensuels récurrents exorbitants (500 $ à 2 000 $/mois). Nous configurons des modèles frugaux et automatisations qui ne coûtent que quelques sous par utilisation, réduisant drastiquement vos dépenses informatiques récurrentes.</p>
        </details>
        <details>
          <summary><h3>Quelle est la différence avec des consultants ou des développeurs classiques ?</h3><span aria-hidden="true">+</span></summary>
          <p>Les consultants dessinent des plans mais ne codent pas. Les développeurs classiques écrivent du code basé sur des spécifications sans connaître le terrain. Nos FDE font les deux : ils s’immergent dans vos opérations pour concevoir et coder eux-mêmes la solution la plus adaptée.</p>
        </details>
        <details>
          <summary><h3>Mes logiciels (comptabilité, ERP, CRM) sont anciens, est-ce compatible ?</h3><span aria-hidden="true">+</span></summary>
          <p>Oui. La mission première du FDE est justement de construire des ponts et des connecteurs sécurisés entre vos outils existants (Acomba, Avantage, Salesforce, HubSpot, boîtes courriels, Excel) et les moteurs d’IA modernes, sans vous forcer à changer d’infrastructure.</p>
        </details>
        <details>
          <summary><h3>Comment garantissez-vous la confidentialité de nos données (Loi 25) ?</h3><span aria-hidden="true">+</span></summary>
          <p>Toutes les applications développées sont hébergées sur votre propre infrastructure Cloud ou locale. Nous utilisons des points de terminaison d’IA d’entreprise certifiés SOC2/ISO où vos données ne sont jamais stockées ni utilisées pour entraîner des modèles publics.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- BANDEAU DE CLÔTURE ASTRO-CLOSE (MÊME UI QUE /services/sauvegardes-continuite) -->
  <section class="astro-close section">
    <div class="container close-grid">
      <div>
        <span class="label">Audit Opérationnel 100 % Offert</span>
        <h2 data-no-roll>Récupérez 20+ heures par semaine<br>grâce à un ingénieur FDE.</h2>
        <p>Planifiez votre séance d’audit opérationnel gratuit avec un ingénieur FDE senior à Montréal. Feuille de route IA économique et estimation de ROI remises sans engagement.</p>
      </div>
      <div class="close-action">
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#calculateur-roi-fde">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Réserver mon Audit Gratuit</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p>Audit gratuit sans engagement, déploiement en 30 jours et propriété intellectuelle totale.</p>
        <a class="quiet-link" href="/rendez-vous">Préférez-vous planifier un appel direct (15 min) ? <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
`;

const footerHtml = `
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
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: headerHtml }}
      />

      <main id="main">
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{ __html: mainTopHtml }}
        />
        <FdeRoiCalculator />
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{ __html: mainBottomHtml }}
        />
        <GrantCapsule lang="fr" variant="ai" />
      </main>

      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: footerHtml }}
      />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
