"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import CloudflareTurnstile from "./CloudflareTurnstile";
import "./Loi25Diagnostic.css";

type AnswerValue = "yes" | "partial" | "no";
type GapFilter = "all" | "no" | "partial";

interface DiagnosticQuestion {
  id: string;
  pillarId: string;
  text: string;
  reference: string;
  actionTip: string;
}

interface DiagnosticPillar {
  id: string;
  shortTitle: string;
  radarLabel: string;
  title: string;
  description: string;
}

const STORAGE_KEY = "stigma_loi25_diagnostic_v1";

const PILLARS: DiagnosticPillar[] = [
  {
    id: "gouvernance",
    shortTitle: "Gouvernance & RPRP",
    radarLabel: "Gouvernance",
    title: "Pilier 1 · Gouvernance & Rôle du RPRP",
    description:
      "Obligations fondamentales de nomination, de politiques internes et de cartographie des renseignements personnels (art. 3.1 et 3.2 de la Loi 25).",
  },
  {
    id: "consentement",
    shortTitle: "Consentement & Droits",
    radarLabel: "Consentement",
    title: "Pilier 2 · Consentement, Témoins & Portabilité",
    description:
      "Transparence envers vos clients et employés, paramètres par défaut (opt-in) et respect du droit à la portabilité en vigueur au Québec.",
  },
  {
    id: "securite",
    shortTitle: "Sécurité TI & Chiffrement",
    radarLabel: "Sécurité TI",
    title: "Pilier 3 · Mesures de sécurité techniques",
    description:
      "Contrôles informatiques concrets protégeant les renseignements personnels contre les accès non autorisés et les rançongiciels (art. 10).",
  },
  {
    id: "incidents",
    shortTitle: "Incidents, EFVP & Équipes",
    radarLabel: "Incidents & EFVP",
    title: "Pilier 4 · Registre des incidents, EFVP & Formation",
    description:
      "Tenue obligatoire du registre sur 5 ans, évaluations des facteurs relatifs à la vie privée (EFVP) et sensibilisation continue des équipes.",
  },
];

const QUESTIONS: DiagnosticQuestion[] = [
  // Pilier 1 : Gouvernance & RPRP
  {
    id: "g1",
    pillarId: "gouvernance",
    text: "Avez-vous officiellement désigné un Responsable de la protection des renseignements personnels (RPRP) dont le titre et les coordonnées sont publiés sur votre site web ?",
    reference: "Exigence obligatoire depuis septembre 2022 · Art. 3.1",
    actionTip:
      "Désignez formellement votre RPRP (par défaut le dirigeant) et publiez ses coordonnées sur votre page Politique de confidentialité.",
  },
  {
    id: "g2",
    pillarId: "gouvernance",
    text: "Disposez-vous de politiques internes de gouvernance approuvées (conservation, destruction sécurisée, anonymisation, traitement des plaintes) ?",
    reference: "Exigence obligatoire depuis septembre 2023 · Art. 3.2",
    actionTip:
      "Rédigez un cadre de gouvernance interne accompagné d'un calendrier de conservation et publiez un résumé clair sur votre site.",
  },
  {
    id: "g3",
    pillarId: "gouvernance",
    text: "Avez-vous établi un inventaire (cartographie) des renseignements personnels détenus (clients, RH, fournisseurs) et de tous les systèmes où ils résident ?",
    reference: "Fondation indispensable pour tout audit CAI",
    actionTip:
      "Réalisez une cartographie complète de vos données (Microsoft 365, ERP, CRM, paie, postes) pour éliminer les angles morts.",
  },
  {
    id: "g4",
    pillarId: "gouvernance",
    text: "Vos contrats avec vos sous-traitants TI, infonuagiques ou RH comportent-ils des clauses écrites de confidentialité, de sécurité et d'avis d'incident ?",
    reference: "Exigence obligatoire pour toute communication à un mandataire · Art. 18.3",
    actionTip:
      "Ajoutez un avenant de protection des données (DPA) conforme à la Loi 25 auprès de chaque fournisseur traitant vos données.",
  },

  // Pilier 2 : Consentement & Droits
  {
    id: "c1",
    pillarId: "consentement",
    text: "Votre politique de confidentialité web est-elle rédigée en termes simples et clairs, précisant les fins de collecte et les droits des personnes concernées ?",
    reference: "Transparence obligatoire lors de toute collecte technologique · Art. 8.2",
    actionTip:
      "Mettez à jour votre politique de confidentialité en langage clair avec les finalités exactes, les tiers et le contact du RPRP.",
  },
  {
    id: "c2",
    pillarId: "consentement",
    text: "Les témoins (cookies) analytiques, publicitaires et fonctions de profilage sont-ils désactivés par défaut jusqu'au consentement explicite de l'utilisateur ?",
    reference: "Confidentialité par défaut (Privacy by Default) · Art. 9.1",
    actionTip:
      "Déployez une bannière de consentement opt-in sans cases précochées permettant de refuser aussi facilement que d'accepter.",
  },
  {
    id: "c3",
    pillarId: "consentement",
    text: "Avez-vous une procédure testée pour répondre dans le délai légal de 30 jours à toute demande d'accès, de rectification ou de retrait de consentement ?",
    reference: "Droits des personnes concernées · Délai légal de 30 jours",
    actionTip:
      "Documentez un flux interne assigné au RPRP pour localiser, vérifier et répondre à toute demande citoyenne sous 30 jours.",
  },
  {
    id: "c4",
    pillarId: "consentement",
    text: "Êtes-vous en mesure de transmettre les renseignements personnels informatisés d'un client dans un format technologique structuré et couramment utilisé ?",
    reference: "Droit à la portabilité en vigueur depuis septembre 2024 · Art. 27",
    actionTip:
      "Validez l'export structuré (CSV/JSON) depuis votre CRM et vos logiciels métiers afin de répondre au droit à la portabilité.",
  },

  // Pilier 3 : Sécurité technique & Chiffrement
  {
    id: "s1",
    pillarId: "securite",
    text: "L'authentification multifacteur (MFA) est-elle activée et imposée sur 100 % des comptes Microsoft 365, VPN, CRM et accès administrateurs ?",
    reference: "Contrôle prioritaire exigé par la CAI et les assureurs cyber",
    actionTip:
      "Imposez immédiatement le MFA et les politiques d'accès conditionnel Entra ID sur l'ensemble des comptes sans exception.",
  },
  {
    id: "s2",
    pillarId: "securite",
    text: "Tous vos postes portables (BitLocker / FileVault), serveurs et échanges de fichiers sensibles sont-ils chiffrés au repos et en transit ?",
    reference: "Mesure réduisant directement le risque de préjudice sérieux · Art. 10",
    actionTip:
      "Activez le chiffrement intégral centralisé via Microsoft Intune pour protéger immédiatement vos données en cas de vol matériel.",
  },
  {
    id: "s3",
    pillarId: "securite",
    text: "Appliquez-vous le principe du moindre privilège (accès cloisonnés par rôle) avec révocation immédiate des accès lors du départ d'un employé ?",
    reference: "Prévention des accès internes non autorisés · Art. 10",
    actionTip:
      "Auditez vos groupes SharePoint/Active Directory et automatisez les départs RH pour couper tout accès en moins d'une heure.",
  },
  {
    id: "s4",
    pillarId: "securite",
    text: "Votre parc est-il protégé par un EDR/XDR 24/7 (ex. SentinelOne) et des sauvegardes immuables hébergées au Canada avec tests de restauration mensuels ?",
    reference: "Cyber-résilience & disponibilité des données",
    actionTip:
      "Déployez une détection comportementale EDR/XDR 24/7 et des sauvegardes immuables (WORM) Veeam/Acronis au Canada.",
  },

  // Pilier 4 : Incidents, EFVP & Formation
  {
    id: "i1",
    pillarId: "incidents",
    text: "Tenez-vous un registre officiel des incidents de confidentialité (même mineurs) conservé pendant au moins 5 ans et prêt à être remis à la CAI ?",
    reference: "Exigence obligatoire depuis septembre 2022 · Art. 3.8",
    actionTip:
      "Mettez en place immédiatement un registre normalisé des incidents (date, nature, personnes touchées, mesures correctives).",
  },
  {
    id: "i2",
    pillarId: "incidents",
    text: "Disposez-vous d'un protocole clair pour évaluer le « risque de préjudice sérieux » et aviser rapidement la CAI ainsi que les personnes touchées ?",
    reference: "Notification obligatoire en cas de préjudice sérieux · Art. 3.5",
    actionTip:
      "Adoptez une grille d'évaluation du préjudice sérieux et des modèles d'avis prêts à l'emploi pour réagir sans panique.",
  },
  {
    id: "i3",
    pillarId: "incidents",
    text: "Réalisez-vous une Évaluation des facteurs relatifs à la vie privée (EFVP) avant tout nouveau logiciel, projet IA ou transfert de données hors Québec ?",
    reference: "Exigence obligatoire depuis septembre 2023 · Art. 3.3 & 17",
    actionTip:
      "Intégrez une grille EFVP standardisée avant chaque acquisition logicielle, projet IA ou hébergement hors Québec.",
  },
  {
    id: "i4",
    pillarId: "incidents",
    text: "Vos employés suivent-ils une formation annuelle documentée (avec attestations) sur la Loi 25, l'hameçonnage et la gestion sécuritaire des données ?",
    reference: "Preuve clé de diligence raisonnable devant la CAI",
    actionTip:
      "Déployez un programme de sensibilisation annuel avec simulations d'hameçonnage et certificats conservés dans votre dossier.",
  },
];

const SCORE_POINTS: Record<AnswerValue, number> = {
  yes: 1,
  partial: 0.5,
  no: 0,
};

function getMaturityProfile(score: number) {
  if (score < 40) {
    return {
      level: "critical" as const,
      badge: "Risque élevé · Action prioritaire",
      title: "Votre organisation présente des écarts majeurs face à la Loi 25.",
      summary:
        "Plusieurs obligations légales déjà en vigueur au Québec ne sont pas encore documentées ou sécurisées techniquement. En cas d'incident ou de vérification de la CAI, l'entreprise s'expose à des risques financiers et réputationnels importants.",
      color: "#ef4444",
    };
  }
  if (score < 70) {
    return {
      level: "warning" as const,
      badge: "Conformité partielle · À consolider",
      title: "Des bases existent, mais des angles morts restent exposés.",
      summary:
        "Certains contrôles sont en place, mais des éléments clés (registre, EFVP, chiffrement ou gouvernance) demeurent incomplets. Un plan structuré sur 90 jours vous permettra d'atteindre un niveau pleinement auditable.",
      color: "#f59e0b",
    };
  }
  if (score < 90) {
    return {
      level: "good" as const,
      badge: "Bonne maîtrise · Derniers ajustements",
      title: "Votre posture Loi 25 est solide et bien engagée.",
      summary:
        "Votre organisation couvre l'essentiel des exigences réglementaires et techniques. Il ne reste que quelques mesures ciblées à formaliser ou automatiser pour démontrer une conformité exemplaire.",
      color: "#38bdf8",
    };
  }
  return {
    level: "excellent" as const,
    badge: "Conformité exemplaire · Maintien continu",
    title: "Excellente maturité face aux exigences de la Loi 25.",
    summary:
      "Vos contrôles de gouvernance, de sécurité TI et de gestion des incidents sont exemplaires. Assurez simplement une révision annuelle, la mise à jour des EFVP pour vos projets IA et la formation continue des nouveaux employés.",
    color: "#9bff60",
  };
}

function formatRemainingTime(remainingQuestions: number): string {
  if (remainingQuestions === 0) return "Prêt à calculer !";
  const seconds = remainingQuestions * 11;
  if (seconds < 60) return `~${Math.max(15, Math.ceil(seconds / 15) * 15)} s restantes`;
  const mins = Math.ceil(seconds / 60);
  return `~${mins} min restante${mins > 1 ? "s" : ""}`;
}

/** 4-Axis SVG Radar Chart (Gouvernance, Consentement, Sécurité TI, Incidents) */
function RadarChart({
  scores,
}: {
  scores: Array<{ label: string; pct: number }>;
}) {
  const cx = 130;
  const cy = 120;
  const maxR = 82;
  // Axes: Top (0), Right (1), Bottom (2), Left (3)
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const getPoint = (angleIdx: number, pct: number) => {
    const r = (Math.max(8, pct) / 100) * maxR;
    const a = angles[angleIdx]!;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  };

  const ringLevels = [25, 50, 75, 100];
  const targetPoly = angles.map((_, i) => getPoint(i, 80)).join(" ");
  const userPoly = scores.map((s, i) => getPoint(i, s.pct)).join(" ");

  return (
    <div className="l25__radar-wrap">
      <svg
        className="l25__radar-svg"
        viewBox="0 0 260 245"
        role="img"
        aria-label="Graphique radar de conformité sur les 4 piliers Loi 25"
      >
        {/* Concentric diamonds */}
        {ringLevels.map((lvl) => (
          <polygon
            key={lvl}
            points={angles.map((_, i) => getPoint(i, lvl)).join(" ")}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="1"
          />
        ))}
        {/* Axes */}
        <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="#e2e8f0" strokeWidth="1" />
        <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="#e2e8f0" strokeWidth="1" />

        {/* 80% Target polygon (dashed) */}
        <polygon
          points={targetPoly}
          fill="rgba(16, 185, 129, 0.06)"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* User polygon */}
        <polygon
          points={userPoly}
          fill="rgba(0, 4, 246, 0.16)"
          stroke="#0004f6"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* User data points */}
        {scores.map((s, i) => {
          const [px, py] = getPoint(i, s.pct).split(",");
          return (
            <circle
              key={s.label}
              cx={px}
              cy={py}
              r="4.5"
              fill="#0004f6"
              stroke="#ffffff"
              strokeWidth="2"
            />
          );
        })}

        {/* Axis labels */}
        <text x={cx} y={cy - maxR - 14} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c1b2a">
          {scores[0]?.label} ({scores[0]?.pct}%)
        </text>
        <text x={cx + maxR + 10} y={cy + 4} textAnchor="start" fontSize="11" fontWeight="700" fill="#0c1b2a">
          {scores[1]?.label}
        </text>
        <text x={cx + maxR + 10} y={cy + 18} textAnchor="start" fontSize="10.5" fontWeight="600" fill="#0004f6">
          {scores[1]?.pct}%
        </text>
        <text x={cx} y={cy + maxR + 20} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0c1b2a">
          {scores[2]?.label} ({scores[2]?.pct}%)
        </text>
        <text x={cx - maxR - 10} y={cy + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="#0c1b2a">
          {scores[3]?.label}
        </text>
        <text x={cx - maxR - 10} y={cy + 18} textAnchor="end" fontSize="10.5" fontWeight="600" fill="#0004f6">
          {scores[3]?.pct}%
        </text>
      </svg>
      <div className="l25__radar-legend">
        <span>
          <i className="l25__radar-dot" style={{ background: "#0004f6" }} />
          Votre organisation
        </span>
        <span>
          <i className="l25__radar-dot" style={{ background: "#10b981" }} />
          Cible recommandée (80 %)
        </span>
      </div>
    </div>
  );
}

export default function Loi25Diagnostic() {
  const topRef = useRef<HTMLDivElement>(null);
  const [hydrated, setHydrated] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [showResults, setShowResults] = useState(false);
  const [gapFilter, setGapFilter] = useState<GapFilter>("all");
  const [copied, setCopied] = useState(false);

  // Formulaire de réception du rapport / envoi CustomerMates CRM
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [companySize, setCompanySize] = useState("11 à 50 employés");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);
  const [leadStatus, setLeadStatus] = useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);

  // Hydrate saved progress from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          answers?: Record<string, AnswerValue>;
          stepIndex?: number;
        };
        if (parsed.answers && typeof parsed.answers === "object") {
          setAnswers(parsed.answers);
        }
        if (
          typeof parsed.stepIndex === "number" &&
          parsed.stepIndex >= 0 &&
          parsed.stepIndex < PILLARS.length
        ) {
          setStepIndex(parsed.stepIndex);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist progress automatically
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ answers, stepIndex })
      );
    } catch {
      // ignore storage errors
    }
  }, [answers, stepIndex, hydrated]);

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const currentPillar = PILLARS[stepIndex]!;
  const currentQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.pillarId === currentPillar.id),
    [currentPillar.id]
  );

  const totalAnswered = Object.keys(answers).length;
  const remainingQuestions = QUESTIONS.length - totalAnswered;
  const progressPct = Math.round((totalAnswered / QUESTIONS.length) * 100);
  const stepComplete = currentQuestions.every((q) => Boolean(answers[q.id]));

  const incompletePillars = useMemo(
    () =>
      PILLARS.map((pillar, idx) => {
        const missing = QUESTIONS.filter(
          (q) => q.pillarId === pillar.id && !answers[q.id]
        ).length;
        return { pillar, idx, missing };
      }).filter((item) => item.missing > 0),
    [answers]
  );

  const results = useMemo(() => {
    const pillarScores = PILLARS.map((pillar) => {
      const qs = QUESTIONS.filter((q) => q.pillarId === pillar.id);
      const earned = qs.reduce(
        (sum, q) => sum + (answers[q.id] ? SCORE_POINTS[answers[q.id]!] : 0),
        0
      );
      const pct = Math.round((earned / qs.length) * 100);
      return { pillar, pct, earned, total: qs.length };
    });

    const totalEarned = pillarScores.reduce((sum, p) => sum + p.earned, 0);
    const overallScore = Math.round((totalEarned / QUESTIONS.length) * 100);

    const gaps = QUESTIONS.filter(
      (q) => answers[q.id] === "no" || answers[q.id] === "partial"
    ).sort((a, b) => {
      if (answers[a.id] === answers[b.id]) return 0;
      return answers[a.id] === "no" ? -1 : 1;
    });

    const criticalCount = gaps.filter((g) => answers[g.id] === "no").length;
    const partialCount = gaps.filter((g) => answers[g.id] === "partial").length;

    return {
      overallScore,
      pillarScores,
      gaps,
      criticalCount,
      partialCount,
      profile: getMaturityProfile(overallScore),
    };
  }, [answers]);

  const filteredGaps = useMemo(() => {
    if (gapFilter === "all") return results.gaps;
    return results.gaps.filter((g) => answers[g.id] === gapFilter);
  }, [results.gaps, gapFilter, answers]);

  const handleSelect = (questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (stepIndex < PILLARS.length - 1) {
      setStepIndex((i) => i + 1);
      scrollToTop();
    } else {
      setShowResults(true);
      scrollToTop();
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      scrollToTop();
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResults(false);
    setGapFilter("all");
    setLeadStatus(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    scrollToTop();
  };

  const handleCopySummary = async () => {
    const lines = [
      `DIAGNOSTIC LOI 25 (QUÉBEC) — STIGMA TECHNOLOGIES`,
      `Date : ${new Date().toLocaleDateString("fr-CA")}`,
      `Score global : ${results.overallScore}/100 (${results.profile.badge})`,
      ``,
      `Détail par pilier :`,
      ...results.pillarScores.map(
        (p) => `- ${p.pillar.shortTitle} : ${p.pct} %`
      ),
      ``,
      results.gaps.length > 0
        ? `Priorités identifiées (${results.gaps.length}) :`
        : `Aucun écart critique détecté.`,
      ...results.gaps.slice(0, 6).map(
        (g, i) =>
          `${i + 1}. [${answers[g.id] === "no" ? "PRIORITÉ HAUTE" : "À CONSOLIDER"}] ${g.actionTip}`
      ),
      ``,
      `Réalisé sur https://stigmatech.ca/diagnostic-loi-25`,
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // fallback ignored
    }
  };

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !company.trim()
    ) {
      setLeadStatus({
        kind: "err",
        text: "Veuillez renseigner votre nom complet, une adresse courriel professionnelle valide et le nom de votre entreprise.",
      });
      return;
    }

    setSubmitting(true);
    setLeadStatus(null);

    const pillarSummary = results.pillarScores
      .map((p) => `${p.pillar.shortTitle}: ${p.pct}%`)
      .join(" | ");
    const topGaps = results.gaps
      .slice(0, 5)
      .map(
        (g, idx) =>
          `${idx + 1}. [${answers[g.id] === "no" ? "NON" : "PARTIEL"}] ${g.text}`
      )
      .join(" ; ");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          phone: phone.trim() || undefined,
          website: website.trim() || undefined,
          turnstileToken: turnstileToken || undefined,
          followUpConsent: true,
          engagement: "project",
          services: ["loi-25"],
          companySize,
          industry: "Autre secteur",
          timing:
            results.overallScore < 50
              ? "Dès que possible / Urgent"
              : "D'ici 1 à 3 mois",
          source: "Diagnostic Gratuit Loi 25 (stigmatech.ca/diagnostic-loi-25)",
          dealTitle: `${company.trim()} — Diagnostic Loi 25 (${results.overallScore}/100)`,
          nextStep: `Envoyer feuille de route Loi 25 (Score ${results.overallScore}/100 · ${results.gaps.length} écart${results.gaps.length > 1 ? "s" : ""}) sous 24h`,
          goals: `Diagnostic Gratuit Loi 25 (Québec) — Score global : ${results.overallScore}/100 (${results.profile.badge}). Piliers : ${pillarSummary}. Écarts prioritaires : ${topGaps || "Aucun écart critique"}.`,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(
          data.error || "Impossible de transmettre votre demande pour le moment."
        );
      }

      setLeadStatus({
        kind: "ok",
        text: "Merci ! Votre diagnostic Loi 25 a été transmis à nos spécialistes à Montréal. Vous recevrez votre feuille de route personnalisée sous 24 heures ouvrables.",
      });
      setTurnstileResetKey((k) => k + 1);
    } catch (err) {
      setTurnstileResetKey((k) => k + 1);
      setLeadStatus({
        kind: "err",
        text:
          err instanceof Error
            ? err.message
            : "Une erreur est survenue. Veuillez réessayer ou nous appeler au +1 (844) 978-4462.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const circumference = 2 * Math.PI * 74;
  const strokeDashoffset =
    circumference - (results.overallScore / 100) * circumference;

  return (
    <section
      id="diagnostic-loi-25"
      className="l25"
      aria-label="Outil de diagnostic gratuit Loi 25"
    >
      <div className="container l25__shell" ref={topRef}>
        {!showResults ? (
          <>
            {/* Navigation des 4 piliers */}
            <div
              className="l25__stepper"
              role="tablist"
              aria-label="Piliers du diagnostic Loi 25"
            >
              {PILLARS.map((pillar, idx) => {
                const pQs = QUESTIONS.filter((q) => q.pillarId === pillar.id);
                const pAnswered = pQs.filter((q) => Boolean(answers[q.id])).length;
                const isDone = pAnswered === pQs.length;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === stepIndex}
                    className="l25__step-btn"
                    data-active={idx === stepIndex}
                    data-done={isDone && idx !== stepIndex}
                    onClick={() => setStepIndex(idx)}
                  >
                    <span className="l25__step-num">
                      <span>Pilier 0{idx + 1}</span>
                      <span>
                        {isDone ? (
                          <span className="l25__step-done-check">✓ 4/4</span>
                        ) : (
                          `${pAnswered}/${pQs.length}`
                        )}
                      </span>
                    </span>
                    <span className="l25__step-name">{pillar.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Barre de progression globale (sticky sur mobile) */}
            <div className="l25__progress-wrap">
              <div className="l25__progress-meta">
                <span>
                  Progression :{" "}
                  <strong>
                    {totalAnswered} / {QUESTIONS.length}
                  </strong>{" "}
                  critères évalués ({progressPct} %)
                </span>
                <span className="l25__progress-right">
                  <span className="l25__time-pill">
                    {formatRemainingTime(remainingQuestions)}
                  </span>
                  {totalAnswered > 0 && (
                    <button
                      type="button"
                      className="l25__reset-link"
                      onClick={handleReset}
                    >
                      Réinitialiser
                    </button>
                  )}
                </span>
              </div>
              <div className="l25__progress-bar" aria-hidden="true">
                <div
                  className="l25__progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Carte du pilier courant */}
            <div className="l25__card" key={currentPillar.id}>
              <div className="l25__pillar-head">
                <div>
                  <span className="l25__pillar-kicker">
                    Étape {stepIndex + 1} sur {PILLARS.length} · Loi 25 (Québec)
                  </span>
                  <h2 className="l25__pillar-title">{currentPillar.title}</h2>
                  <p className="l25__pillar-desc">{currentPillar.description}</p>
                </div>
                {totalAnswered > 0 && (
                  <span className="l25__autosave">
                    ✓ Sauvegarde automatique
                  </span>
                )}
              </div>

              <div className="l25__questions">
                {currentQuestions.map((q, qIdx) => {
                  const val = answers[q.id];
                  return (
                    <div
                      key={q.id}
                      className="l25__q"
                      data-answered={Boolean(val)}
                    >
                      <p className="l25__q-text">
                        {stepIndex * 4 + qIdx + 1}. {q.text}
                      </p>
                      <p className="l25__q-ref">{q.reference}</p>
                      <div
                        className="l25__options"
                        role="radiogroup"
                        aria-label={q.text}
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={val === "yes"}
                          className="l25__opt"
                          data-selected={val === "yes" ? "yes" : undefined}
                          onClick={() => handleSelect(q.id, "yes")}
                        >
                          ✓ Oui, en place
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={val === "partial"}
                          className="l25__opt"
                          data-selected={val === "partial" ? "partial" : undefined}
                          onClick={() => handleSelect(q.id, "partial")}
                        >
                          ◐ Partiellement
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={val === "no"}
                          className="l25__opt"
                          data-selected={val === "no" ? "no" : undefined}
                          onClick={() => handleSelect(q.id, "no")}
                        >
                          ✕ Non / À faire
                        </button>
                      </div>

                      {(val === "no" || val === "partial") && (
                        <div
                          className={`l25__q-tip ${
                            val === "no"
                              ? "l25__q-tip--no"
                              : "l25__q-tip--partial"
                          }`}
                        >
                          <span aria-hidden="true">
                            {val === "no" ? "⚠" : "💡"}
                          </span>
                          <span>
                            <strong>Recommandation immédiate :</strong>{" "}
                            {q.actionTip}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="l25__nav">
                <button
                  type="button"
                  className="l25__btn l25__btn--ghost"
                  onClick={handlePrev}
                  disabled={stepIndex === 0}
                  style={stepIndex === 0 ? { visibility: "hidden" } : undefined}
                >
                  ← Pilier précédent
                </button>

                <button
                  type="button"
                  className="l25__btn l25__btn--primary"
                  disabled={
                    stepIndex === PILLARS.length - 1
                      ? totalAnswered < QUESTIONS.length
                      : !stepComplete
                  }
                  onClick={handleNext}
                >
                  {stepIndex === PILLARS.length - 1
                    ? "Calculer mon score Loi 25 →"
                    : "Pilier suivant →"}
                </button>
              </div>

              {!stepComplete && (
                <p className="l25__hint">
                  Répondez aux 4 critères ci-dessus pour passer à l&apos;étape
                  suivante.
                </p>
              )}
              {stepComplete &&
                stepIndex === PILLARS.length - 1 &&
                incompletePillars.length > 0 && (
                  <div className="l25__hint">
                    <span>
                      Il reste {remainingQuestions} question(s) à compléter :
                    </span>
                    {incompletePillars.map(({ pillar, idx, missing }) => (
                      <button
                        key={pillar.id}
                        type="button"
                        className="l25__jump-btn"
                        onClick={() => {
                          setStepIndex(idx);
                          scrollToTop();
                        }}
                      >
                        Pilier 0{idx + 1} ({missing} manquante
                        {missing > 1 ? "s" : ""}) →
                      </button>
                    ))}
                  </div>
                )}
            </div>
          </>
        ) : (
          /* RÉSULTATS COMPLETS */
          <div className="l25__results">
            {/* En-tête d'impression PDF uniquement */}
            <div className="l25__print-head">
              <img src="/assets/img/logo.svg" alt="Stigma Technologies" />
              <div className="l25__print-meta">
                <strong>Rapport d&apos;auto-évaluation Loi 25 (Québec)</strong>
                <div>
                  Généré le {new Date().toLocaleDateString("fr-CA")} ·
                  stigmatech.ca/diagnostic-loi-25
                </div>
              </div>
            </div>

            <div className="l25__score-card">
              <div className="l25__gauge">
                <svg viewBox="0 0 176 176" aria-hidden="true">
                  <circle
                    cx="88"
                    cy="88"
                    r="74"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="14"
                  />
                  <circle
                    cx="88"
                    cy="88"
                    r="74"
                    fill="none"
                    stroke={results.profile.color}
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="l25__gauge-val">
                  <span className="l25__gauge-num">{results.overallScore}</span>
                  <span className="l25__gauge-max">sur 100</span>
                </div>
              </div>

              <div>
                <span
                  className={`l25__level-badge l25__level-badge--${results.profile.level}`}
                >
                  {results.profile.badge}
                </span>
                <h2 className="l25__score-title">{results.profile.title}</h2>
                <p className="l25__score-summary">{results.profile.summary}</p>
                <div className="l25__score-actions">
                  <button
                    type="button"
                    className="l25__score-btn l25__score-btn--accent"
                    onClick={() => window.print()}
                  >
                    Exporter en PDF / Imprimer
                  </button>
                  <button
                    type="button"
                    className="l25__score-btn"
                    onClick={handleCopySummary}
                  >
                    {copied
                      ? "✓ Résumé copié !"
                      : "Copier le résumé exécutif"}
                  </button>
                  <button
                    type="button"
                    className="l25__score-btn"
                    onClick={() => {
                      setShowResults(false);
                      scrollToTop();
                    }}
                  >
                    Modifier mes réponses
                  </button>
                  <button
                    type="button"
                    className="l25__score-btn"
                    onClick={handleReset}
                  >
                    Recommencer
                  </button>
                </div>
              </div>
            </div>

            {/* Radar 4 axes + Comparatif sectoriel Québec */}
            <div className="l25__analytics-grid">
              <div className="l25__panel">
                <h3>Équilibre de vos 4 piliers Loi 25</h3>
                <p className="l25__panel-sub">
                  Visualisation de vos zones fortes et de vos angles morts par
                  rapport à la cible recommandée (80 %).
                </p>
                <RadarChart
                  scores={results.pillarScores.map((p) => ({
                    label: p.pillar.radarLabel,
                    pct: p.pct,
                  }))}
                />
              </div>

              <div className="l25__panel">
                <h3>Positionnement au Québec</h3>
                <p className="l25__panel-sub">
                  Comparaison de votre score avec les repères observés auprès
                  des PME québécoises et des assureurs cyber.
                </p>
                <div className="l25__bench-list">
                  <div>
                    <div className="l25__bench-row-top">
                      <span>Votre organisation</span>
                      <strong style={{ color: "#0004f6" }}>
                        {results.overallScore} / 100
                      </strong>
                    </div>
                    <div className="l25__bench-track">
                      <div
                        className="l25__bench-fill"
                        style={{
                          width: `${results.overallScore}%`,
                          background: "#0004f6",
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="l25__bench-row-top">
                      <span>Moyenne PME au Québec (audit initial)</span>
                      <span>58 / 100</span>
                    </div>
                    <div className="l25__bench-track">
                      <div
                        className="l25__bench-fill"
                        style={{ width: "58%", background: "#94a3b8" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="l25__bench-row-top">
                      <span>Seuil recommandé (CAI &amp; assureurs cyber)</span>
                      <strong style={{ color: "#059669" }}>80 / 100</strong>
                    </div>
                    <div className="l25__bench-track">
                      <div
                        className="l25__bench-fill"
                        style={{ width: "80%", background: "#10b981" }}
                      />
                    </div>
                  </div>
                </div>
                <p className="l25__bench-note">
                  {results.overallScore >= 80
                    ? "Vous dépassez le seuil habituellement exigé par les assureurs cyber et les grands donneurs d'ordres au Québec."
                    : `Il vous manque ${80 - results.overallScore} points pour atteindre le seuil de conformité recommandé (80/100) afin de sécuriser vos assurances cyber et vos appels d'offres.`}
                </p>
              </div>
            </div>

            {/* Détail par pilier */}
            <div className="l25__pillars-grid">
              {results.pillarScores.map(({ pillar, pct }) => {
                const barColor =
                  pct < 50 ? "#dc2626" : pct < 75 ? "#ea580c" : "#0004f6";
                return (
                  <div key={pillar.id} className="l25__pillar-res">
                    <div className="l25__pillar-res-top">
                      <h3>{pillar.shortTitle}</h3>
                      <strong style={{ color: barColor }}>{pct} %</strong>
                    </div>
                    <div className="l25__bar">
                      <div
                        className="l25__bar-fill"
                        style={{ width: `${pct}%`, background: barColor }}
                      />
                    </div>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        color: "#64748b",
                        margin: 0,
                      }}
                    >
                      {pct >= 75
                        ? "Bon niveau de contrôle sur ce pilier."
                        : pct >= 50
                          ? "Contrôles partiels — formalisation requise."
                          : "Zone prioritaire — exposition élevée en cas de contrôle CAI."}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Plan d'action priorisé avec filtres */}
            <div className="l25__gaps">
              <div className="l25__gaps-head">
                <div>
                  <h3>
                    {results.gaps.length > 0
                      ? `Votre plan d'action priorisé (${results.gaps.length} point${results.gaps.length > 1 ? "s" : ""} à corriger)`
                      : "Aucun écart critique détecté !"}
                  </h3>
                  <p className="l25__gaps-sub">
                    {results.gaps.length > 0
                      ? "Classement par ordre d'urgence selon les priorités d'inspection de la Commission d'accès à l'information (CAI)."
                      : "Toutes vos réponses indiquent une conformité complète. Maintenez une veille annuelle et une EFVP lors de chaque nouveau projet TI ou IA."}
                  </p>
                </div>

                {results.gaps.length > 0 && (
                  <div
                    className="l25__filters"
                    role="tablist"
                    aria-label="Filtrer le plan d'action"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={gapFilter === "all"}
                      className="l25__filter-btn"
                      data-active={gapFilter === "all"}
                      onClick={() => setGapFilter("all")}
                    >
                      Tous ({results.gaps.length})
                    </button>
                    {results.criticalCount > 0 && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={gapFilter === "no"}
                        className="l25__filter-btn"
                        data-active={gapFilter === "no"}
                        onClick={() => setGapFilter("no")}
                      >
                        Priorité haute ({results.criticalCount})
                      </button>
                    )}
                    {results.partialCount > 0 && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={gapFilter === "partial"}
                        className="l25__filter-btn"
                        data-active={gapFilter === "partial"}
                        onClick={() => setGapFilter("partial")}
                      >
                        À consolider ({results.partialCount})
                      </button>
                    )}
                  </div>
                )}
              </div>

              {filteredGaps.length > 0 && (
                <ul className="l25__gap-list">
                  {filteredGaps.map((g) => {
                    const isNo = answers[g.id] === "no";
                    return (
                      <li
                        key={g.id}
                        className="l25__gap-item"
                        data-severity={isNo ? "no" : "partial"}
                      >
                        <span
                          className={`l25__gap-tag ${
                            isNo ? "l25__gap-tag--no" : "l25__gap-tag--partial"
                          }`}
                        >
                          {isNo ? "Priorité haute" : "À consolider"}
                        </span>
                        <div>
                          <strong>{g.text}</strong>
                          <p>{g.actionTip}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Demande de rapport détaillé connectée à CustomerMates CRM */}
            <div className="l25__lead">
              <span className="l25__lead-pill">
                ✓ Inclus automatiquement : Score {results.overallScore}/100 ·{" "}
                {results.gaps.length} écart{results.gaps.length > 1 ? "s" : ""}{" "}
                transmis à notre équipe
              </span>
              <h3>
                Recevoir votre feuille de route Loi 25 sur 90 jours (Gratuit)
              </h3>
              <p className="l25__lead-desc">
                Un spécialiste Loi 25 et cybersécurité de{" "}
                <strong>Stigma Technologies</strong> à Montréal analysera vos
                résultats et vous transmettra un plan de remédiation chiffré,
                incluant votre admissibilité aux subventions disponibles.
              </p>

              <form onSubmit={handleLeadSubmit} noValidate>
                <div className="l25__hp" aria-hidden="true">
                  <label htmlFor="l25-website">Site web</label>
                  <input
                    id="l25-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <div className="l25__form-grid">
                  <div className="l25__field">
                    <label htmlFor="l25-name">Nom complet *</label>
                    <input
                      id="l25-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="ex. : Marie-Ève Tremblay"
                    />
                  </div>
                  <div className="l25__field">
                    <label htmlFor="l25-email">
                      Courriel professionnel *
                    </label>
                    <input
                      id="l25-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ex. : metremblay@entreprise.ca"
                    />
                  </div>
                  <div className="l25__field">
                    <label htmlFor="l25-company">Entreprise *</label>
                    <input
                      id="l25-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="ex. : Groupe Industriel QC"
                    />
                  </div>
                  <div className="l25__field">
                    <label htmlFor="l25-phone">Téléphone (optionnel)</label>
                    <input
                      id="l25-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="ex. : (514) 555-0192"
                    />
                  </div>
                  <div className="l25__field l25__field--full">
                    <label htmlFor="l25-size">
                      Taille de l&apos;organisation
                    </label>
                    <select
                      id="l25-size"
                      value={companySize}
                      onChange={(e) => setCompanySize(e.target.value)}
                    >
                      <option>1 à 10 employés</option>
                      <option>11 à 50 employés</option>
                      <option>51 à 200 employés</option>
                      <option>201 à 500 employés</option>
                      <option>Plus de 500 employés</option>
                    </select>
                  </div>
                </div>

                <CloudflareTurnstile
                  onTokenChange={handleTurnstileToken}
                  resetKey={turnstileResetKey}
                />

                <div className="l25__form-actions">
                  <button
                    type="submit"
                    className="l25__btn l25__btn--primary"
                    disabled={submitting}
                  >
                    {submitting
                      ? "Envoi en cours..."
                      : "Recevoir mon rapport & plan d'action gratuit →"}
                  </button>
                  <a href="/rendez-vous" className="l25__btn l25__btn--ghost">
                    Ou réserver 30 min avec un expert →
                  </a>
                </div>

                <p className="l25__privacy-note">
                  Vos renseignements sont utilisés uniquement pour vous
                  transmettre votre plan d&apos;action Loi 25 et ne sont jamais
                  revendus. Consultez notre{" "}
                  <a href="/confidentialite">politique de confidentialité</a>.
                </p>

                {leadStatus && (
                  <p
                    className={`l25__lead-status l25__lead-status--${leadStatus.kind}`}
                    role="status"
                  >
                    {leadStatus.text}
                  </p>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
