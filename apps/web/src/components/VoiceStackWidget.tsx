"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

const VOICESTACK_WIDGET_KEY = "wk_live_oJfkdgi06TzyTT3kmpeld9COQ7-I_s3g";
const VOICESTACK_SCRIPT_SRC = `https://app.voicestack.pro/embed.js?key=${VOICESTACK_WIDGET_KEY}`;

export default function VoiceStackWidget() {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <Script
      id="voicestack-widget"
      src={VOICESTACK_SCRIPT_SRC}
      data-widget-key={VOICESTACK_WIDGET_KEY}
      strategy="afterInteractive"
    />
  );
}
