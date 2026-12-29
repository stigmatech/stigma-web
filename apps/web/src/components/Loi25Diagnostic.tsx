"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import CloudflareTurnstile from "./CloudflareTurnstile";
import { PILLARS_EN, QUESTIONS_EN } from "./loi25-data-en";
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

function getMaturityProfile(score: number, isEn: boolean) {
  if (score < 40) {
    return {
      level: "critical" as const,
      badge: isEn
        ? "High Risk · Priority Action"
        : "Risque élevé · Action prioritaire",
      title: isEn
        ? "Your organization has major gaps under Quebec Law 25."
        : "Votre organisation présente des écarts majeurs face à la Loi 25.",
      summary: isEn
        ? "Several statutory obligations already in force in Quebec are not yet documented or technically secured. In the event of an incident or CAI inspection, your business faces significant financial and reputational exposure."
        : "Plusieurs obligations légales déjà en vigueur au Québec ne sont pas encore documentées ou sécurisées techniquement. En cas d'incident ou de vérification de la CAI, l'entreprise s'expose à des risques financiers et réputationnels importants.",
      color: "#ef4444",
    };
  }
  if (score < 70) {
    return {
      level: "warning" as const,
      badge: isEn
        ? "Partial Compliance · Needs Consolidation"
        : "Conformité partielle · À consolider",
      title: isEn
        ? "Foundations are in place, but blind spots remain exposed."
        : "Des bases existent, mais des angles morts restent exposés.",
      summary: isEn
        ? "Some controls are active, yet key items (incident register, PIA/EFVP, encryption, or governance) remain incomplete. A structured 90-day roadmap will bring you to an audit-ready posture."
        : "Certains contrôles sont en place, mais des éléments clés (registre, EFVP, chiffrement ou gouvernance) demeurent incomplets. Un plan structuré sur 90 jours vous permettra d'atteindre un niveau pleinement auditable.",
      color: "#f59e0b",
    };
  }
  if (score < 90) {
    return {
      level: "good" as const,
      badge: isEn
        ? "Strong Control · Final Adjustments"
        : "Bonne maîtrise · Derniers ajustements",
      title: isEn
        ? "Your Law 25 posture is solid and well underway."
        : "Votre posture Loi 25 est solide et bien engagée.",
      summary: isEn
        ? "Your organization covers the majority of regulatory and technical requirements. Only a few targeted measures remain to formalize or automate for exemplary compliance."
        : "Votre organisation couvre l'essentiel des exigences réglementaires et techniques. Il ne reste que quelques mesures ciblées à formaliser ou automatiser pour démontrer une conformité exemplaire.",
      color: "#38bdf8",
    };
  }
  return {
    level: "excellent" as const,
    badge: isEn
      ? "Exemplary Compliance · Ongoing Maintenance"
      : "Conformité exemplaire · Maintien continu",
    title: isEn
      ? "Excellent maturity against Quebec Law 25 requirements."
      : "Excellente maturité face aux exigences de la Loi 25.",
    summary: isEn
      ? "Your governance, IT security, and incident management controls are exemplary. Maintain an annual review, update PIAs for AI projects, and keep training new hires."
      : "Vos contrôles de gouvernance, de sécurité TI et de gestion des incidents sont exemplaires. Assurez simplement une révision annuelle, la mise à jour des EFVP pour vos projets IA et la formation continue des nouveaux employés.",
    color: "#9bff60",
  };
}

function formatRemainingTime(
  remainingQuestions: number,
  isEn: boolean
): string {
  if (remainingQuestions === 0) {
    return isEn ? "Ready to calculate!" : "Prêt à calculer !";
  }
  const seconds = remainingQuestions * 11;
  if (seconds < 60) {
    const s = Math.max(15, Math.ceil(seconds / 15) * 15);
    return isEn ? `~${s} s remaining` : `~${s} s restantes`;
  }
  const mins = Math.ceil(seconds / 60);
  return isEn
    ? `~${mins} min remaining`
    : `~${mins} min restante${mins > 1 ? "s" : ""}`;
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

export default function Loi25Diagnostic({
  lang = "fr",
}: {
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const pillars = isEn ? PILLARS_EN : PILLARS;
  const questions = isEn ? QUESTIONS_EN : QUESTIONS;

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
  const [companySize, setCompanySize] = useState(
    isEn ? "11 to 50 employees" : "11 à 50 employés"
  );
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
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

  const currentPillar = pillars[stepIndex]!;
  const currentQuestions = useMemo(
    () => questions.filter((q) => q.pillarId === currentPillar.id),
    [questions, currentPillar.id]
  );

  const totalAnswered = Object.keys(answers).length;
  const remainingQuestions = questions.length - totalAnswered;
  const progressPct = Math.round((totalAnswered / questions.length) * 100);
  const stepComplete = currentQuestions.every((q) => Boolean(answers[q.id]));

  const incompletePillars = useMemo(
    () =>
      pillars
        .map((pillar, idx) => {
          const missing = questions.filter(
            (q) => q.pillarId === pillar.id && !answers[q.id]
          ).length;
          return { pillar, idx, missing };
        })
        .filter((item) => item.missing > 0),
    [pillars, questions, answers]
  );

  const results = useMemo(() => {
    const pillarScores = pillars.map((pillar) => {
      const qs = questions.filter((q) => q.pillarId === pillar.id);
      const earned = qs.reduce(
        (sum, q) => sum + (answers[q.id] ? SCORE_POINTS[answers[q.id]!] : 0),
        0
      );
      const pct = Math.round((earned / qs.length) * 100);
      return { pillar, pct, earned, total: qs.length };
    });

    const totalEarned = pillarScores.reduce((sum, p) => sum + p.earned, 0);
    const overallScore = Math.round((totalEarned / questions.length) * 100);

    const gaps = questions
      .filter((q) => answers[q.id] === "no" || answers[q.id] === "partial")
      .sort((a, b) => {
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
      profile: getMaturityProfile(overallScore, isEn),
    };
  }, [pillars, questions, answers, isEn]);

  const filteredGaps = useMemo(() => {
    if (gapFilter === "all") return results.gaps;
    return results.gaps.filter((g) => answers[g.id] === gapFilter);
  }, [results.gaps, gapFilter, answers]);

  const handleSelect = (questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (stepIndex < pillars.length - 1) {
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
    const lines = isEn
      ? [
          `QUEBEC LAW 25 DIAGNOSTIC — STIGMA TECHNOLOGIES`,
          `Date: ${new Date().toLocaleDateString("en-CA")}`,
          `Overall Score: ${results.overallScore}/100 (${results.profile.badge})`,
          ``,
          `Breakdown by pillar:`,
          ...results.pillarScores.map(
            (p) => `- ${p.pillar.shortTitle}: ${p.pct}%`
          ),
          ``,
          results.gaps.length > 0
            ? `Identified priorities (${results.gaps.length}):`
            : `No critical gaps detected.`,
          ...results.gaps.slice(0, 6).map(
            (g, i) =>
              `${i + 1}. [${answers[g.id] === "no" ? "HIGH PRIORITY" : "TO CONSOLIDATE"}] ${g.actionTip}`
          ),
          ``,
          `Completed at https://stigmatech.ca/en/law-25-diagnostic`,
        ]
      : [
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
        text: isEn
          ? "Please provide your full name, a valid work email address, and your company name."
          : "Veuillez renseigner votre nom complet, une adresse courriel professionnelle valide et le nom de votre entreprise.",
      });
      return;
    }

    if (!consentAccepted) {
      setLeadStatus({
        kind: "err",
        text: isEn
          ? "Please check the consent box to allow us to process your results and send your report under Law 25."
          : "Veuillez cocher la case de consentement afin de nous autoriser à vous transmettre votre rapport conformément à la Loi 25.",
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
          followUpConsent: consentAccepted,
          engagement: "project",
          services: ["loi-25"],
          companySize,
          industry: "Autre secteur",
          timing:
            results.overallScore < 50
              ? isEn
                ? "ASAP / Urgent"
                : "Dès que possible / Urgent"
              : isEn
                ? "Within 1 to 3 months"
                : "D'ici 1 à 3 mois",
          source: isEn
            ? "Free Law 25 Diagnostic (stigmatech.ca/en/law-25-diagnostic)"
            : "Diagnostic Gratuit Loi 25 (stigmatech.ca/diagnostic-loi-25)",
          dealTitle: isEn
            ? `${company.trim()} — Law 25 Diagnostic (${results.overallScore}/100)`
            : `${company.trim()} — Diagnostic Loi 25 (${results.overallScore}/100)`,
          nextStep: isEn
            ? `Send Law 25 roadmap (Score ${results.overallScore}/100 · ${results.gaps.length} gap${results.gaps.length > 1 ? "s" : ""}) within 24h`
            : `Envoyer feuille de route Loi 25 (Score ${results.overallScore}/100 · ${results.gaps.length} écart${results.gaps.length > 1 ? "s" : ""}) sous 24h`,
          goals: isEn
            ? `Free Law 25 Diagnostic (Quebec) — Overall Score: ${results.overallScore}/100 (${results.profile.badge}). Pillars: ${pillarSummary}. Priority gaps: ${topGaps || "No critical gaps"}.`
            : `Diagnostic Gratuit Loi 25 (Québec) — Score global : ${results.overallScore}/100 (${results.profile.badge}). Piliers : ${pillarSummary}. Écarts prioritaires : ${topGaps || "Aucun écart critique"}.`,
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

      setLeadStatus({
        kind: "ok",
        text: isEn
          ? "Thank you! Your Law 25 diagnostic has been sent to our Montreal specialists. You will receive your tailored roadmap within 1 business day."
          : "Merci ! Votre diagnostic Loi 25 a été transmis à nos spécialistes à Montréal. Vous recevrez votre feuille de route personnalisée sous 24 heures ouvrables.",
      });
      setTurnstileResetKey((k) => k + 1);
    } catch (err) {
      setTurnstileResetKey((k) => k + 1);
      setLeadStatus({
        kind: "err",
        text:
          err instanceof Error
            ? err.message
            : isEn
              ? "An error occurred. Please try again or call us at +1 (844) 978-4462."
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
      aria-label={
        isEn
          ? "Free Law 25 diagnostic tool"
          : "Outil de diagnostic gratuit Loi 25"
      }
    >
      <div className="container l25__shell" ref={topRef}>
        {!showResults ? (
          <>
            {/* Navigation of 4 pillars */}
            <div
              className="l25__stepper"
              role="tablist"
              aria-label={
                isEn
                  ? "Law 25 diagnostic pillars"
                  : "Piliers du diagnostic Loi 25"
              }
            >
              {pillars.map((pillar, idx) => {
                const pQs = questions.filter((q) => q.pillarId === pillar.id);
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
                      <span>{isEn ? `Pillar 0${idx + 1}` : `Pilier 0${idx + 1}`}</span>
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

            {/* Global progress bar */}
            <div className="l25__progress-wrap">
              <div className="l25__progress-meta">
                <span>
                  {isEn ? "Progress: " : "Progression : "}
                  <strong>
                    {totalAnswered} / {questions.length}
                  </strong>{" "}
                  {isEn
                    ? `criteria assessed (${progressPct}%)`
                    : `critères évalués (${progressPct} %)`}
                </span>
                <span className="l25__progress-right">
                  <span className="l25__time-pill">
                    {formatRemainingTime(remainingQuestions, isEn)}
                  </span>
                  {totalAnswered > 0 && (
                    <button
                      type="button"
                      className="l25__reset-link"
                      onClick={handleReset}
                    >
                      {isEn ? "Reset" : "Réinitialiser"}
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

            {/* Current pillar card */}
            <div className="l25__card" key={currentPillar.id}>
              <div className="l25__pillar-head">
                <div>
                  <span className="l25__pillar-kicker">
                    {isEn
                      ? `Step ${stepIndex + 1} of ${pillars.length} · Law 25 (Quebec)`
                      : `Étape ${stepIndex + 1} sur ${pillars.length} · Loi 25 (Québec)`}
                  </span>
                  <h2 className="l25__pillar-title">{currentPillar.title}</h2>
                  <p className="l25__pillar-desc">{currentPillar.description}</p>
                </div>
                {totalAnswered > 0 && (
                  <span className="l25__autosave">
                    {isEn ? "✓ Auto-saved" : "✓ Sauvegarde automatique"}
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
                          {isEn ? "✓ Yes, in place" : "✓ Oui, en place"}
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={val === "partial"}
                          className="l25__opt"
                          data-selected={val === "partial" ? "partial" : undefined}
                          onClick={() => handleSelect(q.id, "partial")}
                        >
                          {isEn ? "◐ Partially" : "◐ Partiellement"}
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={val === "no"}
                          className="l25__opt"
                          data-selected={val === "no" ? "no" : undefined}
                          onClick={() => handleSelect(q.id, "no")}
                        >
                          {isEn ? "✕ No / To do" : "✕ Non / À faire"}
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
                            <strong>
                              {isEn
                                ? "Immediate recommendation:"
                                : "Recommandation immédiate :"}
                            </strong>{" "}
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
                  {isEn ? "← Previous pillar" : "← Pilier précédent"}
                </button>

                <button
                  type="button"
                  className="l25__btn l25__btn--primary"
                  disabled={
                    stepIndex === pillars.length - 1
                      ? totalAnswered < questions.length
                      : !stepComplete
                  }
                  onClick={handleNext}
                >
                  {stepIndex === pillars.length - 1
                    ? isEn
                      ? "Calculate my Law 25 score →"
                      : "Calculer mon score Loi 25 →"
                    : isEn
                      ? "Next pillar →"
                      : "Pilier suivant →"}
                </button>
              </div>

              {!stepComplete && (
                <p className="l25__hint">
                  {isEn
                    ? "Answer all 4 criteria above to move to the next step."
                    : "Répondez aux 4 critères ci-dessus pour passer à l'étape suivante."}
                </p>
              )}
              {stepComplete &&
                stepIndex === pillars.length - 1 &&
                incompletePillars.length > 0 && (
                  <div className="l25__hint">
                    <span>
                      {isEn
                        ? `${remainingQuestions} question(s) remaining:`
                        : `Il reste ${remainingQuestions} question(s) à compléter :`}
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
                        {isEn
                          ? `Pillar 0${idx + 1} (${missing} missing) →`
                          : `Pilier 0${idx + 1} (${missing} manquante${missing > 1 ? "s" : ""}) →`}
                      </button>
                    ))}
                  </div>
                )}
            </div>
          </>
        ) : (
          /* FULL RESULTS */
          <div className="l25__results">
            <div className="l25__print-head">
              <img src="/assets/img/logo.svg" alt="Stigma Technologies" />
              <div className="l25__print-meta">
                <strong>
                  {isEn
                    ? "Law 25 Self-Assessment Report (Quebec)"
                    : "Rapport d'auto-évaluation Loi 25 (Québec)"}
                </strong>
                <div>
                  {isEn ? "Generated on" : "Généré le"}{" "}
                  {new Date().toLocaleDateString(isEn ? "en-CA" : "fr-CA")} ·{" "}
                  {isEn
                    ? "stigmatech.ca/en/law-25-diagnostic"
                    : "stigmatech.ca/diagnostic-loi-25"}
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
                  <span className="l25__gauge-max">
                    {isEn ? "out of 100" : "sur 100"}
                  </span>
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
                    {isEn ? "Export PDF / Print" : "Exporter en PDF / Imprimer"}
                  </button>
                  <button
                    type="button"
                    className="l25__score-btn"
                    onClick={handleCopySummary}
                  >
                    {copied
                      ? isEn
                        ? "✓ Summary copied!"
                        : "✓ Résumé copié !"
                      : isEn
                        ? "Copy executive summary"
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
                    {isEn ? "Edit my answers" : "Modifier mes réponses"}
                  </button>
                  <button
                    type="button"
                    className="l25__score-btn"
                    onClick={handleReset}
                  >
                    {isEn ? "Start over" : "Recommencer"}
                  </button>
                </div>
              </div>
            </div>

            {/* 4-Axis Radar + Quebec Benchmark */}
            <div className="l25__analytics-grid">
              <div className="l25__panel">
                <h3>
                  {isEn
                    ? "Balance across your 4 Law 25 pillars"
                    : "Équilibre de vos 4 piliers Loi 25"}
                </h3>
                <p className="l25__panel-sub">
                  {isEn
                    ? "Visualizing your strengths and blind spots against the recommended 80% target."
                    : "Visualisation de vos zones fortes et de vos angles morts par rapport à la cible recommandée (80 %)."}
                </p>
                <RadarChart
                  scores={results.pillarScores.map((p) => ({
                    label: p.pillar.radarLabel,
                    pct: p.pct,
                  }))}
                />
              </div>

              <div className="l25__panel">
                <h3>
                  {isEn ? "Quebec Benchmark" : "Positionnement au Québec"}
                </h3>
                <p className="l25__panel-sub">
                  {isEn
                    ? "Comparing your score against benchmarks observed across Quebec SMBs and cyber insurers."
                    : "Comparaison de votre score avec les repères observés auprès des PME québécoises et des assureurs cyber."}
                </p>
                <div className="l25__bench-list">
                  <div>
                    <div className="l25__bench-row-top">
                      <span>
                        {isEn ? "Your organization" : "Votre organisation"}
                      </span>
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
                      <span>
                        {isEn
                          ? "Quebec SMB average (initial audit)"
                          : "Moyenne PME au Québec (audit initial)"}
                      </span>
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
                      <span>
                        {isEn
                          ? "Recommended threshold (CAI & cyber insurers)"
                          : "Seuil recommandé (CAI & assureurs cyber)"}
                      </span>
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
                    ? isEn
                      ? "You exceed the threshold typically required by cyber insurers and enterprise buyers in Quebec."
                      : "Vous dépassez le seuil habituellement exigé par les assureurs cyber et les grands donneurs d'ordres au Québec."
                    : isEn
                      ? `You are ${80 - results.overallScore} points away from the recommended 80/100 compliance threshold for cyber insurance and enterprise RFPs.`
                      : `Il vous manque ${80 - results.overallScore} points pour atteindre le seuil de conformité recommandé (80/100) afin de sécuriser vos assurances cyber et vos appels d'offres.`}
                </p>
              </div>
            </div>

            {/* Breakdown by pillar */}
            <div className="l25__pillars-grid">
              {results.pillarScores.map(({ pillar, pct }) => {
                const barColor =
                  pct < 50 ? "#dc2626" : pct < 75 ? "#ea580c" : "#0004f6";
                return (
                  <div key={pillar.id} className="l25__pillar-res">
                    <div className="l25__pillar-res-top">
                      <h3>{pillar.shortTitle}</h3>
                      <strong style={{ color: barColor }}>
                        {isEn ? `${pct}%` : `${pct} %`}
                      </strong>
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
                        ? isEn
                          ? "Strong control level on this pillar."
                          : "Bon niveau de contrôle sur ce pilier."
                        : pct >= 50
                          ? isEn
                            ? "Partial controls — formalization required."
                            : "Contrôles partiels — formalisation requise."
                          : isEn
                            ? "Priority area — high exposure in a CAI audit."
                            : "Zone prioritaire — exposition élevée en cas de contrôle CAI."}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Prioritized action plan */}
            <div className="l25__gaps">
              <div className="l25__gaps-head">
                <div>
                  <h3>
                    {results.gaps.length > 0
                      ? isEn
                        ? `Your prioritized action plan (${results.gaps.length} item${results.gaps.length > 1 ? "s" : ""} to fix)`
                        : `Votre plan d'action priorisé (${results.gaps.length} point${results.gaps.length > 1 ? "s" : ""} à corriger)`
                      : isEn
                        ? "No critical gaps detected!"
                        : "Aucun écart critique détecté !"}
                  </h3>
                  <p className="l25__gaps-sub">
                    {results.gaps.length > 0
                      ? isEn
                        ? "Ranked by urgency based on Commission d'accès à l'information (CAI) inspection priorities."
                        : "Classement par ordre d'urgence selon les priorités d'inspection de la Commission d'accès à l'information (CAI)."
                      : isEn
                        ? "All your answers indicate full compliance. Maintain an annual review and conduct a PIA for every new IT or AI project."
                        : "Toutes vos réponses indiquent une conformité complète. Maintenez une veille annuelle et une EFVP lors de chaque nouveau projet TI ou IA."}
                  </p>
                </div>

                {results.gaps.length > 0 && (
                  <div
                    className="l25__filters"
                    role="tablist"
                    aria-label={
                      isEn ? "Filter action plan" : "Filtrer le plan d'action"
                    }
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={gapFilter === "all"}
                      className="l25__filter-btn"
                      data-active={gapFilter === "all"}
                      onClick={() => setGapFilter("all")}
                    >
                      {isEn ? "All" : "Tous"} ({results.gaps.length})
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
                        {isEn ? "High priority" : "Priorité haute"} (
                        {results.criticalCount})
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
                        {isEn ? "To consolidate" : "À consolider"} (
                        {results.partialCount})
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
                          {isNo
                            ? isEn
                              ? "High priority"
                              : "Priorité haute"
                            : isEn
                              ? "To consolidate"
                              : "À consolider"}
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

            {/* Detailed roadmap request */}
            <div className="l25__lead">
              <span className="l25__lead-pill">
                {isEn
                  ? `✓ Automatically included: Score ${results.overallScore}/100 · ${results.gaps.length} gap${results.gaps.length > 1 ? "s" : ""} sent to our team`
                  : `✓ Inclus automatiquement : Score ${results.overallScore}/100 · ${results.gaps.length} écart${results.gaps.length > 1 ? "s" : ""} transmis à notre équipe`}
              </span>
              <h3>
                {isEn
                  ? "Receive your 90-day Law 25 roadmap (Free)"
                  : "Recevoir votre feuille de route Loi 25 sur 90 jours (Gratuit)"}
              </h3>
              <p className="l25__lead-desc">
                {isEn ? (
                  <>
                    A Law 25 and cybersecurity specialist from{" "}
                    <strong>Stigma Technologies</strong> in Montreal will review
                    your results and send you a budgeted remediation plan,
                    including grant eligibility.
                  </>
                ) : (
                  <>
                    Un spécialiste Loi 25 et cybersécurité de{" "}
                    <strong>Stigma Technologies</strong> à Montréal analysera
                    vos résultats et vous transmettra un plan de remédiation
                    chiffré, incluant votre admissibilité aux subventions
                    disponibles.
                  </>
                )}
              </p>

              <form onSubmit={handleLeadSubmit} noValidate>
                <div className="l25__hp" aria-hidden="true">
                  <label htmlFor="l25-website">
                    {isEn ? "Website" : "Site web"}
                  </label>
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
                    <label htmlFor="l25-name">
                      {isEn ? "Full name *" : "Nom complet *"}
                    </label>
                    <input
                      id="l25-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        isEn ? "e.g. Sarah Tremblay" : "ex. : Marie-Ève Tremblay"
                      }
                    />
                  </div>
                  <div className="l25__field">
                    <label htmlFor="l25-email">
                      {isEn ? "Work email *" : "Courriel professionnel *"}
                    </label>
                    <input
                      id="l25-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        isEn
                          ? "e.g. stremblay@company.ca"
                          : "ex. : metremblay@entreprise.ca"
                      }
                    />
                  </div>
                  <div className="l25__field">
                    <label htmlFor="l25-company">
                      {isEn ? "Company *" : "Entreprise *"}
                    </label>
                    <input
                      id="l25-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={
                        isEn
                          ? "e.g. Quebec Industrial Group"
                          : "ex. : Groupe Industriel QC"
                      }
                    />
                  </div>
                  <div className="l25__field">
                    <label htmlFor="l25-phone">
                      {isEn ? "Phone (optional)" : "Téléphone (optionnel)"}
                    </label>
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
                      {isEn
                        ? "Organization size"
                        : "Taille de l'organisation"}
                    </label>
                    <select
                      id="l25-size"
                      value={companySize}
                      onChange={(e) => setCompanySize(e.target.value)}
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
                </div>

                <CloudflareTurnstile
                  onTokenChange={handleTurnstileToken}
                  resetKey={turnstileResetKey}
                />

                <label className="l25__consent" htmlFor="l25-consent">
                  <input
                    id="l25-consent"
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
                        collecting and using my contact details and diagnostic
                        results to prepare and send my Law 25 action plan,
                        including any necessary transfer outside Quebec
                        following a Privacy Impact Assessment (Law 25). I may
                        withdraw my consent at any time via{" "}
                        <a href="mailto:confidentialite@stigmatech.ca">
                          confidentialite@stigmatech.ca
                        </a>
                        . <a href="/en/privacy">Privacy Policy</a>.
                      </>
                    ) : (
                      <>
                        Je consens explicitement à ce que Stigma Technologies
                        Inc. recueille et utilise mes coordonnées ainsi que les
                        résultats de ce diagnostic pour préparer et me
                        transmettre mon plan d&apos;action Loi 25, y compris à
                        tout transfert hors Québec nécessaire après évaluation
                        des facteurs relatifs à la vie privée (Loi 25). Je peux
                        retirer mon consentement en tout temps via{" "}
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

                <div className="l25__form-actions">
                  <button
                    type="submit"
                    className="l25__btn l25__btn--primary"
                    disabled={submitting}
                  >
                    {submitting
                      ? isEn
                        ? "Sending..."
                        : "Envoi en cours..."
                      : isEn
                        ? "Get my free report & action plan →"
                        : "Recevoir mon rapport & plan d'action gratuit →"}
                  </button>
                  <a
                    href={isEn ? "/en/schedule" : "/rendez-vous"}
                    className="l25__btn l25__btn--ghost"
                  >
                    {isEn
                      ? "Or book 30 min with an expert →"
                      : "Ou réserver 30 min avec un expert →"}
                  </a>
                </div>

                <p className="l25__privacy-note">
                  {isEn ? (
                    <>
                      Protected under Quebec Law 25. Your details are never sold
                      and you may withdraw your consent at any time.
                    </>
                  ) : (
                    <>
                      Protégé conformément à la Loi 25 du Québec. Vos
                      renseignements ne sont jamais revendus et vous pouvez
                      retirer votre consentement en tout temps.
                    </>
                  )}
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
