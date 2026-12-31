import { client, urlFor } from "./client";
import { isSanityConfigured } from "../env";

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  _id: string;
  title: string;
  slug: string;
  clientName: string;
  industry: string;
  featured?: boolean;
  publishedAt?: string;
  coverUrl: string;
  summary: string;
  metrics: CaseStudyMetric[];
  challenge?: string;
  solution?: string;
  results?: string;
  quote?: string;
  quoteAuthor?: string;
  phases?: Array<{ period: string; title: string; detail: string }>;
  deliverables?: string[];
}

const FALLBACK_CASE_STUDIES: CaseStudyItem[] = [
  {
    _id: "case-study-loi25-finance-qc",
    title:
      "Conformité Loi 25 et cybersécurité Zero-Trust en 90 jours pour une PME financière",
    slug: "conformite-loi-25-zero-trust-pme-financiere",
    clientName: "Cabinet de services financiers — Grand Montréal (65 employés)",
    industry: "Services financiers & FinTech",
    featured: true,
    coverUrl: "/assets/img/covers/case-loi25-finance-qc.jpg",
    summary:
      "Passage d’un score initial de 31/100 à 92/100 en 90 jours grâce à l’audit Stigma, au chiffrement intégral Intune, au registre des incidents CAI et à SentinelOne 24/7.",
    metrics: [
      { value: "31 → 92", label: "Score Loi 25 (/100)" },
      { value: "90 jours", label: "Déploiement complet" },
      { value: "100 %", label: "Postes chiffrés & MFA" },
    ],
    challenge:
      "Avant le renouvellement de son assurance cyber, le cabinet ne disposait ni d’une cartographie complète des renseignements personnels, ni d’un registre officiel des incidents, ni d’un chiffrement uniforme sur les postes hybrides.",
    solution:
      "Stigma Technologies a réalisé un audit sur 100 points, officialisé la gouvernance du RPRP, déployé Microsoft Intune + BitLocker, imposé Entra ID MFA, mis en place SentinelOne EDR/XDR 24/7 et formé 100 % des employés.",
    results:
      "Assurance cyber renouvelée sans surprime, conformité complète démontrée devant le conseil d’administration et réduction de 85 % des alertes d’hameçonnage.",
    quote:
      "Stigma a transformé une obligation réglementaire complexe en un avantage concurrentiel clair auprès de nos clients institutionnels.",
    quoteAuthor: "Directeur des opérations, Cabinet financier (Montréal)",
  },
  {
    _id: "case-study-veeam-manufacturier-qc",
    title:
      "Sauvegardes immuables Veeam et continuité des affaires pour un manufacturier multi-sites",
    slug: "sauvegardes-immuables-veeam-manufacturier",
    clientName: "Groupe manufacturier québécois — 3 usines (140 employés)",
    industry: "Manufacturier & Commerce",
    featured: true,
    coverUrl: "/assets/img/covers/case-veeam-manufacturier-qc.jpg",
    summary:
      "Élimination du risque d’arrêt de production avec des sauvegardes immuables 3-2-1-1-0 hébergées au Canada et des tests de reprise automatisés chaque semaine.",
    metrics: [
      { value: "< 15 min", label: "Objectif de reprise (RTO)" },
      { value: "100 %", label: "Sauvegardes au Canada" },
      { value: "0 h", label: "Arrêt de production / 12 mois" },
    ],
    challenge:
      "Des sauvegardes locales non isolées exposaient l’ERP de production à un chiffrement total en cas de rançongiciel, sans aucun test de restauration documenté.",
    solution:
      "Déploiement d’une architecture Veeam immuable (WORM) répliquée dans deux centres de données canadiens, combinée à la supervision 24/7 et à des exercices de restauration mensuels.",
    results:
      "Reprise prouvée sous 15 minutes, rapport mensuel transmis à la direction et conformité totale aux exigences des assureurs.",
    quote:
      "Pour la première fois, nous avons la preuve chiffrée chaque mois que nos usines peuvent repartir en quelques minutes.",
    quoteAuthor: "Vice-président finances, Groupe manufacturier (Montérégie)",
  },
];

const FALLBACK_CASE_STUDIES_EN: CaseStudyItem[] = [
  {
    _id: "case-study-loi25-finance-en",
    title:
      "Law 25 Compliance & Zero-Trust Cybersecurity in 90 Days for a Financial Firm",
    slug: "law-25-zero-trust-financial-smb",
    clientName: "Financial Services Firm — Greater Montreal (65 employees)",
    industry: "Financial Services & FinTech",
    featured: true,
    coverUrl: "/assets/img/covers/case-loi25-finance-qc.jpg",
    summary:
      "Raised the firm's Quebec Law 25 compliance score from 31/100 to 92/100 in 90 days through Stigma's 100-point audit, full Microsoft Intune & BitLocker encryption, a CAI-ready incident register, and 24/7 SentinelOne EDR/XDR monitoring—securing cyber insurance renewal with zero surcharge.",
    metrics: [
      { value: "31 → 92", label: "Law 25 Score (/100)" },
      { value: "90 days", label: "Full deployment & training" },
      { value: "100%", label: "Encrypted devices & MFA" },
      { value: "-85%", label: "Phishing & suspicious alerts" },
    ],
    challenge:
      "Less than four months before its annual cyber insurance renewal, this 65-employee financial services firm in Greater Montreal faced mounting pressure from both underwriters and institutional clients to prove Quebec Law 25 readiness. Hybrid work had expanded the endpoint footprint without centralized device governance, leaving sensitive client portfolios exposed across inconsistently configured laptops.\n\nA preliminary review surfaced three urgent blockers: no complete inventory or mapping of personal information across SharePoint and local drives, no formal incident register aligned with Commission d'accès à l'information (CAI) reporting rules, and uneven enforcement of MFA and disk encryption. Any delay risked either a steep insurance surcharge or stalled enterprise contract renewals.",
    solution:
      "Stigma Technologies deployed a structured 90-day Managed Intelligence Provider (MIP) remediation program anchored in measurable technical controls and executive-ready governance documentation. Every phase was executed alongside internal operations with zero disruption to advisory teams.\n\nOn the governance side, we formalized the Privacy Officer (RPRP) mandate, mapped personal information repositories, deployed a centralized CAI-ready incident register, and introduced clear acceptable-use and data retention policies. On the technical side, we standardized all 65 workstations through Microsoft Intune and BitLocker encryption, enforced phishing-resistant Entra ID MFA with Conditional Access, hardened email flows against spoofing, and rolled out 24/7 SentinelOne EDR/XDR with automated threat isolation.",
    results:
      "By day 90, the firm's Law 25 maturity score jumped from 31/100 to 92/100—backed by verifiable audit evidence delivered directly to the board of directors. The cyber insurance policy was renewed on schedule with zero surcharge and broader coverage limits.\n\nDay-to-day security posture improved immediately: 100% of managed endpoints are now encrypted and continuously monitored, phishing and suspicious email alerts dropped by 85% following bilingual awareness training, and leadership receives a concise monthly compliance and risk scorecard ready to share with institutional clients.",
    quote:
      "Stigma turned a complex regulatory mandate into a clear competitive advantage with our institutional clients.",
    quoteAuthor: "Director of Operations, Financial Firm (Montreal)",
    phases: [
      {
        period: "Days 1–30 · Foundation",
        title: "100-Point Audit & Law 25 Governance",
        detail:
          "Mapped personal information repositories, formally documented the Privacy Officer (RPRP) charter, established the CAI incident register, and prioritized critical risk gaps for underwriting.",
      },
      {
        period: "Days 31–60 · Hardening",
        title: "Zero-Trust Controls & Endpoint Encryption",
        detail:
          "Enrolled all 65 hybrid workstations into Microsoft Intune with full BitLocker encryption, enforced Entra ID MFA and Conditional Access, and deployed 24/7 SentinelOne EDR/XDR protection.",
      },
      {
        period: "Days 61–90 · Validation",
        title: "Training, Evidence Pack & Insurer Renewal",
        detail:
          "Delivered bilingual phishing simulations and Law 25 staff training, compiled the board-ready audit dossier, validated recovery procedures, and transitioned into monthly SLA reporting.",
      },
    ],
    deliverables: [
      "100-point Law 25 baseline and closing maturity scorecard",
      "Documented Privacy Officer (RPRP) governance charter & retention schedule",
      "CAI-ready confidentiality incident register and escalation playbook",
      "100% Microsoft Intune management & full-disk BitLocker encryption",
      "Enforced Entra ID MFA with risk-based Conditional Access policies",
      "24/7 SentinelOne EDR/XDR deployment with automated isolation",
      "Bilingual staff awareness training & recurring phishing simulations",
      "Monthly executive compliance report prepared for board & insurers",
    ],
  },
  {
    _id: "case-study-veeam-manufacturier-en",
    title:
      "Immutable Veeam Backups & Business Continuity for a Multi-Site Manufacturer",
    slug: "immutable-veeam-backups-manufacturer",
    clientName: "Quebec Manufacturing Group — 3 Plants (140 employees)",
    industry: "Manufacturing & Retail",
    featured: true,
    coverUrl: "/assets/img/covers/case-veeam-manufacturier-qc.jpg",
    summary:
      "Eliminated production downtime risk with Canadian-hosted immutable 3-2-1-1-0 backups and automated weekly recovery verification.",
    metrics: [
      { value: "< 15 min", label: "Measured Recovery Time (RTO)" },
      { value: "100%", label: "Canadian data residency" },
      { value: "0 hrs", label: "Unplanned downtime / 12 mos" },
    ],
    challenge:
      "Unisolated local backups exposed the production ERP to total encryption during a ransomware event, with no documented recovery testing.",
    solution:
      "Deployed an immutable Veeam (WORM) architecture replicated across two Canadian data centers, paired with 24/7 monitoring and monthly recovery drills.",
    results:
      "Sub-15-minute verified recovery, executive monthly SLA reports, and full compliance with insurer underwriting requirements.",
    quote:
      "For the first time, we have documented proof every month that our plants can recover in minutes.",
    quoteAuthor: "VP of Finance, Manufacturing Group (Montérégie)",
  },
];

const CASE_STUDIES_QUERY = `*[_type == "caseStudy" && coalesce(language, "fr") == $lang] | order(featured desc, publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  clientName,
  industry,
  featured,
  publishedAt,
  coverImage,
  summary,
  metrics[]{ value, label },
  challenge,
  solution,
  results,
  quote,
  quoteAuthor
}`;

export async function getAllCaseStudies(
  lang: "fr" | "en" = "fr"
): Promise<CaseStudyItem[]> {
  const fallback = lang === "en" ? FALLBACK_CASE_STUDIES_EN : FALLBACK_CASE_STUDIES;

  if (!isSanityConfigured || !client) {
    return fallback;
  }

  try {
    const raw = await client.fetch<Array<Record<string, unknown>>>(
      CASE_STUDIES_QUERY,
      { lang },
      { next: { revalidate: 60 } }
    );

    if (!Array.isArray(raw) || raw.length === 0) {
      return fallback;
    }

    const slugCovers: Record<string, string> = {
      "conformite-loi-25-zero-trust-pme-financiere":
        "/assets/img/covers/case-loi25-finance-qc.jpg",
      "sauvegardes-immuables-veeam-manufacturier":
        "/assets/img/covers/case-veeam-manufacturier-qc.jpg",
      "agents-ia-fde-scale-ai-distribution-logistique":
        "/assets/img/covers/case-fde-logistique-qc.jpg",
      "human-risk-management-m365-cabinet-juridique":
        "/assets/img/covers/case-hrm-juridique-qc.jpg",
    };

    const fallbackCovers = [
      "/assets/img/covers/case-loi25-finance-qc.jpg",
      "/assets/img/covers/case-veeam-manufacturier-qc.jpg",
      "/assets/img/covers/ai-citation-tracking-tools.jpg",
      "/assets/img/covers/5-trust-signals-every-b2b-homepage-needs.jpg",
    ];

    return raw.map((doc, idx) => {
      const slug = String(doc.slug || `etude-${idx}`);
      let coverUrl =
        slugCovers[slug] || fallbackCovers[idx % fallbackCovers.length]!;
      if (doc.coverImage && typeof doc.coverImage === "object") {
        try {
          const built = urlFor(doc.coverImage)?.width(1200).height(760).url();
          if (built) coverUrl = built;
        } catch {
          // keep fallback cover
        }
      }

      return {
        _id: String(doc._id || idx),
        title: String(doc.title || "Étude de cas Stigma Technologies"),
        slug,
        clientName: String(doc.clientName || "PME Québécoise"),
        industry: String(doc.industry || "Entreprise Québec"),
        featured: Boolean(doc.featured),
        publishedAt: doc.publishedAt ? String(doc.publishedAt) : undefined,
        coverUrl,
        summary: String(doc.summary || ""),
        metrics: Array.isArray(doc.metrics)
          ? (doc.metrics as CaseStudyMetric[])
          : [],
        challenge: doc.challenge ? String(doc.challenge) : undefined,
        solution: doc.solution ? String(doc.solution) : undefined,
        results: doc.results ? String(doc.results) : undefined,
        quote: doc.quote ? String(doc.quote) : undefined,
        quoteAuthor: doc.quoteAuthor ? String(doc.quoteAuthor) : undefined,
      };
    });
  } catch {
    return fallback;
  }
}

export async function getCaseStudyBySlug(
  slug: string,
  lang: "fr" | "en" = "fr"
): Promise<CaseStudyItem | null> {
  const all = await getAllCaseStudies(lang);
  return all.find((item) => item.slug === slug) ?? null;
}
