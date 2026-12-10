"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { getLangFromPathname } from "@/lib/i18n-routes";

interface AnnouncementProps {
  badge?: string;
  text: string;
  linkLabel?: string;
  linkUrl?: string;
}

export function SanityAnnouncementBarClient({
  badge,
  text,
  linkLabel,
  linkUrl,
}: AnnouncementProps) {
  const [dismissed, setDismissed] = useState(false);
  const pathname = usePathname();
  const isEn = getLangFromPathname(pathname) === "en";

  if (dismissed) return null;

  const displayBadge = isEn
    ? badge === "Loi 25 · Gratuit"
      ? "Law 25 · Free"
      : badge
    : badge;
  const displayText =
    isEn && linkUrl === "/diagnostic-loi-25"
      ? "Assess your Quebec Law 25 compliance in 3 minutes and get your action plan."
      : text;
  const displayLinkUrl =
    isEn && linkUrl === "/diagnostic-loi-25"
      ? "/en/law-25-diagnostic"
      : linkUrl;
  const displayLinkLabel = isEn ? "Take the diagnostic →" : linkLabel || "En savoir plus →";

  return (
    <aside
      aria-label="Annonce Stigma Technologies"
      style={{
        position: "fixed",
        left: "20px",
        bottom: "20px",
        zIndex: 90,
        maxWidth: "min(440px, calc(100vw - 40px))",
        background:
          "linear-gradient(135deg, rgba(2, 3, 5, 0.96) 0%, rgba(12, 18, 56, 0.96) 100%)",
        color: "#edeef2",
        border: "1px solid rgba(154, 162, 255, 0.34)",
        borderRadius: "14px",
        padding: "12px 14px",
        boxShadow: "0 16px 40px rgba(2, 3, 5, 0.36)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontSize: "0.84rem",
        lineHeight: 1.4,
      }}
    >
      {displayBadge && (
        <span
          style={{
            background: "#0004f6",
            color: "#ffffff",
            fontSize: "0.7rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            padding: "3px 8px",
            borderRadius: "999px",
            whiteSpace: "nowrap",
          }}
        >
          {displayBadge}
        </span>
      )}
      <div style={{ flex: 1 }}>
        <span>{displayText}</span>{" "}
        {displayLinkUrl && (
          <a
            href={displayLinkUrl}
            style={{
              color: "#9aa2ff",
              fontWeight: 700,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
              whiteSpace: "nowrap",
            }}
          >
            {displayLinkLabel}
          </a>
        )}
      </div>
      <button
        type="button"
        aria-label={isEn ? "Close announcement" : "Fermer l'annonce"}
        onClick={() => setDismissed(true)}
        style={{
          appearance: "none",
          background: "rgba(255,255,255,0.08)",
          border: "none",
          color: "#edeef2",
          width: "24px",
          height: "24px",
          borderRadius: "999px",
          cursor: "pointer",
          flexShrink: 0,
          fontSize: "0.85rem",
          lineHeight: 1,
        }}
      >
        ×
      </button>
    </aside>
  );
}
