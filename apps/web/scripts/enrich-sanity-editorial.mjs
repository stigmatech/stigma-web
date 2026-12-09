/**
 * Enrichissement éditorial Sanity CMS — Stigma Technologies
 *
 * Enrichit de manière idempotente :
 * - Les 6 articles de blogue existants avec Points clés, Encadrés (callout),
 *   Tableaux comparatifs (dataTable), Chiffres clés (statHighlight), FAQ et CTA sur mesure
 * - 2 études de cas québécoises supplémentaires (FDE/Scale AI + HRM/M365)
 * - 1 témoignage client supplémentaire (Agents IA & Subventions)
 * - Les paramètres globaux & la bannière d'annonce (siteSettings)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "next-sanity";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, "..");

const envLocalPath = path.join(webDir, ".env.local");
if (fs.existsSync(envLocalPath)) {
  const lines = fs.readFileSync(envLocalPath, "utf-8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "0567pah7";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  console.error("SANITY_API_TOKEN manquant dans apps/web/.env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  token,
  useCdn: false,
});

const postEnrichments = {
  "post-subventions-scale-ai-essor": {
    showToc: true,
    quickLinks: [
      { _key: "ql1", label: "Voir le comparatif des programmes", href: "#comparatif-programmes-quebec" },
      { _key: "ql2", label: "Vérifier votre admissibilité (30 min)", href: "/rendez-vous" },
      { _key: "ql3", label: "Service Subventions Scale AI & ESSOR", href: "/services/subventions-scale-ai-essor" },
    ],
    keyTakeaways: [
      "Le cumul Scale AI + ESSOR (Investissement Québec) + crédits RS&DE permet de couvrir jusqu'à 75 % à 85 % des dépenses admissibles d'un projet IA.",
      "Un dossier approuvé repose sur des indicateurs opérationnels chiffrés (heures sauvées, réduction d'erreurs, délais logistiques) et non sur un simple achat de licences.",
      "La résidence des données au Canada et la gouvernance Loi 25 renforcent directement l'acceptation des demandes gouvernementales.",
      "L'accompagnement Stigma structure l'architecture technique, le montage financier et le déploiement FDE en 30 jours.",
    ],
    extraBlocks: [
      {
        _key: "stat-scale-ai",
        _type: "statHighlight",
        items: [
          { _key: "s1", value: "Jusqu’à 85 %", label: "Couverture maximale en cumulant subventions & crédits" },
          { _key: "s2", value: "30 jours", label: "Délai moyen pour structurer l'audit et le premier livrable IA" },
          { _key: "s3", value: "100 %", label: "Hébergement souverain au Canada (Azure Canada Est)" },
        ],
      },
      {
        _key: "h2-comparatif-prog",
        _type: "block",
        style: "h2",
        markDefs: [],
        children: [
          {
            _key: "h2-comp-span",
            _type: "span",
            text: "Comparatif des programmes de financement IA au Québec",
            marks: [],
          },
        ],
      },
      {
        _key: "table-programmes",
        _type: "dataTable",
        caption: "Synthèse indicative des principaux leviers de financement pour PME québécoises (2026).",
        headers: ["Programme", "Taux de couverture", "Dépenses admissibles", "Profil visé"],
        rows: [
          {
            _key: "r1",
            cells: ["Scale AI", "Jusqu’à 50 %", "Développement IA, chaîne d'approvisionnement, intégration ERP", "PME & ETI (distribution, manufacturier, logistique)"],
          },
          {
            _key: "r2",
            cells: ["ESSOR (Investissement Québec)", "Jusqu’à 50 % (volet diagnostic / implantation)", "Audit numérique, modernisation TI, automatisation", "PME québécoises en croissance"],
          },
          {
            _key: "r3",
            cells: ["Crédits RS&DE / CDAE", "20 % à 35 % en crédit d'impôt", "Ingénierie logicielle, prototypage IA avancé", "Entreprises développant des composants sur mesure"],
          },
        ],
      },
      {
        _key: "callout-scale-tip",
        _type: "callout",
        tone: "tip",
        title: "Conseil d’expert Stigma : ne démarrez jamais la facturation avant le dépôt",
        text: "La majorité des programmes (ESSOR, Scale AI) exigent que la demande officielle soit déposée — ou approuvée en principe — avant d'engager les dépenses majeures. Notre audit opérationnel gratuit FDE vous permet de chiffrer le ROI et de verrouiller le dossier avant le premier dollar investi.",
      },
    ],
    faq: [
      {
        _key: "faq1",
        question: "Une PME de moins de 50 employés est-elle admissible à Scale AI ou ESSOR ?",
        answer: "Oui. Le programme ESSOR s'adresse directement aux PME québécoises dès quelques employés pour le diagnostic et l'implantation numérique. Scale AI exige généralement un cas d'usage concret lié à la chaîne d'approvisionnement ou aux opérations et peut inclure des PME en consortium ou accompagnées par un partenaire technologique qualifié.",
      },
      {
        _key: "faq2",
        question: "Combien de temps faut-il pour obtenir une réponse sur un dossier de subvention ?",
        answer: "Comptez généralement entre 4 et 10 semaines selon le volet choisi. Pendant l'analyse, nous préparons l'architecture de données et la gouvernance Loi 25 afin de lancer le déploiement dès la lettre d'approbation reçue.",
      },
      {
        _key: "faq3",
        question: "Stigma Technologies s'occupe-t-elle aussi du déploiement technique après la subvention ?",
        answer: "Oui. Contrairement aux consultants purement administratifs, nos ingénieurs IA embarqués (FDE) et architectes Microsoft Azure livrent la solution en production, mesurent le ROI et produisent la documentation technique requise pour les réclamations.",
      },
    ],
    cta: {
      kicker: "Financement IA · Québec & Canada",
      title: "Vérifiez votre admissibilité à Scale AI et ESSOR",
      description: "En 30 minutes, nous identifions les programmes cumulables pour votre projet IA ou modernisation TI et estimons votre reste à charge réel.",
      primaryLabel: "Réserver une rencontre (30 min)",
      primaryHref: "/rendez-vous",
      secondaryLabel: "Explorer notre accompagnement FDE →",
      secondaryHref: "/services/fde",
    },
  },

  "post-agents-ia-pme-2026": {
    showToc: true,
    quickLinks: [
      { _key: "ql1", label: "Découvrir l'Ingénierie IA embarquée (FDE)", href: "/services/fde" },
      { _key: "ql2", label: "Planifier un audit opérationnel gratuit", href: "/rendez-vous" },
    ],
    keyTakeaways: [
      "Les agents IA autonomes les plus rentables en PME automatisent des tâches répétitives à fort volume : triage de tickets, qualification CRM, réconciliation ERP et génération de soumissions.",
      "Déployer un premier agent en 30 jours sur un flux délimité génère un ROI mesurable bien plus vite qu'un projet de transformation de 12 mois.",
      "La gouvernance (droits d'accès Entra ID, journaux d'audit, validation humaine dans la boucle) est indispensable pour rester conforme à la Loi 25.",
    ],
    extraBlocks: [
      {
        _key: "stat-agents-ia",
        _type: "statHighlight",
        items: [
          { _key: "s1", value: "30 jours", label: "Du diagnostic opérationnel au premier agent en production" },
          { _key: "s2", value: "12 h / sem", label: "Temps moyen récupéré par équipe opérationnelle" },
          { _key: "s3", value: "0 fuite", label: "Modèles cloisonnés sans entraînement sur vos données" },
        ],
      },
      {
        _key: "callout-agents-warn",
        _type: "callout",
        tone: "warning",
        title: "Point de vigilance : le Shadow AI en entreprise",
        text: "Plus de 60 % des employés utilisent déjà des outils d'IA grand public sans encadrement TI, exposant des contrats et renseignements personnels. Déployer un environnement IA d'entreprise sécurisé élimine ce risque tout en multipliant la productivité.",
      },
    ],
    faq: [
      {
        _key: "faq1",
        question: "Nos données d'entreprise servent-elles à entraîner les modèles d'OpenAI ou d'Anthropic ?",
        answer: "Non. Nos déploiements passent exclusivement par des API d'entreprise et Azure OpenAI (Canada Est) avec politique zéro rétention et zéro entraînement contractuellement garantie.",
      },
      {
        _key: "faq2",
        question: "Faut-il remplacer notre ERP ou notre CRM pour intégrer des agents IA ?",
        answer: "Non. Les agents IA Stigma se connectent à vos outils existants (Microsoft 365, SharePoint, Salesforce, HubSpot, CustomerMates, ERP comptables) via API sécurisées.",
      },
    ],
    cta: {
      kicker: "Ingénierie IA Embarquée (FDE) · Stigma",
      title: "Calculez le ROI de votre premier agent IA en 2 minutes",
      description: "Testez notre calculateur FDE ou réservez un audit opérationnel gratuit de 30 minutes avec un ingénieur IA à Montréal.",
      primaryLabel: "Calculer mon ROI FDE",
      primaryHref: "/services/fde",
      secondaryLabel: "Réserver une rencontre (30 min) →",
      secondaryHref: "/rendez-vous",
    },
  },

  "post-conformite-loi25-lprpde-rgpd": {
    showToc: true,
    quickLinks: [
      { _key: "ql1", label: "Faire le Diagnostic Gratuit Loi 25 (3 min)", href: "/diagnostic-loi-25" },
      { _key: "ql2", label: "Voir notre service Conformité Loi 25", href: "/services/conformite-loi-25" },
    ],
    keyTakeaways: [
      "Depuis septembre 2024, toutes les obligations de la Loi 25 (RPRP, registre des incidents, EFVP, droit à la portabilité) sont pleinement en vigueur au Québec.",
      "Les assureurs cyber exigent désormais des preuves techniques concrètes : MFA universel, chiffrement Intune/BitLocker, sauvegardes immuables et formation anti-hameçonnage.",
      "Une feuille de route structurée sur 90 jours permet à une PME de passer d'un niveau critique à une conformité vérifiable devant la CAI.",
    ],
    extraBlocks: [
      {
        _key: "table-loi25",
        _type: "dataTable",
        caption: "Obligations clés comparées : Loi 25 (Québec), LPRPDE (Canada) et RGPD (Europe).",
        headers: ["Exigence", "Loi 25 (Québec)", "LPRPDE (Canada)", "Contrôle technique Stigma"],
        rows: [
          { _key: "r1", cells: ["Responsable désigné (RPRP)", "Obligatoire et publié sur le site web", "Obligatoire", "Gouvernance & registre CAI"] },
          { _key: "r2", cells: ["Registre des incidents", "Obligatoire pour tout incident de confidentialité", "Obligatoire (risque réel de préjudice)", "SIEM / SentinelOne + journalisation"] },
          { _key: "r3", cells: ["Évaluation des facteurs (EFVP)", "Obligatoire pour tout projet TI ou transfert hors Québec", "Recommandé", "Hébergement Azure Canada Est + Purview"] },
        ],
      },
      {
        _key: "callout-loi25-info",
        _type: "callout",
        tone: "info",
        title: "Évaluez votre score Loi 25 en 3 minutes",
        text: "Utilisez notre outil gratuit d'auto-évaluation basé sur les 4 piliers de la Commission d'accès à l'information (CAI) pour obtenir immédiatement votre radar de maturité et vos priorités 90 jours.",
      },
    ],
    faq: [
      {
        _key: "faq1",
        question: "Quelles sont les sanctions possibles en cas de non-conformité à la Loi 25 ?",
        answer: "La CAI peut imposer des sanctions administratives pécuniaires allant jusqu'à 10 M$ ou 2 % du chiffre d'affaires mondial, et des amendes pénales pouvant atteindre 25 M$ ou 4 % du chiffre d'affaires mondial pour les infractions les plus graves.",
      },
      {
        _key: "faq2",
        question: "Combien de temps prend une mise en conformité Loi 25 pour une PME de 25 à 150 employés ?",
        answer: "Avec notre méthodologie MIP, le socle critique (audit, politiques, registre des incidents, MFA, chiffrement des postes et sensibilisation HRM) est déployé en 90 jours.",
      },
    ],
    cta: {
      kicker: "Conformité Loi 25 · Québec",
      title: "Connaissez-vous votre score actuel face à la Loi 25 ?",
      description: "Complétez notre auto-évaluation gratuite de 16 critères et recevez un plan d'action priorisé pour votre PME.",
      primaryLabel: "Lancer le Diagnostic Loi 25",
      primaryHref: "/diagnostic-loi-25",
      secondaryLabel: "Parler à un expert conformité →",
      secondaryHref: "/rendez-vous",
    },
  },

  "post-migration-m365-azure-canada": {
    showToc: true,
    quickLinks: [
      { _key: "ql1", label: "Service Migration Cloud & Microsoft 365", href: "/services/migration-cloud-microsoft-365" },
      { _key: "ql2", label: "Planifier un audit d'infrastructure", href: "/rendez-vous" },
    ],
    keyTakeaways: [
      "Une migration Microsoft 365 & Azure Canada bien préparée s'effectue sans interruption grâce à la réplication continue en arrière-plan et une bascule planifiée hors des heures ouvrables.",
      "Les centres de données Microsoft Canada Est (Québec) et Canada Centre (Toronto) assurent la résidence souveraine des données exigée par la Loi 25.",
      "La sécurité Zero-Trust (Entra ID MFA, accès conditionnel, Intune) et les sauvegardes immuables indépendantes doivent être configurées dès le jour 1.",
    ],
    extraBlocks: [
      {
        _key: "stat-m365",
        _type: "statHighlight",
        items: [
          { _key: "s1", value: "2 à 6 sem.", label: "Durée typique selon le nombre de postes et serveurs" },
          { _key: "s2", value: "0 h", label: "Interruption planifiée durant les heures d'affaires" },
          { _key: "s3", value: "Canada Est", label: "Résidence des données au Québec (Microsoft Azure)" },
        ],
      },
      {
        _key: "callout-m365-tip",
        _type: "callout",
        tone: "tip",
        title: "Règle d'or : Microsoft 365 ne remplace pas une sauvegarde immuable",
        text: "La corbeille SharePoint et Exchange offre une rétention limitée, mais ne protège pas contre une suppression malveillante ou un rançongiciel synchronisé. Associez toujours votre tenant à une sauvegarde immuable 3-2-1-1-0.",
      },
    ],
    faq: [
      {
        _key: "faq1",
        question: "Peut-on conserver certains logiciels métiers sur site pendant la transition ?",
        answer: "Oui. Grâce au Legacy Bridging (passerelles hybrides sécurisées Entra ID / Azure VPN), vos logiciels d'usine ou ERP patrimoniaux cohabitent de façon transparente avec Microsoft 365.",
      },
      {
        _key: "faq2",
        question: "Mes employés devront-ils tout reconfigurer sur leurs postes ?",
        answer: "Non. Nos équipes automatisent la bascule des profils Outlook, Teams et OneDrive et assurent un accompagnement dédié le lundi matin suivant la coupure.",
      },
    ],
    cta: {
      kicker: "Infonuagique Souverain · Azure Canada",
      title: "Préparez votre migration Microsoft 365 sans coupure",
      description: "Obtenez un échéancier chiffré, un inventaire de vos dépendances applicatives et une architecture Zero-Trust clé en main.",
      primaryLabel: "Planifier un audit Cloud (30 min)",
      primaryHref: "/rendez-vous",
      secondaryLabel: "Voir le service Migration Cloud →",
      secondaryHref: "/services/migration-cloud-microsoft-365",
    },
  },

  "post-souverainete-donnees-canada-rag": {
    showToc: true,
    quickLinks: [
      { _key: "ql1", label: "Guide préparation des données IA", href: "/ressources/preparation-donnees-ia" },
      { _key: "ql2", label: "Discuter de votre architecture RAG", href: "/rendez-vous" },
    ],
    keyTakeaways: [
      "Avant de brancher Microsoft Copilot ou un agent RAG sur SharePoint, il est crucial d'assainir les permissions pour éviter qu'un employé n'accède à des fichiers RH ou financiers sur-partagés.",
      "Les étiquettes de sensibilité Microsoft Purview classifient automatiquement les renseignements personnels et bloquent leur exfiltration.",
      "Héberger les bases vectorielles et les appels LLM au Canada simplifie drastiquement les EFVP exigées par la Loi 25.",
    ],
    extraBlocks: [
      {
        _key: "callout-rag-info",
        _type: "callout",
        tone: "info",
        title: "Pourquoi 70 % des pilotes Copilot échouent sans gouvernance préalable",
        text: "Copilot respecte exactement vos permissions SharePoint actuelles. Si vos dossiers historiques sont ouverts à « Tout le monde », l'IA les synthétisera instantanément. Un audit de droits de 2 semaines prévient tout incident de confidentialité.",
      },
    ],
    faq: [
      {
        _key: "faq1",
        question: "Qu'est-ce qu'une architecture RAG souveraine ?",
        answer: "Le RAG (Retrieval-Augmented Generation) permet à un modèle d'IA de consulter vos documents internes en temps réel sans jamais les intégrer dans son entraînement, tout en respectant les permissions utilisateur et l'hébergement canadien.",
      },
      {
        _key: "faq2",
        question: "Microsoft Purview est-il inclus dans nos licences Microsoft 365 ?",
        answer: "Les fonctionnalités de base sont incluses dans Microsoft 365 Business Premium, et les contrôles avancés (DLP étendu, étiquetage automatique) sont disponibles via les modules complémentaires ou E5.",
      },
    ],
    cta: {
      kicker: "Gouvernance des Données & IA · Stigma",
      title: "Sécurisez vos données avant d'activer Copilot ou vos agents IA",
      description: "Nous auditons vos permissions SharePoint, déployons Microsoft Purview et structurons vos référentiels RAG au Canada.",
      primaryLabel: "Réserver un audit données & IA",
      primaryHref: "/rendez-vous",
      secondaryLabel: "Lire le guide préparation IA →",
      secondaryHref: "/ressources/preparation-donnees-ia",
    },
  },

  "post-tableau-bord-ti-sla": {
    showToc: true,
    quickLinks: [
      { _key: "ql1", label: "Découvrir nos Services TI gérés 24/7", href: "/services/informatique-geree" },
      { _key: "ql2", label: "Comparer votre SLA actuel (30 min)", href: "/rendez-vous" },
    ],
    keyTakeaways: [
      "Un bon tableau de bord TI pour le comité de direction traduit les alertes techniques en risques d'affaires, productivité et coûts prévisibles.",
      "Suivez 5 KPI essentiels : temps moyen de résolution (MTTR), taux de résolution au premier appel, conformité des correctifs (< 7 jours), score de risque humain (HRM) et succès des tests de sauvegarde.",
      "Les revues trimestrielles exécutives (QBR) alignent la feuille de route TI sur la croissance et les budgets de l'entreprise.",
    ],
    extraBlocks: [
      {
        _key: "table-sla",
        _type: "dataTable",
        caption: "Repères de performance comparés : MSP traditionnel réactif vs Modèle MIP Stigma.",
        headers: ["Indicateur clé (KPI)", "MSP traditionnel", "Standard MIP Stigma"],
        rows: [
          { _key: "r1", cells: ["Prise en charge incident critique", "1 à 4 heures", "< 15 minutes (24/7)"] },
          { _key: "r2", cells: ["Tests de restauration sauvegardes", "Annuel ou manuel", "Automatisé chaque semaine"] },
          { _key: "r3", cells: ["Score de risque humain (HRM)", "Non mesuré", "Suivi mensuel + simulations continues"] },
          { _key: "r4", cells: ["Feuille de route IA & subventions", "Absent", "Intégré aux QBR trimestriels"] },
        ],
      },
    ],
    faq: [
      {
        _key: "faq1",
        question: "À quelle fréquence un dirigeant devrait-il consulter son tableau de bord TI ?",
        answer: "Un aperçu mensuel synthétique (1 page) suivi d'une rencontre stratégique trimestrielle (QBR) suffit pour piloter les risques, les renouvellements matériels et le ROI des projets IA.",
      },
      {
        _key: "faq2",
        question: "Pouvez-vous co-gérer les TI avec notre gestionnaire TI interne ?",
        answer: "Oui. Notre modèle co-géré décharge votre équipe interne du soutien 24/7, de la surveillance SOC/EDR et des correctifs pour qu'elle se concentre sur vos projets métiers.",
      },
    ],
    cta: {
      kicker: "Managed Intelligence Provider (MIP) · Montréal",
      title: "Passez d'un soutien TI réactif à un pilotage mesurable",
      description: "Échangez 30 minutes avec nos architectes TI pour auditer vos SLA actuels et découvrir nos tableaux de bord exécutifs.",
      primaryLabel: "Réserver une rencontre (30 min)",
      primaryHref: "/rendez-vous",
      secondaryLabel: "Explorer les Services TI gérés →",
      secondaryHref: "/services/informatique-geree",
    },
  },
};

const newCaseStudies = [
  {
    _id: "case-study-fde-logistique-qc",
    _type: "caseStudy",
    title: "Agents IA embarqués (FDE) et financement Scale AI pour un distributeur logistique",
    slug: { _type: "slug", current: "agents-ia-fde-scale-ai-distribution-logistique" },
    clientName: "Distributeur B2B & Logistique — Rive-Sud de Montréal (95 employés)",
    industry: "Distribution & Logistique",
    featured: true,
    publishedAt: "2026-09-18T14:00:00Z",
    summary:
      "Automatisation du traitement des bons de commande et des soumissions par agents IA déployés en 30 jours, financés à 70 % via Scale AI et ESSOR.",
    metrics: [
      { _key: "m1", value: "70 %", label: "Projet financé (Scale AI + ESSOR)" },
      { _key: "m2", value: "18 h/sem", label: "Temps administratif économisé" },
      { _key: "m3", value: "30 jours", label: "Mise en production FDE" },
    ],
    challenge:
      "L'équipe des ventes internes traitait manuellement plus de 450 bons de commande PDF et demandes de prix par semaine dans l'ERP, causant des délais de réponse de 24 à 48 heures et des erreurs de saisie coûteuses.",
    solution:
      "Un ingénieur IA embarqué (FDE) de Stigma a déployé en 30 jours un pipeline d'agents IA hébergé sur Azure Canada Est : extraction structurée des PDF, validation des stocks en temps réel dans l'ERP et génération de brouillons de soumissions vérifiés par l'équipe.",
    results:
      "Délai moyen de soumission réduit de 36 heures à 12 minutes, zéro erreur de transcription sur les 3 derniers trimestres et montage complet du dossier de subvention approuvé à 70 %.",
    quote:
      "En un mois, Stigma a livré un agent IA concret qui soulage nos coordonnateurs chaque matin — et la subvention a couvert la majorité de l'investissement.",
    quoteAuthor: "Vice-président aux opérations, Distributeur B2B (Rive-Sud)",
  },
  {
    _id: "case-study-hrm-juridique-qc",
    _type: "caseStudy",
    title: "Human Risk Management (HRM) et migration Microsoft 365 souveraine pour un cabinet juridique",
    slug: { _type: "slug", current: "human-risk-management-m365-cabinet-juridique" },
    clientName: "Cabinet juridique & notarial — Montréal & Québec (48 employés)",
    industry: "Assurances & Juridique",
    featured: false,
    publishedAt: "2026-08-25T14:00:00Z",
    summary:
      "Réduction de 82 % du taux de clic sur l'hameçonnage en 4 mois grâce au programme HRM Stigma, couplé à une migration sans coupure vers Microsoft 365 Canada.",
    metrics: [
      { _key: "m1", value: "-82 %", label: "Taux de clic hameçonnage en 120 jours" },
      { _key: "m2", value: "100 %", label: "Politiques Loi 25 signées & tracées" },
      { _key: "m3", value: "0 min", label: "Arrêt durant la bascule M365" },
    ],
    challenge:
      "Le cabinet subissait des tentatives hebdomadaires de fraude au président et de détournement de virements en fidéicommis, tout en opérant sur un serveur Exchange vieillissant sans suivi documenté des formations Loi 25.",
    solution:
      "Migration complète vers Microsoft 365 Business Premium (Canada Est) avec Proofpoint, activation du programme Human Risk Management (score de risque individuel, simulations mensuelles adaptatives, surveillance Dark Web et portail de politiques signées).",
    results:
      "Score global de risque humain passé de 68 (Élevé) à 19 (Faible), conformité complète aux exigences du Barreau et de la Loi 25, et baisse de 22 % de la prime d'assurance cyber au renouvellement.",
    quote:
      "Nos associés et adjointes détectent maintenant les courriels frauduleux en un coup d'œil, et nous avons enfin la preuve documentaire exigée par notre assureur.",
    quoteAuthor: "Associée directrice, Cabinet juridique (Montréal)",
  },
];

const newTestimonial = {
  _id: "testimonial-vp-ops-distribution",
  _type: "testimonial",
  quote:
    "L'approche FDE de Stigma est radicalement différente : aucun rapport théorique qui dort sur une tablette. En 30 jours, notre agent IA traitait déjà nos bons de commande et le montage Scale AI a financé 70 % du projet.",
  authorName: "Martin Bélanger",
  authorRole: "Vice-président aux opérations",
  company: "Distributeur B2B & Logistique, Rive-Sud de Montréal",
  serviceTag: "Agents IA & Subventions",
  featured: true,
};

const siteSettingsDoc = {
  _id: "siteSettings",
  _type: "siteSettings",
  announcementEnabled: true,
  announcementBadge: "Loi 25 · Gratuit",
  announcementText:
    "Évaluez votre conformité Loi 25 au Québec en 3 minutes et obtenez votre plan d’action.",
  announcementLinkLabel: "Faire le diagnostic →",
  announcementLinkUrl: "/diagnostic-loi-25",
  phone: "+1 (844) 978-4462",
  email: "bonjour@stigmatech.ca",
  address: "Montréal, QC, Canada",
};

async function run() {
  console.log(`Connexion à Sanity (${projectId} / ${dataset})...`);

  // 1. Enrichir les 6 articles existants
  for (const [postId, data] of Object.entries(postEnrichments)) {
    const existing = await client.fetch(
      `*[_id == $id][0]{ _id, body }`,
      { id: postId }
    );
    if (!existing) {
      console.warn(`⚠️ Article introuvable : ${postId} (ignoré)`);
      continue;
    }

    const currentBody = Array.isArray(existing.body) ? existing.body : [];
    const existingKeys = new Set(currentBody.map((b) => b?._key).filter(Boolean));
    const blocksToAppend = data.extraBlocks.filter(
      (b) => !existingKeys.has(b._key)
    );

    const patch = client.patch(postId).set({
      showToc: data.showToc,
      quickLinks: data.quickLinks,
      keyTakeaways: data.keyTakeaways,
      faq: data.faq,
      cta: data.cta,
    });

    if (blocksToAppend.length > 0) {
      patch.set({ body: [...currentBody, ...blocksToAppend] });
    }

    await patch.commit();
    console.log(
      `✅ Article enrichi : ${postId} (+${blocksToAppend.length} blocs éditoriaux, ${data.keyTakeaways.length} points clés, ${data.faq.length} FAQ)`
    );
  }

  // 2. Créer/mettre à jour les 2 nouvelles études de cas
  for (const cs of newCaseStudies) {
    await client.createOrReplace(cs);
    console.log(`✅ Étude de cas synchronisée : ${cs._id}`);
  }

  // 3. Créer/mettre à jour le témoignage FDE / IA
  await client.createOrReplace(newTestimonial);
  console.log(`✅ Témoignage synchronisé : ${newTestimonial._id}`);

  // 4. Mettre à jour siteSettings (bannière + coordonnées)
  await client.createOrReplace(siteSettingsDoc);
  console.log(`✅ Paramètres globaux & bannière d'annonce mis à jour (siteSettings)`);

  console.log("\n🎉 Enrichissement Sanity CMS terminé avec succès.");
}

run().catch((err) => {
  console.error("Erreur lors de l'enrichissement Sanity :", err);
  process.exit(1);
});
