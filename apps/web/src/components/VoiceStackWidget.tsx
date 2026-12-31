"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import "./VoiceStackWidget.css";

const VOICESTACK_WIDGET_KEY = "wk_live_oJfkdgi06TzyTT3kmpeld9COQ7-I_s3g";
const VOICESTACK_SCRIPT_SRC = `https://app.voicestack.pro/embed.js?key=${VOICESTACK_WIDGET_KEY}`;

/**
 * Click-to-load facade for VoiceStack (Law 25 art. 17 best practice):
 * Zero third-party network requests to app.voicestack.pro until the visitor
 * explicitly clicks to open the assistant.
 */
export default function VoiceStackWidget() {
  const pathname = usePathname();
  const [activated, setActivated] = useState(false);

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  const isEn = pathname === "/en" || pathname?.startsWith("/en/");

  if (activated) {
    return (
      <Script
        id="voicestack-widget"
        src={VOICESTACK_SCRIPT_SRC}
        data-widget-key={VOICESTACK_WIDGET_KEY}
        strategy="afterInteractive"
      />
    );
  }

  return (
    <button
      type="button"
      className="vs-facade"
      onClick={() => setActivated(true)}
      aria-label={
        isEn
          ? "Open Stigma Technologies assistant (loads external VoiceStack service)"
          : "Ouvrir l’assistant Stigma Technologies (charge le service externe VoiceStack)"
      }
      title={
        isEn ? "Open assistant" : "Ouvrir l’assistant"
      }
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  );
}
