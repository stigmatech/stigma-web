"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import CloudflareTurnstile from "./CloudflareTurnstile";
import "./FdeRoiCalculator.css";

const DEPARTMENTS_FR = [
  {
    name: "Finance & Comptabilité",
    tip: "Exemple typique : extraction automatique de factures PDF vers Acomba / Avantage / QuickBooks et rapprochements bancaires accélérés.",
  },
  {
    name: "Achats & Approvisionnement",
    tip: "Exemple typique : validation automatique des bons de commande, comparaison de devis fournisseurs et alertes d'écarts tarifaires.",
  },
  {
    name: "Ventes, CRM & Service Client",
    tip: "Exemple typique : qualification instantanée des demandes reçues par courriel, enrichissement CRM et brouillons de soumissions prêts à valider.",
  },
  {
    name: "Conformité, RH & Opérations",
    tip: "Exemple typique : classement intelligent des dossiers employés/Loi 25, suivi automatique des échéances et détection d'anomalies.",
  },
] as const;

const DEPARTMENTS_EN = [
  {
    name: "Finance & Accounting",
    tip: "Typical example: automated PDF invoice extraction into QuickBooks / Acomba / ERP and accelerated bank reconciliations.",
  },
  {
    name: "Procurement & Purchasing",
    tip: "Typical example: automated purchase order validation, supplier quote comparison, and pricing variance alerts.",
  },
  {
    name: "Sales, CRM & Customer Service",
    tip: "Typical example: instant inbound email qualification, CRM enrichment, and quote drafts ready for approval.",
  },
  {
    name: "Compliance, HR & Operations",
    tip: "Typical example: intelligent employee/Law 25 file classification, automated deadline tracking, and anomaly detection.",
  },
] as const;

const PRESETS_FR = [
  { id: "pme15", label: "PME 15 pers.", employees: 4, hours: 5, rate: 44 },
  { id: "pme50", label: "PME 50 pers.", employees: 10, hours: 6, rate: 50 },
  { id: "eti150", label: "ETI 150 pers.", employees: 22, hours: 7, rate: 56 },
] as const;

const PRESETS_EN = [
  { id: "pme15", label: "SMB 15 staff", employees: 4, hours: 5, rate: 44 },
  { id: "pme50", label: "SMB 50 staff", employees: 10, hours: 6, rate: 50 },
  { id: "eti150", label: "Mid-size 150+", employees: 22, hours: 7, rate: 56 },
] as const;

export default function FdeRoiCalculator({
  lang = "fr",
}: {
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const departments = isEn ? DEPARTMENTS_EN : DEPARTMENTS_FR;
  const presets = isEn ? PRESETS_EN : PRESETS_FR;

  const [employees, setEmployees] = useState(6);
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(48);
  const [deptIndex, setDeptIndex] = useState(0);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [websiteConfirmation, setWebsiteConfirmation] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);
  const [status, setStatus] = useState<{
    kind: "ok" | "err";
    text: string;
  } | null>(null);

  const activeDeptInfo = departments[deptIndex] ?? departments[0];
  const department = activeDeptInfo.name;

  const calc = useMemo(() => {
    const automationRate = 0.65;
    const weeklySaved = Math.round(employees * hoursPerWeek * automationRate);
    const monthlySaved = Math.round(weeklySaved * 4.33);
    const annualSavings = Math.round(monthlySaved * 12 * hourlyRate);
    const paybackWeeks = Math.max(
      3,
      Math.min(12, Math.round(18000 / Math.max(1, weeklySaved * hourlyRate)))
    );
    return { weeklySaved, monthlySaved, annualSavings, paybackWeeks };
  }, [employees, hoursPerWeek, hourlyRate]);

  const applyPreset = (preset: {
    id: string;
    label: string;
    employees: number;
    hours: number;
    rate: number;
  }) => {
    setEmployees(preset.employees);
    setHoursPerWeek(preset.hours);
    setHourlyRate(preset.rate);
    setActivePreset(preset.id);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !company.trim()
    ) {
      setStatus({
        kind: "err",
        text: isEn
          ? "Please enter your full name, a valid work email, and your company name."
          : "Veuillez indiquer votre nom complet, un courriel professionnel valide et votre entreprise.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const formattedSavings = calc.annualSavings.toLocaleString(
      isEn ? "en-CA" : "fr-CA"
    );

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          websiteConfirmation,
          turnstileToken: turnstileToken || undefined,
          followUpConsent: true,
          engagement: "project",
          services: ["ai-agents"],
          companySize:
            employees <= 10
              ? "11 à 50 employés"
              : employees <= 25
                ? "51 à 200 employés"
                : "201 à 500 employés",
          industry: "Autre secteur",
          timing: "Dès que possible / Urgent",
          source: isEn
            ? "Embedded AI Engineering (FDE) Page (stigmatech.ca/en/services/fde)"
            : "Page Ingénierie IA Embarquée FDE (stigmatech.ca/services/fde)",
          dealTitle: isEn
            ? `${company.trim()} — Free FDE Audit ($${formattedSavings}/yr)`
            : `${company.trim()} — Audit Gratuit FDE (${formattedSavings} $/an)`,
          nextStep: isEn
            ? `Schedule free FDE operational audit (Department: ${department}) within 24h`
            : `Planifier l'audit opérationnel gratuit FDE (Département : ${department}) sous 24h`,
          goals: isEn
            ? `Free FDE Operational Audit Request. Priority department: ${department}. Simulator estimate: ${employees} employees × ${hoursPerWeek} hrs/wk at $${hourlyRate}/hr → ~${calc.monthlySaved} hrs/mo and ~$${formattedSavings}/yr potential savings (est. payback: ${calc.paybackWeeks} weeks).`
            : `Demande d'Audit Opérationnel Gratuit FDE. Département prioritaire : ${department}. Estimation simulateur : ${employees} employés × ${hoursPerWeek} h/sem. à ${hourlyRate} $/h → ~${calc.monthlySaved} h/mois et ~${formattedSavings} $/an d'économies potentielles (amortissement estimé : ${calc.paybackWeeks} semaines).`,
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
              : "Impossible d'envoyer votre demande pour le moment.")
        );
      }

      setStatus({
        kind: "ok",
        text: isEn
          ? "Request received! A senior Stigma Technologies FDE engineer will contact you within 1 business day to schedule your free operational audit."
          : "Demande reçue ! Un ingénieur FDE senior de Stigma Technologies vous contactera sous 24h ouvrables pour planifier votre audit opérationnel gratuit.",
      });
      setTurnstileResetKey((k) => k + 1);
    } catch (err) {
      setTurnstileResetKey((k) => k + 1);
      setStatus({
        kind: "err",
        text:
          err instanceof Error
            ? err.message
            : isEn
              ? "An error occurred. Please call us at +1 (844) 978-4462."
              : "Une erreur est survenue. Appelez-nous au +1 (844) 978-4462.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="calculateur-roi-fde"
      className="fde-roi"
      aria-label={
        isEn
          ? "FDE automation potential calculator"
          : "Calculateur de potentiel d'automatisation FDE"
      }
    >
      <div className="container">
        <div className="fde-roi__head">
          <div className="fde-roi__head-copy">
            <span className="label">
              {isEn
                ? "Automation potential simulator"
                : "Simulateur de potentiel d'automatisation"}
            </span>
            <h2 className="fde-roi__heading">
              {isEn
                ? "Estimate hours and dollars reclaimed in 30 days"
                : "Estimez les heures et les dollars récupérables en 30 jours"}
            </h2>
            <p className="fde-roi__sub">
              {isEn
                ? "Adjust the sliders or pick a sample profile to measure the impact of an FDE engineer deploying cost-effective AI automations (conservative 65% automation assumption)."
                : "Ajustez les paramètres ou sélectionnez un profil type pour mesurer l'impact d'un ingénieur FDE déployant des automatisations IA économiques (hypothèse prudente de 65 % d'automatisation)."}
            </p>
          </div>
          <div
            className="fde-roi__presets"
            aria-label={isEn ? "Sample SMB profiles" : "Profils types PME"}
          >
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="fde-roi__preset-btn"
                data-active={activePreset === preset.id}
                onClick={() => applyPreset(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="fde-roi__grid">
          <div className="fde-roi__card">
            <div className="fde-roi__slider-group">
              <div className="fde-roi__slider-top">
                <label htmlFor="fde-emp">
                  {isEn
                    ? "Employees performing repetitive manual tasks"
                    : "Employés effectuant des tâches manuelles répétitives"}
                </label>
                <span className="fde-roi__slider-val">
                  {employees} {isEn ? "employees" : "employés"}
                </span>
              </div>
              <input
                id="fde-emp"
                type="range"
                min={1}
                max={40}
                value={employees}
                onChange={(e) => {
                  setEmployees(Number(e.target.value));
                  setActivePreset(null);
                }}
                className="fde-roi__range"
              />
              <div className="fde-roi__bounds">
                <span>{isEn ? "1 employee" : "1 employé"}</span>
                <span>{isEn ? "40 employees" : "40 employés"}</span>
              </div>
            </div>

            <div className="fde-roi__slider-group">
              <div className="fde-roi__slider-top">
                <label htmlFor="fde-hrs">
                  {isEn
                    ? "Manual hours per employee / week (data entry, sorting, follow-up)"
                    : "Heures manuelles par employé / semaine (saisie, tri, suivi)"}
                </label>
                <span className="fde-roi__slider-val">
                  {hoursPerWeek} {isEn ? "hrs / wk" : "h / sem."}
                </span>
              </div>
              <input
                id="fde-hrs"
                type="range"
                min={1}
                max={20}
                value={hoursPerWeek}
                onChange={(e) => {
                  setHoursPerWeek(Number(e.target.value));
                  setActivePreset(null);
                }}
                className="fde-roi__range"
              />
              <div className="fde-roi__bounds">
                <span>{isEn ? "1 hr / wk" : "1 h / sem."}</span>
                <span>{isEn ? "20 hrs / wk" : "20 h / sem."}</span>
              </div>
            </div>

            <div className="fde-roi__slider-group">
              <div className="fde-roi__slider-top">
                <label htmlFor="fde-rate">
                  {isEn
                    ? "Average loaded hourly cost (CAD)"
                    : "Coût horaire moyen chargé (CAD)"}
                </label>
                <span className="fde-roi__slider-val">
                  {isEn ? `$${hourlyRate} / hr` : `${hourlyRate} $ / h`}
                </span>
              </div>
              <input
                id="fde-rate"
                type="range"
                min={30}
                max={95}
                step={2}
                value={hourlyRate}
                onChange={(e) => {
                  setHourlyRate(Number(e.target.value));
                  setActivePreset(null);
                }}
                className="fde-roi__range"
              />
              <div className="fde-roi__bounds">
                <span>{isEn ? "$30 / hr" : "30 $ / h"}</span>
                <span>{isEn ? "$95 / hr" : "95 $ / h"}</span>
              </div>
            </div>

            <div className="fde-roi__slider-group">
              <label
                style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0c1b2a" }}
              >
                {isEn
                  ? "Priority department for free audit"
                  : "Département prioritaire à auditer gratuitement"}
              </label>
              <div className="fde-roi__dept-grid">
                {departments.map((dept, idx) => (
                  <button
                    key={dept.name}
                    type="button"
                    className="fde-roi__dept-btn"
                    data-active={deptIndex === idx}
                    onClick={() => setDeptIndex(idx)}
                  >
                    {dept.name}
                  </button>
                ))}
              </div>
              <p className="fde-roi__dept-tip">{activeDeptInfo.tip}</p>
            </div>
          </div>

          <div className="fde-roi__result">
            <div>
              <span className="fde-roi__kicker">
                {isEn
                  ? `Estimated annual savings · ${department}`
                  : `Potentiel d'économies estimé · ${department}`}
              </span>
              <p className="fde-roi__big">
                {isEn
                  ? `$${calc.annualSavings.toLocaleString("en-CA")} / yr`
                  : `${calc.annualSavings.toLocaleString("fr-CA")} $ / an`}
              </p>
              <p className="fde-roi__big-label">
                {isEn
                  ? "in productive capacity unlocked without hiring (vs $150–200k/yr for an in-house hire)"
                  : "en capacité productive libérée sans embauche (vs 150–200 k$/an pour un recrutement interne)"}
              </p>
            </div>

            <div className="fde-roi__stats">
              <div className="fde-roi__stat">
                <strong>
                  ~{calc.monthlySaved} {isEn ? "hrs / mo" : "h / mois"}
                </strong>
                <span>
                  {isEn
                    ? `Manual time saved (${calc.weeklySaved} hrs/wk)`
                    : `Temps manuel récupéré (${calc.weeklySaved} h/sem.)`}
                </span>
              </div>
              <div className="fde-roi__stat">
                <strong>
                  ~{calc.paybackWeeks} {isEn ? "weeks" : "semaines"}
                </strong>
                <span>
                  {isEn
                    ? "Average observed payback"
                    : "Amortissement moyen constaté"}
                </span>
              </div>
            </div>

            <form className="fde-roi__form" onSubmit={handleSubmit} noValidate>
              <span className="fde-roi__kicker">
                {isEn
                  ? "Book my 100% Free Operational Audit (No obligation)"
                  : "Réserver mon Audit Opérationnel 100 % Gratuit (Sans engagement)"}
              </span>
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="fde-roi__hp"
                value={websiteConfirmation}
                onChange={(e) => setWebsiteConfirmation(e.target.value)}
              />
              <div className="fde-roi__form-row">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isEn ? "Full name *" : "Nom complet *"}
                  aria-label={isEn ? "Full name" : "Nom complet"}
                />
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={isEn ? "Company *" : "Entreprise *"}
                  aria-label={isEn ? "Company" : "Entreprise"}
                />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? "Work email *" : "Courriel professionnel *"}
                aria-label={isEn ? "Work email" : "Courriel professionnel"}
              />
              <CloudflareTurnstile
                theme="dark"
                onTokenChange={handleTurnstileToken}
                resetKey={turnstileResetKey}
              />

              <button
                type="submit"
                className="fde-roi__submit"
                disabled={submitting}
              >
                {submitting
                  ? isEn
                    ? "Sending..."
                    : "Transmission en cours..."
                  : isEn
                    ? "Get my free audit & ROI breakdown →"
                    : "Recevoir mon audit gratuit & calcul de ROI →"}
              </button>
              <p className="fde-roi__alt-link">
                {isEn
                  ? "Prefer a direct time slot? "
                  : "Vous préférez un créneau direct ? "}
                <a href={isEn ? "/en/schedule" : "/rendez-vous"}>
                  {isEn
                    ? "Book 15 min with an FDE engineer →"
                    : "Réserver 15 min avec un ingénieur FDE →"}
                </a>
              </p>
              {status && (
                <p
                  className={`fde-roi__status fde-roi__status--${status.kind}`}
                  role="status"
                >
                  {status.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
