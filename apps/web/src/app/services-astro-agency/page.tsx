import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Sauvegardes immuables & Continuité des affaires | Stigma Technologies",
  description:
    "Sauvegardes immuables, protection anti-rançongiciel et plan de reprise après sinistre (PRA/DRP) avec Veeam et Acronis hébergés au Canada : tests de restauration mensuels, objectifs RPO/RTO garantis et résilience opérationnelle.",
  alternates: {
    canonical: "https://stigmatech.ca/services/sauvegardes-continuite",
  },
  openGraph: {
    title: "Sauvegardes immuables & Continuité des affaires | Stigma Technologies",
    description:
      "Sauvegardes immuables WORM, tests de restauration mensuels et reprise après sinistre (PRA/DRP) Veeam & Acronis au Canada.",
    url: "https://stigmatech.ca/services/sauvegardes-continuite",
    locale: "fr_CA",
    type: "website",
  },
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
                          <a class="nav__link" href="/services/subventions-scale-ai-essor"><span class="nav__link-title">Subventions Scale AI &amp; ESSOR</span><span class="nav__link-blurb">Financement gouvernemental jusqu’à 85% de vos projets technologiques et IA.</span></a>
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

  <main id="main"><section class="svc-hero"><div class="svc-hero__tex" aria-hidden="true"></div><div class="container svc-hero__inner"><span class="label">Sauvegardes immuables &amp; PRA/DRP</span><h1 class="svc-hero__title"><span>Sauvegardes immuables</span> &amp; continuité d’affaires</h1><p class="svc-hero__sub">Nos solutions de sauvegarde immuable et de reprise après sinistre (PRA/DRP) protègent vos opérations contre les rançongiciels et les pannes critiques. Propulsées par Veeam et Acronis avec hébergement souverain au Canada, elles garantissent vos objectifs RPO/RTO et une résilience éprouvée.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Protéger vos données</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><p class="svc-hero__proof">Hébergement souverain 100 % au Canada (Veeam &amp; Acronis), tests de restauration mensuels et conformité Loi 25. <a href="/methode">Découvrir notre méthode ↗</a></p></div></section><section class="astro-services section" id="services" aria-labelledby="services-title"><div class="container"><div class="section-heading"><span class="label">Nos piliers de protection</span><h2 data-no-roll id="services-title">Une architecture de continuité sans compromis.</h2><p>Blindez vos sauvegardes contre l’altération, validez vos restaurations chaque mois et assurez une relève instantanée au Canada.</p></div><div class="service-choices"><a class="service-choice" href="#websites"><span class="service-choice__top"><span>Sauvegardes immuables</span><span class="service-choice__symbol" aria-hidden="true">↗</span></span><h3>À l’épreuve des rançongiciels.</h3><p>Règle 3-2-1-1-0, stockage WORM inaltérable et chiffrement de bout en bout au Canada.</p><span class="service-choice__link">Explorer l’immuabilité <span aria-hidden="true">↗</span></span></a><a class="service-choice" href="#visibility"><span class="service-choice__top"><span>Tests &amp; RPO/RTO garantis</span><span class="service-choice__symbol" aria-hidden="true">✳</span></span><h3>Restaurations vérifiées chaque mois.</h3><p>Essais mensuels automatisés et audités pour garantir l’intégrité et la conformité Loi 25.</p><span class="service-choice__link">Explorer les garanties RPO/RTO <span aria-hidden="true">↗</span></span></a><a class="service-choice" href="#applications"><span class="service-choice__top"><span>Plan de reprise (PRA/DRP)</span><span class="service-choice__symbol" aria-hidden="true">⌘</span></span><h3>Basculement d’urgence orchestré.</h3><p>Relève infonuagique rapide pour vos serveurs, bases de données et Microsoft 365.</p><span class="service-choice__link">Explorer le plan de reprise <span aria-hidden="true">↗</span></span></a></div><div class="client-proof"><p>Écosystème technologique certifié</p><img src="/assets/img/partners/Veem.png" alt="Veeam" width="128" height="34" loading="lazy" style="object-fit:contain;max-height:30px"><img src="/assets/img/partners/Acronis.png" alt="Acronis" width="128" height="34" loading="lazy" style="object-fit:contain;max-height:30px"><img src="/assets/img/partners/Microsoft.png" alt="Microsoft" width="136" height="34" loading="lazy" style="object-fit:contain;max-height:30px"><img src="/assets/img/partners/sentinelOne.png" alt="SentinelOne" width="144" height="34" loading="lazy" style="object-fit:contain;max-height:30px"><span>Infrastructures critiques sous gestion au Canada</span></div></div></section><section class="astro-detail section" id="websites" aria-labelledby="websites-title"><div class="container detail-grid"><div class="detail-copy"><span class="label">Sauvegardes Veeam &amp; Acronis</span><h2 data-no-roll id="websites-title">Des sauvegardes immuables que nul ne peut chiffrer.</h2><p>Les cyberattaquants ciblent d’abord vos répertoires de sauvegarde pour bloquer toute récupération. Nous déployons des dépôts immuables (verrouillage objet WORM et isolation logique) avec Veeam et Acronis afin qu’aucune donnée sauvegardée ne puisse être modifiée, supprimée ou chiffrée.</p><p>Vos copies hors site sont hébergées exclusivement dans des centres de données certifiés au Québec et au Canada, assurant votre souveraineté numérique ainsi qu’une protection intégrale de vos serveurs locaux, machines virtuelles, postes critiques et environnements Microsoft 365.</p><ul class="detail-list"><li>Architecture 3-2-1-1-0 avec copie hors ligne et immuable (Air-Gap)</li><li>Hébergement souverain 100 % au Canada conforme à la Loi 25</li><li>Sauvegarde complète de Microsoft 365 (Exchange, SharePoint, OneDrive, Teams)</li><li>Détection proactive des anomalies et du chiffrement malveillant par IA</li></ul><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=sauvegardes"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Auditer vos sauvegardes</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div><div class="service-visual publishing-visual" role="img" aria-label="Aperçu illustratif du tableau de bord de protection immuable avec un indice d’intégrité des sauvegardes de 100 sur 100 et 100 % des charges critiques protégées au Canada."><span class="visual-caption">Tableau de bord de résilience · données illustratives</span><div class="launch-board"><div class="launch-heading"><img src="/assets/img/mark.svg" alt="" width="24" height="24" loading="lazy"><span>Coffre-fort immuable</span><span class="launch-status"><i></i>Verrouillage WORM actif</span></div><div class="launch-page"><div class="launch-page__copy"><span>PROTECTION 3-2-1-1-0</span><strong>Vos actifs critiques,<br>isolés et intacts.</strong><div class="launch-lines"><i></i><i></i></div><span class="launch-page__button">Journal d’intégrité <span>↗</span></span></div><div class="launch-sections"><span class="launch-sections__label">Charges protégées</span><div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM3 8h14M11 8v8"></path></svg><span>Serveurs &amp; VM</span><i>✓</i></div><div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 8h8M6 11h6"></path></svg><span>Bases SQL/ERP</span><i>✓</i></div><div class="launch-section"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM6 9h8v4H6z"></path></svg><span>Microsoft 365</span><i>✓</i></div><span class="launch-sections__saved"><i></i>Réplication Canada terminée</span></div></div><div class="launch-checks"><span><i>✓</i>Chiffrement AES-256</span><span><i>✓</i>Zéro erreur d’intégrité</span><span><i>✓</i>Anti-rançongiciel actif</span></div><div class="launch-publish"><span>Contrôle continu par notre centre opérationnel</span><b>Rapport de conformité <span aria-hidden="true">↗</span></b></div></div><div class="launch-metrics"><div class="metric-widget"><span class="widget-label">Intégrité des copies</span><div class="metric-widget__value"><strong>100<small>/100</small></strong><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="score-track" cx="22" cy="22" r="18"></circle><circle class="score-line" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="100 100"></circle></svg></div><p>Validation SureBackup réussie</p><div class="widget-bars" aria-hidden="true"><i style="--bar:64%;--delay:0s"></i><i style="--bar:82%;--delay:-0.4s"></i><i style="--bar:72%;--delay:-0.8s"></i><i style="--bar:88%;--delay:-1.2000000000000002s"></i><i style="--bar:84%;--delay:-1.6s"></i><i style="--bar:96%;--delay:-2s"></i></div></div><div class="metric-widget metric-widget--ai"><span class="widget-label">Souveraineté Canada</span><div class="metric-widget__value"><strong>100<small>%</small></strong></div><p>30 sur 30 dépôts hébergés au pays</p><div class="widget-engines" style="color:#0004f6"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6" cy="6.5" r="1"/><circle cx="6" cy="17.5" r="1"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div></div></div></div></div><div class="container proof-pair"><a href="/methode"><span class="proof-tag">Méthodologie MIP</span><h3>Découvrez notre cadre de gouvernance TI.</h3><p>Comment Stigma Technologies intègre la résilience, la cybersécurité et la conformité Loi 25.</p><span class="text-link">Consulter notre méthode <span aria-hidden="true">↗</span></span></a><a href="/etudes-de-cas"><span class="proof-tag">Résultats clients</span><h3>Explorez nos études de cas d’entreprise.</h3><p>Modernisation d’infrastructure, continuité opérationnelle et soutien 24/7 pour les PME et grandes entreprises.</p><span class="text-link">Voir les études de cas <span aria-hidden="true">↗</span></span></a></div></section><section class="astro-detail astro-detail--dark section" id="visibility" aria-labelledby="visibility-title"><div class="container detail-grid detail-grid--reverse"><div class="detail-copy"><span class="label">Tests mensuels &amp; Conformité</span><h2 data-no-roll id="visibility-title">Tests de restauration mensuels et RPO/RTO garantis.</h2><p>Une sauvegarde non testée n’est qu’une hypothèse. Chaque mois, nos ingénieurs exécutent des tests de restauration complets en environnement isolé (bac à sable) pour certifier l’absence de corruption, valider le démarrage de vos machines virtuelles et mesurer le temps réel de remise en service.</p><p>Nous définissons contractuellement votre point de reprise (RPO) et votre délai de rétablissement (RTO) selon la criticité de chaque système. Vous recevez des rapports d’audit détaillés répondant aux exigences des assureurs cyber et de la Loi 25.</p><ul class="detail-list"><li>Simulation mensuelle de démarrage et vérification applicative des serveurs</li><li>Objectifs RPO (perte maximale tolérée) dès 15 minutes pour les systèmes vitaux</li><li>Objectifs RTO (délai de reprise) mesurés et documentés par niveau de priorité</li><li>Preuves d’essais périodiques pour vos audits réglementaires et assurances cyber</li></ul><div class="astro-actions"><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=rpo-rto"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Définir vos cibles RPO/RTO</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><a class="quiet-link" href="/services/conformite-loi-25">Explorer la conformité Loi 25 <span aria-hidden="true">↗</span></a></div></div><div class="service-visual visibility-visual" role="img" aria-label="Rapport illustratif de tests de restauration mensuels : 100 pour cent des tests réussis sur 30 systèmes critiques vérifiés, respectant les cibles RPO et RTO établies."><span class="visual-caption">Rapport d’audit mensuel · données illustratives</span><div class="visibility-top"><div><span class="widget-label">Restaurations mensuelles validées</span><strong>100<small>%</small></strong><p>30 sur 30 systèmes critiques testés</p></div><svg class="visibility-ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="score-track" cx="50" cy="50" r="40"></circle><circle class="score-line" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="100 100"></circle><path d="m38 51 8 8 17-19" fill="none" stroke="currentColor" stroke-width="3"></path></svg></div><div class="engine-breakdown"><div class="engine-breakdown__heading"><span>Environnement</span><span>Tests RPO/RTO conformes</span></div><div class="engine-metric" style="--delay:0s"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg><span>Veeam B&amp;R</span><div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div><b>8<small> / 8</small></b></div><div class="engine-metric" style="--delay:-1.4s"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00e5ff" stroke-width="1.8" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg><span>Acronis Cyber</span><div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div><b>8<small> / 8</small></b></div><div class="engine-metric" style="--delay:-2.8s"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#9aa2ff" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg><span>Microsoft 365</span><div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div><b>7<small> / 7</small></b></div><div class="engine-metric" style="--delay:-4.199999999999999s"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#00e5ff" stroke-width="1.8" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><span>Cloud Canada</span><div class="engine-meter" aria-hidden="true"><i style="width:100%"></i></div><b>7<small> / 7</small></b></div></div><div class="visibility-process"><span><i></i>Isoler la copie</span><b aria-hidden="true">→</b><span><i></i>Tester le démarrage</span><b aria-hidden="true">→</b><span><i></i>Certifier le RTO</span></div><p class="visibility-footnote">Chaque test génère un certificat d’intégrité horodaté pour vos dossiers de conformité.</p></div></div></section><section class="astro-detail section" id="applications" aria-labelledby="applications-title"><div class="container detail-grid"><div class="detail-copy"><span class="label">Plan de reprise après sinistre (PRA/DRP)</span><h2 data-no-roll id="applications-title">Une reprise orchestrée lorsque chaque minute compte.</h2><p>En cas de sinistre majeur, d’incendie, de panne matérielle ou de cyberattaque paralysante, votre entreprise ne peut pas attendre des jours pour reconstruire ses serveurs. Notre service DRaaS (Disaster Recovery as a Service) permet de basculer vos charges critiques vers notre infrastructure infonuagique canadienne en quelques minutes.</p><p>Nous rédigeons, maintenons et exerçons votre plan de continuité des affaires (PCA) et votre plan de reprise (PRA/DRP) avec des procédures d’escalade claires, l’ordre précis de redémarrage des services et la reconfiguration sécurisée des accès VPN et réseau pour vos équipes.</p><ul class="detail-list"><li>Basculement infonuagique (Failover) rapide des serveurs virtuels et physiques</li><li>Cahier de reprise (Runbook) documenté avec rôles, séquences et dépendances</li><li>Isolation forensique et nettoyage anti-programme malveillant avant remise en production</li><li>Retour programmé vers l’infrastructure primaire (Failback) sans perte de données</li></ul><p class="detail-note">Nous cartographions vos flux d’affaires, vos dépendances applicatives et vos obligations de conformité avant de dimensionner l’architecture Veeam ou Acronis la mieux adaptée à votre tolérance au risque.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact?service=pra-drp"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Bâtir votre plan PRA/DRP</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div><div class="service-visual application-visual" role="img" aria-label="Interface illustrative d’orchestration de reprise après sinistre affichant l’exercice de basculement, la progression du rétablissement et la console de gouvernance."><span class="visual-caption">Console d’orchestration PRA/DRP · vue illustrative</span><div class="app-window"><div class="app-sidebar"><span class="app-brand" aria-hidden="true">↗</span><span class="active">Vue d’ensemble</span><span>Runbooks</span><span>RPO / RTO</span><span>Rapports</span></div><div class="app-content"><span class="app-greeting">CONTINUITÉ OPÉRATIONNELLE</span><strong>Prêt à basculer<br>sans perte critique.</strong><div class="session-card"><span>Exercice planifié</span><b>Simulation de reprise globale</b><div><span>Mensuel · 02 h 00</span><i>Bac à sable</i></div><span class="visual-button">Voir le rapport <span aria-hidden="true">↗</span></span></div><div class="progress-card"><span>Séquence de relève</span><div><i></i><i></i><i></i><i></i></div><small>Réseau, Active Directory, ERP et M365 synchronisés</small></div></div></div><div class="admin-slip"><span aria-hidden="true">✓</span><div><strong>Résilience certifiée 24/7</strong><span>Une gouvernance complète gérée par nos spécialistes à Montréal.</span></div></div></div></div></section><section class="astro-process section" aria-labelledby="process-title"><div class="container"><div class="section-heading"><span class="label">Une méthodologie éprouvée</span><h2 data-no-roll id="process-title">Notre démarche de mise en résilience.</h2><p>Vos obligations légales, vos applications métiers et votre tolérance à l’interruption guident notre architecture. Nous dimensionnons la protection exacte dont votre organisation a besoin.</p></div><ol class="process-grid"><li><span class="process-number">01</span><h3>Analyse d’impact (BIA)</h3><p>Cartographie de vos actifs critiques, évaluation des risques de rançongiciel et définition des cibles RPO et RTO par système.</p></li><li><span class="process-number">02</span><h3>Déploiement immuable</h3><p>Mise en place des sauvegardes locales et infonuagiques Veeam ou Acronis au Canada avec verrouillage WORM et chiffrement.</p></li><li><span class="process-number">03</span><h3>Tests mensuels &amp; surveillance</h3><p>Surveillance proactive 24/7 par notre SOC/NOC, simulations de restauration mensuelles et maintien continu du plan PRA/DRP.</p></li></ol></div></section><section class="astro-faq section" aria-labelledby="faq-title"><div class="container faq-grid"><div><span class="label">Questions fréquentes</span><h2 data-no-roll id="faq-title">Tout savoir sur les sauvegardes immuables et le PRA.</h2></div><div class="faq-items"><details><summary><h3>Qu’est-ce qu’une sauvegarde immuable et pourquoi est-elle essentielle contre les rançongiciels?</h3><span aria-hidden="true">+</span></summary><p>Une sauvegarde immuable utilise un verrouillage logique de type WORM (Write Once, Read Many) qui empêche toute modification, suppression ou chiffrement des fichiers pendant une période déterminée, même avec des privilèges d’administrateur compromis. Si un rançongiciel frappe votre réseau principal, vos copies de sauvegarde demeurent 100 % intactes et prêtes à être restaurées sans jamais payer de rançon.</p></details><details><summary><h3>Où nos données sauvegardées sont-elles hébergées?</h3><span aria-hidden="true">+</span></summary><p>Toutes vos sauvegardes hors site et vos environnements de relève sont hébergés exclusivement dans des centres de données souverains situés au Canada (Montréal et Toronto), certifiés SOC 2 Type II et ISO 27001. Cette résidence canadienne vous permet de respecter pleinement les exigences de gouvernance de la Loi 25 au Québec et des normes sectorielles canadiennes.</p></details><details><summary><h3>Quelle est la différence entre RPO et RTO, et comment les garantissez-vous?</h3><span aria-hidden="true">+</span></summary><p>Le RPO (Recovery Point Objective) désigne la quantité maximale de données qu’une entreprise peut tolérer de perdre (par exemple, 15 minutes ou 4 heures d’activité), tandis que le RTO (Recovery Time Objective) correspond au délai maximal pour remettre vos systèmes en marche après un incident. Nous les garantissons par une fréquence de réplication adaptée, une infrastructure de basculement préconfigurée et des tests de restauration mensuels chronométrés.</p></details><details><summary><h3>Est-il nécessaire de sauvegarder Microsoft 365 avec Veeam ou Acronis?</h3><span aria-hidden="true">+</span></summary><p>Oui. Microsoft applique un modèle de responsabilité partagée : Microsoft assure la disponibilité de son infrastructure infonuagique, mais la protection et la rétention à long terme de vos données (courriels Exchange, fichiers SharePoint, OneDrive et échanges Teams) relèvent de votre responsabilité. Une sauvegarde indépendante et immuable protège contre les suppressions accidentelles, les actes malveillants internes et les attaques par rançongiciel.</p></details><details><summary><h3>Comment se déroulent vos tests de restauration mensuels?</h3><span aria-hidden="true">+</span></summary><p>En plus des vérifications quotidiennes automatisées d’intégrité des blocs de données, nos spécialistes procèdent chaque mois au montage complet de vos serveurs et bases de données dans un réseau isolé (bac à sable). Nous validons l’amorçage du système d’exploitation, la cohérence des applications métiers et le temps réel requis, puis nous vous transmettons un rapport de conformité documenté.</p></details><details><summary><h3>Que se passe-t-il concrètement lors d’un sinistre majeur ou d’une cyberattaque?</h3><span aria-hidden="true">+</span></summary><p>Dès le déclenchement d’une alerte critique, notre équipe d’intervention active votre cahier de reprise (Runbook PRA/DRP). En coordination avec notre équipe de cybersécurité, nous isolons les systèmes touchés, démarrons vos serveurs propres à partir des copies immuables dans notre nuage de relève canadien, rétablissons les accès sécurisés pour vos employés et orchestrons le retour à la normale une fois votre environnement primaire assaini.</p></details></div></div></section><section class="astro-close section"><div class="container close-grid"><div><span class="label">Résilience opérationnelle</span><h2 data-no-roll>Évaluons ensemble votre<br>continuité des affaires.</h2><p>Faites auditer vos sauvegardes actuelles, vos délais RPO/RTO et votre plan de reprise après sinistre par nos architectes certifiés à Montréal.</p></div><div class="close-action"><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Demander un audit PRA</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><p>Sauvegardes immuables Veeam et Acronis, hébergement au Canada et tests mensuels.</p><a class="quiet-link" href="/contact">Préférez-vous planifier un appel direct? <span aria-hidden="true">↗</span></a></div></div></section></main>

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
            <li><a href="/services/subventions-scale-ai-essor">Modèle MIP (Managed Intelligence)</a></li>
            <li><a href="/ressources">Subventions Scale AI &amp; ESSOR</a></li>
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://stigmatech.ca/"},{"@type":"ListItem","position":2,"name":"Sauvegardes immuables & Continuité des affaires","item":"https://stigmatech.ca/services/sauvegardes-continuite"}]}`,
        }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/astro-agency.css" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
