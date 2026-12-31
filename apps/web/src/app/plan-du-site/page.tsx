import type { Metadata } from "next";
import Script from "next/script";
import { getAllBlogPosts } from "@/sanity/lib/fetchPosts";
import { getAllCaseStudies } from "@/sanity/lib/fetchCaseStudies";

export const metadata: Metadata = {
  title: "Plan du site | Stigma Technologies",
  description:
    "Index complet des pages du site officiel de Stigma Technologies : services informatiques gérés, cybersécurité Loi 25, agents IA, études de cas, blogue et ressources.",
  openGraph: {
    title: "Plan du site | Stigma Technologies",
    description:
      "Index complet des pages du site officiel de Stigma Technologies : services informatiques gérés, cybersécurité Loi 25, agents IA, études de cas, blogue et ressources.",
    url: "https://stigmatech.ca/plan-du-site",
    locale: "fr_CA",
    type: "website",
  },
  alternates: {
    canonical: "https://stigmatech.ca/plan-du-site",
    languages: {
      "fr-CA": "https://stigmatech.ca/plan-du-site",
      "en-CA": "https://stigmatech.ca/en/sitemap",
    },
  },
};

const CORE_PAGES = [
  { href: "/", label: "Accueil — Stigma Technologies (Modèle MIP)" },
  { href: "/a-propos", label: "À propos de Stigma Technologies" },
  { href: "/methode", label: "Notre méthode d’intervention" },
  { href: "/contact", label: "Nous joindre (Demande de soumission)" },
  {
    href: "/rendez-vous",
    label: "Planifier une consultation stratégique de 30 min",
  },
  { href: "/confidentialite", label: "Politique de confidentialité (Loi 25)" },
  { href: "/temoins", label: "Politique de témoins (cookies)" },
];

const SERVICE_PAGES = [
  {
    href: "/services/informatique-geree",
    label: "Services informatiques gérés & Modèle MIP",
  },
  {
    href: "/services/soutien-ti-24-7",
    label: "Soutien TI & Helpdesk illimité 24/7",
  },
  {
    href: "/services/migration-cloud-microsoft-365",
    label: "Migration Cloud & Microsoft 365 Azure Canada",
  },
  {
    href: "/services/sauvegardes-continuite",
    label: "Sauvegardes immuables & Continuité d’affaires Veeam",
  },
  {
    href: "/services/reseautique-securisee",
    label: "Architecture réseau, Pare-feu NGFW & Wi-Fi sécurisé",
  },
  {
    href: "/services/cybersecurite-zero-trust",
    label: "Cybersécurité adaptative Zero-Trust & EDR/XDR",
  },
  {
    href: "/services/human-risk-management",
    label: "Human Risk Management (HRM) & Simulations d’hameçonnage",
  },
  {
    href: "/services/conformite-loi-25",
    label: "Conformité Loi 25 au Québec & Gouvernance",
  },
  {
    href: "/services/securite-courriel-proofpoint",
    label: "Sécurité du courriel Proofpoint & Anti-hameçonnage",
  },
  {
    href: "/services/surveillance-soc-dark-web",
    label: "Surveillance Dark Web & SOC 24/7",
  },
  {
    href: "/services/audit-maturite-cyber-ia",
    label: "Audit & Indice de maturité Cybersécurité & IA",
  },
  {
    href: "/services/fde",
    label: "Ingénierie IA embarquée (FDE) & Audit opérationnel gratuit",
  },
  {
    href: "/services/agents-ia",
    label: "Déploiement d’agents IA autonomes & Automatisation",
  },
  {
    href: "/services/subventions-scale-ai-essor",
    label: "Subventions Scale AI, ESSOR & Gouvernance MIP",
  },
];

const INDUSTRY_PAGES = [
  {
    href: "/secteurs/services-financiers-fintech",
    label: "Services financiers, FinTech & Comptabilité",
  },
  {
    href: "/secteurs/assurances-juridique",
    label: "Assurances, InsurTech & Cabinets juridiques",
  },
  {
    href: "/secteurs/distribution-logistique",
    label: "Distribution, Chaîne d’approvisionnement & Logistique",
  },
  {
    href: "/secteurs/services-professionnels",
    label: "Services professionnels & Cabinets de conseil",
  },
  {
    href: "/secteurs/manufacturier-commerce",
    label: "Manufacturier avancé, Industrie 4.0 & Commerce",
  },
];

const RESOURCE_PAGES = [
  { href: "/ressources", label: "Centre de ressources & Outils Stigma" },
  {
    href: "/diagnostic-loi-25",
    label: "Diagnostic gratuit de conformité Loi 25 (Auto-évaluation)",
  },
  {
    href: "/ressources/grille-modernisation-cloud",
    label: "Grille d’évaluation : Modernisation Cloud & TI",
  },
  {
    href: "/ressources/preparation-donnees-ia",
    label: "Guide d’ingénierie des données pour l’IA d’entreprise",
  },
];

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

export default async function PlanDuSitePage() {
  const [caseStudies, { posts }] = await Promise.all([
    getAllCaseStudies(),
    getAllBlogPosts(),
  ]);

  const caseStudyCount = caseStudies.length + 1;
  const blogCount = posts.length + 1;
  const totalPages =
    CORE_PAGES.length +
    SERVICE_PAGES.length +
    INDUSTRY_PAGES.length +
    RESOURCE_PAGES.length +
    caseStudyCount +
    blogCount;

  return (
    <>
      <link rel="stylesheet" href="/assets/css/legal.css" />
      <div
        style={{ display: "contents" }}
        dangerouslySetInnerHTML={{ __html: headerHtml }}
      />

      <main id="main">
        <header className="legalhead">
          <div className="container">
            <span className="label">Index du site</span>
            <h1 className="legalhead__title">Plan du site</h1>
            <p className="legalhead__updated">
              {totalPages} pages actives réparties par domaine et catégorie
              d’expertise, synchronisées avec Sanity CMS.
            </p>
          </div>
        </header>

        <section className="section legal">
          <div className="container">
            <nav
              className="sm-nav"
              aria-label="Accéder directement à une section"
            >
              <a className="sm-nav__item" href="#pages">
                Pages principales
                <span className="sm-nav__count">{CORE_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#services">
                Services TI &amp; IA
                <span className="sm-nav__count">{SERVICE_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#industries">
                Secteurs d’activité
                <span className="sm-nav__count">{INDUSTRY_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#case-studies">
                Études de cas
                <span className="sm-nav__count">{caseStudyCount}</span>
              </a>
              <a className="sm-nav__item" href="#resources">
                Ressources &amp; Outils
                <span className="sm-nav__count">{RESOURCE_PAGES.length}</span>
              </a>
              <a className="sm-nav__item" href="#journal">
                Blogue &amp; Analyses
                <span className="sm-nav__count">{blogCount}</span>
              </a>
            </nav>

            <div className="sm-groups">
              <section className="sm-group" id="pages">
                <h2 className="sm-group__title">
                  Pages principales
                  <span className="sm-group__count">{CORE_PAGES.length}</span>
                </h2>
                <ul className="sm-list">
                  {CORE_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Haut de page</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group" id="services">
                <h2 className="sm-group__title">
                  Services TI, Cybersécurité &amp; IA
                  <span className="sm-group__count">
                    {SERVICE_PAGES.length}
                  </span>
                </h2>
                <ul className="sm-list">
                  {SERVICE_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Haut de page</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group" id="industries">
                <h2 className="sm-group__title">
                  Secteurs d’activité
                  <span className="sm-group__count">
                    {INDUSTRY_PAGES.length}
                  </span>
                </h2>
                <ul className="sm-list">
                  {INDUSTRY_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Haut de page</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group sm-group--wide" id="case-studies">
                <h2 className="sm-group__title">
                  Études de cas &amp; Réalisations
                  <span className="sm-group__count">{caseStudyCount}</span>
                </h2>
                <ul className="sm-list sm-list--wide">
                  <li>
                    <a href="/etudes-de-cas">Toutes les études de cas</a>
                  </li>
                  {caseStudies.map((study) => (
                    <li key={study._id}>
                      <a href={`/etudes-de-cas/${study.slug}`}>
                        {study.clientName} — {study.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Haut de page</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group" id="resources">
                <h2 className="sm-group__title">
                  Ressources &amp; Guides pratiques
                  <span className="sm-group__count">
                    {RESOURCE_PAGES.length}
                  </span>
                </h2>
                <ul className="sm-list">
                  {RESOURCE_PAGES.map((item) => (
                    <li key={item.href}>
                      <a href={item.href}>{item.label}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Haut de page</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>

              <section className="sm-group sm-group--wide" id="journal">
                <h2 className="sm-group__title">
                  Blogue, Publications &amp; Veille TI
                  <span className="sm-group__count">{blogCount}</span>
                </h2>
                <ul className="sm-list sm-list--wide">
                  <li>
                    <a href="/blog">Index du blogue Stigma Technologies</a>
                  </li>
                  {posts.map((post) => (
                    <li key={post._id}>
                      <a href={post.href}>{post.title}</a>
                    </li>
                  ))}
                </ul>
                <a className="sm-top" href="#top">
                  <span>Haut de page</span>
                  <span className="sm-top__arrow" aria-hidden="true">
                    ↑
                  </span>
                </a>
              </section>
            </div>

            <p className="sm-note">
              Vous recherchez un renseignement ou un service non répertorié ?{" "}
              <a href="/contact">Contactez nos conseillers</a>.
            </p>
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
