"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import CloudflareTurnstile from "@/components/CloudflareTurnstile";
import "./ContactHub.css";

type ActiveTab = "message" | "cal";

const TOPIC_OPTIONS_FR = [
  { id: "managed-it", label: "Services TI gérés 24/7" },
  { id: "loi-25", label: "Cybersécurité & Loi 25" },
  { id: "hrm", label: "Human Risk (HRM)" },
  { id: "fde", label: "Agents IA & FDE (30 j)" },
  { id: "scale-ai", label: "Subventions Scale AI / ESSOR" },
  { id: "urgent-cyber", label: "Urgence Cyber / Soutien" },
];

const TOPIC_OPTIONS_EN = [
  { id: "managed-it", label: "24/7 Managed IT Services" },
  { id: "loi-25", label: "Cybersecurity & Law 25" },
  { id: "hrm", label: "Human Risk (HRM)" },
  { id: "fde", label: "AI Agents & FDE (30d)" },
  { id: "scale-ai", label: "Scale AI / ESSOR Grants" },
  { id: "urgent-cyber", label: "Cyber Emergency / Support" },
];

export default function ContactHubClient({
  lang = "fr",
}: {
  lang?: "fr" | "en";
}) {
  const isEn = lang === "en";
  const topicOptions = isEn ? TOPIC_OPTIONS_EN : TOPIC_OPTIONS_FR;
  const [activeTab, setActiveTab] = useState<ActiveTab>("message");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "managed-it",
  ]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [phone, setPhone] = useState("");
  const [companySize, setCompanySize] = useState(
    isEn ? "11 to 50 employees" : "11 à 50 employés"
  );
  const [industry, setIndustry] = useState(
    isEn ? "Professional Services" : "Services professionnels"
  );
  const [timing, setTiming] = useState(
    isEn ? "Within 1 to 3 months" : "D'ici 1 à 3 mois"
  );
  const [message, setMessage] = useState("");
  const [websiteConfirmation, setWebsiteConfirmation] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (
        params.get("tab") === "cal" ||
        window.location.hash === "#cal" ||
        window.location.hash === "#rendez-vous"
      ) {
        setActiveTab("cal");
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("bonjour@stigmatech.ca");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // ignore
    }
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
          ? "Please check the consent box to allow us to process your request under Law 25."
          : "Veuillez cocher la case de consentement afin de nous autoriser à traiter votre demande conformément à la Loi 25."
      );
      return;
    }

    setSubmitting(true);
    setErrorText(null);

    const topicsLabels = topicOptions
      .filter((t) => selectedTopics.includes(t.id))
      .map((t) => t.label);

    const isUrgent = selectedTopics.includes("urgent-cyber");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          company: company.trim(),
          website: companyWebsite.trim() || undefined,
          websiteConfirmation: websiteConfirmation.trim() || undefined,
          turnstileToken: turnstileToken || undefined,
          followUpConsent: consentAccepted,
          engagement: isUrgent ? "project" : "both",
          services: selectedTopics.length > 0 ? selectedTopics : ["guidance"],
          companySize,
          industry,
          timing: isUrgent
            ? isEn
              ? "ASAP / Urgent"
              : "Dès que possible / Urgent"
            : timing,
          source: isEn
            ? "Contact Page — Hybrid Hub (stigmatech.ca/en/contact)"
            : "Page Contact — Hub Hybride (stigmatech.ca/contact)",
          dealTitle: `${company.trim()} — ${
            topicsLabels[0] || (isEn ? "Contact request" : "Demande de contact")
          }`,
          nextStep: isUrgent
            ? isEn
              ? "Priority callback for cyber / IT urgency"
              : "Rappel prioritaire urgence cyber / TI"
            : isEn
              ? "Reply and propose a 30-min call within 2 business hours"
              : "Répondre et proposer un échange 30 min sous 2h ouvrables",
          goals: [
            topicsLabels.length > 0
              ? `${isEn ? "Selected topics" : "Sujets sélectionnés"} : ${topicsLabels.join(", ")}.`
              : "",
            phone.trim()
              ? `${isEn ? "Phone" : "Téléphone"} : ${phone.trim()}.`
              : "",
            message.trim() ||
              (isEn ? "Quick contact request." : "Demande de prise de contact rapide."),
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
              ? "Unable to send your message right now."
              : "Impossible de transmettre votre message pour le moment.")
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
      className="chub"
      aria-label={
        isEn
          ? "Stigma Technologies contact options"
          : "Modes de contact Stigma Technologies"
      }
    >
      <div className="container chub__grid">
        {/* Left rail: Direct access & trust */}
        <aside className="chub__rail">
          <div className="chub__card chub__card--urgent">
            <div className="chub__card-head">
              <span className="chub__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="chub__card-kicker">
                {isEn
                  ? "Direct Line & 24/7 Cyber Emergency"
                  : "Ligne directe & Urgence Cyber 24/7"}
              </span>
            </div>
            <a className="chub__card-value" href="tel:+18449784462">
              +1 (844) 978-4462
            </a>
            <p className="chub__card-desc">
              {isEn
                ? "Speak directly with our Montreal-based team for an urgent request, a security incident, or a quick assessment."
                : "Parlez directement à notre équipe basée à Montréal pour une demande urgente, un incident de sécurité ou une évaluation rapide."}
            </p>
          </div>

          <div className="chub__card">
            <div className="chub__card-head">
              <span className="chub__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <span className="chub__card-kicker">
                {isEn ? "Direct email" : "Courriel direct"}
              </span>
            </div>
            <div className="chub__email-row">
              <a
                className="chub__card-value"
                href="mailto:bonjour@stigmatech.ca"
              >
                bonjour@stigmatech.ca
              </a>
              <button
                type="button"
                className="chub__copy-btn"
                data-copied={copiedEmail}
                onClick={handleCopyEmail}
              >
                {copiedEmail
                  ? isEn
                    ? "Copied ✓"
                    : "Copié ✓"
                  : isEn
                    ? "Copy"
                    : "Copier"}
              </button>
            </div>
            <p className="chub__card-desc">
              {isEn
                ? "Guaranteed response in under 2 business hours (Monday to Friday, Eastern Time)."
                : "Réponse garantie en moins de 2 heures ouvrables (lundi au vendredi, heure de Montréal)."}
            </p>
          </div>

          <div className="chub__card">
            <div className="chub__card-head">
              <span className="chub__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="chub__card-kicker">
                {isEn ? "Free self-serve tools" : "Outils gratuits en autonomie"}
              </span>
            </div>
            <div className="chub__shortcuts">
              <a
                className="chub__shortcut"
                href={isEn ? "/en/law-25-diagnostic" : "/diagnostic-loi-25"}
              >
                <span>
                  {isEn
                    ? "Free Law 25 Diagnostic (3 min)"
                    : "Diagnostic Gratuit Loi 25 (3 min)"}
                </span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                className="chub__shortcut"
                href={isEn ? "/en/services/fde" : "/services/fde"}
              >
                <span>
                  {isEn
                    ? "Embedded AI (FDE) ROI Calculator"
                    : "Calculateur ROI IA Embarquée (FDE)"}
                </span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="chub__card">
            <div className="chub__card-head">
              <span className="chub__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="chub__card-kicker">
                {isEn ? "Headquarters & Social" : "Siège social & Réseaux"}
              </span>
            </div>
            <p className="chub__card-desc">
              <strong>
                {isEn ? "Montreal, QC, Canada" : "Montréal, QC, Canada"}
              </strong>{" "}
              ·{" "}
              {isEn
                ? "Serving businesses across Quebec and Canada."
                : "Intervention partout au Québec et au Canada."}
            </p>
            <div className="chub__socials">
              <a
                href="https://www.linkedin.com/company/stigmatech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stigma Technologies sur LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.98 9.19 8.5 8.64 8.5 7.95C8.48 7.24 7.98 6.71 7.17 6.71C6.36 6.71 5.83 7.24 5.83 7.95C5.83 8.64 6.34 9.19 7.13 9.19H7.15M18.04 17.34V13.23C18.04 11.03 16.87 10 15.3 10C14.03 10 13.47 10.71 13.15 11.2V10.17H10.77C10.8 10.84 10.77 17.34 10.77 17.34H13.15V13.34C13.15 13.13 13.17 12.91 13.23 12.76C13.4 12.33 13.79 11.89 14.44 11.89C15.29 11.89 15.66 12.54 15.66 13.49V17.34H18.04Z" />
                </svg>
              </a>
              <a
                href="https://x.com/StigmaTechno"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stigma Technologies sur X"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/StigmaTechnologie"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stigma Technologies sur Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25V9.6H7.4v3.2h2.78V21h3.32z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@Stigmatech"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Stigma Technologies sur YouTube"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
                </svg>
              </a>
            </div>
          </div>
        </aside>

        {/* Colonne droite : Hub Hybride 2 onglets */}
        <div className="chub__panel">
          <div
            className="chub__tabs"
            role="tablist"
            aria-label={
              isEn ? "Choose your contact method" : "Choisir votre mode de contact"
            }
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "message"}
              className="chub__tab"
              data-active={activeTab === "message"}
              onClick={() => setActiveTab("message")}
            >
              <span className="chub__tab-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <span className="chub__tab-text">
                <span className="chub__tab-title">
                  {isEn ? "Write a quick message" : "Écrire un message rapide"}
                </span>
                <span className="chub__tab-sub">
                  {isEn
                    ? "1 step · Reply within 2 business hours"
                    : "1 étape · Réponse sous 2 h ouvrables"}
                </span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "cal"}
              className="chub__tab"
              data-active={activeTab === "cal"}
              onClick={() => setActiveTab("cal")}
            >
              <span className="chub__tab-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </span>
              <span className="chub__tab-text">
                <span className="chub__tab-title">
                  {isEn ? "Book a 30-min call" : "Réserver un appel (30 min)"}
                </span>
                <span className="chub__tab-sub">
                  {isEn
                    ? "Pick your live time slot"
                    : "Choisissez votre créneau en direct"}
                </span>
              </span>
            </button>
          </div>

          {activeTab === "message" ? (
            submitted ? (
              <div className="chub__success" role="status" aria-live="polite">
                <span className="chub__success-badge" aria-hidden="true">
                  ✓
                </span>
                <h2>
                  {isEn
                    ? "Thank you! Your message has been received."
                    : "Merci ! Votre message est bien arrivé."}
                </h2>
                <p>
                  {isEn ? (
                    <>
                      A senior advisor at <strong>Stigma Technologies</strong> in
                      Montreal has received your request and will reply within 2
                      business hours.
                    </>
                  ) : (
                    <>
                      Un conseiller principal de{" "}
                      <strong>Stigma Technologies</strong> à Montréal a bien
                      reçu votre demande et vous répondra sous 2 heures
                      ouvrables.
                    </>
                  )}
                </p>
                <div className="chub__actions">
                  <button
                    type="button"
                    className="chub__submit"
                    onClick={() => setActiveTab("cal")}
                  >
                    {isEn
                      ? "Or book a 30-min slot now →"
                      : "Ou bloquer 30 min dès maintenant →"}
                  </button>
                  <button
                    type="button"
                    className="chub__alt-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                  >
                    {isEn ? "Send another message" : "Envoyer un autre message"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="chub__hp" aria-hidden="true">
                  <label htmlFor="chub-website-confirm">
                    {isEn ? "Leave this field empty" : "Laissez ce champ vide"}
                  </label>
                  <input
                    id="chub-website-confirm"
                    name="websiteConfirmation"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteConfirmation}
                    onChange={(e) => setWebsiteConfirmation(e.target.value)}
                  />
                </div>

                <span className="chub__topics-label">
                  {isEn
                    ? "What would you like to discuss?"
                    : "De quoi souhaitez-vous discuter ?"}
                </span>
                <div className="chub__topics">
                  {topicOptions.map((topic) => {
                    const selected = selectedTopics.includes(topic.id);
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        className="chub__topic"
                        data-selected={selected}
                        aria-pressed={selected}
                        onClick={() => toggleTopic(topic.id)}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>

                <div className="chub__form-grid">
                  <div className="chub__field">
                    <label htmlFor="chub-name">
                      {isEn ? "Full name *" : "Nom complet *"}
                    </label>
                    <input
                      id="chub-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        isEn ? "e.g. Alex Martin" : "ex. : Jean-François Morin"
                      }
                    />
                  </div>
                  <div className="chub__field">
                    <label htmlFor="chub-email">
                      {isEn ? "Work email *" : "Courriel professionnel *"}
                    </label>
                    <input
                      id="chub-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={
                        isEn
                          ? "e.g. amartin@company.ca"
                          : "ex. : jfmorin@entreprise.ca"
                      }
                    />
                  </div>
                  <div className="chub__field">
                    <label htmlFor="chub-company">
                      {isEn ? "Company *" : "Entreprise *"}
                    </label>
                    <input
                      id="chub-company"
                      type="text"
                      required
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={
                        isEn
                          ? "e.g. Quebec Industrial Group"
                          : "ex. : Groupe Industriel QC"
                      }
                    />
                  </div>
                  <div className="chub__field">
                    <label htmlFor="chub-company-url">
                      {isEn ? (
                        <>
                          Company website <span>(optional)</span>
                        </>
                      ) : (
                        <>
                          Site web de l&apos;entreprise <span>(facultatif)</span>
                        </>
                      )}
                    </label>
                    <input
                      id="chub-company-url"
                      type="url"
                      inputMode="url"
                      autoComplete="url"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      placeholder={
                        isEn
                          ? "e.g. https://company.ca"
                          : "ex. : https://entreprise.ca"
                      }
                    />
                  </div>
                  <div className="chub__field">
                    <label htmlFor="chub-phone">
                      {isEn ? (
                        <>
                          Phone <span>(optional)</span>
                        </>
                      ) : (
                        <>
                          Téléphone <span>(facultatif)</span>
                        </>
                      )}
                    </label>
                    <input
                      id="chub-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={
                        isEn ? "e.g. (514) 555-0192" : "ex. : (514) 555-0192"
                      }
                    />
                  </div>
                  <div className="chub__field">
                    <label htmlFor="chub-size">
                      {isEn ? "Company size" : "Taille de l'entreprise"}
                    </label>
                    <select
                      id="chub-size"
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
                  <div className="chub__field">
                    <label htmlFor="chub-industry">
                      {isEn ? "Industry" : "Secteur d'activité"}
                    </label>
                    <select
                      id="chub-industry"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                    >
                      {isEn ? (
                        <>
                          <option>Manufacturing &amp; Industrial</option>
                          <option>Financial Services &amp; FinTech</option>
                          <option>Insurance &amp; Legal</option>
                          <option>Professional Services</option>
                          <option>Distribution &amp; Logistics</option>
                          <option>Construction &amp; Real Estate</option>
                          <option>Healthcare &amp; Clinics</option>
                          <option>Retail &amp; E-commerce</option>
                          <option>Other industry</option>
                        </>
                      ) : (
                        <>
                          <option>Manufacturier &amp; Industriel</option>
                          <option>Services financiers &amp; FinTech</option>
                          <option>Assurances &amp; Juridique</option>
                          <option>Services professionnels</option>
                          <option>Distribution &amp; Logistique</option>
                          <option>Construction &amp; Immobilier</option>
                          <option>Santé &amp; Cliniques</option>
                          <option>Commerce &amp; E-commerce</option>
                          <option>Autre secteur</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="chub__field">
                    <label htmlFor="chub-timing">
                      {isEn ? "Target timeline" : "Échéancier souhaité"}
                    </label>
                    <select
                      id="chub-timing"
                      value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                    >
                      {isEn ? (
                        <>
                          <option>ASAP / Urgent</option>
                          <option>Within 1 to 3 months</option>
                          <option>In 3+ months</option>
                          <option>Exploring / Flexible timeline</option>
                        </>
                      ) : (
                        <>
                          <option>Dès que possible / Urgent</option>
                          <option>D&apos;ici 1 à 3 mois</option>
                          <option>Dans plus de 3 mois</option>
                          <option>Exploration / Échéancier flexible</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="chub__field chub__field--full">
                    <label htmlFor="chub-message">
                      {isEn ? (
                        <>
                          Your context in a few lines <span>(optional)</span>
                        </>
                      ) : (
                        <>
                          Votre contexte en quelques lignes{" "}
                          <span>(facultatif)</span>
                        </>
                      )}
                    </label>
                    <textarea
                      id="chub-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        isEn
                          ? "Headcount, IT/Law 25 priority, AI project, or quick question..."
                          : "Nombre d'employés, priorité TI/Loi 25, projet IA ou question rapide..."
                      }
                    />
                  </div>
                </div>

                <CloudflareTurnstile
                  onTokenChange={handleTurnstileToken}
                  resetKey={turnstileResetKey}
                />

                <label className="chub__consent" htmlFor="chub-consent">
                  <input
                    id="chub-consent"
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
                        collecting and using the information entered in this
                        form to process my inquiry, including any necessary
                        transfer outside Quebec following a Privacy Impact
                        Assessment (Law 25). I may withdraw my consent at any
                        time via{" "}
                        <a href="mailto:confidentialite@stigmatech.ca">
                          confidentialite@stigmatech.ca
                        </a>
                        . <a href="/en/privacy">Privacy Policy</a>.
                      </>
                    ) : (
                      <>
                        Je consens explicitement à ce que Stigma Technologies
                        Inc. recueille et utilise les renseignements fournis
                        dans ce formulaire pour traiter ma demande, y compris à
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

                {errorText && (
                  <p className="chub__status chub__status--err" role="alert">
                    {errorText}
                  </p>
                )}

                <div className="chub__actions">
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
                          ? "Send my message"
                          : "Envoyer mon message"}
                    </span>
                    <span className="btn__arrow" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="chub__alt-btn"
                    onClick={() => setActiveTab("cal")}
                  >
                    {isEn
                      ? "Prefer a 30-min call"
                      : "Préférer un appel de 30 min"}
                  </button>
                </div>

                <p className="chub__privacy">
                  {isEn ? (
                    <>
                      Protected in compliance with Quebec Law 25. You may
                      withdraw your consent at any time.
                    </>
                  ) : (
                    <>
                      Protégé conformément à la Loi 25 du Québec. Vous pouvez
                      retirer votre consentement en tout temps.
                    </>
                  )}
                </p>
              </form>
            )
          ) : (
            <div>
              <div className="chub__cal-head">
                <p>
                  {isEn
                    ? "Pick a 30-minute time slot with a senior Stigma Technologies advisor."
                    : "Sélectionnez une plage de 30 minutes avec un conseiller principal Stigma Technologies."}
                </p>
                <a
                  className="chub__cal-ext"
                  href="https://cal.com/stigmatech/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {isEn
                    ? "Open calendar in a new tab ↗"
                    : "Ouvrir le calendrier dans un onglet ↗"}
                </a>
              </div>
              <iframe
                className="chub__cal-frame"
                src="https://cal.com/stigmatech/30min?embed=true&layout=month_view&theme=light"
                title={
                  isEn
                    ? "Book a 30-minute meeting with Stigma Technologies"
                    : "Prendre rendez-vous de 30 minutes avec Stigma Technologies"
                }
                loading="lazy"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
