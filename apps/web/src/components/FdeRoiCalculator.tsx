"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import CloudflareTurnstile from "./CloudflareTurnstile";
import "./FdeRoiCalculator.css";

const DEPARTMENTS = [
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

const PRESETS = [
  { id: "pme15", label: "PME 15 pers.", employees: 4, hours: 5, rate: 44 },
  { id: "pme50", label: "PME 50 pers.", employees: 10, hours: 6, rate: 50 },
  { id: "eti150", label: "ETI 150 pers.", employees: 22, hours: 7, rate: 56 },
] as const;

export default function FdeRoiCalculator() {
  const [employees, setEmployees] = useState(6);
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const [hourlyRate, setHourlyRate] = useState(48);
  const [department, setDepartment] = useState<string>(DEPARTMENTS[0].name);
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

  const activeDeptInfo =
    DEPARTMENTS.find((d) => d.name === department) ?? DEPARTMENTS[0];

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

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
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
        text: "Veuillez indiquer votre nom complet, un courriel professionnel valide et votre entreprise.",
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const formattedSavings = calc.annualSavings.toLocaleString("fr-CA");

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
          source: "Page Ingénierie IA Embarquée FDE (stigmatech.ca/services/fde)",
          dealTitle: `${company.trim()} — Audit Gratuit FDE (${formattedSavings} $/an)`,
          nextStep: `Planifier l'audit opérationnel gratuit FDE (Département : ${department}) sous 24h`,
          goals: `Demande d'Audit Opérationnel Gratuit FDE. Département prioritaire : ${department}. Estimation simulateur : ${employees} employés × ${hoursPerWeek} h/sem. à ${hourlyRate} $/h → ~${calc.monthlySaved} h/mois et ~${formattedSavings} $/an d'économies potentielles (amortissement estimé : ${calc.paybackWeeks} semaines).`,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(
          data.error || "Impossible d'envoyer votre demande pour le moment."
        );
      }

      setStatus({
        kind: "ok",
        text: "Demande reçue ! Un ingénieur FDE senior de Stigma Technologies vous contactera sous 24h ouvrables pour planifier votre audit opérationnel gratuit.",
      });
      setTurnstileResetKey((k) => k + 1);
    } catch (err) {
      setTurnstileResetKey((k) => k + 1);
      setStatus({
        kind: "err",
        text:
          err instanceof Error
            ? err.message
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
      aria-label="Calculateur de potentiel d'automatisation FDE"
    >
      <div className="container">
        <div className="fde-roi__head">
          <div className="fde-roi__head-copy">
            <span className="label">
              Simulateur de potentiel d&apos;automatisation
            </span>
            <h2 className="fde-roi__heading">
              Estimez les heures et les dollars récupérables en 30 jours
            </h2>
            <p className="fde-roi__sub">
              Ajustez les paramètres ou sélectionnez un profil type pour mesurer
              l&apos;impact d&apos;un ingénieur FDE déployant des automatisations
              IA économiques (hypothèse prudente de 65 % d&apos;automatisation).
            </p>
          </div>
          <div className="fde-roi__presets" aria-label="Profils types PME">
            {PRESETS.map((preset) => (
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
                  Employés effectuant des tâches manuelles répétitives
                </label>
                <span className="fde-roi__slider-val">{employees} employés</span>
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
                <span>1 employé</span>
                <span>40 employés</span>
              </div>
            </div>

            <div className="fde-roi__slider-group">
              <div className="fde-roi__slider-top">
                <label htmlFor="fde-hrs">
                  Heures manuelles par employé / semaine (saisie, tri, suivi)
                </label>
                <span className="fde-roi__slider-val">
                  {hoursPerWeek} h / sem.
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
                <span>1 h / sem.</span>
                <span>20 h / sem.</span>
              </div>
            </div>

            <div className="fde-roi__slider-group">
              <div className="fde-roi__slider-top">
                <label htmlFor="fde-rate">Coût horaire moyen chargé (CAD)</label>
                <span className="fde-roi__slider-val">{hourlyRate} $ / h</span>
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
                <span>30 $ / h</span>
                <span>95 $ / h</span>
              </div>
            </div>

            <div className="fde-roi__slider-group">
              <label
                style={{ fontSize: "0.92rem", fontWeight: 700, color: "#0c1b2a" }}
              >
                Département prioritaire à auditer gratuitement
              </label>
              <div className="fde-roi__dept-grid">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept.name}
                    type="button"
                    className="fde-roi__dept-btn"
                    data-active={department === dept.name}
                    onClick={() => setDepartment(dept.name)}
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
                Potentiel d&apos;économies estimé · {department}
              </span>
              <p className="fde-roi__big">
                {calc.annualSavings.toLocaleString("fr-CA")} $ / an
              </p>
              <p className="fde-roi__big-label">
                en capacité productive libérée sans embauche (vs 150–200 k$/an
                pour un recrutement interne)
              </p>
            </div>

            <div className="fde-roi__stats">
              <div className="fde-roi__stat">
                <strong>~{calc.monthlySaved} h / mois</strong>
                <span>Temps manuel récupéré ({calc.weeklySaved} h/sem.)</span>
              </div>
              <div className="fde-roi__stat">
                <strong>~{calc.paybackWeeks} semaines</strong>
                <span>Amortissement moyen constaté</span>
              </div>
            </div>

            <form className="fde-roi__form" onSubmit={handleSubmit} noValidate>
              <span className="fde-roi__kicker">
                Réserver mon Audit Opérationnel 100 % Gratuit (Sans engagement)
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
                  placeholder="Nom complet *"
                  aria-label="Nom complet"
                />
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Entreprise *"
                  aria-label="Entreprise"
                />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Courriel professionnel *"
                aria-label="Courriel professionnel"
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
                  ? "Transmission en cours..."
                  : "Recevoir mon audit gratuit & calcul de ROI →"}
              </button>
              <p className="fde-roi__alt-link">
                Vous préférez un créneau direct ?{" "}
                <a href="/rendez-vous">
                  Réserver 15 min avec un ingénieur FDE →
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
