import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Grille d’évaluation : Modernisation Cloud & TI | Stigma Technologies',
  description: 'Les 12 questions indispensables avant de migrer votre infrastructure TI vers le Cloud ou de confier votre parc à un fournisseur de services gérés (MSP / MIP).',
  openGraph: {
    title: 'Grille d’évaluation : Modernisation Cloud & TI | Stigma Technologies',
    description: 'Les 12 questions indispensables avant de migrer votre infrastructure TI vers le Cloud ou de confier votre parc à un fournisseur de services gérés (MSP / MIP).',
    url: 'https://stigmatech.ca/resources-astro-build-checklist',
    locale: 'fr_CA',
    type: 'website',
  },
  alternates: {
    canonical: 'https://stigmatech.ca/resources-astro-build-checklist',
    languages: {
      "fr-CA": "https://stigmatech.ca/resources-astro-build-checklist",
      "en-CA": "https://stigmatech.ca/en/resources",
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
    <header class="reshero">
      <div class="container reshero__inner">
        <div class="reshero__text">
          <p class="reshero__kicker">
            <a class="reshero__crumb" href="/ressources">Ressources</a>
            <span class="reshero__sep" aria-hidden="true">/</span>
            <span class="label reshero__tag">Liste de contrôle</span>
          </p>
          <h1 class="reshero__title">Douze questions indispensables avant de migrer votre infrastructure vers le Cloud</h1>
          <p class="reshero__sub">La grille d'évaluation pratique pour auditer une proposition de migration infonuagique ou de gestion TI : souveraineté des données, propriété des accès, sauvegardes immuables et engagements de service.</p>
        </div>
        <img class="reshero__cover" src="/assets/img/covers/res-grille-cloud.jpg" alt="Grille d'évaluation pour la modernisation cloud et TI" width="2400" height="1600" fetchpriority="high">
      </div>
    </header>

    <div class="container resbody" data-toc-wrap data-toc-offset="120" data-toc-levels="h2,h3">
      <aside class="resrail">
        <div class="resrail__row"><span class="resrail__label">Format</span><span>Liste de contrôle interactive</span></div>
        <div class="resrail__row"><span class="resrail__label">Publication</span><time datetime="2026-09-09">Septembre 2026</time></div>
        <div class="resrail__row"><span class="resrail__label">Mise à jour</span><time datetime="2026-11-15">Novembre 2026</time></div>
        <div class="resrail__sticky">
          <div class="resrail__toc">
            <span class="resrail__toc-label">Sur cette page</span>
            <nav data-toc-list class="toc-list" aria-label="Sur cette page">
              <a data-toc-link data-toc-item data-toc-status="active" href="#" class="toc-link"><span data-toc-text="">Section</span></a>
            </nav>
          </div>
        </div>
      </aside>

      <article class="prose" data-toc-content>
        <div class="checklist-controls" data-checklist="cloud-modernisation-checklist" hidden>
          <span data-checklist-progress role="status" aria-live="polite"></span>
          <button type="button" data-checklist-reset>Réinitialiser la liste</button>
          <small data-checklist-storage>Vos réponses sont enregistrées dans votre navigateur.</small>
        </div>

        <script type="module">
          document.querySelectorAll(\`[data-checklist]\`).forEach(e=>{
            let t=e.closest(\`article\`);
            if(!t)return;
            let n=[...t.querySelectorAll(\`.task-list-item> input[type="checkbox"]\`)];
            if(!n.length)return;
            let r=\`stigma:checklist:\${e.dataset.checklist}\`,i=[],a=()=>{
              e.querySelector(\`[data-checklist-storage]\`).textContent=\`Les coches seront conservées jusqu'à la fermeture de la page.\`
            };
            try{
              let e=JSON.parse(localStorage.getItem(r)||\`[]\`);
              Array.isArray(e)&&(i=e.filter(e=>typeof e==\`string\`)),localStorage.setItem(r,JSON.stringify(i))
            }catch{a()}
            let o=n.map(e=>{
              let t=e.parentElement,n=document.createElement(\`label\`);
              for(;t.firstChild;)n.append(t.firstChild);
              t.append(n),e.disabled=!1;
              let r=n.textContent?.trim()||\`\`;
              return e.checked=i.includes(r),r
            }),s=()=>{
              e.querySelector(\`[data-checklist-progress]\`).textContent=\`\${n.filter(e=>e.checked).length} sur \${n.length} critères validés\`
            },c=()=>{
              try{localStorage.setItem(r,JSON.stringify(o.filter((e,t)=>n[t].checked)))}catch{a()}
              s()
            };
            n.forEach(e=>e.addEventListener(\`change\`,c)),e.querySelector(\`[data-checklist-reset]\`)?.addEventListener(\`click\`,()=>{
              n.forEach(e=>{e.checked=!1}),c()
            }),s(),e.hidden=!1
          });
        </script>

        <p>Lorsqu'un fournisseur de services TI ou une firme d'intégration vous présente une proposition de migration cloud, la majorité des risques financiers et légaux se cachent dans les clauses que personne ne relit deux fois : la localisation réelle des données, la propriété des comptes maîtres, les garanties de rétablissement et les coûts cachés en cas de rupture de contrat. Cette grille de 12 points a été conçue pour protéger les dirigeants et directeurs des opérations québécois.</p>
        <p>Cochez chaque point dès que vous obtenez une réponse contractuelle claire et documentée par votre prestataire avant d'apposer votre signature.</p>

        <figure class="fig">
          <span class="fig__eyebrow">Chronologie de validation</span>
          <p class="fig__title">Quand chaque critère doit-il être impérativement validé ?</p>
          <ol class="fig-steps" style="--steps:5">
            <li><b>Proposition</b>Questions 1, 2, 5, 10<small>Résidence des données, modèle de tarification, licences et réversibilité.</small></li>
            <li><b>Rencontre de cadrage</b>Questions 3, 4, 7, 11<small>Contrôles d'accès, sauvegardes immuables, SLA et pénalités de retard.</small></li>
            <li><b>Phase de test</b>Question 6, 8<small>Test grandeur nature de restauration après sinistre en moins de 15 min.</small></li>
            <li><b>Bascule finale</b>Questions 9, 12<small>Vérification de la conformité Loi 25 et des accès administrateurs exclusifs.</small></li>
            <li class="is-lime"><b>Mois 12</b>Audit de suivi<small>Revue des coûts réels, santé du parc et optimisation des subventions.</small></li>
          </ol>
          <figcaption>La séquence méthodologique recommandée par Stigma Technologies.</figcaption>
        </figure>

        <h2 id="gouvernance">1. Gouvernance et souveraineté des données (Loi 25)</h2>
        <ul class="contains-task-list">
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Nos données seront-elles hébergées exclusivement dans des centres de données situés en sol canadien ?</strong>
            <span class="why">La Loi 25 exige d'évaluer les facteurs relatifs à la vie privée (ÉFVP) lors de tout transfert hors Québec. La bonne réponse : vos données résident exclusivement sur Microsoft Azure Canada Central (Toronto) ou Canada East (Québec), vous protégeant du US CLOUD Act.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Qui possède les accès administrateurs principaux (Global Admin) de notre tenant cloud ?</strong>
            <span class="why">Votre entreprise doit impérativement être propriétaire légal et titulaire des comptes maîtres de votre tenant Microsoft 365 / Azure. Un fournisseur qui garde la propriété exclusive de vos accès vous retient en otage en cas de différend.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Existe-t-il un registre automatisé des incidents de sécurité conforme à la Commission d’accès à l’information (CAI) ?</strong>
            <span class="why">En cas de fuite de données, la Loi 25 vous oblige à notifier la CAI et les personnes touchées sans délai. Le fournisseur doit vous démontrer comment les accès anormaux sont journalisés et alertés.</span>
          </li>
        </ul>

        <h2 id="cybersecurite">2. Cybersécurité et architecture Zero-Trust</h2>
        <ul class="contains-task-list">
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Quelle est la technologie exacte déployée sur nos postes de travail pour contrer les rançongiciels ?</strong>
            <span class="why">Un simple antivirus basé sur des signatures est aujourd'hui inopérant face aux attaques modernes. La bonne réponse : une solution EDR/XDR de nouvelle génération (ex. SentinelOne ou Bitdefender GravityZone) avec capacité de retour arrière (rollback) automatique.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>L’authentification multifacteur (MFA) est-elle obligatoire et verrouillée pour l'ensemble des employés ?</strong>
            <span class="why">Plus de 80% des compromissions d'entreprise proviennent d'identifiants volés. L'accès conditionnel basé sur le risque et la géolocalisation doit être configuré dès le jour 1.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Comment les courriels d’hameçonnage et fraudes financières au président sont-ils filtrés ?</strong>
            <span class="why">La solution doit inclure une passerelle de sécurisation avancée (ex. Proofpoint) avec analyse des liens à la volée et analyse comportementale des pièces jointes pour intercepter les fraudes au virement bancaire.</span>
          </li>
        </ul>

        <h2 id="continuite">3. Continuité d’affaires et sauvegardes immuables</h2>
        <ul class="contains-task-list">
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Vos sauvegardes sont-elles immuables et déconnectées (air-gapped) du réseau principal ?</strong>
            <span class="why">Les pirates chiffrent systématiquement les sauvegardes avant de frapper les serveurs de production. Si vos copies ne sont pas en écriture unique (WORM / immuabilité Veeam), elles seront détruites en même temps que vos données.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Avez-vous réalisé un test réel de restauration complète d'un serveur et en combien de temps ?</strong>
            <span class="why">Une sauvegarde non testée n'est qu'un vœu pieux. Exigez la preuve écrite d'un test semestriel de restauration démontrant un objectif de temps de reprise (RTO) inférieur à 15 minutes.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Que se passe-t-il en cas de panne matérielle sur nos serveurs locaux résiduels ?</strong>
            <span class="why">Le fournisseur doit disposer d'un plan de basculement vers une réplique cloud instantanée sans interruption de vos activités de facturation et de production.</span>
          </li>
        </ul>

        <h2 id="support-contrat">4. Engagements de service (SLA) et réversibilité</h2>
        <ul class="contains-task-list">
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Où est situé le centre de soutien technique et quel est le délai garanti d'intervention ?</strong>
            <span class="why">Méfiez-vous des centres d'assistance délocalisés à l'étranger. Votre équipe a besoin de techniciens chevronnés basés au Québec, disponibles en français, avec une prise en charge garantie sous 15 minutes pour les incidents critiques.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>La maintenance prédictive est-elle incluse pour éliminer la dette technique de manière continue ?</strong>
            <span class="why">Un fournisseur traditionnel attend que vos systèmes cassent pour vous facturer des heures de dépannage. Le modèle moderne MIP (Stigma Sentinel) surveille et résout plus de 80% des anomalies de manière autonome.</span>
          </li>
          <li class="task-list-item">
            <input type="checkbox" disabled> <strong>Le projet est-il admissible à des subventions gouvernementales et qui monte le dossier ?</strong>
            <span class="why">Des programmes comme Scale AI, ESSOR d'Investissement Québec et le PCAN peuvent financer de 50% à 85% des coûts de modernisation et d'automatisation. Un bon partenaire gère le dossier de subvention pour vous.</span>
          </li>
        </ul>

        <figure class="fig">
          <span class="fig__eyebrow">Matrice de propriété des actifs</span>
          <p class="fig__title">Les comptes qui doivent impérativement demeurer au nom de votre entreprise</p>
          <div class="fig-matrix">
            <div class="fig-matrix__row is-head"><span>Actif numérique</span><span>Propriétaire légal</span><span>Rôle du fournisseur TI</span><span>Risque en cas d'inversion</span></div>
            <div class="fig-matrix__row"><span>Nom de domaine &amp; DNS</span><span><i class="fig-dot fig-dot--yes"></i>Votre entreprise</span><span><i class="fig-dot fig-dot--part"></i>Délégation technique</span><span>Perte du contrôle de vos courriels et site</span></div>
            <div class="fig-matrix__row"><span>Tenant Microsoft 365 / Azure</span><span><i class="fig-dot fig-dot--yes"></i>Votre entreprise</span><span><i class="fig-dot fig-dot--part"></i>Partenaire CSP / Admin délégué</span><span>Blocage de vos données lors d'un départ</span></div>
            <div class="fig-matrix__row"><span>Sauvegardes Veeam / Acronis</span><span><i class="fig-dot fig-dot--yes"></i>Votre entreprise</span><span><i class="fig-dot fig-dot--part"></i>Opérateur de sauvegarde</span><span>Impossibilité de restaurer sans payer</span></div>
            <div class="fig-matrix__row"><span>Console EDR / Sécurité</span><span><i class="fig-dot fig-dot--yes"></i>Votre entreprise</span><span><i class="fig-dot fig-dot--part"></i>Gestionnaire SOC 24/7</span><span>Angles morts lors d'un changement de prestataire</span></div>
            <div class="fig-matrix__row"><span>Dossier de subvention Scale AI</span><span><i class="fig-dot fig-dot--yes"></i>Votre entreprise</span><span><i class="fig-dot fig-dot--part"></i>Fournisseur accrédité</span><span>Perte des fonds gouvernementaux accordés</span></div>
          </div>
          <figcaption>Le modèle de transparence Stigma Technologies : vous conservez 100% de la propriété légale de vos actifs technologiques dès le premier jour.</figcaption>
        </figure>

        <h2 id="etapes-suivantes">Que faire avec les questions sans réponse claire ?</h2>
        <p>Gardez cette liste annotée lors de vos échanges avec vos prestataires TI. Toute hésitation ou manque de clarté sur la propriété des accès, la localisation exacte des données ou les garanties de reprise après sinistre constitue un signal d'alarme majeur.</p>
        <p>Chez Stigma Technologies, nous répondons à ces 12 critères par écrit dans chacun de nos contrats de services gérés. <a href="/rendez-vous">Prenez rendez-vous pour une consultation stratégique de 30 minutes</a> ou découvrez <a href="/methode">notre méthode d'intervention en 3 phases</a>.</p>
      </article>
    </div>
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
      <link rel="stylesheet" href="/assets/css/resource-article.css" />
      <link rel="stylesheet" href="/assets/css/service-support.css" />
      <link rel="stylesheet" href="/assets/css/resource-article.css" />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: content }} />
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
    </>
  );
}
