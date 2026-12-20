import type { Metadata } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { ConsentRoot } from "@c15t/nextjs";
import { resolveConsent } from "@c15t/nextjs/server";
import ConsentControls from "@/components/ConsentControls";
import LanguageSwitch from "@/components/LanguageSwitch";
import SanityAnnouncementBar from "@/components/SanityAnnouncementBar";
import VoiceStackWidget from "@/components/VoiceStackWidget";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://stigmatech.ca";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stigma Technologies | Managed Intelligence Provider (MIP) & Cybersécurité",
    template: "%s",
  },
  description:
    "Stigma Technologies simplifie les TI dans un monde complexe. Services informatiques gérés, cybersécurité adaptative Loi 25 et solutions d'intelligence artificielle pour entreprises au Québec et au Canada.",
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: SITE_URL,
    siteName: "Stigma Technologies",
    title: "Stigma Technologies | Managed Intelligence Provider (MIP) & Cybersécurité",
    description:
      "Services informatiques gérés 24/7, cybersécurité Zero-Trust (Loi 25, LPRPDE, RGPD) et déploiement d'agents IA pour entreprises au Québec et au Canada.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@StigmaTechno",
    creator: "@StigmaTechno",
    title: "Stigma Technologies | Managed Intelligence Provider (MIP)",
    description:
      "Services TI gérés 24/7, cybersécurité Zero-Trust et agents IA financés jusqu'à 85 % via Scale AI & ESSOR.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Stigma Technologies",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/img/logo.svg`,
  telephone: "+1-844-978-4462",
  email: "bonjour@stigmatech.ca",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montréal",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  sameAs: [
    "https://www.linkedin.com/company/stigmatech/",
    "https://x.com/StigmaTechno",
    "https://www.facebook.com/StigmaTechnologie",
    "https://www.youtube.com/@Stigmatech",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const h = await headers();
  const lang = h.get("x-stigma-lang") === "en" ? "en" : "fr";

  return (
    <html lang={lang}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link
          rel="preload"
          href="/assets/fonts/PPFrama-Medium.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/PPFramaText-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/assets/css/main.css" />
      </head>
      <body id="top">
        <ConsentRoot state={resolveConsent({ language: lang })}>
          {children}
          <LanguageSwitch />
          <SanityAnnouncementBar />
          <ConsentControls />
        </ConsentRoot>
        <VoiceStackWidget />
      </body>
    </html>
  );
}
