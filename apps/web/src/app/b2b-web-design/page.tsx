import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Architecture réseau, Pare-feu & Wi-Fi sécurisé | Stigma Technologies',
  description: 'Conception et gestion d’architectures réseau haute performance au Québec : pare-feu de nouvelle génération (NGFW), segmentation réseau IT/OT, VPN Zero-Trust et Wi-Fi d’entreprise haute densité.',
  alternates: {
    canonical: "https://stigmatech.ca/services/reseautique-securisee",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/reseautique-securisee",
      "en-CA": "https://stigmatech.ca/en/services/secure-networking",
    },
  },
  openGraph: {
    url: "https://stigmatech.ca/services/reseautique-securisee",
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

  <main id="main"><section class="svc-hero"><div class="svc-hero__tex" aria-hidden="true"></div><div class="container svc-hero__inner"><span class="label">Services</span><h1 class="svc-hero__title">Architecture réseau &amp; <span>Wi-Fi sécurisé</span></h1><p class="svc-hero__sub">Une entreprise moderne ne tolère ni la latence, ni les zones mortes, ni les mouvements latéraux en cas d’intrusion. Nous concevons et gérons des architectures réseau haute performance : pare-feu de nouvelle génération (NGFW), segmentation IT/OT, VPN Zero-Trust et Wi-Fi d’entreprise haute densité.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Nous joindre</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div></section><section class="section evo"><div class="container"><div class="evo__head"><span class="label">Résilience &amp; Sécurité</span><h2 class="evo__heading">Pourquoi les réseaux traditionnels exposent vos opérations</h2></div><div class="evo__grid"><div class="evo__col"><div class="evo__colhead"><span class="evo__kicker">Le problème</span><span class="evo__coltitle">Réseau traditionnel non segmenté</span></div><div class="evo__cards"><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3.6V20.4C21 20.7314 20.7314 21 20.4 21H3.6C3.26863 21 3 20.7314 3 20.4V3.6C3 3.26863 3.26863 3 3.6 3H20.4C20.7314 3 21 3.26863 21 3.6Z"/></svg></span><h3>Un réseau plat où tout communique</h3><p>Lorsque les postes de bureau, les équipements d’usine (OT), les imprimantes et le Wi-Fi invités partagent le même sous-réseau, un seul appareil compromis permet à un rançongiciel de paralyser toute l’entreprise.</p></article><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4V2M15 4V6M15 4H10.5M3 10V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V10H3Z"/><path d="M3 10V6C3 4.89543 3.89543 4 5 4H7"/><path d="M7 2V6"/><path d="M21 10V6C21 4.89543 20.1046 4 19 4H18.5"/></svg></span><h3>Équipements déployés puis oubliés</h3><p>Les commutateurs et pare-feu sont installés puis laissés sans mises à jour de micrologiciels pendant des années. Les règles temporaires s’accumulent et les vulnérabilités critiques demeurent ouvertes.</p></article><article class="evo-card evo-card--light"><span class="icon-chip icon-chip--muted" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6L18 6"/><path d="M6 10H18"/><path d="M13 14L18 14"/><path d="M13 18L18 18"/><path d="M2 21.4V2.6C2 2.26863 2.26863 2 2.6 2H21.4C21.7314 2 22 2.26863 22 2.6V21.4C22 21.7314 21.7314 22 21.4 22H2.6C2.26863 22 2 21.7314 2 21.4Z"/><path d="M6 18V14H9V18H6Z"/></svg></span><h3>Wi-Fi instable et VPN permissifs</h3><p>Des points d’accès grand public installés sans étude de couverture radio causent des coupures constantes, tandis que les anciens VPN donnent un accès complet au réseau local sans vérification de posture.</p></article></div></div><div class="evo__col"><div class="evo__colhead"><span class="evo__kicker">La solution</span><span class="evo__coltitle evo__coltitle--brand"><img src="/assets/img/mark.svg" alt="" class="evo__logo" width="57" height="57"><span>L’approche Stigma Technologies</span></span></div><div class="evo__cards evo__cards--dark"><div class="evo__scene" aria-hidden="true"></div><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg></span><h3>Micro-segmentation VLAN &amp; IT/OT</h3><p>Nous isolons hermétiquement vos serveurs critiques, vos postes corporatifs, vos automates industriels (OT), votre téléphonie IP et vos visiteurs dans des zones distinctes filtrées par politiques strictes.</p></article><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12H5C4.44772 12 4 11.5523 4 11V7.5C4 6.94772 4.44772 6.5 5 6.5H9C9.55228 6.5 10 6.94772 10 7.5V12ZM10 12C10 14.5 9 16 6 17.5"/><path d="M20 12H15C14.4477 12 14 11.5523 14 11V7.5C14 6.94772 14.4477 6.5 15 6.5H19C19.5523 6.5 20 6.94772 20 7.5V12ZM20 12C20 14.5 19 16 16 17.5"/></svg></span><h3>Pare-feu NGFW gérés et basculement</h3><p>Inspection approfondie des paquets (DPI), prévention d’intrusion (IPS), filtrage applicatif et basculement automatique SD-WAN sur lien secondaire (LTE/5G ou fibre redondante) sans coupure de session.</p></article><article class="evo-card evo-card--dark"><span class="icon-chip icon-chip--on-dark" style="--icon-chip-size:38px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 11.5L11.5 14.5L16.5 9.5"/><path d="M5 18L3.13036 4.91253C3.05646 4.39524 3.39389 3.91247 3.90398 3.79912L11.5661 2.09641C11.8519 2.03291 12.1481 2.03291 12.4339 2.09641L20.096 3.79912C20.6061 3.91247 20.9435 4.39524 20.8696 4.91252L19 18C18.9293 18.495 18.5 21.5 12 21.5C5.5 21.5 5.07071 18.495 5 18Z"/></svg></span><h3>Wi-Fi haute densité et accès Zero-Trust</h3><p>Études de site thermiques (heatmaps), authentification WPA3-Enterprise/RADIUS et accès distant ZTNA accordé uniquement par application selon l’identité et la conformité de l’appareil.</p></article></div></div></div></div></section><section class="section foundation"><div class="container"><div class="foundation__head"><div><span class="label">L’intervention</span><h2 class="foundation__heading">Ce que votre organisation retire d’une architecture gérée</h2></div></div><div class="foundation__grid"><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.21173 15.1113L2.52473 12.4243C2.29041 12.1899 2.29041 11.8101 2.52473 11.5757L5.21173 8.88873C5.44605 8.65442 5.82595 8.65442 6.06026 8.88873L8.74727 11.5757C8.98158 11.8101 8.98158 12.1899 8.74727 12.4243L6.06026 15.1113C5.82595 15.3456 5.44605 15.3456 5.21173 15.1113Z"/><path d="M11.5757 21.475L8.88874 18.788C8.65443 18.5537 8.65443 18.1738 8.88874 17.9395L11.5757 15.2525C11.8101 15.0182 12.19 15.0182 12.4243 15.2525L15.1113 17.9395C15.3456 18.1738 15.3456 18.5537 15.1113 18.788L12.4243 21.475C12.19 21.7094 11.8101 21.7094 11.5757 21.475Z"/><path d="M11.5757 8.7475L8.88874 6.06049C8.65443 5.82618 8.65443 5.44628 8.88874 5.21197L11.5757 2.52496C11.8101 2.29065 12.19 2.29065 12.4243 2.52496L15.1113 5.21197C15.3456 5.44628 15.3456 5.82618 15.1113 6.06049L12.4243 8.7475C12.19 8.98181 11.8101 8.98181 11.5757 8.7475Z"/><path d="M17.9396 15.1113L15.2526 12.4243C15.0183 12.1899 15.0183 11.8101 15.2526 11.5757L17.9396 8.88873C18.174 8.65442 18.5539 8.65442 18.7882 8.88873L21.4752 11.5757C21.7095 11.8101 21.7095 12.1899 21.4752 12.4243L18.7882 15.1113C18.5539 15.3456 18.174 15.3456 17.9396 15.1113Z"/></svg></span><h3>Une topologie standardisée et évolutive</h3><p>Architecture modulaire documentée (Fortinet, Cisco Meraki, Ubiquiti Enterprise) permettant d’ajouter une succursale, un entrepôt ou un nouveau VLAN de production sans refonte complète.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg></span><h3>Visibilité télémétrique et rapports exécutifs</h3><p>Disponibilité des liens WAN, tentatives d’intrusion bloquées, utilisation de la bande passante et conformité des micrologiciels consolidés chaque mois dans un rapport clair pour la direction.</p></article><article class="found-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 20V19C1 15.134 4.13401 12 8 12V12C11.866 12 15 15.134 15 19V20"/><path d="M13 14V14C13 11.2386 15.2386 9 18 9V9C20.7614 9 23 11.2386 23 14V14.5"/><path d="M8 12C10.2091 12 12 10.2091 12 8C12 5.79086 10.2091 4 8 4C5.79086 4 4 5.79086 4 8C4 10.2091 5.79086 12 8 12Z"/><path d="M18 9C19.6569 9 21 7.65685 21 6C21 4.34315 19.6569 3 18 3C16.3431 3 15 4.34315 15 6C15 7.65685 16.3431 9 18 9Z"/></svg></span><h3>Prêt pour les audits et cyberassureurs</h3><p>Journaux centralisés (Syslog/SIEM), accès administratifs protégés par MFA, sauvegarde automatisée des configurations et preuves de segmentation exigées par la Loi 25 et les assureurs.</p></article></div></div></section><section class="section dp"><div class="container dp__head"><span class="label">Les parties prenantes</span><h2 class="dp__heading">Un réseau conçu pour chaque réalité opérationnelle</h2><p class="dp__sub">Une infrastructure réseau d’entreprise doit répondre simultanément aux exigences de productivité des équipes, de continuité industrielle, de maîtrise budgétaire et de gouvernance de sécurité.</p></div><div class="container dp__cards"><article class="dp__card"><h3>La direction des opérations &amp; d’usine</h3><p>Exige zéro interruption sur les lignes de production, les lecteurs codes-barres en entrepôt et les appels Teams. Nous y répondons par des études de couverture Wi-Fi haute densité, la qualité de service (QoS) et la redondance WAN.</p></article><article class="dp__card"><h3>La direction financière (CFO)</h3><p>Veut éliminer les coûts cachés des pannes réseau et prévoir ses investissements. Nous y répondons par un modèle de réseau géré (NaaS/MSP) à coût mensuel prévisible incluant le matériel, les licences NGFW et la maintenance 24/7.</p></article><article class="dp__card"><h3>Sécurité, conformité &amp; cyberassurance</h3><p>Exige l’étanchéité entre les environnements et la traçabilité complète des flux. Nous fournissons les schémas de segmentation VLAN, les politiques Zero-Trust et la journalisation continue nécessaires aux audits Loi 25 et SOC 2.</p></article><article class="dp__card"><h3>Les équipes TI internes &amp; télétravailleurs</h3><p>Veulent un accès distant rapide sans friction et une console claire. Nous déployons des tunnels VPN Zero-Trust authentifiés via Entra ID (SSO/MFA) et assumons la surveillance NOC 24/7 ainsi que la gestion des correctifs.</p></article></div></section><section class="section dp dp--alt"><div class="container dp__head"><span class="label">Validation technique</span><h2 class="dp__heading">Des garanties mesurées plutôt que des promesses théoriques</h2></div><div class="container dp__cards"><article class="dp__card"><h3>« Notre réseau est protégé par un pare-feu »</h3><p>Posséder un boîtier pare-feu dont les licences UTM sont expirées ou dont les règles autorisent tout le trafic sortant (« Any/Any ») offre un faux sentiment de sécurité. Lors d’un audit ou d’un incident, cette posture s’effondre immédiatement.</p></article><article class="dp__card"><h3>Des métriques et tests vérifiables</h3><p>« Basculement SD-WAN validé en moins de 3 secondes, 100 % des ports de commutation inutilisés désactivés (802.1X) et balayage mensuel des vulnérabilités périmétriques » : chaque contrôle est documenté, testé et démontrable.</p></article></div><div class="container"><p class="dp__foot">Notre critère d’ingénierie : un auditeur externe ou un analyste SOC peut-il vérifier immédiatement l’étanchéité de la règle et la redondance du lien ? Sinon, l’architecture est corrigée.</p></div></section><section class="section dp"><div class="container dp__head"><span class="label">Architecture</span><h2 class="dp__heading">Conçue de façon modulaire pour évoluer avec votre croissance</h2></div><div class="container dp__cards dp__cards--three"><article class="dp__card"><h3>Un nouveau site connecté en quelques heures</h3><p>Grâce aux profils SD-WAN et au déploiement sans contact (Zero-Touch Provisioning), l’ouverture d’un nouveau bureau, d’une clinique ou d’un entrepôt hérite instantanément de vos politiques de sécurité.</p></article><article class="dp__card"><h3>Une politique appliquée partout</h3><p>Une nouvelle règle de filtrage DNS, une restriction applicative ou une mise à jour de certificat RADIUS se déploie de manière centralisée sur l’ensemble de vos pare-feu, commutateurs et bornes Wi-Fi.</p></article><article class="dp__card"><h3>Performante année après année</h3><p>Un réseau non géré se dégrade au fil des ajouts improvisés. Avec notre gestion proactive du cycle de vie, des micrologiciels et de la capacité, votre infrastructure demeure rapide et conforme sans dette technique.</p></article></div></section><section class="caseband"><div class="caseband__scene" aria-hidden="true"></div><div class="container caseband__inner"><div class="caseband__content"><span class="label label--on-dark">Étude de cas</span><span class="caseband__chip"><img src="/assets/img/mark.svg" alt="Stigma Technologies" width="20" height="20" loading="lazy"><span>Client Manufacturier · Réseau</span></span><h2 class="caseband__heading">Segmentation IT/OT et Wi-Fi haute densité sans interruption.</h2><p class="caseband__text">Refonte complète de l’architecture réseau multi-sites d’une entreprise québécoise : déploiement de pare-feu NGFW en haute disponibilité, séparation stricte des réseaux d’usine (OT) et corporatifs (IT), et couverture Wi-Fi 6E intégrale. Zéro arrêt non planifié en 18 mois et conformité validée par leur cyberassureur.</p><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/etudes-de-cas"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Voir nos études de cas</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div><div class="caseband__media"><img src="/assets/img/covers/5-trust-signals-every-b2b-homepage-needs.jpg" alt="Tableau de bord de supervision réseau et sécurité NGFW géré par Stigma Technologies." width="1600" height="1067" loading="lazy" decoding="async"></div></div></section><section class="ctaband"><div class="ctaband__scene" aria-hidden="true"></div><div class="container ctaband__inner"><div class="ctaband__text"><span class="label label--on-dark">Audit d’architecture réseau</span><h2 class="ctaband__heading">Identifiez les angles morts et goulots d’étranglement de votre réseau</h2><p class="ctaband__body">La plupart des réseaux d’entreprise ont grandi par ajouts successifs sans segmentation réelle. Planifiez un diagnostic avec nos architectes réseau à Montréal pour évaluer votre résilience et votre posture Zero-Trust.</p></div><div class="ctaband__side"><ul class="ctaband__points"><li>Cartographie de vos VLAN, règles de pare-feu NGFW et exposition périmétrique</li><li>Analyse de couverture Wi-Fi haute densité et redondance des liens WAN/SD-WAN</li><li>Plan de segmentation IT/OT et d’accès distant VPN Zero-Trust</li></ul><div class="ctaband__actions"><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/contact"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Nous joindre</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a><a class="ctaband__quiet" href="/services/cybersecurite-zero-trust">Découvrir notre cybersécurité adaptative Zero-Trust</a></div></div></div></section><section class="section faq"><div class="container"><div class="faq__head"><span class="label">Questions fréquentes</span><h2 class="faq__heading">Foire aux<br>questions</h2></div><div class="faq__list" data-faq><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">Pourquoi remplacer nos routeurs standards par des pare-feu de nouvelle génération (NGFW) ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>Un routeur classique ne vérifie que les adresses IP et les ports, laissant passer les menaces chiffrées. Un pare-feu NGFW géré inspecte le trafic en profondeur (couche 7), bloque les intrusions en temps réel (IPS), filtre les applications non autorisées, orchestre le basculement SD-WAN entre vos fournisseurs Internet et applique des politiques strictes entre vos sous-réseaux internes.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">En quoi consiste la segmentation réseau IT/OT pour une PME ou une usine ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>La segmentation IT/OT consiste à cloisonner vos réseaux de bureautique (postes de travail, infonuagique) et vos systèmes opérationnels ou industriels (automates programmables, machines CNC, capteurs IoT, caméras, téléphonie). Si un employé clique sur un courriel malveillant, l’attaque reste confinée et ne peut jamais atteindre vos équipements de production ni vos serveurs critiques.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">Quelle est la différence entre un VPN traditionnel et un accès VPN Zero-Trust (ZTNA) ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>Un VPN traditionnel place l’utilisateur distant directement sur le réseau local : si son poste est compromis, tout le réseau est exposé. Une architecture VPN Zero-Trust vérifie d’abord l’identité (MFA Entra ID) et la posture de sécurité de l’appareil (EDR actif, système à jour), puis n’accorde l’accès qu’aux seules applications autorisées pour ce rôle, sans jamais exposer le reste du réseau.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">Comment éliminez-vous les problèmes de Wi-Fi dans les bureaux et grands entrepôts ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Nous réalisons une étude de couverture radio (heatmap) qui tient compte des matériaux, de la hauteur des rayonnages, des interférences et de la densité d’appareils. Nous déployons ensuite des points d’accès d’entreprise Wi-Fi 6/6E gérés avec itinérance transparente (fast roaming), authentification sécurisée WPA3-Enterprise et séparation complète entre le réseau corporatif, les appareils mobiles d’entrepôt et le réseau invités.</p></div></div></div></div></div></section></main>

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
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Accueil\", \"item\": \"https://stigmatech.ca/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Architecture r\u00e9seau & Wi-Fi s\u00e9curis\u00e9\", \"item\": \"https://stigmatech.ca/services/reseautique-securisee\"}]}, {\"@type\": \"Service\", \"name\": \"Architecture r\u00e9seau, Pare-feu NGFW & Wi-Fi s\u00e9curis\u00e9\", \"serviceType\": \"Architecture r\u00e9seau g\u00e9r\u00e9e, segmentation TI/TO et Wi-Fi entreprise\", \"inLanguage\": \"fr-CA\", \"provider\": {\"@type\": \"Organization\", \"name\": \"Stigma Technologies\", \"url\": \"https://stigmatech.ca\"}, \"areaServed\": [{\"@type\": \"AdministrativeArea\", \"name\": \"Qu\u00e9bec\"}, {\"@type\": \"Country\", \"name\": \"Canada\"}], \"url\": \"https://stigmatech.ca/services/reseautique-securisee\", \"description\": \"Conception et gestion d\u2019architectures r\u00e9seau haute performance au Qu\u00e9bec : pare-feu NGFW, segmentation TI/TO, VPN Zero-Trust et Wi-Fi entreprise haute densit\u00e9.\"}, {\"@type\": \"FAQPage\", \"inLanguage\": \"fr-CA\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Pourquoi remplacer nos routeurs standards par des pare-feu de nouvelle g\u00e9n\u00e9ration (NGFW) ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Un routeur classique ne v\u00e9rifie que les adresses IP et les ports, laissant passer les menaces chiffr\u00e9es. Un pare-feu NGFW g\u00e9r\u00e9 inspecte le trafic en profondeur (couche 7), bloque les intrusions en temps r\u00e9el (IPS), filtre les applications non autoris\u00e9es, orchestre le basculement SD-WAN entre vos fournisseurs Internet et applique des politiques strictes entre vos sous-r\u00e9seaux internes.\"}}, {\"@type\": \"Question\", \"name\": \"En quoi consiste la segmentation r\u00e9seau IT/OT pour une PME ou une usine ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"La segmentation IT/OT consiste \u00e0 cloisonner vos r\u00e9seaux de bureautique (postes de travail, infonuagique) et vos syst\u00e8mes op\u00e9rationnels ou industriels (automates programmables, machines CNC, capteurs IoT, cam\u00e9ras, t\u00e9l\u00e9phonie). Si un employ\u00e9 clique sur un courriel malveillant, l\u2019attaque reste confin\u00e9e et ne peut jamais atteindre vos \u00e9quipements de production ni vos serveurs critiques.\"}}, {\"@type\": \"Question\", \"name\": \"Quelle est la diff\u00e9rence entre un VPN traditionnel et un acc\u00e8s VPN Zero-Trust (ZTNA) ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Un VPN traditionnel place l\u2019utilisateur distant directement sur le r\u00e9seau local : si son poste est compromis, tout le r\u00e9seau est expos\u00e9. Une architecture VPN Zero-Trust v\u00e9rifie d\u2019abord l\u2019identit\u00e9 (MFA Entra ID) et la posture de s\u00e9curit\u00e9 de l\u2019appareil (EDR actif, syst\u00e8me \u00e0 jour), puis n\u2019accorde l\u2019acc\u00e8s qu\u2019aux seules applications autoris\u00e9es pour ce r\u00f4le, sans jamais exposer le reste du r\u00e9seau.\"}}, {\"@type\": \"Question\", \"name\": \"Comment \u00e9liminez-vous les probl\u00e8mes de Wi-Fi dans les bureaux et grands entrep\u00f4ts ?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nous r\u00e9alisons une \u00e9tude de couverture radio (heatmap) qui tient compte des mat\u00e9riaux, de la hauteur des rayonnages, des interf\u00e9rences et de la densit\u00e9 d\u2019appareils. Nous d\u00e9ployons ensuite des points d\u2019acc\u00e8s d\u2019entreprise Wi-Fi 6/6E g\u00e9r\u00e9s avec itin\u00e9rance transparente (fast roaming), authentification s\u00e9curis\u00e9e WPA3-Enterprise et s\u00e9paration compl\u00e8te entre le r\u00e9seau corporatif, les appareils mobiles d\u2019entrep\u00f4t et le r\u00e9seau invit\u00e9s.\"}}]}]}" }}
      />
        <link rel="stylesheet" href="/assets/css/service-support.css" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: (content.split("<footer class=\"site-footer\">")[0] ?? "") }} />
      <GrantCapsule lang="fr" variant="cloud" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: "<footer class=\"site-footer\">" + (content.split("<footer class=\"site-footer\">")[1] ?? "") }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
