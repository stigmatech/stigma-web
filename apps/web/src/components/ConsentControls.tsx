"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useConsents, useInit, useSetLanguage } from "@c15t/nextjs";
import {
  StreamedConsentSurface,
  useBannerCopy,
  useConsentLabels,
  useConsentTextDirection,
  useFocusTrap,
  useHeadlessConsentUI,
  useScrollLock,
} from "@c15t/nextjs/headless";
import { getLangFromPathname } from "@/lib/i18n-routes";
import "./ConsentControls.css";

const LEGACY_KEYS = [
  "stigma_privacy_consent",
  "stigma_loi25_consent",
  "legency-demo-consent",
];

function ConsentUISurface() {
  const pathname = usePathname();
  const lang = getLangFromPathname(pathname);
  const isEn = lang === "en";

  const {
    banner,
    dialog,
    openDialog,
    closeUI,
    performBannerAction,
    performDialogAction,
    saveCustomPreferences,
  } = useHeadlessConsentUI();

  const { title, description } = useBannerCopy();
  const labels = useConsentLabels();
  const dir = useConsentTextDirection();
  const consents = useConsents();
  const setLanguage = useSetLanguage();
  const initConsent = useInit();

  const [measurement, setMeasurement] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastLangRef = useRef(lang);

  useFocusTrap(dialog.isVisible, dialogRef);
  useScrollLock(dialog.isVisible);

  useEffect(() => {
    if (lastLangRef.current !== lang) {
      lastLangRef.current = lang;
      setLanguage(lang);
      void initConsent();
    }
  }, [lang, setLanguage, initConsent]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  // Synchroniser les toggles avec l'état c15t courant à l'ouverture de la modale
  useEffect(() => {
    if (dialog.isVisible) {
      setMeasurement(Boolean(consents.measurement));
      setMarketing(Boolean(consents.marketing));
    }
  }, [dialog.isVisible, consents.measurement, consents.marketing]);

  // Nettoyer les anciennes clés locales de l'ancienne bannière
  useEffect(() => {
    try {
      for (const key of LEGACY_KEYS) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Rebrancher tous les boutons existants [data-open-consent] et .consent-reopen du footer
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const trigger = target.closest("[data-open-consent], .consent-reopen");
      if (!trigger) return;

      event.preventDefault();
      openDialog();
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, [openDialog]);

  // Fermeture avec Échap lorsque le dialogue est ouvert
  useEffect(() => {
    if (!dialog.isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeUI();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [dialog.isVisible, closeUI]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleBannerAction = async (
    action: (typeof banner.orderedActions)[number]
  ) => {
    if (action === "customize") {
      openDialog();
      return;
    }
    setSaving(true);
    try {
      await performBannerAction(action);
      if (action === "accept") {
        showToast(
          isEn
            ? "All cookies have been accepted."
            : "Tous les témoins ont été acceptés."
        );
      } else if (action === "reject") {
        showToast(
          isEn
            ? "Only essential cookies are active."
            : "Seuls les témoins essentiels sont actifs."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCustom = async () => {
    setSaving(true);
    try {
      await saveCustomPreferences(
        {
          necessary: true,
          measurement,
          marketing,
        },
        "dialog"
      );
      showToast(
        isEn
          ? "Your privacy preferences have been saved."
          : "Vos préférences de confidentialité ont été enregistrées."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDialogPreset = async (mode: "accept" | "reject") => {
    setSaving(true);
    try {
      await performDialogAction(mode);
      showToast(
        mode === "accept"
          ? isEn
            ? "All cookies have been accepted."
            : "Tous les témoins ont été acceptés."
          : isEn
            ? "Only essential cookies are active."
            : "Seuls les témoins essentiels sont actifs."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {banner.isVisible && !dialog.isVisible && (
        <aside
          className="stigma-consent"
          dir={dir}
          role="dialog"
          aria-modal="false"
          aria-labelledby="stigma-consent-banner-title"
          aria-describedby="stigma-consent-banner-desc"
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
                {isEn
                  ? "Privacy · Law 25 · PIPEDA · GDPR"
                  : "Vie privée · Loi 25 · LPRPDE · RGPD"}
              </span>
            </div>

            <h2
              id="stigma-consent-banner-title"
              className="stigma-consent__title"
            >
              {title ||
                (isEn
                  ? "Cookies & your privacy"
                  : "Témoins et respect de votre vie privée")}
            </h2>

            <p
              id="stigma-consent-banner-desc"
              className="stigma-consent__copy"
            >
              {description ||
                (isEn
                  ? "In accordance with Quebec Law 25, PIPEDA, and GDPR, we use essential cookies to operate this site and, only with your explicit consent, optional analytics and marketing cookies."
                  : "Conformément à la Loi 25, à la LPRPDE et au RGPD, nous utilisons des témoins essentiels au fonctionnement du site et, avec votre consentement explicite, des témoins de mesure d’audience et de marketing.")}
            </p>

            <div className="stigma-consent__links">
              <a href={isEn ? "/en/cookies" : "/temoins"}>
                {isEn ? "Cookie Policy" : "Politique de témoins"}
              </a>
              <a href={isEn ? "/en/privacy" : "/confidentialite"}>
                {isEn ? "Privacy Policy" : "Politique de confidentialité"}
              </a>
            </div>

            <div className="stigma-consent__actions">
              {banner.actionGroups.map((group) =>
                group.map((action) => {
                  const isPrimary = action === "accept";
                  const isCustomize = action === "customize";
                  return (
                    <button
                      key={action}
                      type="button"
                      disabled={saving}
                      className={`stigma-consent__btn ${
                        isPrimary
                          ? "stigma-consent__btn--primary"
                          : isCustomize
                            ? "stigma-consent__btn--link"
                            : "stigma-consent__btn--secondary"
                      }`}
                      onClick={() => void handleBannerAction(action)}
                    >
                      {labels.actions[action]}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </aside>
      )}

      {dialog.isVisible && (
        <div
          className="stigma-consent-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeUI();
          }}
        >
          <div
            ref={dialogRef}
            className="stigma-consent-modal"
            dir={dir}
            role="dialog"
            aria-modal="true"
            aria-labelledby="stigma-consent-dialog-title"
          >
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
                {isEn ? "Preferences · Law 25" : "Préférences · Loi 25"}
              </span>
              <button
                type="button"
                className="stigma-consent__close"
                onClick={closeUI}
                aria-label={
                  isEn
                    ? "Close cookie preferences"
                    : "Fermer les préférences de témoins"
                }
              >
                <svg
                  width="15"
                  height="15"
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
            </div>

            <h2
              id="stigma-consent-dialog-title"
              className="stigma-consent__title"
            >
              {isEn ? "Privacy preferences" : "Préférences de confidentialité"}
            </h2>

            <p className="stigma-consent__copy">
              {isEn
                ? "Manage your cookie choices at any time. Your preferences are saved securely and can be updated from the footer."
                : "Gérez vos choix de témoins à tout moment. Vos préférences sont enregistrées de façon sécurisée et peuvent être modifiées depuis le pied de page."}
            </p>

            <div className="stigma-consent__panel">
              <div className="stigma-consent__row">
                <div className="stigma-consent__row-info">
                  <span className="stigma-consent__row-title">
                    {isEn ? "Essential cookies" : "Témoins essentiels"}
                    <span className="stigma-consent__pill-req">
                      {isEn ? "Always active" : "Toujours actifs"}
                    </span>
                  </span>
                  <span className="stigma-consent__row-desc">
                    {isEn
                      ? "Session security, Cloudflare Turnstile anti-bot protection, and remembering your privacy choices."
                      : "Sécurité de session, protection anti-bot Cloudflare Turnstile et mémorisation de vos préférences."}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked="true"
                  aria-label={
                    isEn
                      ? "Essential cookies (always active)"
                      : "Témoins essentiels (toujours actifs)"
                  }
                  disabled
                  className="stigma-consent__switch"
                >
                  <span className="stigma-consent__switch-thumb" />
                </button>
              </div>

              <div className="stigma-consent__row">
                <div className="stigma-consent__row-info">
                  <span className="stigma-consent__row-title">
                    {isEn
                      ? "Analytics & measurement"
                      : "Mesure d'audience (Analytique)"}
                  </span>
                  <span className="stigma-consent__row-desc">
                    {isEn
                      ? "Anonymized statistics to measure traffic and improve site performance."
                      : "Statistiques anonymisées permettant d'évaluer la fréquentation et d'améliorer la fluidité du site."}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={measurement}
                  aria-label={
                    isEn
                      ? "Toggle analytics cookies"
                      : "Activer ou désactiver la mesure d'audience"
                  }
                  className="stigma-consent__switch"
                  onClick={() => setMeasurement((v) => !v)}
                >
                  <span className="stigma-consent__switch-thumb" />
                </button>
              </div>

              <div className="stigma-consent__row">
                <div className="stigma-consent__row-info">
                  <span className="stigma-consent__row-title">
                    Marketing &amp; B2B
                  </span>
                  <span className="stigma-consent__row-desc">
                    {isEn
                      ? "Measures the reach of our professional insights and B2B campaigns."
                      : "Mesure la portée de nos publications professionnelles et campagnes d'information B2B."}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={marketing}
                  aria-label={
                    isEn
                      ? "Toggle marketing cookies"
                      : "Activer ou désactiver les témoins marketing"
                  }
                  className="stigma-consent__switch"
                  onClick={() => setMarketing((v) => !v)}
                >
                  <span className="stigma-consent__switch-thumb" />
                </button>
              </div>
            </div>

            <div className="stigma-consent__actions">
              <button
                type="button"
                disabled={saving}
                className="stigma-consent__btn stigma-consent__btn--primary"
                onClick={() => void handleSaveCustom()}
              >
                {isEn ? "Save preferences" : "Enregistrer mes choix"}
              </button>
              <button
                type="button"
                disabled={saving}
                className="stigma-consent__btn stigma-consent__btn--secondary"
                onClick={() => void handleDialogPreset("accept")}
              >
                {isEn ? "Accept all" : "Tout accepter"}
              </button>
              <button
                type="button"
                disabled={saving}
                className="stigma-consent__btn stigma-consent__btn--secondary"
                onClick={() => void handleDialogPreset("reject")}
              >
                {isEn ? "Reject all" : "Tout refuser"}
              </button>
            </div>
          </div>
        </div>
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

export default function ConsentControls() {
  return (
    <StreamedConsentSurface>
      <ConsentUISurface />
    </StreamedConsentSurface>
  );
}
