import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Services financiers, FinTech & Comptabilité | Stigma Technologies',
  description: 'Gestion TI proactive, conformité Loi 25 / BSIF, cybersécurité Zero-Trust et automatisation IA pour les institutions financières, fintechs et cabinets comptables au Québec.',
  openGraph: {
    title: 'Services financiers, FinTech & Comptabilité | Stigma Technologies',
    description: 'Gestion TI proactive, conformité Loi 25 / BSIF, cybersécurité Zero-Trust et automatisation IA pour les institutions financières, fintechs et cabinets comptables au Québec.',
    url: "https://stigmatech.ca/secteurs/services-financiers-fintech",
    locale: 'fr_CA',
    type: 'website',
  },
  alternates: {
    canonical: "https://stigmatech.ca/secteurs/services-financiers-fintech",
    languages: {
      "fr-CA": "https://stigmatech.ca/secteurs/services-financiers-fintech",
      "en-CA": "https://stigmatech.ca/en/industries/financial-services-fintech",
    },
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
                          <a class="nav__link" href="/services/subventions-scale-ai-essor"><span class="nav__link-title">Subventions Scale AI &amp; ESSOR</span><span class="nav__link-blurb">Financement gouvernemental jusqu’à 85% de vos projets technologiques et IA.</span></a>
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
    <section class="svc-hero svc-hero--proof">
      <div class="svc-hero__tex" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <span class="label">Secteurs d’activité</span>
        <h1 class="svc-hero__title">Services financiers, FinTech &amp; <span>Comptabilité</span></h1>
        <p class="svc-hero__sub">Dans le secteur financier québécois et canadien, la moindre brèche ou défaillance opérationnelle engendre des risques réglementaires et financiers majeurs. Stigma Technologies déploie une infrastructure infonuagique souveraine, une cybersécurité Zero-Trust proactive et des agents IA spécialisés pour auditer, automatiser et sécuriser vos opérations 24/7.</p>
        <a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact">
          <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Consulter un expert TI</span></div>
          <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
        </a>
        <p class="svc-hero__proof">Conformité réglementaire rigoureuse : Loi 25 (Québec), normes BSIF/OSFI, SOC 2 Type II et hébergement souverain au Canada. <a href="/etudes-de-cas">Voir nos réalisations ↗</a></p>
      </div>
    </section>

    <section class="section evo">
      <div class="container">
        <div class="evo__head">
          <span class="label">Défis &amp; Risques</span>
          <h2 class="evo__heading">Où les institutions financières et FinTechs s’exposent aux sanctions</h2>
        </div>
        <div class="evo__grid">
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">Le Problème</span>
              <span class="evo__coltitle">Fournisseur TI Traditionnel (MSP)</span>
            </div>
            <div class="evo__cards">
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg>
                </span>
                <h3>Audits de conformité Loi 25 et BSIF anxiogènes</h3>
                <p>Données dispersées, absence d’inventaire des actifs informationnels et aucun registre d’incidents conforme. En cas de contrôle de la CAI, l’entreprise risque des pénalités financières pouvant atteindre 25 M$ ou 4% du chiffre d'affaires.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.80002 5.79999L4.60002 6.59998L6.60001 4.59999"/><path d="M3.80002 11.8L4.60002 12.6L6.60001 10.6"/><path d="M3.80002 17.8L4.60002 18.6L6.60001 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg>
                </span>
                <h3>Sécurité périmétrique désuète face aux ransomwares</h3>
                <p>Un simple antivirus sur les postes de travail est incapable de détecter les attaques d'ingénierie sociale sophistiquées, la compromission de courriels professionnels (BEC) et les exfiltrations de données bancaires.</p>
              </article>
              <article class="evo-card evo-card--light">
                <span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2M15 4V6M15 4H10.5M3 10V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V10H3Z"/><path d="M3 10V6C3 4.89543 3.89543 4 5 4H7"/><path d="M7 2V6"/><path d="M21 10V6C21 4.89543 20.1046 4 19 4H18.5"/></svg>
                </span>
                <h3>Dette technique et processus manuels chronophages</h3>
                <p>Vos professionnels perdent des dizaines d’heures par semaine en rapprochement bancaire et saisie manuelle dans des logiciels obsolètes, sans pouvoir intégrer l’intelligence artificielle en toute sécurité.</p>
              </article>
            </div>
          </div>
          <div class="evo__col">
            <div class="evo__colhead">
              <span class="evo__kicker">La Solution</span>
              <span class="evo__coltitle evo__coltitle--brand">
                <img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57">
                <span>L’Approche Stigma MIP</span>
              </span>
            </div>
            <div class="evo__cards evo__cards--dark">
              <div class="evo__scene" aria-hidden="true"></div>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
                </span>
                <h3>Gouvernance Loi 25 &amp; BSIF automatisée</h3>
                <p>Évaluation des facteurs relatifs à la vie privée (ÉFVP), registre d’incidents en temps réel, chiffrement de bout en bout et hébergement souverain au Canada pour une conformité vérifiable à tout instant.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.2718 10.445L18 2M9.31612 10.6323L5 2M12.7615 10.0479L8.835 2M14.36 2L13.32 4.5M6 16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16C18 12.6863 15.3137 10 12 10C8.68629 10 6 12.6863 6 16Z"/></svg>
                </span>
                <h3>Défense Zero-Trust, EDR/XDR &amp; SOC 24/7</h3>
                <p>SentinelOne et Bitdefender GravityZone sur chaque terminal, passerelle de messagerie Proofpoint avec isolation des liens et authentification forte MFA pour bloquer toute tentative d'intrusion.</p>
              </article>
              <article class="evo-card evo-card--dark">
                <span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
                </span>
                <h3>Agents IA privés &amp; Subventions Scale AI / ESSOR</h3>
                <p>Automatisation intelligente de vos flux d’affaires (rapprochements, revue documentaire, génération de rapports) financée jusqu'à 85% par les programmes gouvernementaux québécois et fédéraux.</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section foundation">
      <div class="container">
        <div class="foundation__head">
          <div>
            <span class="label">Expertise Sectorielle</span>
            <h2 class="foundation__heading">Quatre piliers technologiques pour les services financiers</h2>
          </div>
        </div>
        <div class="foundation__grid">
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/></svg>
            </span>
            <h3>Souveraineté des données au Canada</h3>
            <p>Hébergement exclusif sur Microsoft Azure Canada Central (Toronto) et Canada East (Québec). Vos données financières et identités clients restent protégées contre les juridictions étrangères.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg>
            </span>
            <h3>Sauvegardes immuables &amp; Continuité Veeam</h3>
            <p>Sauvegardes chiffrées déconnectées (air-gapped) et plans de reprise d'activité garantissant une restauration complète en moins de 15 minutes en cas de cyberattaque ou de sinistre.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 10V3L5 14H11V21L19 10H13Z"/></svg>
            </span>
            <h3>Stigma Sentinel : Maintenance prédictive</h3>
            <p>Notre IA propriétaire surveille la santé de votre parc informatique 24/7, élimine la dette technique et résout plus de 80% des anomalies avant qu’elles n’interrompent votre équipe.</p>
          </article>
          <article class="found-card">
            <span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18.5 15L5.5 15"/><path d="M16 4L8 4"/><path d="M9 4.5L9 10.2602C9 10.7376 8.82922 11.1992 8.51851 11.5617L3.48149 17.4383C3.17078 17.8008 3 18.2624 3 18.7398V19C3 20.1046 3.89543 21 5 21L19 21C20.1046 21 21 20.1046 21 19V18.7398C21 18.2624 20.8292 17.8008 20.5185 17.4383L15.4815 11.5617C15.1708 11.1992 15 10.7376 15 10.2602L15 4.5"/><path d="M12 9.01L12.01 8.99889"/><path d="M11 2.01L11.01 1.99889"/></svg>
            </span>
            <h3>Optimisation des subventions gouvernementales</h3>
            <p>Accompagnement de A à Z pour financer jusqu’à 85% de vos projets de transformation numérique via Scale AI, le programme ESSOR d'Investissement Québec et le PCAN.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section dp">
      <div class="container dp__head">
        <span class="label">Réglementation &amp; Confiance</span>
        <h2 class="dp__heading">La conformité réglementaire comme vecteur de crédibilité institutionnelle</h2>
        <p class="dp__sub">Dans les services financiers, la cybersécurité n'est pas un simple poste de dépense technique : c'est le fondement de la confiance de vos clients, régulateurs et investisseurs institutionnels.</p>
      </div>
      <div class="container dp__cards">
        <article class="dp__card">
          <h3>Chiffrement de bout en bout &amp; MFA biométrique</h3>
          <p>Gestion stricte des identités avec Microsoft Entra ID, accès conditionnels basés sur le risque et chiffrement matériel BitLocker/FileVault sur l'ensemble des postes de travail.</p>
        </article>
        <article class="dp__card">
          <h3>Registre d'incidents et signalement Loi 25</h3>
          <p>Processus automatisé de journalisation et de notification immédiate à la Commission d'accès à l'information du Québec (CAI) en cas de brèche suspectée.</p>
        </article>
        <article class="dp__card">
          <h3>Surveillance Dark Web &amp; Détection de fuites</h3>
          <p>Surveillance continue des identifiants et données compromises sur les réseaux clandestins, neutralisant les risques de vol de compte avant toute tentative d'extorsion.</p>
        </article>
        <article class="dp__card">
          <h3>Disponibilité garantie 99,99%</h3>
          <p>Infrastructures réseau redondantes, pare-feu managés haute performance et connectivité sécurisée pour vos bureaux et télétravailleurs.</p>
        </article>
      </div>
    </section>

    <section class="section ans">
      <div class="container dp__head">
        <span class="label">Performance &amp; Chiffres Clés</span>
        <h2 class="dp__heading">Des résultats mesurables au service de votre croissance</h2>
        <p class="dp__sub">Nos clients du secteur financier constatent une réduction immédiate de leurs incidents et une productivité accrue grâce à l'automatisation intelligente.</p>
      </div>
      <div class="container ans__stats">
        <article class="ans__stat">
          <span class="ans__num">99,99%</span>
          <span class="ans__what">disponibilité opérationnelle garantie</span>
          <span class="ans__src">Infrastructures cloud et réseaux supervisés 24/7</span>
        </article>
        <article class="ans__stat">
          <span class="ans__num">&lt; 15 min</span>
          <span class="ans__what">temps de reprise après sinistre (RTO)</span>
          <span class="ans__src">Sauvegardes immuables et tests semestriels</span>
        </article>
        <article class="ans__stat">
          <span class="ans__num">Jusqu'à 85%</span>
          <span class="ans__what">de subventions non remboursables</span>
          <span class="ans__src">Programmes Scale AI, ESSOR et PCAN</span>
        </article>
        <article class="ans__stat">
          <span class="ans__num">100%</span>
          <span class="ans__what">souveraineté des données au Canada</span>
          <span class="ans__src">Centres de données Azure à Montréal et Québec</span>
        </article>
      </div>
      <div class="container">
        <div class="ans__panel">
          <div class="ans__engines">
            <span class="label label--on-dark">Stigma Agentic Stack</span>
            <h3 class="ans__panel-heading">Automatisation des processus financiers complexes</h3>
            <ul class="ans__marks" aria-label="Outils intégrés">
              <li>Microsoft Azure Canada</li>
              <li>SentinelOne XDR</li>
              <li>Proofpoint</li>
              <li>Veeam Backup</li>
            </ul>
            <p>Nos agents IA dédiés extraient, vérifient et réconcilient les données de vos états financiers, factures et rapports réglementaires avec une précision auditable.</p>
          </div>
          <div class="ans__how">
            <div class="ans__how-item">
              <h4>Zéro fuite vers les modèles publics</h4>
              <p>Toutes nos intégrations d'intelligence artificielle s'exécutent dans des environnements privés et isolés, sans que vos données confidentielles ne soient jamais utilisées pour l'entraînement de modèles tiers.</p>
            </div>
            <div class="ans__how-item">
              <h4>Assistance technique réactive pour vos équipes</h4>
              <p>Vos courtiers, gestionnaires de portefeuille et comptables bénéficient d’une ligne de soutien direct et réactif avec nos spécialistes basés à Montréal.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="caseband">
      <div class="caseband__scene" aria-hidden="true"></div>
      <div class="container caseband__inner">
        <div class="caseband__content">
          <span class="label label--on-dark">Étude de Cas</span>
          <h2 class="caseband__heading">Modernisation infonuagique et conformité Loi 25 pour un cabinet montréalais.</h2>
          <p class="caseband__text">Migration complète de serveurs locaux vieillissants vers Microsoft 365 et Azure Canada Central, déploiement d’une protection EDR/XDR SentinelOne et automatisation de 45 heures par mois de réconciliation comptable via des agents IA subventionnés par Scale AI.</p>
          <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/etudes-de-cas">
            <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Consulter les études de cas</span></div>
            <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
          </a>
        </div>
        <div class="caseband__media">
          <img src="/assets/img/covers/case-loi25-finance-qc.jpg" alt="Poste de travail moderne affichant le tableau de bord Stigma Sentinel." width="1600" height="1067" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section class="ctaband">
      <div class="ctaband__scene" aria-hidden="true"></div>
      <div class="container ctaband__inner">
        <div class="ctaband__text">
          <span class="label label--on-dark">Consultation Stratégique</span>
          <h2 class="ctaband__heading">Évaluez la maturité technologique et réglementaire de votre cabinet</h2>
          <p class="ctaband__body">Réservez un échange de 30 minutes avec nos experts TI &amp; IA à Montréal pour auditer votre conformité Loi 25, votre posture de sécurité et identifier les subventions applicables.</p>
        </div>
        <div class="ctaband__side">
          <ul class="ctaband__points">
            <li>Diagnostic rapide de vos écarts de conformité Loi 25 et BSIF</li>
            <li>Audit des risques de rançongiciel et de vulnérabilités sur vos postes</li>
            <li>Calcul précis du financement disponible via Scale AI et ESSOR</li>
          </ul>
          <div class="ctaband__actions">
            <a class="btn-bubble-arrow btn-bubble-arrow--white" href="/rendez-vous">
              <div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
              <div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Planifier un échange de 30 min</span></div>
              <div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div>
            </a>
            <a class="ctaband__quiet" href="/services/conformite-loi-25">En savoir plus sur notre audit Loi 25</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section faq">
      <div class="container">
        <div class="faq__head">
          <span class="label">Questions fréquentes</span>
          <h2 class="faq__heading">Foire aux questions<br>Services Financiers &amp; FinTech</h2>
        </div>
        <div class="faq__list" data-faq>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0">
                <span class="faq__q-text">Comment Stigma Technologies assure-t-elle la conformité à la Loi 25 du Québec ?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0">
              <div class="faq__panel-inner">
                <p>Nous appliquons un cadre complet : inventaire rigoureux des renseignements personnels détenus, évaluation des facteurs relatifs à la vie privée (ÉFVP), registre d'incidents de sécurité automatisé, politiques de conservation et de destruction sécurisée des données, et accompagnement du Responsable de la protection des renseignements personnels (RPRP).</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1">
                <span class="faq__q-text">Nos données financières restent-elles strictement hébergées au Canada ?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1">
              <div class="faq__panel-inner">
                <p>Absolument. Nous configurons vos environnements infonuagiques exclusivement dans les centres de données canadiens (Azure Canada Central à Toronto et Azure Canada East à Québec). Vos données ne traversent aucune frontière et sont protégées contre les lois extraterritoriales étrangères.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2">
                <span class="faq__q-text">Quelles subventions sont applicables pour nos projets technologiques ?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2">
              <div class="faq__panel-inner">
                <p>Les institutions financières, cabinets comptables et fintechs québécoises peuvent accéder au programme Scale AI (financement jusqu'à 50% des coûts admissibles), au programme ESSOR d'Investissement Québec (volet numérisation et productivité), ainsi qu'aux crédits d'impôt provinciaux pour l'intégration de technologies avancées.</p>
              </div>
            </div>
          </div>
          <div class="faq__item">
            <h3 class="faq__q">
              <button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3">
                <span class="faq__q-text">Quelle est votre vitesse d'intervention en cas d'urgence ou d'incident ?</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3">
              <div class="faq__panel-inner">
                <p>Grâce à notre plateforme Stigma Sentinel et notre équipe d'analystes TI basée à Montréal, nos alertes critiques sont prises en charge en moins de 15 minutes. De plus, 80% des anomalies système sont détectées et résolues avant même d'impacter le travail de vos collaborateurs.</p>
              </div>
            </div>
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

export default function Page() {
  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://stigmatech.ca/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Services financiers & FinTech\", \"item\": \"https://stigmatech.ca/secteurs/services-financiers-fintech\"}]}, {\"@type\": \"Service\", \"name\": \"Services financiers & FinTech\", \"serviceType\": \"Services TI g\u00e9r\u00e9s, cybers\u00e9curit\u00e9 Zero-Trust et conformit\u00e9 Loi 25 pour le secteur financier\", \"inLanguage\": \"fr-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Qu\u00e9bec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/secteurs/services-financiers-fintech\", \"description\": \"Infrastructure TI, cybers\u00e9curit\u00e9 Zero-Trust et conformit\u00e9 Loi 25 / AMF pour cabinets financiers et FinTech au Qu\u00e9bec.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"fr-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Comment Stigma Technologies assure-t-elle la conformit\u00e9 \u00e0 la Loi 25 du Qu\u00e9bec ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nous appliquons un cadre complet : inventaire rigoureux des renseignements personnels d\u00e9tenus, \u00e9valuation des facteurs relatifs \u00e0 la vie priv\u00e9e (\u00c9FVP), registre d'incidents de s\u00e9curit\u00e9 automatis\u00e9, politiques de conservation et de destruction s\u00e9curis\u00e9e des donn\u00e9es, et accompagnement du Responsable de la protection des renseignements personnels (RPRP).\"}}, {\"@type\": \"Question\", \"name\": \"Nos donn\u00e9es financi\u00e8res restent-elles strictement h\u00e9berg\u00e9es au Canada ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Absolument. Nous configurons vos environnements infonuagiques exclusivement dans les centres de donn\u00e9es canadiens (Azure Canada Central \u00e0 Toronto et Azure Canada East \u00e0 Qu\u00e9bec). Vos donn\u00e9es ne traversent aucune fronti\u00e8re et sont prot\u00e9g\u00e9es contre les lois extraterritoriales \u00e9trang\u00e8res.\"}}, {\"@type\": \"Question\", \"name\": \"Quelles subventions sont applicables pour nos projets technologiques ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Les institutions financi\u00e8res, cabinets comptables et fintechs qu\u00e9b\u00e9coises peuvent acc\u00e9der au programme Scale AI (financement jusqu'\u00e0 50% des co\u00fbts admissibles), au programme ESSOR d'Investissement Qu\u00e9bec (volet num\u00e9risation et productivit\u00e9), ainsi qu'aux cr\u00e9dits d'imp\u00f4t provinciaux pour l'int\u00e9gration de technologies avanc\u00e9es.\"}}, {\"@type\": \"Question\", \"name\": \"Quelle est votre vitesse d'intervention en cas d'urgence ou d'incident ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Gr\u00e2ce \u00e0 notre plateforme Stigma Sentinel et notre \u00e9quipe d'analystes TI bas\u00e9e \u00e0 Montr\u00e9al, nos alertes critiques sont prises en charge en moins de 15 minutes. De plus, 80% des anomalies syst\u00e8me sont d\u00e9tect\u00e9es et r\u00e9solues avant m\u00eame d'impacter le travail de vos collaborateurs.\"}}]}]}" }}
      />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/industry-fintech-ai.css" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
