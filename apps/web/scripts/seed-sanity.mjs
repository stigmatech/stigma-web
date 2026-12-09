/**
 * Script d'initialisation Sanity CMS — Stigma Technologies
 *
 * Usage :
 *   1) Ajoutez SANITY_API_TOKEN=sk... dans apps/web/.env.local
 *   2) Exécutez : pnpm --filter @stigma/web seed:sanity
 *
 * Crée de manière idempotente :
 * - Les 5 catégories officielles Stigma Technologies
 * - L'auteur « Équipe Stigma Technologies »
 * - 6 articles phares complets en français (couvrant les 5 catégories) avec images téléversées sur Sanity CDN
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "next-sanity";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDir = path.resolve(__dirname, "..");

// Charger apps/web/.env.local automatiquement si présent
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
  console.error(
    "❌ Variable SANITY_API_TOKEN manquante.\n\n" +
      "Étapes rapides :\n" +
      "1. Ouvrez https://www.sanity.io/manage → votre projet (" + projectId + ") → API → Tokens\n" +
      "2. Cliquez « Add API token », nommez-le « Seed Blog », choisissez le rôle « Editor » et copiez le token.\n" +
      "3. Ajoutez SANITY_API_TOKEN=votre_token dans apps/web/.env.local\n" +
      "4. Relancez : pnpm --filter @stigma/web seed:sanity"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  token,
  useCdn: false,
});

const categories = [
  {
    _id: "category-agents-ia",
    _type: "category",
    title: "Agents IA & Automatisation",
    slug: { _type: "slug", current: "agents-ia-automatisation" },
    filterKey: "webflow",
    description:
      "Déploiement d'agents IA autonomes, Microsoft Copilot et subventions Scale AI / ESSOR.",
  },
  {
    _id: "category-performance-ti",
    _type: "category",
    title: "Performance TI",
    slug: { _type: "slug", current: "performance-ti" },
    filterKey: "cro",
    description:
      "Services informatiques gérés 24/7, tableaux de bord SLA et maintenance proactive.",
  },
  {
    _id: "category-gouvernance-loi25",
    _type: "category",
    title: "Gouvernance & Loi 25",
    slug: { _type: "slug", current: "gouvernance-loi-25" },
    filterKey: "strategy",
    description:
      "Cybersécurité Zero-Trust, conformité Loi 25 / LPRPDE / RGPD et cyber-résilience.",
  },
  {
    _id: "category-infrastructure-cloud",
    _type: "category",
    title: "Infrastructure Cloud",
    slug: { _type: "slug", current: "infrastructure-cloud" },
    filterKey: "web design",
    description:
      "Microsoft 365, Azure Canada, réseautique sécurisée et gestion des terminaux MDM.",
  },
  {
    _id: "category-visibilite-ia-donnees",
    _type: "category",
    title: "Visibilité IA & Données",
    slug: { _type: "slug", current: "visibilite-ia-donnees" },
    filterKey: "seo",
    description:
      "Souveraineté des données, gouvernance Microsoft Purview et recherche d'entreprise RAG.",
  },
];

const defaultAuthor = {
  _id: "author-stigma-team",
  _type: "author",
  name: "Équipe Stigma Technologies",
  slug: { _type: "slug", current: "equipe-stigma-technologies" },
  role: "Experts MIP · Cybersécurité, Cloud & IA",
  bio: "Architectes infonuagiques, spécialistes en cybersécurité adaptative et ingénieurs IA accompagnant les PME et grandes entreprises au Québec et au Canada.",
  linkedin: "https://www.linkedin.com/company/stigmatech/",
};

function p(key, text) {
  return {
    _type: "block",
    _key: key,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  };
}

function h2(key, text) {
  return {
    _type: "block",
    _key: key,
    style: "h2",
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  };
}

function quote(key, text) {
  return {
    _type: "block",
    _key: key,
    style: "blockquote",
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  };
}

const starterPosts = [
  {
    _id: "post-agents-ia-pme-2026",
    title: "Déployer des agents IA autonomes en PME : le guide opérationnel 2026",
    slug: "deployer-agents-ia-autonomes-pme-2026",
    featured: true,
    publishedAt: "2026-11-10T14:00:00Z",
    readTime: "8 min",
    excerpt:
      "Planifiez votre premier déploiement d’agents IA avec un cadre clair : cas d’usage à fort ROI, sécurité des données corporatives, indicateurs mesurables et financement Scale AI / ESSOR.",
    categoryRef: "category-agents-ia",
    coverFile: "public/assets/img/covers/b2b-landing-page-test-brief.jpg",
    coverAlt: "Déploiement d’agents IA autonomes en PME",
    body: [
      p(
        "a1",
        "L’adoption de l’intelligence artificielle en entreprise ne se résume plus à de simples expérimentations individuelles. En 2026, les organisations les plus agiles déploient des agents IA spécialisés, connectés de manière sécurisée à leurs outils ERP, CRM et Microsoft 365."
      ),
      h2("a2", "1. Cibler un processus à retour sur investissement rapide"),
      p(
        "a3",
        "Priorisez un flux répétitif à forte valeur ajoutée : triage intelligent des demandes clients, rapprochement de factures fournisseurs, préparation de soumissions ou support interne de niveau 1. Un déploiement bien cadré génère des gains mesurables dès les 90 premiers jours."
      ),
      h2("a4", "2. Sécuriser la gouvernance et la souveraineté des données"),
      p(
        "a5",
        "Avant de connecter vos bases documentaires à un modèle génératif, auditez vos permissions SharePoint, appliquez des étiquettes Microsoft Purview et privilégiez un hébergement souverain sur Azure Canada conforme à la Loi 25, à la LPRPDE et au RGPD."
      ),
      quote(
        "a6",
        "Un agent IA performant repose avant tout sur une infrastructure propre, des droits d’accès maîtrisés et des indicateurs d’affaires précis."
      ),
      h2("a7", "3. Financer jusqu’à 85 % du projet avec Scale AI et ESSOR"),
      p(
        "a8",
        "Grâce au modèle Managed Intelligence Provider (MIP) de Stigma Technologies, nos équipes vous accompagnent aussi dans le montage des dossiers de subventions gouvernementales (Scale AI, ESSOR, PCAN) pour réduire drastiquement votre investissement net."
      ),
    ],
  },
  {
    _id: "post-conformite-loi25-lprpde-rgpd",
    title: "Conformité Loi 25, LPRPDE et RGPD : retours d’expérience par secteur",
    slug: "conformite-loi-25-lprpde-rgpd-secteurs",
    featured: false,
    publishedAt: "2026-11-03T14:00:00Z",
    readTime: "7 min",
    excerpt:
      "Découvrez comment des organisations en finance, santé, assurance et manufacturier ont structuré leur gouvernance des données sans freiner leurs opérations.",
    categoryRef: "category-gouvernance-loi25",
    coverFile: "public/assets/img/covers/ab-testing-case-studies-by-industry.jpg",
    coverAlt: "Conformité Loi 25, LPRPDE et RGPD par secteur",
    body: [
      p(
        "b1",
        "La protection des renseignements personnels est devenue un critère décisif de confiance B2B. Qu’il s’agisse de la Loi 25 au Québec, de la LPRPDE au fédéral ou du RGPD en Europe, les exigences convergent vers une gouvernance transparente et vérifiable."
      ),
      h2("b2", "Cartographier les actifs et réduire la surface d’exposition"),
      p(
        "b3",
        "La première étape consiste à inventorier où circulent les données sensibles, qui y accède et combien de temps elles sont conservées, afin d’appliquer rigoureusement le principe du moindre privilège."
      ),
      h2("b4", "Automatiser la détection et le registre d’incidents"),
      p(
        "b5",
        "Avec une surveillance EDR/XDR 24/7 (SentinelOne) et des journaux centralisés, vos équipes disposent en permanence des preuves requises pour répondre aux audits réglementaires et aux exigences des assureurs cyber."
      ),
    ],
  },
  {
    _id: "post-tableau-bord-ti-sla",
    title: "Tableau de bord TI exécutif : les indicateurs clés pour piloter vos SLA",
    slug: "tableau-de-bord-ti-executif-sla",
    featured: false,
    publishedAt: "2026-10-27T14:00:00Z",
    readTime: "6 min",
    excerpt:
      "Construisez un rapport mensuel TI lisible par la direction : disponibilité 99,9 %, temps moyen de résolution, posture cyber et prévisions budgétaires.",
    categoryRef: "category-performance-ti",
    coverFile: "public/assets/img/covers/b2b-website-reporting-template.jpg",
    coverAlt: "Tableau de bord TI exécutif et suivi des SLA",
    body: [
      p(
        "c1",
        "Un comité de direction n’a pas besoin d’une liste brute de tickets techniques : il a besoin de visibilité sur les risques opérationnels, la productivité des équipes et le retour sur chaque dollar investi en TI."
      ),
      h2("c2", "Les 4 indicateurs incontournables"),
      p(
        "c3",
        "Suivez chaque mois le taux de disponibilité des systèmes critiques, le temps moyen de première réponse (MTTR), le score de conformité des correctifs de sécurité et l’évolution du nombre d’incidents par employé."
      ),
      h2("c4", "Passer du mode réactif au pilotage prédictif"),
      p(
        "c5",
        "La télémétrie continue permet d’identifier les postes vieillissants, les goulots d’étranglement réseau et les licences inutilisées afin d’optimiser votre budget TI sur 12 à 36 mois."
      ),
    ],
  },
  {
    _id: "post-migration-m365-azure-canada",
    title: "Combien de temps dure une migration vers Microsoft 365 et Azure Canada ?",
    slug: "duree-migration-microsoft-365-azure-canada",
    featured: false,
    publishedAt: "2026-10-18T14:00:00Z",
    readTime: "6 min",
    excerpt:
      "Les quatre facteurs qui déterminent l’échéancier d’une migration infonuagique et le déroulement semaine par semaine d’une transition sans rupture.",
    categoryRef: "category-infrastructure-cloud",
    coverFile:
      "public/assets/img/covers/how-long-does-a-wordpress-to-webflow-migration-take.jpg",
    coverAlt: "Calendrier d’une migration Microsoft 365 et Azure Canada",
    body: [
      p(
        "d1",
        "La migration vers Microsoft 365 et Azure Canada est l’un des leviers les plus rapides pour moderniser un parc informatique, sécuriser le travail hybride et éliminer la dette matérielle sur site."
      ),
      h2("d2", "Les 4 variables qui dictent l’échéancier"),
      p(
        "d3",
        "Le volume de données (SharePoint, boîtes courriel, serveurs de fichiers), les applications métiers ERP/comptables, le nombre de succursales et le niveau de durcissement Zero-Trust souhaité déterminent si la bascule prend 3 semaines ou 10 semaines."
      ),
      h2("d4", "Une bascule transparente hors heures ouvrables"),
      p(
        "d5",
        "Grâce à la réplication hybride préalable et aux tests pilotes sur un groupe témoin, vos employés retrouvent leurs fichiers, courriels et outils Teams opérationnels dès le lundi matin sans perte de productivité."
      ),
    ],
  },
  {
    _id: "post-souverainete-donnees-canada-rag",
    title: "Souveraineté des données au Canada : préparer vos référentiels pour l’IA",
    slug: "souverainete-donnees-canada-ia-copilot",
    featured: false,
    publishedAt: "2026-10-08T14:00:00Z",
    readTime: "7 min",
    excerpt:
      "Où résident réellement vos données corporatives et vos requêtes IA ? Guide pratique sur Azure Canada Centre/Est, Microsoft Purview et recherche RAG sécurisée.",
    categoryRef: "category-visibilite-ia-donnees",
    coverFile: "public/assets/img/covers/google-preferred-sources.jpg",
    coverAlt: "Souveraineté des données au Canada et gouvernance IA",
    body: [
      p(
        "e1",
        "Déployer Microsoft Copilot ou un assistant RAG interne sans gouvernance documentaire expose immédiatement les fichiers mal cloisonnés. La souveraineté et l’hygiène des données sont les fondations d’une IA d’entreprise fiable."
      ),
      h2("e2", "Résidence des données dans les régions Azure Canada"),
      p(
        "e3",
        "En configurant vos locataires Microsoft 365 et vos instances Azure OpenAI dans les régions Canada Centre (Toronto) et Canada Est (Québec), vos données restent hébergées au pays avec garantie de non-réentraînement des modèles publics."
      ),
      h2("e4", "Classification automatique et contrôle d’accès"),
      p(
        "e5",
        "Microsoft Purview permet de classifier automatiquement les documents financiers, RH et juridiques afin que seuls les utilisateurs autorisés puissent les interroger via vos outils IA."
      ),
    ],
  },
  {
    _id: "post-subventions-scale-ai-essor",
    title: "Subventions Scale AI, ESSOR et PCAN : financer jusqu’à 85 % de vos projets IA",
    slug: "subventions-scale-ai-essor-pcan-projets-ia",
    featured: false,
    publishedAt: "2026-09-24T14:00:00Z",
    readTime: "7 min",
    excerpt:
      "Critères d’admissibilité, dépenses couvertes, montage de dossier et cumul des programmes fédéraux et québécois pour accélérer votre transformation numérique.",
    categoryRef: "category-agents-ia",
    coverFile:
      "public/assets/img/covers/webflow-enterprise-what-you-get-what-it-costs-when-it-is-wrong.jpg",
    coverAlt: "Subventions Scale AI, ESSOR et PCAN au Québec",
    body: [
      p(
        "f1",
        "De nombreuses PME québécoises reportent leurs projets de modernisation TI et d’intelligence artificielle par crainte du budget initial, alors que plusieurs programmes publics remboursent une part majeure des investissements admissibles."
      ),
      h2("f2", "Quels projets sont admissibles ?"),
      p(
        "f3",
        "Les projets d’optimisation de la chaîne d’approvisionnement, d’automatisation par agents IA, d’analytique prédictive et d’intégration cloud/ERP figurent parmi les priorités financées par Scale AI, Investissement Québec (ESSOR) et les programmes fédéraux."
      ),
      h2("f4", "L’accompagnement clé en main de Stigma Technologies"),
      p(
        "f5",
        "Nos conseillers structurent votre feuille de route technique, chiffrent les livrables et coordonnent les pièces justificatives pour maximiser vos chances d’approbation rapide."
      ),
    ],
  },
];

async function uploadCover(relFilePath) {
  const absPath = path.join(webDir, relFilePath);
  if (!fs.existsSync(absPath)) {
    return null;
  }
  const stream = fs.createReadStream(absPath);
  const asset = await client.assets.upload("image", stream, {
    filename: path.basename(absPath),
  });
  return asset._id;
}

async function run() {
  console.log(`🚀 Initialisation Sanity (${projectId} / ${dataset})...`);

  const tx = client.transaction();
  for (const cat of categories) {
    tx.createOrReplace(cat);
  }
  tx.createOrReplace(defaultAuthor);
  await tx.commit();
  console.log(`✅ ${categories.length} catégories et 1 auteur créés.`);

  for (const post of starterPosts) {
    let mainImage;
    try {
      const assetId = await uploadCover(post.coverFile);
      if (assetId) {
        mainImage = {
          _type: "image",
          alt: post.coverAlt,
          applyBlueDither: false,
          asset: { _type: "reference", _ref: assetId },
        };
      }
    } catch (err) {
      console.warn(`⚠️ Image ignorée pour ${post.slug} :`, err.message);
    }

    await client.createOrReplace({
      _id: post._id,
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      featured: post.featured,
      publishedAt: post.publishedAt,
      readTime: post.readTime,
      excerpt: post.excerpt,
      category: { _type: "reference", _ref: post.categoryRef },
      author: { _type: "reference", _ref: "author-stigma-team" },
      ...(mainImage ? { mainImage } : {}),
      body: post.body,
    });
    console.log(`  ✓ Article publié : ${post.title}`);
  }

  console.log(
    `\n🎉 Terminé ! Ouvrez http://localhost:3000/blog et http://localhost:3000/studio.`
  );
}

run().catch((err) => {
  console.error("❌ Erreur lors de l'initialisation Sanity :", err.message);
  process.exit(1);
});
