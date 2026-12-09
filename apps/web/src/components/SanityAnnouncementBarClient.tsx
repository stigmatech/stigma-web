"use client";

import { useState } from "react";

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

  if (dismissed) return null;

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
      {badge && (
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
          {badge}
        </span>
      )}
      <div style={{ flex: 1 }}>
        <span>{text}</span>{" "}
        {linkUrl && (
          <a
            href={linkUrl}
            style={{
              color: "#9aa2ff",
              fontWeight: 700,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
              whiteSpace: "nowrap",
            }}
          >
            {linkLabel || "En savoir plus →"}
          </a>
        )}
      </div>
      <button
        type="button"
        aria-label="Fermer l'annonce"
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
