"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import CloudflareTurnstile from "@/components/CloudflareTurnstile";
import "./QuoteFunnel.css";

type CategoryId = "ti" | "cyber" | "loi25" | "ia";

interface CategoryConfig {
  id: CategoryId;
  labelFr: string;
  labelEn: string;
}

interface PlanConfig {
  id: string;
  categoryId: CategoryId;
  chipFr: string;
  chipEn: string;
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
  baseServices: string[];
  includesFr: string[];
  includesEn: string[];
  grantEligible: boolean;
}

const CATEGORIES: CategoryConfig[] = [
  { id: "ti", labelFr: "Services Informatiques gérés", labelEn: "Managed IT Services" },
  { id: "cyber", labelFr: "Cybersécurité", labelEn: "Cybersecurity" },
  { id: "loi25", labelFr: "Conformité Loi 25", labelEn: "Law 25 Compliance" },
  { id: "ia", labelFr: "Intelligence artificielle", labelEn: "Artificial Intelligence" },
];

const PLANS: PlanConfig[] = [
  // 1. Services Informatiques gérés
  {
    id: "essentiel",
    categoryId: "ti",
    chipFr: "Essentiel",
    chipEn: "Essential",
    nameFr: "Services Informatiques Gérés",
    nameEn: "Proactive Managed IT",
    descFr: "Surveillance 24/7, Helpdesk illimité, Microsoft 365 et sauvegardes quotidiennes.",
    descEn: "24/7 monitoring, unlimited Helpdesk, Microsoft 365, and daily backups.",
    baseServices: ["managed-it", "helpdesk", "backup-dr"],
    includesFr: [
      "Surveillance 24/7 et maintenance préventive",
      "Soutien Helpdesk illimité au Québec",
      "Gestion des accès et licences Microsoft 365",
      "Sauvegardes automatisées et vérifiées",
      "Revue stratégique trimestrielle",
    ],
    includesEn: [
      "24/7 monitoring and preventive maintenance",
      "Unlimited bilingual Helpdesk support",
      "Access and Microsoft 365 license management",
      "Automated daily verified backups",
      "Quarterly strategic IT review",
    ],
    grantEligible: false,
  },
  {
    id: "securite-continuite",
    categoryId: "ti",
    chipFr: "Avancé",
    chipEn: "Advanced",
    nameFr: "TI gérées, EDR & Continuité",
    nameEn: "Managed IT, EDR & Continuity",
    descFr: "Tout Essentiel + cybersécurité EDR, sauvegardes immuables, continuité et HRM de base (formation ciblée).",
    descEn: "All Essential + EDR cybersecurity, immutable backups, continuity, and core HRM awareness training.",
    baseServices: ["managed-it", "helpdesk", "edr-xdr", "backup-dr", "hrm"],
    includesFr: [
      "Tout le forfait Essentiel inclus",
      "Cybersécurité proactive avec EDR (SentinelOne / Bitdefender)",
      "HRM de base : micro-formations automatisées et ciblées selon les lacunes",
      "Sauvegardes immuables Veeam / Acronis vérifiées",
      "Gestion de la continuité & reprise après sinistre (PCA/PRA)",
      "Rapport mensuel de sécurité et de conformité",
    ],
    includesEn: [
      "Everything in Essential included",
      "Proactive EDR cybersecurity (SentinelOne / Bitdefender)",
      "Core HRM: automated, personalized micro-learning by knowledge gap",
      "Verified immutable Veeam / Acronis backups",
      "Business continuity & disaster recovery (BC/DR)",
      "Monthly security and compliance report",
    ],
    grantEligible: true,
  },
  {
    id: "expert",
    categoryId: "ti",
    chipFr: "Expert",
    chipEn: "Expert",
    nameFr: "TI gérées, XDR & Modules avancés",
    nameEn: "Managed IT, XDR & Advanced",
    descFr: "Tout Avancé + XDR avancé, SOC 24/7, Proofpoint, HRM avancé complet et gouvernance Loi 25.",
    descEn: "All Advanced + advanced XDR, 24/7 SOC, Proofpoint, full advanced HRM, and Law 25.",
    baseServices: ["managed-it", "helpdesk", "edr-xdr", "soc", "email-security", "hrm", "loi-25", "backup-dr"],
    includesFr: [
      "Tout le forfait Avancé inclus",
      "Protection XDR avancée et surveillance SOC 24/7",
      "Sécurité courriel Proofpoint & anti-hameçonnage",
      "HRM avancé : formations ciblées, simulations d’hameçonnage avec coaching instantané, surveillance Dark Web des identifiants et score de risque humain en temps réel",
      "Modules avancés de gouvernance Loi 25 & vCISO",
    ],
    includesEn: [
      "Everything in Advanced included",
      "Advanced XDR defense and 24/7 SOC monitoring",
      "Proofpoint email security & anti-phishing",
      "Advanced HRM: targeted training, phishing simulations with instant coaching, Dark Web credential monitoring, and live unified human risk score",
      "Advanced Law 25 governance & vCISO modules",
    ],
    grantEligible: true,
  },

  // 2. Cybersécurité
  {
    id: "avance",
    categoryId: "cyber",
    chipFr: "Avancé",
    chipEn: "Advanced",
    nameFr: "Cybersécurité Adaptative",
    nameEn: "Adaptive Cybersecurity",
    descFr: "EDR/XDR SentinelOne & Bitdefender, courriel Proofpoint, Dark Web et réponse 24/7.",
    descEn: "SentinelOne & Bitdefender EDR/XDR, Proofpoint email, Dark Web, and 24/7 response.",
    baseServices: ["edr-xdr", "email-security", "soc"],
    includesFr: [
      "EDR/XDR autonome SentinelOne & Bitdefender",
      "Filtrage courriel Proofpoint anti-hameçonnage",
      "Surveillance proactive du Dark Web",
      "Intervention prioritaire 24/7 en cas d’alerte",
      "Rapport mensuel de posture de sécurité",
    ],
    includesEn: [
      "Autonomous SentinelOne & Bitdefender EDR/XDR",
      "Proofpoint advanced anti-phishing shield",
      "Proactive Dark Web monitoring",
      "Priority 24/7 incident response",
      "Monthly security posture report",
    ],
    grantEligible: true,
  },
  {
    id: "hrm",
    categoryId: "cyber",
    chipFr: "HRM",
    chipEn: "HRM",
    nameFr: "Human Risk Management",
    nameEn: "Human Risk Management",
    descFr: "Score de risque humain, simulations d’hameçonnage, formation continue et politiques.",
    descEn: "Human risk scoring, phishing simulations, continuous training, and policy tracking.",
    baseServices: ["hrm", "email-security"],
    includesFr: [
      "Score de risque individuel et par département",
      "Simulations d’hameçonnage automatisées",
      "Micro-formations bilingues continues",
      "Gestion des politiques et preuves d’adhésion",
      "Tableau de bord exécutif pour la direction",
    ],
    includesEn: [
      "Individual and department risk scoring",
      "Automated phishing simulations",
      "Continuous bilingual micro-trainings",
      "Policy distribution and acknowledgment tracking",
      "Executive risk dashboard",
    ],
    grantEligible: false,
  },
  {
    id: "soc-zerotrust",
    categoryId: "cyber",
    chipFr: "SOC 24/7",
    chipEn: "SOC 24/7",
    nameFr: "Surveillance SOC & Zero-Trust",
    nameEn: "SOC Monitoring & Zero-Trust",
    descFr: "Détection continue des menaces, durcissement Zero-Trust et dossier cyberassurance.",
    descEn: "Continuous threat detection, Zero-Trust hardening, and cyber insurance readiness.",
    baseServices: ["soc", "edr-xdr"],
    includesFr: [
      "Supervision SOC 24/7/365 des événements",
      "Durcissement Zero-Trust des accès et identités",
      "Chasse proactive aux menaces et isolation",
      "Préparation et preuves pour cyberassurances",
      "Revue trimestrielle des vulnérabilités",
    ],
    includesEn: [
      "24/7/365 SOC event monitoring",
      "Zero-Trust identity and access hardening",
      "Proactive threat hunting and isolation",
      "Cyber insurance readiness documentation",
      "Quarterly vulnerability review",
    ],
    grantEligible: true,
  },

  // 3. Conformité Loi 25
  {
    id: "diagnostic-loi25",
    categoryId: "loi25",
    chipFr: "Diagnostic",
    chipEn: "Assessment",
    nameFr: "Audit & Feuille de route Loi 25",
    nameEn: "Law 25 Audit & Roadmap",
    descFr: "Évaluation complète des 16 critères CAI, écarts prioritaires et plan d’action 90 jours.",
    descEn: "Full 16-criteria CAI assessment, priority gaps, and 90-day remediation plan.",
    baseServices: ["loi-25"],
    includesFr: [
      "Audit des 4 piliers officiels de la CAI",
      "Cartographie des renseignements personnels",
      "Matrice de risques et écarts prioritaires",
      "Feuille de route budgétée sur 90 jours",
      "Restitution exécutive auprès du RPRP",
    ],
    includesEn: [
      "Audit across the 4 official CAI pillars",
      "Personal information data mapping",
      "Risk matrix and priority gaps",
      "Budgeted 90-day remediation roadmap",
      "Executive briefing with Privacy Officer",
    ],
    grantEligible: true,
  },
  {
    id: "conformite-loi25",
    categoryId: "loi25",
    chipFr: "Conformité",
    chipEn: "Compliance",
    nameFr: "Mise en conformité complète",
    nameEn: "Full Compliance Program",
    descFr: "Registre des incidents, politiques, ÉFVP, encadrement RPRP et preuves d’audit.",
    descEn: "Incident register, policies, PIAs, Privacy Officer support, and audit evidence.",
    baseServices: ["loi-25", "edr-xdr"],
    includesFr: [
      "Rédaction des politiques et avis de confidentialité",
      "Mise en place du registre des incidents",
      "Accompagnement aux ÉFVP (projets TI et IA)",
      "Revue des transferts hors Québec (art. 17)",
      "Dossier documentaire prêt pour audit CAI",
    ],
    includesEn: [
      "Privacy policy and notice drafting",
      "Incident register implementation",
      "PIA support for IT and AI projects",
      "Out-of-Quebec transfer review (s. 17)",
      "Audit-ready CAI documentation package",
    ],
    grantEligible: true,
  },
  {
    id: "gouvernance-loi25",
    categoryId: "loi25",
    chipFr: "Continu",
    chipEn: "Ongoing",
    nameFr: "Gouvernance Loi 25 continue",
    nameEn: "Ongoing Law 25 Governance",
    descFr: "Suivi trimestriel, formations annuelles, veille réglementaire et support RPRP.",
    descEn: "Quarterly reviews, annual staff training, regulatory watch, and Privacy Officer backup.",
    baseServices: ["loi-25", "hrm"],
    includesFr: [
      "Revue trimestrielle de conformité et registre",
      "Formation annuelle des employés et nouveaux",
      "Mise à jour des ÉFVP selon nouveaux outils",
      "Support aux demandes d’accès ou incidents",
      "Rapport annuel pour la haute direction",
    ],
    includesEn: [
      "Quarterly compliance and register review",
      "Annual training for staff and new hires",
      "Updated PIAs for newly adopted tools",
      "Support for access requests or incidents",
      "Annual leadership compliance report",
    ],
    grantEligible: false,
  },

  // 4. Intelligence artificielle
  {
    id: "sprint-fde",
    categoryId: "ia",
    chipFr: "Sprint 30 j",
    chipEn: "30-Day Sprint",
    nameFr: "Ingénierie IA embarquée (FDE)",
    nameEn: "Forward-Deployed AI (FDE)",
    descFr: "Audit opérationnel gratuit et premier agent IA connecté à vos outils en 30 jours.",
    descEn: "Free operational audit and first AI agent connected to your stack in 30 days.",
    baseServices: ["fde", "ai-agents"],
    includesFr: [
      "Audit gratuit des processus automatisables",
      "Premier agent IA en production en 30 jours",
      "Connexion ERP, CRM, M365, Acomba ou Avantage",
      "Hébergement souverain Canada (zéro fuite)",
      "Code 100 % propriété de votre entreprise",
    ],
    includesEn: [
      "Free workflow automation audit",
      "First AI agent live in 30 days",
      "Connected to ERP, CRM, M365, Acomba/Avantage",
      "Sovereign Canadian hosting (zero leak)",
      "Code 100% owned by your company",
    ],
    grantEligible: true,
  },
  {
    id: "agents-ia",
    categoryId: "ia",
    chipFr: "Agents IA",
    chipEn: "AI Agents",
    nameFr: "Déploiement d’agents autonomes",
    nameEn: "Autonomous AI Agents",
    descFr: "Automatisation multi-processus, agents RAG internes et gouvernance RBAC / Loi 25.",
    descEn: "Multi-workflow automation, internal RAG agents, and RBAC / Law 25 governance.",
    baseServices: ["ai-agents", "fde"],
    includesFr: [
      "Agents documentaires RAG respectant vos droits",
      "Automatisation factures, soumissions et tickets",
      "Validation humaine sur actions sensibles",
      "Journalisation complète pour audits Loi 25",
      "Montage d’admissibilité Scale AI / ESSOR",
    ],
    includesEn: [
      "Permission-aware internal RAG agents",
      "Automated invoicing, quoting, and triage",
      "Human-in-the-loop for sensitive actions",
      "Full execution logging for Law 25 audits",
      "Scale AI / ESSOR eligibility structuring",
    ],
    grantEligible: true,
  },
  {
    id: "entreprise-mip",
    categoryId: "ia",
    chipFr: "Entreprise (MIP)",
    chipEn: "Enterprise (MIP)",
    nameFr: "Modèle MIP complet",
    nameEn: "Full MIP Model",
    descFr: "TI gérées + Cybersécurité Loi 25 + agents IA sur mesure + subventions Scale AI / ESSOR.",
    descEn: "Managed IT + Law 25 Cyber + custom AI agents + Scale AI / ESSOR grants.",
    baseServices: ["managed-it", "loi-25", "ai-agents", "fde", "scale-ai"],
    includesFr: [
      "Forfaits TI Essentiel et Cyber Avancé inclus",
      "Double agent Stigma Assist & Stigma Sentinel",
      "Gouvernance et structuration des données IA",
      "Dossiers Scale AI & ESSOR (cumul jusqu’à 85 %)",
      "Alignement stratégique bimensuel",
    ],
    includesEn: [
      "Essential IT & Advanced Cyber plans included",
      "Dual Stigma Assist & Stigma Sentinel agents",
      "Enterprise AI data governance & structuring",
      "Scale AI & ESSOR grants (up to 85% stacked)",
      "Bi-weekly strategic alignment reviews",
    ],
    grantEligible: true,
  },
];

interface AddonOption {
  id: string;
  labelFr: string;
  labelEn: string;
}

const ALL_ADDONS: Record<string, AddonOption> = {
  "cloud-azure": { id: "cloud-azure", labelFr: "Migration Cloud & Azure", labelEn: "Cloud & Azure Migration" },
  "edr-xdr": { id: "edr-xdr", labelFr: "Protection EDR/XDR", labelEn: "EDR/XDR Protection" },
  "soc": { id: "soc", labelFr: "Mise à niveau XDR & SOC 24/7", labelEn: "Upgrade to XDR & 24/7 SOC" },
  "email-security": { id: "email-security", labelFr: "Sécurité courriel Proofpoint", labelEn: "Proofpoint Email Security" },
  "hrm": { id: "hrm", labelFr: "Human Risk Management (HRM)", labelEn: "Human Risk Management (HRM)" },
  "hrm-advanced": { id: "hrm", labelFr: "HRM avancé (hameçonnage & Dark Web)", labelEn: "Advanced HRM (Phishing & Dark Web)" },
  "backup-dr": { id: "backup-dr", labelFr: "Sauvegardes immuables Veeam", labelEn: "Immutable Veeam Backups" },
  "loi-25": { id: "loi-25", labelFr: "Audit Loi 25", labelEn: "Law 25 Audit" },
  "efvp": { id: "loi-25", labelFr: "Accompagnement ÉFVP (TI / IA)", labelEn: "PIA Support (IT / AI)" },
  "policies": { id: "loi-25", labelFr: "Politiques & registre Loi 25", labelEn: "Law 25 Policies & Register" },
  "managed-it": { id: "managed-it", labelFr: "Soutien TI géré 24/7", labelEn: "24/7 Managed IT Support" },
  "fde": { id: "fde", labelFr: "Sprint IA / FDE (30 j)", labelEn: "AI Sprint / FDE (30d)" },
  "ai-agents": { id: "ai-agents", labelFr: "Agents IA autonomes", labelEn: "Autonomous AI Agents" },
  "ai-agents-extra": { id: "ai-agents", labelFr: "Agents IA additionnels", labelEn: "Additional AI Agents" },
  "scale-ai": { id: "scale-ai", labelFr: "Subventions Scale AI / ESSOR", labelEn: "Scale AI / ESSOR Grants" },
  "ai-training": { id: "ai-training", labelFr: "Formation Microsoft Copilot", labelEn: "Microsoft Copilot Training" },
  "legacy-bridge": { id: "legacy-bridge", labelFr: "Passerelle ERP / Acomba / CRM", labelEn: "ERP / Acomba / CRM Bridge" },
  "networking": { id: "managed-it", labelFr: "Réseautique & Wi-Fi multi-sites", labelEn: "Multi-site Networking & Wi-Fi" },
};

const ADDON_KEYS_BY_PLAN: Record<string, string[]> = {
  // Services Informatiques gérés
  essentiel: ["cloud-azure", "edr-xdr", "hrm", "backup-dr", "loi-25", "fde"],
  "securite-continuite": ["cloud-azure", "soc", "email-security", "hrm-advanced", "loi-25", "fde"],
  expert: ["cloud-azure", "fde", "ai-agents", "scale-ai", "ai-training", "networking"],
  // Cybersécurité
  avance: ["cloud-azure", "hrm-advanced", "loi-25", "backup-dr", "managed-it", "scale-ai"],
  hrm: ["edr-xdr", "email-security", "soc", "loi-25", "cloud-azure", "ai-training"],
  "soc-zerotrust": ["email-security", "hrm-advanced", "loi-25", "backup-dr", "managed-it", "fde"],
  // Conformité Loi 25
  "diagnostic-loi25": ["policies", "efvp", "edr-xdr", "hrm", "cloud-azure", "scale-ai"],
  "conformite-loi25": ["hrm", "edr-xdr", "backup-dr", "email-security", "ai-training", "fde"],
  "gouvernance-loi25": ["efvp", "soc", "email-security", "backup-dr", "fde", "scale-ai"],
  // Intelligence artificielle
  "sprint-fde": ["scale-ai", "efvp", "ai-agents-extra", "ai-training", "cloud-azure", "edr-xdr"],
  "agents-ia": ["scale-ai", "efvp", "legacy-bridge", "ai-training", "cloud-azure", "managed-it"],
  "entreprise-mip": ["legacy-bridge", "ai-agents-extra", "ai-training", "networking", "cloud-azure", "scale-ai"],
};

function getAddonsForPlan(
  planId: string,
  isEn: boolean
): Array<{ key: string; id: string; label: string }> {
  const keys = ADDON_KEYS_BY_PLAN[planId] || ADDON_KEYS_BY_PLAN.essentiel!;
  return keys
    .map((key) => ({ key, item: ALL_ADDONS[key] }))
    .filter((entry): entry is { key: string; item: AddonOption } => Boolean(entry.item))
    .map(({ key, item }) => ({
      key,
      id: item.id,
      label: isEn ? item.labelEn : item.labelFr,
    }));
}

function resolveInitialSelection(
  rawPlan: string | null,
  rawCat: string | null
): { categoryId: CategoryId; planId: string } {
  const p = (rawPlan || "").toLowerCase().trim();
  const c = (rawCat || "").toLowerCase().trim();

  // Direct alias matches from homepage links & legacy query params
  const planAliases: Record<string, string> = {
    essentiel: "essentiel",
    essential: "essentiel",
    "securite-continuite": "securite-continuite",
    "security-continuity": "securite-continuite",
    "cloud-continuite": "securite-continuite",
    "cloud-continuity": "securite-continuite",
    expert: "expert",
    comanage: "expert",
    "co-managed": "expert",
    avance: "avance",
    advanced: "avance",
    cyber: "avance",
    hrm: "hrm",
    "soc-zerotrust": "soc-zerotrust",
    soc: "soc-zerotrust",
    "diagnostic-loi25": "diagnostic-loi25",
    "conformite-loi25": "conformite-loi25",
    "gouvernance-loi25": "gouvernance-loi25",
    "sprint-fde": "sprint-fde",
    fde: "sprint-fde",
    "agents-ia": "agents-ia",
    "ai-agents": "agents-ia",
    "entreprise-mip": "entreprise-mip",
    "enterprise-mip": "entreprise-mip",
    entreprise: "entreprise-mip",
    enterprise: "entreprise-mip",
    mip: "entreprise-mip",
  };

  if (p && planAliases[p]) {
    const matched = PLANS.find((item) => item.id === planAliases[p]);
    if (matched) return { categoryId: matched.categoryId, planId: matched.id };
  }

  const catAliases: Record<string, CategoryId> = {
    ti: "ti",
    it: "ti",
    cyber: "cyber",
    cybersecurite: "cyber",
    cybersecurity: "cyber",
    loi25: "loi25",
    law25: "loi25",
    "loi-25": "loi25",
    ia: "ia",
    ai: "ia",
  };

  if (c && catAliases[c]) {
    const catId = catAliases[c]!;
    const first = PLANS.find((item) => item.categoryId === catId) || PLANS[0]!;
    return { categoryId: catId, planId: first.id };
  }

  return { categoryId: "ti", planId: "essentiel" };
}

export default function QuoteFunnelClient({
  lang = "fr",
}: {
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("ti");
  const [selectedPlan, setSelectedPlan] = useState<string>("essentiel");
  const addons = useMemo(
    () => getAddonsForPlan(selectedPlan, isEn),
    [selectedPlan, isEn]
  );
  const [usersRange, setUsersRange] = useState(
    isEn ? "11 to 50 employees" : "11 à 50 employés"
  );
  const [sitesCount, setSitesCount] = useState(isEn ? "1 office" : "1 site");
  const [industry, setIndustry] = useState(
    isEn ? "Professional Services" : "Services professionnels"
  );
  const [timing, setTiming] = useState(
    isEn ? "Within 1 to 3 months" : "D'ici 1 à 3 mois"
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [notes, setNotes] = useState("");
  const [websiteConfirmation, setWebsiteConfirmation] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const rawPlan = params.get("forfait") || params.get("plan");
      const rawCat = params.get("categorie") || params.get("category");
      if (rawPlan || rawCat) {
        const init = resolveInitialSelection(rawPlan, rawCat);
        setSelectedCategory(init.categoryId);
        setSelectedPlan(init.planId);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId);
    const validKeys = new Set(getAddonsForPlan(planId, isEn).map((a) => a.key));
    setSelectedAddons((prev) => prev.filter((k) => validKeys.has(k)));
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setSelectedCategory(catId);
    const firstInCat = PLANS.find((p) => p.categoryId === catId);
    if (firstInCat) {
      handleSelectPlan(firstInCat.id);
    }
  };

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const categoryPlans = useMemo(
    () => PLANS.filter((p) => p.categoryId === selectedCategory),
    [selectedCategory]
  );

  const activePlan = useMemo(
    () => PLANS.find((p) => p.id === selectedPlan) || PLANS[0]!,
    [selectedPlan]
  );

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activePlan.categoryId) || CATEGORIES[0]!,
    [activePlan.categoryId]
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !company.trim()
    ) {
      setErrorText(
        isEn
          ? "Please enter your full name, a valid work email, and your company name."
          : "Veuillez indiquer votre nom complet, un courriel professionnel valide et le nom de votre entreprise."
      );
      return;
    }

    if (!consentAccepted) {
      setErrorText(
        isEn
          ? "Please check the consent box to allow us to process your quote request under Law 25."
          : "Veuillez cocher la case de consentement afin de nous autoriser à traiter votre demande de soumission conformément à la Loi 25."
      );
      return;
    }

    setSubmitting(true);
    setErrorText(null);

    const chosenAddons = addons.filter((a) => selectedAddons.includes(a.key));
    const services = Array.from(
      new Set([...activePlan.baseServices, ...chosenAddons.map((a) => a.id)])
    );
    const addonLabels = chosenAddons.map((a) => a.label);
    const catLabel = isEn ? activeCategory.labelEn : activeCategory.labelFr;
    const planLabel = isEn
      ? `${activePlan.chipEn} — ${activePlan.nameEn}`
      : `${activePlan.chipFr} — ${activePlan.nameFr}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          website: website.trim() || undefined,
          websiteConfirmation: websiteConfirmation.trim() || undefined,
          turnstileToken: turnstileToken || undefined,
          followUpConsent: consentAccepted,
          engagement: selectedAddons.length > 0 ? "both" : "monthly",
          services,
          companySize: usersRange,
          industry,
          timing,
          source: isEn
            ? `Quote Funnel (stigmatech.ca/en/quote?category=${activeCategory.id}&plan=${activePlan.id})`
            : `Tunnel Soumission (stigmatech.ca/soumission?categorie=${activeCategory.id}&forfait=${activePlan.id})`,
          dealTitle: isEn
            ? `${company.trim()} — Quote ${activePlan.chipEn} · ${catLabel} (${usersRange})`
            : `${company.trim()} — Soumission ${activePlan.chipFr} · ${catLabel} (${usersRange})`,
          nextStep: isEn
            ? `Prepare & send tailored quote for ${activePlan.chipEn} (${catLabel}) within 24 business hours`
            : `Préparer et envoyer la soumission personnalisée ${activePlan.chipFr} (${catLabel}) sous 24 h ouvrables`,
          goals: [
            `${isEn ? "Category" : "Catégorie"} : ${catLabel}.`,
            `${isEn ? "Selected plan" : "Forfait choisi"} : ${planLabel}.`,
            `${isEn ? "Offices / sites" : "Sites / bureaux"} : ${sitesCount}.`,
            addonLabels.length > 0
              ? `${isEn ? "Selected add-ons" : "Options complémentaires"} : ${addonLabels.join(", ")}.`
              : "",
            phone.trim()
              ? `${isEn ? "Phone" : "Téléphone"} : ${phone.trim()}.`
              : "",
            notes.trim() ||
              (isEn
                ? "Free evaluation & custom quote request."
                : "Demande d'évaluation gratuite et de soumission personnalisée."),
          ]
            .filter(Boolean)
            .join(" "),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(
          data.error ||
            (isEn
              ? "Unable to submit your request right now."
              : "Impossible de transmettre votre demande pour le moment.")
        );
      }

      setSubmitted(true);
      setTurnstileResetKey((k) => k + 1);
    } catch (err) {
      setTurnstileResetKey((k) => k + 1);
      setErrorText(
        err instanceof Error
          ? err.message
          : isEn
            ? "An error occurred. Please call us at +1 (844) 978-4462."
            : "Une erreur est survenue. Appelez-nous au +1 (844) 978-4462."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="qf"
      aria-label={
        isEn
          ? "Quote and free evaluation funnel"
          : "Tunnel d'évaluation gratuite et de soumission"
      }
    >
      <div className="container qf__grid">
        <div className="qf__panel">
          {submitted ? (
            <div className="qf__success" role="status">
              <div className="qf__success-badge" aria-hidden="true">
                ✓
              </div>
              <h2>
                {isEn
                  ? "Evaluation request registered"
                  : "Votre demande d’évaluation est enregistrée"}
              </h2>
              <p>
                {isEn ? (
                  <>
                    Thank you, <strong>{fullName}</strong>. Your profile for{" "}
                    <strong>
                      {activeCategory.labelEn} — {activePlan.chipEn}
                    </strong>{" "}
                    ({usersRange}) has been added to our CRM. A senior advisor
                    in Montreal will prepare and send your custom quote within{" "}
                    <strong>24 business hours</strong>.
                  </>
                ) : (
                  <>
                    Merci, <strong>{fullName}</strong>. Votre profil pour{" "}
                    <strong>
                      {activeCategory.labelFr} — {activePlan.chipFr}
                    </strong>{" "}
                    ({usersRange}) a bien été transmis à notre CRM. Un
                    conseiller principal à Montréal préparera et vous enverra
                    votre soumission personnalisée sous{" "}
                    <strong>24 heures ouvrables</strong>.
                  </>
                )}
              </p>
              <div className="qf__success-actions">
                <a
                  className="btn btn--blue"
                  href={isEn ? "/en/schedule" : "/rendez-vous"}
                >
                  <span className="btn__label">
                    {isEn
                      ? "Book a 30-min scoping call"
                      : "Réserver un appel de 30 min"}
                  </span>
                  <span className="btn__arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </a>
                <a
                  className="qf__back"
                  href={isEn ? "/en/law-25-diagnostic" : "/diagnostic-loi-25"}
                >
                  {isEn
                    ? "Run the free Law 25 diagnostic"
                    : "Faire le diagnostic Loi 25 gratuit"}
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="qf__stepper" aria-label={isEn ? "Steps" : "Étapes"}>
                <div className="qf__step" data-active={step === 1} data-done={step === 2}>
                  <span className="qf__step-num">{step === 2 ? "✓" : "1"}</span>
                  <span>
                    {isEn ? "Category & Plan" : "Catégorie & forfait"}
                  </span>
                </div>
                <div className="qf__step" data-active={step === 2}>
                  <span className="qf__step-num">2</span>
                  <span>
                    {isEn ? "Details & Quote" : "Coordonnées & soumission"}
                  </span>
                </div>
              </div>

              {step === 1 ? (
                <div>
                  <h2 className="qf__section-title">
                    {isEn
                      ? "Configure your free evaluation"
                      : "Configurez votre évaluation gratuite"}
                  </h2>
                  <p className="qf__section-sub">
                    {isEn
                      ? "Choose a service category, then select the plan that best fits your organization to receive a tailored, no-obligation quote."
                      : "Choisissez une catégorie de service, puis sélectionnez le forfait adapté à votre organisation pour recevoir une soumission sur mesure, sans engagement."}
                  </p>

                  <span className="qf__cats-label">
                    {isEn ? "1. Choose a category" : "1. Choisissez une catégorie"}
                  </span>
                  <div
                    className="qf__cats"
                    role="tablist"
                    aria-label={isEn ? "Service categories" : "Catégories de services"}
                  >
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={selectedCategory === cat.id}
                        className="qf__cat"
                        data-active={selectedCategory === cat.id}
                        onClick={() => handleSelectCategory(cat.id)}
                      >
                        {isEn ? cat.labelEn : cat.labelFr}
                      </button>
                    ))}
                  </div>

                  <span className="qf__cats-label">
                    {isEn
                      ? `2. Available plans — ${activeCategory.labelEn}`
                      : `2. Forfaits disponibles — ${activeCategory.labelFr}`}
                  </span>
                  <div
                    className="qf__plans"
                    role="radiogroup"
                    aria-label={isEn ? "Available plans" : "Forfaits disponibles"}
                  >
                    {categoryPlans.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        role="radio"
                        aria-checked={selectedPlan === plan.id}
                        className="qf__plan"
                        data-selected={selectedPlan === plan.id}
                        onClick={() => handleSelectPlan(plan.id)}
                      >
                        <span className="qf__plan-chip">
                          {isEn ? plan.chipEn : plan.chipFr}
                        </span>
                        <span className="qf__plan-name">
                          {isEn ? plan.nameEn : plan.nameFr}
                        </span>
                        <span className="qf__plan-desc">
                          {isEn ? plan.descEn : plan.descFr}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="qf__fields">
                    <div className="qf__field">
                      <label htmlFor="qf-users">
                        {isEn ? "Number of users / seats" : "Nombre d’utilisateurs / postes"}
                      </label>
                      <select
                        id="qf-users"
                        value={usersRange}
                        onChange={(e) => setUsersRange(e.target.value)}
                      >
                        {isEn ? (
                          <>
                            <option>1 to 10 employees</option>
                            <option>11 to 50 employees</option>
                            <option>51 to 200 employees</option>
                            <option>201 to 500 employees</option>
                            <option>500+ employees</option>
                          </>
                        ) : (
                          <>
                            <option>1 à 10 employés</option>
                            <option>11 à 50 employés</option>
                            <option>51 à 200 employés</option>
                            <option>201 à 500 employés</option>
                            <option>Plus de 500 employés</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="qf__field">
                      <label htmlFor="qf-sites">
                        {isEn ? "Number of offices / sites" : "Nombre de sites / bureaux"}
                      </label>
                      <select
                        id="qf-sites"
                        value={sitesCount}
                        onChange={(e) => setSitesCount(e.target.value)}
                      >
                        {isEn ? (
                          <>
                            <option>1 office</option>
                            <option>2 to 3 offices</option>
                            <option>4+ offices / multi-site</option>
                          </>
                        ) : (
                          <>
                            <option>1 site</option>
                            <option>2 à 3 sites</option>
                            <option>4 sites et plus</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="qf__field">
                      <label htmlFor="qf-industry">
                        {isEn ? "Industry" : "Secteur d’activité"}
                      </label>
                      <select
                        id="qf-industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                      >
                        {isEn ? (
                          <>
                            <option>Professional Services</option>
                            <option>Insurance &amp; Legal</option>
                            <option>Financial Services &amp; FinTech</option>
                            <option>Manufacturing &amp; Industrial</option>
                            <option>Distribution &amp; Logistics</option>
                            <option>Construction &amp; Real Estate</option>
                            <option>Healthcare &amp; Clinics</option>
                            <option>Other industry</option>
                          </>
                        ) : (
                          <>
                            <option>Services professionnels</option>
                            <option>Assurances &amp; Juridique</option>
                            <option>Services financiers &amp; FinTech</option>
                            <option>Manufacturier &amp; Industriel</option>
                            <option>Distribution &amp; Logistique</option>
                            <option>Construction &amp; Immobilier</option>
                            <option>Santé &amp; Cliniques</option>
                            <option>Autre secteur</option>
                          </>
                        )}
                      </select>
                    </div>

                    <div className="qf__field">
                      <label htmlFor="qf-timing">
                        {isEn ? "Target timeline" : "Échéancier souhaité"}
                      </label>
                      <select
                        id="qf-timing"
                        value={timing}
                        onChange={(e) => setTiming(e.target.value)}
                      >
                        {isEn ? (
                          <>
                            <option>ASAP / Urgent</option>
                            <option>Within 1 to 3 months</option>
                            <option>In 3+ months</option>
                            <option>Exploring / Comparing quotes</option>
                          </>
                        ) : (
                          <>
                            <option>Dès que possible / Urgent</option>
                            <option>D&apos;ici 1 à 3 mois</option>
                            <option>Dans plus de 3 mois</option>
                            <option>Exploration / Comparaison</option>
                          </>
                        )}
                      </select>
                    </div>
                  </div>

                  <div className="qf__addons">
                    <span className="qf__addons-label">
                      {isEn
                        ? "Additional needs to include in your quote (optional)"
                        : "Besoins complémentaires à inclure dans la soumission (facultatif)"}
                    </span>
                    <div className="qf__pills">
                      {addons.map((addon) => (
                        <button
                          key={addon.key}
                          type="button"
                          className="qf__pill"
                          data-selected={selectedAddons.includes(addon.key)}
                          aria-pressed={selectedAddons.includes(addon.key)}
                          onClick={() => toggleAddon(addon.key)}
                        >
                          {selectedAddons.includes(addon.key) ? "✓ " : "+ "}
                          {addon.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="qf__actions">
                    <span />
                    <button
                      type="button"
                      className="btn btn--blue"
                      onClick={() => setStep(2)}
                    >
                      <span className="btn__label">
                        {isEn
                          ? "Continue to my details"
                          : "Continuer vers mes coordonnées"}
                      </span>
                      <span className="btn__arrow" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 17 17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="qf__hp" aria-hidden="true">
                    <label htmlFor="qf-hp">Website confirmation</label>
                    <input
                      id="qf-hp"
                      name="websiteConfirmation"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteConfirmation}
                      onChange={(e) => setWebsiteConfirmation(e.target.value)}
                    />
                  </div>

                  <h2 className="qf__section-title">
                    {isEn
                      ? "Where should we send your custom quote?"
                      : "Où envoyer votre soumission personnalisée ?"}
                  </h2>
                  <p className="qf__section-sub">
                    {isEn
                      ? "Your evaluation is registered directly in our system so a Montreal advisor can deliver your quote within 24 business hours."
                      : "Votre évaluation est enregistrée directement dans notre CRM afin qu’un conseiller à Montréal vous transmette votre soumission sous 24 heures ouvrables."}
                  </p>

                  <div className="qf__fields">
                    <div className="qf__field">
                      <label htmlFor="qf-name">
                        {isEn ? "Full name *" : "Nom complet *"}
                      </label>
                      <input
                        id="qf-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isEn ? "e.g. Sarah Tremblay" : "ex. : Marie-Ève Tremblay"}
                      />
                    </div>
                    <div className="qf__field">
                      <label htmlFor="qf-email">
                        {isEn ? "Work email *" : "Courriel professionnel *"}
                      </label>
                      <input
                        id="qf-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isEn ? "e.g. stremblay@company.ca" : "ex. : metremblay@entreprise.ca"}
                      />
                    </div>
                    <div className="qf__field">
                      <label htmlFor="qf-company">
                        {isEn ? "Company *" : "Entreprise *"}
                      </label>
                      <input
                        id="qf-company"
                        type="text"
                        required
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={isEn ? "e.g. Quebec Industrial Group" : "ex. : Groupe Industriel QC"}
                      />
                    </div>
                    <div className="qf__field">
                      <label htmlFor="qf-phone">
                        {isEn ? (
                          <>Phone <span>(optional)</span></>
                        ) : (
                          <>Téléphone <span>(facultatif)</span></>
                        )}
                      </label>
                      <input
                        id="qf-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="ex. : (514) 555-0192"
                      />
                    </div>
                    <div className="qf__field qf__field--full">
                      <label htmlFor="qf-website">
                        {isEn ? (
                          <>Company website URL <span>(optional)</span></>
                        ) : (
                          <>Site web de l&apos;entreprise <span>(facultatif)</span></>
                        )}
                      </label>
                      <input
                        id="qf-website"
                        type="url"
                        autoComplete="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder={isEn ? "e.g. https://company.ca" : "ex. : https://entreprise.ca"}
                      />
                    </div>
                    <div className="qf__field qf__field--full">
                      <label htmlFor="qf-notes">
                        {isEn ? (
                          <>Specific priorities or questions <span>(optional)</span></>
                        ) : (
                          <>Priorités ou questions particulières <span>(facultatif)</span></>
                        )}
                      </label>
                      <textarea
                        id="qf-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isEn
                            ? "Current IT setup, renewal date, Law 25 deadline, AI workflows..."
                            : "Environnement TI actuel, échéance de renouvellement, priorité Loi 25, besoins IA..."
                        }
                      />
                    </div>
                  </div>

                  <CloudflareTurnstile
                    onTokenChange={handleTurnstileToken}
                    resetKey={turnstileResetKey}
                  />

                  <label className="qf__consent" htmlFor="qf-consent">
                    <input
                      id="qf-consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                    />
                    <span>
                      {isEn ? (
                        <>
                          I explicitly consent to Stigma Technologies Inc.
                          collecting and using the information entered to
                          prepare my free evaluation and custom quote, including
                          any necessary transfer outside Quebec following a
                          Privacy Impact Assessment (Law 25). I may withdraw my
                          consent at any time via{" "}
                          <a href="mailto:confidentialite@stigmatech.ca">
                            confidentialite@stigmatech.ca
                          </a>
                          . <a href="/en/privacy">Privacy Policy</a>.
                        </>
                      ) : (
                        <>
                          Je consens explicitement à ce que Stigma Technologies
                          Inc. recueille et utilise les renseignements fournis
                          pour préparer mon évaluation gratuite et ma
                          soumission, y compris à tout transfert hors Québec
                          nécessaire après évaluation des facteurs relatifs à la
                          vie privée (Loi 25). Je peux retirer mon consentement
                          en tout temps via{" "}
                          <a href="mailto:confidentialite@stigmatech.ca">
                            confidentialite@stigmatech.ca
                          </a>
                          .{" "}
                          <a href="/confidentialite">
                            Politique de confidentialité
                          </a>
                          .
                        </>
                      )}
                    </span>
                  </label>

                  {errorText && (
                    <p className="qf__error" role="alert">
                      {errorText}
                    </p>
                  )}

                  <div className="qf__actions">
                    <button
                      type="button"
                      className="qf__back"
                      onClick={() => setStep(1)}
                    >
                      {isEn ? "← Back" : "← Modifier mon forfait"}
                    </button>
                    <button
                      type="submit"
                      className="btn btn--blue"
                      disabled={submitting}
                    >
                      <span className="btn__label">
                        {submitting
                          ? isEn
                            ? "Sending..."
                            : "Envoi en cours..."
                          : isEn
                            ? "Submit & request my quote"
                            : "Envoyer et recevoir ma soumission"}
                      </span>
                      <span className="btn__arrow" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 17 17 7" />
                          <path d="M8 7h9v9" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>

        {/* Sticky Summary Rail */}
        <aside className="qf__rail">
          <div className="qf__summary">
            <span className="qf__summary-kicker">
              {isEn ? activeCategory.labelEn : activeCategory.labelFr}
            </span>
            <h3>
              {isEn
                ? `${activePlan.chipEn} · ${activePlan.nameEn}`
                : `${activePlan.chipFr} · ${activePlan.nameFr}`}
            </h3>
            <ul className="qf__summary-list">
              {(isEn ? activePlan.includesEn : activePlan.includesFr).map(
                (item) => (
                  <li key={item}>{item}</li>
                )
              )}
            </ul>
            <div className="qf__summary-meta">
              <div>
                <span>{isEn ? "Headcount" : "Effectif"}</span>
                <strong>{usersRange}</strong>
              </div>
              <div>
                <span>{isEn ? "Sites" : "Sites"}</span>
                <strong>{sitesCount}</strong>
              </div>
              <div>
                <span>{isEn ? "Quote turnaround" : "Délai de soumission"}</span>
                <strong>{isEn ? "< 24 business hrs" : "< 24 h ouvrables"}</strong>
              </div>
              {activePlan.grantEligible && (
                <div>
                  <span>{isEn ? "Grant advisory" : "Subventions"}</span>
                  <strong>Scale AI / ESSOR</strong>
                </div>
              )}
            </div>
          </div>

          <div className="qf__trust">
            <strong>
              {isEn ? "Need an immediate answer?" : "Besoin d’une réponse immédiate ?"}
            </strong>
            {isEn ? (
              <>
                Call our Montreal team at{" "}
                <a href="tel:+18449784462">+1 (844) 978-4462</a> or{" "}
                <a href="/en/schedule">book a 30-min call directly</a>.
              </>
            ) : (
              <>
                Appelez notre équipe à Montréal au{" "}
                <a href="tel:+18449784462">+1 (844) 978-4462</a> ou{" "}
                <a href="/rendez-vous">réservez directement 30 min</a>.
              </>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
