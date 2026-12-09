import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Services informatiques gérés & Modèle MIP | Stigma Technologies',
  description: 'Services informatiques gérés selon le modèle MIP (Managed Intelligence Provider) à Montréal et au Québec. Maintenance prédictive 24/7 avec Stigma Sentinel, support intelligent Stigma Assist, gestion Microsoft 365, conformité Loi 25 et SLA garanti.',
  alternates: {
    canonical: "https://stigmatech.ca/services/informatique-geree",
  },
  openGraph: {
    url: "https://stigmatech.ca/services/informatique-geree",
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

<main id="main"><script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://stigmatech.ca/"},{"@type":"ListItem","position":2,"name":"Services informatiques gérés & Modèle MIP","item":"https://stigmatech.ca/services/informatique-geree"}]}</script><section class="svc-hero svc-hero--proof"><div class="svc-hero__tex" aria-hidden="true"></div><div class="container svc-hero__inner"><span class="label">Services TI Gérés &amp; Modèle MIP</span><h1 class="svc-hero__title">Services informatiques gérés <span>&amp; Modèle MIP</span></h1><p class="svc-hero__sub">Gestion proactive 24/7 de votre parc informatique, de vos serveurs et de votre environnement Microsoft 365. Grâce à notre suite propriétaire Stigma Sentinel et Stigma Assist, nous éliminons la dette technique, assurons votre conformité à la Loi 25 et garantissons la continuité de vos opérations par SLA.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Nous joindre</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><p class="svc-hero__proof">Stigma Technologies opère à titre de Managed Intelligence Provider (MIP) au Québec et au Canada. <a href="/methode">Découvrir notre approche MIP ↗</a></p></div></section><section class="section evo"><div class="container"><div class="evo__head"><span class="label">Avant et après</span><h2 class="evo__heading">Ce qui change avec le modèle MIP</h2></div><div class="evo__grid"><div class="evo__col"><div class="evo__colhead"><span class="evo__kicker">Le problème</span><span class="evo__coltitle">Fournisseur TI traditionnel (MSP)</span></div><div class="evo__cards"><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21.4V2.6C4 2.26863 4.26863 2 4.6 2H16.2515C16.4106 2 16.5632 2.06321 16.6757 2.17574L19.8243 5.32426C19.9368 5.43679 20 5.5894 20 5.74853V21.4C20 21.7314 19.7314 22 19.4 22H4.6C4.26863 22 4 21.7314 4 21.4Z"/><path d="M8 10L16 10"/><path d="M8 18L16 18"/><path d="M8 14L12 14"/><path d="M16 2V5.4C16 5.73137 16.2686 6 16.6 6H20"/></svg></span><h3>Les pannes récurrentes paralysent vos opérations</h3><p>Un serveur saturé ou un poste mal configuré ralentit vos équipes en pleine période critique. Sans télémétrie prédictive, les mêmes incidents reviennent mois après mois et grugent votre productivité sans jamais être résolus à la source.</p></article><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6L20 6"/><path d="M3.80002 5.79999L4.60002 6.59998L6.60001 4.59999"/><path d="M3.80002 11.8L4.60002 12.6L6.60001 10.6"/><path d="M3.80002 17.8L4.60002 18.6L6.60001 16.6"/><path d="M9 12L20 12"/><path d="M9 18L20 18"/></svg></span><h3>Chaque demande d’assistance attend dans une file</h3><p>Un nouvel employé attend ses accès Microsoft 365 ou un billet critique reste bloqué entre les niveaux de support. Vos opérations ralentissent pendant que votre fournisseur réagit uniquement aux urgences.</p></article><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.00001 21L8.00001 21C6.89544 21 6.00001 20.1057 6.00001 19.0011C6.00001 17.4501 6.00001 15.3443 6 14C6 13 4.5 12 4.5 12C4.5 12 6.00001 11 6.00001 10C6.00001 8.827 6.00001 6.62207 6.00001 4.99914C6.00001 3.89457 6.89544 3 8.00001 3L9.00001 3"/><path d="M15 21L16 21C17.1046 21 18 20.1057 18 19.0011C18 17.4501 18 15.3443 18 14C18 13 19.5 12 19.5 12C19.5 12 18 11 18 10C18 8.827 18 6.62207 18 4.99914C18 3.89457 17.1046 3 16 3L15 3"/></svg></span><h3>La dette technique et les angles morts de la Loi 25 s’accumulent</h3><p>Des correctifs reportés, des droits d’accès orphelins et des configurations disparates créent des failles de sécurité. Une simple mise à jour provoque des interruptions imprévues et expose vos renseignements personnels.</p></article></div></div><div class="evo__col"><div class="evo__colhead"><span class="evo__kicker">La solution</span><span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>L’approche MIP Stigma</span></span></div><div class="evo__cards evo__cards--dark"><div class="evo__scene" aria-hidden="true"></div><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg></span><h3>Stigma Sentinel neutralise les incidents avant l’impact</h3><p>Notre moteur de maintenance prédictive 24/7 surveille l’état de santé de vos serveurs, réseaux et postes en temps réel. Les anomalies sont corrigées automatiquement et la dette technique est éliminée de façon continue.</p></article><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 12.5C17.2761 12.5 17.5 12.2761 17.5 12C17.5 11.7239 17.2761 11.5 17 11.5C16.7239 11.5 16.5 11.7239 16.5 12C16.5 12.2761 16.7239 12.5 17 12.5Z" fill="currentColor"/><path d="M12 12.5C12.2761 12.5 12.5 12.2761 12.5 12C12.5 11.7239 12.2761 11.5 12 11.5C11.7239 11.5 11.5 11.7239 11.5 12C11.5 12.2761 11.7239 12.5 12 12.5Z" fill="currentColor"/><path d="M7 12.5C7.27614 12.5 7.5 12.2761 7.5 12C7.5 11.7239 7.27614 11.5 7 11.5C6.72386 11.5 6.5 11.7239 6.5 12C6.5 12.2761 6.72386 12.5 7 12.5Z" fill="currentColor"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.8214 2.48697 15.5291 3.33782 17L2.5 21.5L7 20.6622C8.47087 21.513 10.1786 22 12 22Z"/></svg></span><h3>Stigma Assist accélère le soutien à vos équipes</h3><p>Le diagnostic intelligent et l’automatisation résolvent les demandes courantes en quelques minutes. L’intégration des nouveaux employés, la gestion Microsoft 365 et l’assistance aux usagers suivent un SLA strict et mesurable.</p></article><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg></span><h3>Conformité Loi 25 et gouvernance intégrées dès le départ</h3><p>Journalisation des accès, chiffrement des terminaux, politiques de rétention et revues de sécurité sont maintenus en continu. Vous disposez en tout temps des preuves d’audit exigées par vos clients et les autorités.</p></article></div></div></div></div></section><section class="section foundation"><div class="container"><div class="foundation__head"><div><span class="label">Les piliers de notre gestion</span><h2 class="foundation__heading">Ce que le modèle MIP apporte à votre direction</h2></div></div><div class="foundation__grid"><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg></span><h3>Une infrastructure sans dette technique grâce à Stigma Sentinel</h3><p>Chaque poste, serveur et équipement réseau est standardisé, surveillé 24/7 et maintenu à jour automatiquement. Notre plateforme détecte la dégradation des performances et applique les correctifs sans interrompre vos opérations.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 20V4M17 4L20 7M17 4L14 7"/><path d="M7 4V20M7 20L10 17M7 20L4 17"/></svg></span><h3>Une gestion Microsoft 365 et infonuagique rigoureuse</h3><p>Consolidation des licences, durcissement des identités Entra ID, politiques d’accès conditionnel et sauvegardes automatisées. Vos environnements collaboratifs demeurent rapides, sécurisés et alignés sur la croissance de vos équipes.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg></span><h3>Une gouvernance documentée et un SLA garanti</h3><p>Chaque environnement est livré avec une cartographie complète des actifs, des procédures normalisées et des indicateurs de performance clairs. Vos temps de réponse et de résolution sont garantis contractuellement par SLA.</p></article></div></div></section><section class="section dp"><div class="container dp__head"><span class="label">Notre standard d’excellence</span><h2 class="dp__heading">Une architecture TI conçue pour durer et évoluer</h2><p class="dp__sub">Un environnement informatique d’entreprise doit demeurer fiable, sécuritaire et parfaitement documenté à mesure que vos équipes grandissent ou que vos opérations se transforment. C’est l’engagement fondamental de notre modèle MIP. Consultez nos <a href="/ressources">guides de gouvernance TI et conformité</a> pour évaluer la maturité de votre infrastructure actuelle.</p></div><div class="container dp__cards"><article class="dp__card"><h3>Le centième poste est aussi fiable que le premier</h3><p>Grâce au déploiement automatisé (Intune, Autopilot) et aux profils standardisés de Stigma Sentinel, chaque nouveau poste ou serveur respecte exactement les mêmes politiques de sécurité et de performance dès sa mise en service.</p></article><article class="dp__card"><h3>Une traçabilité limpide de chaque actif technologique</h3><p>Inventaire matériel et logiciel en temps réel, cycle de vie des garanties, gestion des correctifs et documentation structurée. Vous savez exactement ce qui compose votre parc informatique et comment chaque système est protégé.</p></article><article class="dp__card"><h3>Productivité fluide sans compromis sur la sécurité</h3><p>Vos collaborateurs accèdent à leurs applications Microsoft 365 et à leurs données d’affaires sans friction, tandis que les contrôles Zero-Trust et la surveillance Stigma Assist bloquent toute modification non autorisée.</p></article><article class="dp__card"><h3>Conformité Loi 25 prête pour les vérifications</h3><p>Registre des incidents, contrôle des accès aux renseignements personnels, chiffrement et rapports d’audit périodiques. Nous intégrons les exigences de la Loi 25 au cœur de la gestion quotidienne de vos systèmes.</p></article></div></section><section class="section dp dp--alt"><div class="container dp__head"><span class="label">Transparence opérationnelle</span><h2 class="dp__heading">Quand une infogérance standard ne suffit plus</h2><p class="dp__sub">Nous accompagnons les PME et grandes organisations québécoises avec franchise : certains défis exigent plus qu’une simple impartition de soutien technique. Identifier ces besoins dès le premier diagnostic évite des coûts imprévus.</p></div><div class="container dp__cards dp__cards--three"><article class="dp__card"><h3>Modernisation de progiciels métiers sur mesure</h3><p>Lorsqu’un système ERP ou une application propriétaire obsolète freine vos opérations, l’infogérance stabilise l’infrastructure sous-jacente pendant que nos spécialistes en IA et automatisation orchestrent la modernisation des flux.</p></article><article class="dp__card"><h3>Environnements hybrides multi-sites complexes</h3><p>Les infrastructures réparties entre plusieurs usines, bureaux et nuages privés exigent une architecture réseau SD-WAN et une segmentation rigoureuse que nous modélisons dès la phase d’audit initial.</p></article><article class="dp__card"><h3>Organisations en mode cogestion (Co-Managed IT)</h3><p>Si vous disposez déjà d’une équipe TI interne, nous adaptons notre modèle : vos spécialistes conservent la gouvernance stratégique tandis que Stigma Sentinel et Stigma Assist assurent la surveillance 24/7 et le soutien quotidien.</p></article></div></section><section class="section dp"><div class="container dp__head"><span class="label">Investissement</span><h2 class="dp__heading">Comment se structure un mandat de services gérés MIP</h2><p class="dp__sub">Un budget TI prévisible et défendable devant votre comité de direction repose sur trois composantes claires, sans frais cachés ni facturation horaire imprévisible.</p></div><div class="container dp__cards dp__cards--three"><article class="dp__card"><h3>Audit initial, stabilisation et élimination de la dette</h3><p>Cartographie complète du parc, mise à niveau de la sécurité, déploiement des agents Stigma Sentinel et remédiation des vulnérabilités critiques pour partir sur des bases saines.</p></article><article class="dp__card"><h3>Forfait mensuel prévisible par utilisateur et par serveur</h3><p>Inclut la surveillance prédictive 24/7, la gestion des correctifs, l’administration Microsoft 365, le soutien Stigma Assist, les sauvegardes gérées et le maintien de la conformité Loi 25.</p></article><article class="dp__card"><h3>Gouvernance vCIO, SLA garanti et revues trimestrielles</h3><p>Nos ententes définissent clairement les temps de réponse garantis, les indicateurs de disponibilité, la planification budgétaire pluriannuelle et l’optimisation continue de vos licences.</p></article></div><div class="container"><p class="dp__foot">Découvrez comment structurer votre feuille de route technologique dans notre page <a href="/methode">Notre méthode d’accompagnement MIP</a>.</p></div></section><section class="caseband"><div class="pixelated-scroll-transition" data-pixelated-scroll-transition data-columns="24" data-columns-tablet="18" data-columns-mobile="10" data-rows="8" data-mode="reveal" style="color:var(--bg)" aria-hidden="true"></div><div class="caseband__scene" aria-hidden="true"></div><div class="container caseband__inner"><div class="caseband__content"><span class="label label--on-dark">Étude de cas</span><span class="caseband__chip"><img src="/assets/img/mark.svg" alt="Stigma Technologies" width="20" height="20" loading="lazy"><span>Client PME · Infogérance MIP</span></span><h2 class="caseband__heading">Une infrastructure stabilisée et conforme pour soutenir une croissance rapide.</h2><p class="caseband__text">Grâce au déploiement de Stigma Sentinel et à la prise en charge complète du parc Microsoft 365 et des serveurs critiques, notre client a éliminé ses interruptions non planifiées tout en franchissant avec succès ses audits de sécurité et de conformité à la Loi 25.</p><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/etudes-de-cas"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Voir nos études de cas</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div><div class="caseband__media"><img src="/assets/img/covers/b2b-website-performance-scorecard-abstract.jpg" alt="Tableau de bord de supervision Stigma Sentinel et gestion TI pour entreprise à Montréal." width="1600" height="1067" loading="lazy" decoding="async"></div></div></section><section class="ctaband"><div class="ctaband__scene" aria-hidden="true"></div><div class="container ctaband__inner"><div class="ctaband__text"><span class="label label--on-dark">Passez à l’action</span><h2 class="ctaband__heading">Parlez aux ingénieurs qui géreront votre parc</h2><p class="ctaband__body">Le premier échange se fait directement avec nos architectes TI à Montréal, car les décisions qui garantissent la stabilité de vos systèmes sont structurelles : visibilité sur vos actifs, réduction de la dette technique et exigences de la Loi 25.</p></div><div class="ctaband__side"><ul class="ctaband__points"><li>Diagnostic précis de votre parc informatique, de vos serveurs et de Microsoft 365</li><li>Plan de conformité Loi 25, sécurité des terminaux et gouvernance des données</li><li>Engagements SLA, fonctionnement de Stigma Sentinel et transition sans coupure</li></ul><div class="ctaband__actions"><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Nous joindre</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><a class="ctaband__quiet" href="/methode">Découvrir notre processus d’intégration TI</a></div></div></div></section><section class="section faq"><div class="container"><div class="faq__head"><span class="label">Questions fréquentes</span><h2 class="faq__heading">Foire aux<br>questions</h2></div><div class="faq__list" data-faq><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">Qu’est-ce qui distingue le modèle MIP de Stigma Technologies d’un MSP traditionnel ?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>Un fournisseur MSP traditionnel agit souvent de manière réactive lorsqu’une panne survient. À titre de Managed Intelligence Provider (MIP), Stigma Technologies combine l’expertise de ses ingénieurs à Montréal avec ses plateformes propriétaires Stigma Sentinel (maintenance prédictive 24/7 et élimination continue de la dette technique) et Stigma Assist (soutien technique propulsé par l’IA). Nous prévenons les incidents avant qu’ils n’affectent vos équipes et alignons vos TI sur vos objectifs d’affaires.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">Comment fonctionnent Stigma Sentinel et Stigma Assist au quotidien ?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>Stigma Sentinel veille 24/7 sur vos postes, serveurs et équipements réseau pour automatiser les correctifs, détecter les anomalies de performance et corriger les dérives de configuration en arrière-plan. De son côté, Stigma Assist offre à vos employés un soutien technique intelligent et rapide pour résoudre les demandes courantes, gérer les accès Microsoft 365 et documenter chaque intervention selon nos engagements SLA.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">Comment se déroule la transition vers vos services informatiques gérés ?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>Notre processus d’intégration est conçu pour n’entraîner aucune interruption de vos opérations. Nous réalisons d’abord un audit complet de votre infrastructure, documentons vos actifs et vos accès, déployons les agents Stigma Sentinel en douceur et configurons vos politiques Microsoft 365 et de sauvegarde. Vos équipes sont accompagnées à chaque étape du transfert.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">Comment assurez-vous notre conformité à la Loi 25 du Québec ?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Nous intégrons la conformité à la Loi 25 directement dans la gestion quotidienne de votre parc : chiffrement systématique des postes et serveurs, gestion stricte des privilèges d’accès, authentification multifacteur (MFA), journalisation des événements de sécurité, sauvegardes immuables et rapports d’audit réguliers pour démontrer votre gouvernance.</p></div></div></div><div class="faq__item"><h2 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-4" id="faq-btn-4"><span class="faq__q-text">Quels sont vos engagements de niveau de service (SLA) et comment la tarification est-elle structurée ?</span><span class="faq__icon" aria-hidden="true"></span></button></h2><div class="faq__panel" id="faq-panel-4" role="region" aria-labelledby="faq-btn-4"><div class="faq__panel-inner"><p>Nos contrats incluent un SLA garanti avec des temps de prise en charge et de résolution définis selon la criticité de l’incident, appuyés par une surveillance 24/7. Notre tarification repose sur un forfait mensuel fixe et prévisible par utilisateur et par serveur, vous offrant une maîtrise complète de votre budget TI sans mauvaise surprise.</p></div></div></div></div></div></section></main>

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
        dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":"https://stigmatech.ca/"},{"@type":"ListItem","position":2,"name":"Services informatiques gérés & Modèle MIP","item":"https://stigmatech.ca/services/informatique-geree"}]}` }}
      />
        <link rel="stylesheet" href="/assets/css/service-support.css" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
