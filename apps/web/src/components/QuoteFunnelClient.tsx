"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import CloudflareTurnstile from "@/components/CloudflareTurnstile";
import "./QuoteFunnel.css";

type PlanSlug = "essentiel" | "avance" | "entreprise-mip";

interface PlanConfig {
  id: PlanSlug;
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

const PLANS: PlanConfig[] = [
  {
    id: "essentiel",
    chipFr: "Essentiel",
    chipEn: "Essential",
    nameFr: "Services Informatiques Gérés",
    nameEn: "Managed IT Services",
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
    id: "avance",
    chipFr: "Avancé",
    chipEn: "Advanced",
    nameFr: "Cybersécurité & Loi 25",
    nameEn: "Cybersecurity & Law 25",
    descFr: "Tout Essentiel + SentinelOne EDR/XDR, Proofpoint, Dark Web et conformité Loi 25.",
    descEn: "All Essential + SentinelOne EDR/XDR, Proofpoint, Dark Web, and Law 25.",
    baseServices: ["managed-it", "edr-xdr", "email-security", "loi-25", "soc"],
    includesFr: [
      "Tout le forfait Essentiel inclus",
      "EDR/XDR SentinelOne & Bitdefender",
      "Filtrage courriel Proofpoint anti-hameçonnage",
      "Feuille de route & registre Loi 25",
      "Surveillance Dark Web & intervention 24/7",
    ],
    includesEn: [
      "Everything in Essential included",
      "SentinelOne & Bitdefender EDR/XDR",
      "Proofpoint advanced email protection",
      "Law 25 roadmap & incident register",
      "Dark Web monitoring & 24/7 response",
    ],
    grantEligible: true,
  },
  {
    id: "entreprise-mip",
    chipFr: "Entreprise (MIP)",
    chipEn: "Enterprise (MIP)",
    nameFr: "IA & Modèle MIP",
    nameEn: "AI & MIP Model",
    descFr: "Tout Avancé + agents IA sur mesure, gouvernance des données et Scale AI / ESSOR.",
    descEn: "All Advanced + custom AI agents, data governance, and Scale AI / ESSOR.",
    baseServices: ["managed-it", "loi-25", "ai-agents", "fde", "scale-ai"],
    includesFr: [
      "Tout le forfait Avancé inclus",
      "Agents IA connectés à vos outils (ERP/CRM)",
      "Gouvernance et souveraineté des données",
      "Dossiers Scale AI & ESSOR (cumul jusqu’à 85 %)",
      "Alignement stratégique bimensuel",
    ],
    includesEn: [
      "Everything in Advanced included",
      "Custom AI agents connected to ERP/CRM",
      "Data governance and Canadian sovereignty",
      "Scale AI & ESSOR grants (up to 85% stacked)",
      "Bi-weekly strategic alignment reviews",
    ],
    grantEligible: true,
  },
];

const ADDONS_FR = [
  { id: "cloud-azure", label: "Migration Cloud & Azure" },
  { id: "hrm", label: "Human Risk Management (HRM)" },
  { id: "loi-25", label: "Audit Loi 25" },
  { id: "fde", label: "Agent IA / Sprint FDE (30 j)" },
  { id: "scale-ai", label: "Subventions Scale AI / ESSOR" },
  { id: "backup-dr", label: "Sauvegardes immuables Veeam" },
];

const ADDONS_EN = [
  { id: "cloud-azure", label: "Cloud & Azure Migration" },
  { id: "hrm", label: "Human Risk Management (HRM)" },
  { id: "loi-25", label: "Law 25 Audit" },
  { id: "fde", label: "AI Agent / FDE Sprint (30d)" },
  { id: "scale-ai", label: "Scale AI / ESSOR Grants" },
  { id: "backup-dr", label: "Immutable Veeam Backups" },
];

function normalizePlanParam(raw: string | null | undefined): PlanSlug {
  const v = (raw || "").toLowerCase().trim();
  if (v === "avance" || v === "advanced" || v === "cyber") return "avance";
  if (
    v === "entreprise-mip" ||
    v === "entreprise" ||
    v === "enterprise-mip" ||
    v === "enterprise" ||
    v === "mip"
  ) {
    return "entreprise-mip";
  }
  return "essentiel";
}

export default function QuoteFunnelClient({
  lang = "fr",
}: {
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const addons = isEn ? ADDONS_EN : ADDONS_FR;

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedPlan, setSelectedPlan] = useState<PlanSlug>("essentiel");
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
      const raw = params.get("forfait") || params.get("plan");
      if (raw) {
        setSelectedPlan(normalizePlanParam(raw));
      }
    } catch {
      // ignore
    }
  }, []);

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const activePlan = useMemo(
    () => PLANS.find((p) => p.id === selectedPlan) || PLANS[0]!,
    [selectedPlan]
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

    const services = Array.from(
      new Set([...activePlan.baseServices, ...selectedAddons])
    );
    const addonLabels = addons
      .filter((a) => selectedAddons.includes(a.id))
      .map((a) => a.label);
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
            ? `Quote Funnel (stigmatech.ca/en/quote?plan=${selectedPlan})`
            : `Tunnel Soumission (stigmatech.ca/soumission?forfait=${selectedPlan})`,
          dealTitle: isEn
            ? `${company.trim()} — Quote ${activePlan.chipEn} (${usersRange})`
            : `${company.trim()} — Soumission Forfait ${activePlan.chipFr} (${usersRange})`,
          nextStep: isEn
            ? `Prepare & send tailored quote for ${activePlan.chipEn} plan within 24 business hours`
            : `Préparer et envoyer la soumission personnalisée Forfait ${activePlan.chipFr} sous 24 h ouvrables`,
          goals: [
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
                    Thank you, <strong>{fullName}</strong>. Your profile for the{" "}
                    <strong>{activePlan.chipEn}</strong> plan ({usersRange}) has
                    been added to our CRM. A senior advisor in Montreal will
                    prepare and send your custom quote within{" "}
                    <strong>24 business hours</strong>.
                  </>
                ) : (
                  <>
                    Merci, <strong>{fullName}</strong>. Votre profil pour le
                    forfait <strong>{activePlan.chipFr}</strong> ({usersRange})
                    a bien été transmis à notre CRM. Un conseiller principal à
                    Montréal préparera et vous enverra votre soumission
                    personnalisée sous <strong>24 heures ouvrables</strong>.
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
                    {isEn ? "Scope & Plan" : "Forfait & cadrage"}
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
                      ? "Select the plan you are interested in and share your company size so we can prepare an accurate, no-obligation quote."
                      : "Sélectionnez le forfait souhaité et précisez la taille de votre parc pour recevoir une soumission adaptée, sans engagement."}
                  </p>

                  <div className="qf__plans" role="radiogroup" aria-label={isEn ? "Support plans" : "Forfaits d'accompagnement"}>
                    {PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        role="radio"
                        aria-checked={selectedPlan === plan.id}
                        className="qf__plan"
                        data-selected={selectedPlan === plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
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
                          key={addon.id}
                          type="button"
                          className="qf__pill"
                          data-selected={selectedAddons.includes(addon.id)}
                          aria-pressed={selectedAddons.includes(addon.id)}
                          onClick={() => toggleAddon(addon.id)}
                        >
                          {selectedAddons.includes(addon.id) ? "✓ " : "+ "}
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
              {isEn ? "Selected plan" : "Forfait sélectionné"}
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
