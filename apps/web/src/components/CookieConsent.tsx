"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./CookieConsent.css";

export interface ConsentPreferences {
  version: string;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  choice: "all" | "necessary" | "custom";
  updatedAt: string;
}

const STORAGE_KEY = "stigma_privacy_consent";
const PREVIOUS_KEY = "stigma_loi25_consent";
const LEGACY_KEY = "legency-demo-consent";
const COOKIE_NAME = "stigma_consent";
const CONSENT_VERSION = "1.0";

declare global {
  interface Window {
    __STIGMA_CONSENT__?: ConsentPreferences;
  }
}

function readStoredConsent(): ConsentPreferences | null {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(PREVIOUS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (
      parsed &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.marketing === "boolean" &&
      typeof parsed.updatedAt === "string"
    ) {
      return {
        version: parsed.version || CONSENT_VERSION,
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        choice:
          parsed.choice === "all" ||
          parsed.choice === "necessary" ||
          parsed.choice === "custom"
            ? parsed.choice
            : "custom",
        updatedAt: parsed.updatedAt,
      };
    }
  } catch {
    // Ignore storage read errors (private browsing / restricted storage)
  }
  return null;
}

function writeConsentCookie(prefs: ConsentPreferences) {
  try {
    const compact = encodeURIComponent(
      JSON.stringify({
        v: prefs.version,
        n: 1,
        a: prefs.analytics ? 1 : 0,
        m: prefs.marketing ? 1 : 0,
      })
    );
    const maxAge = 60 * 60 * 24 * 365; // 12 mois (Loi 25)
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_NAME}=${compact}; path=/; max-age=${maxAge}; SameSite=Lax${secure}`;
  } catch {
    // Ignore cookie write errors
  }
}

function formatFrenchDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("fr-CA", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomise, setShowCustomise] = useState(false);
  const [savedConsent, setSavedConsent] = useState<ConsentPreferences | null>(null);

  // Loi 25 : opt-in explicite requis — analytique et marketing désactivés par défaut
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  const persistConsent = useCallback(
    (next: Omit<ConsentPreferences, "version" | "necessary" | "updatedAt">) => {
      const payload: ConsentPreferences = {
        version: CONSENT_VERSION,
        necessary: true,
        analytics: next.analytics,
        marketing: next.marketing,
        choice: next.choice,
        updatedAt: new Date().toISOString(),
      };

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        window.localStorage.removeItem(PREVIOUS_KEY);
        window.localStorage.removeItem(LEGACY_KEY);
      } catch {
        // Ignore storage write errors
      }

      writeConsentCookie(payload);
      window.__STIGMA_CONSENT__ = payload;
      window.dispatchEvent(
        new CustomEvent<ConsentPreferences>("stigma:consent-updated", {
          detail: payload,
        })
      );

      setSavedConsent(payload);
      setAnalytics(payload.analytics);
      setMarketing(payload.marketing);
      setIsOpen(false);
      setShowCustomise(false);

      if (payload.choice === "all") {
        showToast("Tous les témoins ont été acceptés.");
      } else if (payload.choice === "necessary") {
        showToast("Seuls les témoins essentiels sont actifs.");
      } else {
        showToast("Vos préférences de confidentialité ont été enregistrées.");
      }
    },
    [showToast]
  );

  // Initialisation au montage
  useEffect(() => {
    // Nettoyer l'ancienne clé de démo si présente
    try {
      window.localStorage.removeItem(LEGACY_KEY);
    } catch {
      // ignore
    }

    const existing = readStoredConsent();
    if (existing) {
      setSavedConsent(existing);
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
      window.__STIGMA_CONSENT__ = existing;
      return;
    }

    // Aucune préférence enregistrée : afficher la bannière après un léger délai
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  // Écoute globale des boutons [data-open-consent] et .consent-reopen sur toutes les pages
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const trigger = target.closest("[data-open-consent], .consent-reopen");
      if (!trigger) return;

      event.preventDefault();
      const latest = readStoredConsent();
      if (latest) {
        setSavedConsent(latest);
        setAnalytics(latest.analytics);
        setMarketing(latest.marketing);
      }
      setShowCustomise(true);
      setIsOpen(true);

      window.setTimeout(() => {
        primaryBtnRef.current?.focus();
      }, 60);
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, []);

  // Fermeture au clavier (Échap) lorsque le consentement a déjà été enregistré
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && savedConsent) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, savedConsent]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAcceptAll = () => {
    persistConsent({ analytics: true, marketing: true, choice: "all" });
  };

  const handleRejectAll = () => {
    persistConsent({ analytics: false, marketing: false, choice: "necessary" });
  };

  const handleSaveCustom = () => {
    const derivedChoice: ConsentPreferences["choice"] =
      analytics && marketing
        ? "all"
        : !analytics && !marketing
          ? "necessary"
          : "custom";
    persistConsent({ analytics, marketing, choice: derivedChoice });
  };

  return (
    <>
      {isOpen && (
        <aside
          className="stigma-consent"
          role="dialog"
          aria-modal="false"
          aria-labelledby="stigma-consent-title"
          aria-describedby="stigma-consent-desc"
          data-stigma-consent-dialog
        >
          <div className="stigma-consent__card">
            <div className="stigma-consent__head">
              <span className="stigma-consent__badge">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                Vie privée · Loi 25 · LPRPDE · RGPD
              </span>

              {savedConsent && (
                <button
                  type="button"
                  className="stigma-consent__close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Fermer les préférences de témoins"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              )}
            </div>

            <h2 id="stigma-consent-title" className="stigma-consent__title">
              Témoins et respect de votre vie privée
            </h2>

            <p id="stigma-consent-desc" className="stigma-consent__copy">
              Conformément aux réglementations en vigueur sur la protection des données
              (Loi 25, LPRPDE et RGPD), nous utilisons des témoins essentiels au
              fonctionnement du site et, uniquement avec votre consentement explicite,
              des témoins d&apos;analyse et de performance.
            </p>

            <div className="stigma-consent__links">
              <a href="/temoins">Politique de témoins</a>
              <a href="/confidentialite">Politique de confidentialité</a>
            </div>

            {showCustomise && (
              <div className="stigma-consent__panel" id="stigma-consent-panel">
                <div className="stigma-consent__row">
                  <div className="stigma-consent__row-info">
                    <span className="stigma-consent__row-title">
                      Témoins essentiels
                      <span className="stigma-consent__pill-req">Toujours actifs</span>
                    </span>
                    <span className="stigma-consent__row-desc">
                      Sécurité de session, protection anti-spam et mémorisation de vos
                      préférences de confidentialité.
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked="true"
                    aria-label="Témoins essentiels (toujours actifs)"
                    disabled
                    className="stigma-consent__switch"
                  >
                    <span className="stigma-consent__switch-thumb" />
                  </button>
                </div>

                <div className="stigma-consent__row">
                  <div className="stigma-consent__row-info">
                    <span className="stigma-consent__row-title">
                      Mesure d&apos;audience (Analytique)
                    </span>
                    <span className="stigma-consent__row-desc">
                      Statistiques anonymisées pour évaluer la fréquentation et optimiser
                      la fluidité du site.
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analytics}
                    aria-label="Activer ou désactiver la mesure d'audience"
                    className="stigma-consent__switch"
                    onClick={() => setAnalytics((prev) => !prev)}
                  >
                    <span className="stigma-consent__switch-thumb" />
                  </button>
                </div>

                <div className="stigma-consent__row">
                  <div className="stigma-consent__row-info">
                    <span className="stigma-consent__row-title">
                      Marketing &amp; LinkedIn
                    </span>
                    <span className="stigma-consent__row-desc">
                      Mesure la portée de nos publications professionnelles et campagnes
                      d&apos;information B2B.
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={marketing}
                    aria-label="Activer ou désactiver les témoins marketing"
                    className="stigma-consent__switch"
                    onClick={() => setMarketing((prev) => !prev)}
                  >
                    <span className="stigma-consent__switch-thumb" />
                  </button>
                </div>

                {savedConsent && (
                  <p className="stigma-consent__meta">
                    Dernier choix enregistré le {formatFrenchDate(savedConsent.updatedAt)}.
                  </p>
                )}
              </div>
            )}

            <div className="stigma-consent__actions">
              {showCustomise ? (
                <>
                  <button
                    ref={primaryBtnRef}
                    type="button"
                    className="stigma-consent__btn stigma-consent__btn--primary"
                    onClick={handleSaveCustom}
                  >
                    Enregistrer mes choix
                  </button>
                  <button
                    type="button"
                    className="stigma-consent__btn stigma-consent__btn--secondary"
                    onClick={handleAcceptAll}
                  >
                    Tout accepter
                  </button>
                  <button
                    type="button"
                    className="stigma-consent__btn stigma-consent__btn--secondary"
                    onClick={handleRejectAll}
                  >
                    Tout refuser
                  </button>
                </>
              ) : (
                <>
                  <button
                    ref={primaryBtnRef}
                    type="button"
                    className="stigma-consent__btn stigma-consent__btn--primary"
                    onClick={handleAcceptAll}
                  >
                    Tout accepter
                  </button>
                  <button
                    type="button"
                    className="stigma-consent__btn stigma-consent__btn--secondary"
                    onClick={handleRejectAll}
                  >
                    Tout refuser
                  </button>
                  <button
                    type="button"
                    className="stigma-consent__btn stigma-consent__btn--link"
                    aria-expanded={showCustomise}
                    aria-controls="stigma-consent-panel"
                    onClick={() => setShowCustomise(true)}
                  >
                    Personnaliser
                  </button>
                </>
              )}
            </div>
          </div>
        </aside>
      )}

      {toastMessage && (
        <div
          className="stigma-consent-toast"
          role="status"
          aria-live="polite"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
