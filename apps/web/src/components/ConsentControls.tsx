"use client";

import { useEffect } from "react";
import { ConsentBanner, ConsentDialog, useSetActiveUI } from "@c15t/nextjs";

const LEGACY_KEYS = [
  "stigma_privacy_consent",
  "stigma_loi25_consent",
  "legency-demo-consent",
];

export default function ConsentControls() {
  const setActiveUI = useSetActiveUI();

  // Nettoyer les anciennes clés locales du bannière maison remplacée par c15t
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
      setActiveUI("dialog");
    };

    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, [setActiveUI]);

  return (
    <>
      <ConsentBanner
        variant="floating"
        position="bottom-right"
        layout={[["reject", "accept"], "customize"]}
        primaryButton="accept"
        legalLinks={["privacyPolicy", "termsOfService"]}
        hideBranding
      />
      <ConsentDialog />
    </>
  );
}
