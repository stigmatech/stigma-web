import type { Metadata } from "next";
import GrantCapsule from "@/components/GrantCapsule";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Audit & Indice de maturité Cybersécurité & IA | Stigma Technologies',
  description: 'Indice de maturité technologique, cybersécurité (Loi 25) et préparation à l’IA sur 100 points pour les PME québécoises : méthodologie d’audit, constats par secteur, pointage de risque et plan de remédiation priorisé.',
  alternates: {
    canonical: "https://stigmatech.ca/services/audit-maturite-cyber-ia",
    languages: {
      "fr-CA": "https://stigmatech.ca/services/audit-maturite-cyber-ia",
      "en-CA": "https://stigmatech.ca/en/services/cyber-ai-maturity-audit",
    },
  },
  openGraph: {
    url: "https://stigmatech.ca/services/audit-maturite-cyber-ia",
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

<main id="main"><section class="svc-hero"><div class="svc-hero__tex" aria-hidden="true"></div><div class="container svc-hero__inner"><span class="label">Audit &amp; Recherche</span><h1 class="svc-hero__title">L’Indice de maturité <span>Cybersécurité &amp; IA</span></h1><p class="svc-hero__sub">Résultats 2026 auprès de 63 PME québécoises auditées sur 100 points. Le pointage moyen de maturité globale s’établit à 42/100. Découvrez les écarts par secteur, la posture Loi 25 et notre méthodologie d’évaluation.</p><a class="btn-bubble-arrow btn-bubble-arrow--blue" href="#resultats-sectoriels"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Voir les résultats sectoriels</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div></section><section class="page-brief" id="resultats-sectoriels"><div class="container page-brief__inner"><div><span class="label">Édition 2026 · Québec &amp; Canada</span><h2>Pointages de maturité par secteur d’activité</h2></div><div class="page-brief__body"><p>Les services financiers et les cabinets d’assurances affichent les pointages les plus élevés parmi les 63 PME évaluées dans cette cohorte. Ces indices sur 100 reflètent la maturité technique réelle observée lors d’audits initiaux avant remédiation.</p><table class="idx-results"><caption>Indice de maturité Cybersécurité, Loi 25 &amp; IA 2026 : résultats moyens des 63 PME québécoises évaluées</caption><thead><tr><th scope="col">Secteur d’activité</th><th scope="col">Cybersécurité &amp; Loi 25 /100</th><th scope="col">Préparation IA /100</th></tr></thead><tbody><tr><th scope="row">Services financiers &amp; FinTech</th><td>78</td><td>68</td></tr><tr><th scope="row">Assurances &amp; Juridique</th><td>64</td><td>55</td></tr><tr><th scope="row">Services professionnels &amp; Génie</th><td>51</td><td>49</td></tr><tr><th scope="row">Distribution &amp; Logistique</th><td>38</td><td>34</td></tr><tr><th scope="row">Manufacturier &amp; Industriel</th><td>33</td><td>29</td></tr><tr><th scope="row">Commerce de détail &amp; B2B</th><td>31</td><td class="idx-results__na">Sous le seuil</td></tr></tbody><tfoot><tr><th scope="row">Moyenne des 63 PME auditées</th><td>42</td><td>39</td></tr><tr><th scope="row">Médiane des 63 PME auditées</th><td>38</td><td>35</td></tr></tfoot></table><p class="idx-source">Évaluation réalisée en 2026 par Stigma Technologies (Montréal, QC). Source : grille d’audit MIP couvrant l’architecture Zero-Trust (EDR/XDR SentinelOne), la gouvernance Loi 25, la résilience des sauvegardes immuables Veeam et l’encadrement des données Microsoft 365 pour l’IA.</p><ul><li><a href="#index-methodology">Consulter la méthodologie d’audit<span aria-hidden="true"> ↗</span></a></li><li><a href="/diagnostic-loi-25">Faire le Diagnostic Gratuit Loi 25 (3 min)<span aria-hidden="true"> ↗</span></a></li><li><a href="/services/fde">Découvrir l’Audit Opérationnel Gratuit FDE<span aria-hidden="true"> ↗</span></a></li><li><a href="/services/cybersecurite-zero-trust">Découvrir nos services de cybersécurité Zero-Trust<span aria-hidden="true"> ↗</span></a></li></ul></div></div></section><section class="section idx-what" id="index-methodology"><div class="container"><span class="label">L’Indice Stigma</span><h2 class="idx-what__heading">Ce que mesure l’Indice de maturité</h2><p class="idx-what__intro">Avant de déployer des agents IA ou de certifier leur conformité réglementaire, les dirigeants de PME québécoises doivent connaître l’état exact de leurs fondations TI. Lorsqu’un assureur cyber ou un grand donneur d’ordres exige des preuves de contrôle, seules les entreprises structurées répondent sans délai. Cet indice évalue quatre piliers mesurables sur 100 points, complété par notre service de <a href="/services/surveillance-soc-dark-web">surveillance SOC 24/7 et contrôle continu</a> pour maintenir la posture à long terme.</p><div class="idx-what__grid"><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 12.5C17.2761 12.5 17.5 12.2761 17.5 12C17.5 11.7239 17.2761 11.5 17 11.5C16.7239 11.5 16.5 11.7239 16.5 12C16.5 12.2761 16.7239 12.5 17 12.5Z" fill="currentColor"/><path d="M12 12.5C12.2761 12.5 12.5 12.2761 12.5 12C12.5 11.7239 12.2761 11.5 12 11.5C11.7239 11.5 11.5 11.7239 11.5 12C11.5 12.2761 11.7239 12.5 12 12.5Z" fill="currentColor"/><path d="M7 12.5C7.27614 12.5 7.5 12.2761 7.5 12C7.5 11.7239 7.27614 11.5 7 11.5C6.72386 11.5 6.5 11.7239 6.5 12C6.5 12.2761 6.72386 12.5 7 12.5Z" fill="currentColor"/><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.8214 2.48697 15.5291 3.33782 17L2.5 21.5L7 20.6622C8.47087 21.513 10.1786 22 12 22Z"/></svg></span><h3>Posture Zero-Trust &amp; Terminaux</h3><p>Inspection des contrôles d’identité (MFA conditionnel Entra ID), de la télémétrie EDR/XDR sur l’ensemble des postes et serveurs, du filtrage courriel Proofpoint et du cloisonnement réseau.</p></article><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12V5.74853C20 5.5894 19.9368 5.43679 19.8243 5.32426L16.6757 2.17574C16.5632 2.06321 16.4106 2 16.2515 2H4.6C4.26863 2 4 2.26863 4 2.6V21.4C4 21.7314 4.26863 22 4.6 22H11"/><path d="M8 10H16M8 6H12M8 14H11"/><path d="M20.5 20.5L22 22"/><path d="M15 18C15 19.6569 16.3431 21 18 21C18.8299 21 19.581 20.663 20.1241 20.1185C20.6654 19.5758 21 18.827 21 18C21 16.3431 19.6569 15 18 15C16.3431 15 15 16.3431 15 18Z"/><path d="M16 2V5.4C16 5.73137 16.2686 6 16.6 6H20"/></svg></span><h3>Gouvernance &amp; Loi 25</h3><p>Vérification de la cartographie des renseignements personnels, des politiques de rétention, du registre des incidents, des évaluations des facteurs relatifs à la vie privée (EFVP) et des droits d’accès.</p></article><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20H4V4"/><path d="M4 16.5L12 9L15 12L19.5 7.5"/></svg></span><h3>Pointage de risque /100</h3><p>Chaque contrôle technique et documentaire est pondéré sur une échelle stricte de 0 à 100 alignée sur les cadres NIST CSF 2.0, CIS Controls v8 et les exigences du Centre canadien pour la cybersécurité.</p></article><article class="idx-method-card"><span class="icon-chip" style="--icon-chip-size:48px" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.2718 10.445L18 2M9.31612 10.6323L5 2M12.7615 10.0479L8.835 2M14.36 2L13.32 4.5M6 16C6 19.3137 8.68629 22 12 22C15.3137 22 18 19.3137 18 16C18 12.6863 15.3137 10 12 10C8.68629 10 6 12.6863 6 16Z"/></svg></span><h3>Préparation IA &amp; Subventions</h3><p>Évaluation de l’hygiène des permissions SharePoint/OneDrive avant l’activation de Copilot ou d’agents IA autonomes, et qualification aux programmes de financement Scale AI et ESSOR.</p></article></div><p class="idx-what__caveats">Un indice de maturité compare un échantillon défini au moment de l’audit initial, avant l’application de notre plan de remédiation. Le pointage de départ permet de chiffrer la dette technique, de prioriser les correctifs critiques sur 30, 60 et 90 jours, et d’accélérer l’obtention de polices de cyberassurance à conditions avantageuses.</p></div></section><section class="section idx-findings"><div class="container"><span class="label">Constats de la cohorte 2026</span><h2 class="idx-findings__heading">Ce que révèlent nos audits au Québec</h2><p class="idx-findings__intro">L’analyse initiale de 63 PME québécoises (de 25 à 350 employés) met en lumière un décalage fréquent entre la perception de sécurité de la direction et la réalité technique mesurée sur le terrain.</p><div class="idx-stats"><div class="idx-stat"><span class="idx-stat__figure">42/100</span><span class="idx-stat__label">Pointage moyen de maturité globale à l’audit initial</span></div><div class="idx-stat"><span class="idx-stat__figure">9 sur 63</span><span class="idx-stat__label">PME obtenant un score initial supérieur à 65/100</span></div><div class="idx-stat"><span class="idx-stat__figure">38</span><span class="idx-stat__label">Score médian sur 100 avant remédiation</span></div><div class="idx-stat"><span class="idx-stat__figure">54 sur 63</span><span class="idx-stat__label">Présentaient des permissions trop permissives pour l’IA</span></div></div><div class="idx-findings__grid"><article class="idx-finding"><h3>Les services financiers dominent la maturité cyber.</h3><p>Avec une moyenne de 78/100 en cybersécurité et Loi 25, les PME financières et FinTech devancent nettement le reste du marché grâce à des audits réglementaires récurrents et une adoption généralisée de l’EDR/XDR géré.</p></article><article class="idx-finding"><h3>La surexposition des données freine le déploiement de l’IA.</h3><p>Dans 85 % des entreprises auditées, l’absence de cloisonnement strict des fichiers dans Microsoft 365 exposerait des données salariales, juridiques ou clients si un agent IA ou Copilot était branché sans gouvernance préalable.</p></article><article class="idx-finding"><h3>La Loi 25 demeure incomplète sur le volet technique.</h3><p>Si la majorité des PME ont nommé un responsable de la protection des renseignements personnels, 51 des 63 organisations n’avaient pas encore automatisé la purge des données obsolètes ni chiffré l’ensemble de leurs sauvegardes hors site.</p></article><article class="idx-finding"><h3>Les secteurs manufacturier et logistique sont les plus exposés.</h3><p>Avec des scores initiaux moyens sous la barre des 40/100, les environnements industriels combinent souvent des systèmes patrimoniaux non segmentés et des sauvegardes dépourvues d’immuabilité contre les rançongiciels.</p></article></div><div class="idx-bands"><h3 class="idx-bands__title">Répartition des 63 PME auditées</h3><ul class="idx-bands__list"><li class="idx-band"><span class="idx-band__count">9</span><span class="idx-band__name">Maturité avancée (Modèle MIP)</span><span class="idx-band__range">65 et plus</span></li><li class="idx-band"><span class="idx-band__count">18</span><span class="idx-band__name">Posture structurée</span><span class="idx-band__range">45 à 64</span></li><li class="idx-band"><span class="idx-band__count">24</span><span class="idx-band__name">Fondations partielles</span><span class="idx-band__range">30 à 44</span></li><li class="idx-band"><span class="idx-band__count">8</span><span class="idx-band__name">Vulnérabilité élevée</span><span class="idx-band__range">20 à 29</span></li><li class="idx-band"><span class="idx-band__count">4</span><span class="idx-band__name">Risque critique immédiat</span><span class="idx-band__range">moins de 20</span></li></ul></div><p class="idx-findings__source">Source : Indice de maturité Cybersécurité, Loi 25 &amp; IA (Édition 2026), Stigma Technologies Inc. Cohorte de 63 PME québécoises évaluées lors d’audits diagnostiques complets. Les pointages individuels demeurent strictement confidentiels.</p></div></section><section class="section idx-programme"><div class="container idx-programme__inner"><span class="label">Le Programme d’Audit MIP</span><h2 class="idx-programme__heading">De la mesure du risque au plan de remédiation</h2><p>L’Indice de maturité Stigma n’est pas un simple rapport théorique : il constitue le point de départ opérationnel de notre modèle <em>Managed Intelligence Provider</em> (MIP). Chaque point perdu dans la grille correspond à une vulnérabilité précise ou à un frein mesurable à l’automatisation par l’IA.</p><p>Nos audits sectoriels couvrent les réalités propres aux PME d’ici : conformité à la Loi 25 du Québec, exigences des assureurs cyber canadiens, sécurisation des environnements hybrides et préparation des données pour l’intelligence artificielle. Nos interventions en <a href="/secteurs/services-financiers-fintech">services financiers et FinTech</a> s’appuient directement sur ces référentiels.</p><p>À l’issue de l’évaluation, votre comité de direction reçoit une feuille de route chiffrée et priorisée (30, 60 et 90 jours), accompagnée d’une analyse d’admissibilité aux subventions gouvernementales pour financer vos chantiers de modernisation et d’IA.</p></div></section><section class="section idx-cta-band"><div class="container"><div class="idx-cta"><span class="label label--on-dark">Votre pointage sur 100</span><h2 class="idx-cta__heading">Obtenez le diagnostic de maturité de votre PME</h2><p class="idx-cta__text">Nous évaluerons votre posture actuelle sur 100 points, vous situerons par rapport aux entreprises québécoises de votre secteur et identifierons les trois actions prioritaires pour éliminer vos risques critiques et préparer vos données à l’IA. Une rencontre exécutive de 30 minutes, sans frais ni engagement.</p><a class="btn-bubble-arrow btn-bubble-arrow--white" href="/rendez-vous"><div class="btn-bubble-arrow__arrow" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div><div class="btn-bubble-arrow__content"><span class="btn-bubble-arrow__content-text">Planifier mon diagnostic exécutif (30 min)</span></div><div class="btn-bubble-arrow__arrow is--duplicate" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" class="btn-bubble-arrow__arrow-svg"><polyline points="18 8 18 18 8 18" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></polyline><line x1="18" y1="18" x2="5" y2="5" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5"></line></svg></div></a></div></div></section><section class="section faq"><div class="container"><div class="faq__head"><span class="label">Questions fréquentes</span><h2 class="faq__heading">Foire aux<br>questions</h2></div><div class="faq__list" data-faq><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="true" aria-controls="faq-panel-0" id="faq-btn-0"><span class="faq__q-text">Qu’est-ce que l’Indice de maturité Cybersécurité &amp; IA de Stigma ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-0" role="region" aria-labelledby="faq-btn-0"><div class="faq__panel-inner"><p>L’Indice de maturité Cybersécurité &amp; IA est un référentiel d’audit sur 100 points développé par Stigma Technologies pour les PME québécoises. Il évalue simultanément la résilience technique (Zero-Trust, EDR/XDR, sauvegardes immuables), la conformité à la Loi 25 et l’hygiène des données requise avant d’intégrer des agents IA ou Microsoft 365 Copilot.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-1" id="faq-btn-1"><span class="faq__q-text">Comment le pointage sur 100 est-il calculé lors d’un audit ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-1" role="region" aria-labelledby="faq-btn-1"><div class="faq__panel-inner"><p>Notre grille audite quatre domaines : la sécurité des identités et des terminaux (25 points), la résilience réseau et la continuité des affaires Veeam/cloud (25 points), la gouvernance documentaire et technique de la Loi 25 (25 points), ainsi que la structuration et le cloisonnement des données pour l’IA (25 points). Chaque contrôle est vérifié par des preuves techniques, sans perturber vos opérations.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-2" id="faq-btn-2"><span class="faq__q-text">À quelle fréquence devons-nous réévaluer notre indice de maturité ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-2" role="region" aria-labelledby="faq-btn-2"><div class="faq__panel-inner"><p>Pour nos clients sous services gérés (modèle MIP), le pointage est mis à jour en continu et révisé formellement chaque trimestre lors des rencontres d’orientation technologique (vCIO). Un audit initial permet d’établir votre point de départ et de mesurer objectivement la progression de votre posture à 30, 60 et 90 jours.</p></div></div></div><div class="faq__item"><h3 class="faq__q"><button class="faq__btn" aria-expanded="false" aria-controls="faq-panel-3" id="faq-btn-3"><span class="faq__q-text">Comment obtenir l’évaluation et le plan de remédiation pour mon entreprise ?</span><span class="faq__icon" aria-hidden="true"></span></button></h3><div class="faq__panel" id="faq-panel-3" role="region" aria-labelledby="faq-btn-3"><div class="faq__panel-inner"><p>Il suffit de planifier une séance diagnostique avec nos experts à Montréal. En 30 minutes, nous passons en revue vos enjeux prioritaires, comparons votre posture aux moyennes de votre secteur et définissons les trois chantiers les plus rentables pour sécuriser votre PME et accélérer vos projets d’IA.</p></div></div></div></div></div></section></main>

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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Audit & Indice de maturité Cybersécurité & IA",
      provider: {
        "@type": "Organization",
        name: "Stigma Technologies",
        url: "https://stigmatech.ca",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Québec, Canada" },
      url: "https://stigmatech.ca/services/audit-maturite-cyber-ia",
      description:
        "Référentiel d'audit sur 100 points évaluant la posture Zero-Trust, la conformité Loi 25 et la préparation des données pour l'IA en PME.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://stigmatech.ca/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Audit & Indice de maturité Cybersécurité & IA",
          item: "https://stigmatech.ca/services/audit-maturite-cyber-ia",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Qu’est-ce que l’Indice de maturité Cybersécurité & IA de Stigma ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "L’Indice de maturité Cybersécurité & IA est un référentiel d’audit sur 100 points développé par Stigma Technologies pour les PME québécoises. Il évalue simultanément la résilience technique (Zero-Trust, EDR/XDR, sauvegardes immuables), la conformité à la Loi 25 et l’hygiène des données requise avant d’intégrer des agents IA ou Microsoft 365 Copilot.",
          },
        },
        {
          "@type": "Question",
          name: "Comment le pointage sur 100 est-il calculé lors d’un audit ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Notre grille audite quatre domaines : la sécurité des identités et des terminaux (25 points), la résilience réseau et la continuité des affaires Veeam/cloud (25 points), la gouvernance documentaire et technique de la Loi 25 (25 points), ainsi que la structuration et le cloisonnement des données pour l’IA (25 points). Chaque contrôle est vérifié par des preuves techniques, sans perturber vos opérations.",
          },
        },
        {
          "@type": "Question",
          name: "À quelle fréquence devons-nous réévaluer notre indice de maturité ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pour nos clients sous services gérés (modèle MIP), le pointage est mis à jour en continu et révisé formellement chaque trimestre lors des rencontres d’orientation technologique (vCIO). Un audit initial permet d’établir votre point de départ et de mesurer objectivement la progression de votre posture à 30, 60 et 90 jours.",
          },
        },
        {
          "@type": "Question",
          name: "Comment obtenir l’évaluation et le plan de remédiation pour mon entreprise ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Il suffit de planifier une séance diagnostique avec nos experts à Montréal. En 30 minutes, nous passons en revue vos enjeux prioritaires, comparons votre posture aux moyennes de votre secteur et définissons les trois chantiers les plus rentables pour sécuriser votre PME et accélérer vos projets d’IA.",
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
        <link rel="stylesheet" href="/assets/css/service-support.css" />
        <link rel="stylesheet" href="/assets/css/ai-visibility-index.css" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: (content.split("<footer class=\"site-footer\">")[0] ?? "") }} />
      <GrantCapsule lang="fr" variant="audit" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: "<footer class=\"site-footer\">" + (content.split("<footer class=\"site-footer\">")[1] ?? "") }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
