import type { Metadata } from "next";
import { isSanityConfigured } from "@/sanity/env";
import StudioClient from "./StudioClient";

export const metadata: Metadata = {
  title: "Sanity Studio — Blogue | Stigma Technologies",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background:
            "#020305 radial-gradient(55% 75% at 72% 35%, rgba(30,48,255,0.28), rgba(8,18,190,0.12) 48%, transparent 78%)",
          color: "#edeef2",
          display: "grid",
          placeItems: "center",
          padding: "40px 20px",
          fontFamily: "var(--font-body, system-ui, sans-serif)",
        }}
      >
        <div
          style={{
            maxWidth: 640,
            width: "100%",
            background: "rgba(14, 16, 32, 0.85)",
            border: "1px solid rgba(154, 162, 255, 0.25)",
            borderRadius: 20,
            padding: "36px 32px",
            boxShadow: "0 24px 64px rgba(0,0,0,0.45)",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#9aa2ff",
              marginBottom: 12,
            }}
          >
            Sanity CMS · Configuration requise
          </span>
          <h1
            style={{
              fontFamily: "var(--font-title, system-ui, sans-serif)",
              fontSize: "2rem",
              lineHeight: 1.15,
              margin: "0 0 14px 0",
              color: "#ffffff",
            }}
          >
            Connectez votre projet Sanity Studio
          </h1>
          <p
            style={{
              fontSize: "0.95rem",
              lineHeight: 1.6,
              color: "rgba(237, 238, 242, 0.78)",
              margin: "0 0 24px 0",
            }}
          >
            L&apos;architecture Sanity (schémas <strong>Article</strong>,{" "}
            <strong>Catégorie</strong>, <strong>Auteur</strong>, requêtes GROQ
            et route dynamique <code>/blog/[slug]</code>) est prête. Il ne reste
            qu&apos;à renseigner votre <code>Project ID</code> Sanity :
          </p>

          <ol
            style={{
              margin: "0 0 24px 18px",
              padding: 0,
              display: "grid",
              gap: 12,
              fontSize: "0.92rem",
              lineHeight: 1.55,
              color: "#e2e4ee",
            }}
          >
            <li>
              Créez un projet gratuit sur{" "}
              <a
                href="https://www.sanity.io/manage"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#9aa2ff", textDecoration: "underline" }}
              >
                sanity.io/manage
              </a>{" "}
              (ou exécutez <code>npx sanity@latest init</code>).
            </li>
            <li>
              Dans Sanity Manage → <strong>API → CORS origins</strong>, ajoutez{" "}
              <code>http://localhost:3000</code> avec l&apos;option{" "}
              <em>Allow credentials</em> cochée.
            </li>
            <li>
              Créez le fichier <code>apps/web/.env.local</code> (à partir de{" "}
              <code>.env.local.example</code>) avec :
            </li>
          </ol>

          <pre
            style={{
              background: "#060812",
              border: "1px solid rgba(154,162,255,0.2)",
              borderRadius: 12,
              padding: "16px 18px",
              fontSize: "0.85rem",
              overflowX: "auto",
              color: "#9bff60",
              margin: "0 0 24px 0",
            }}
          >
{`NEXT_PUBLIC_SANITY_PROJECT_ID=votre_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-02-19`}
          </pre>

          <p
            style={{
              fontSize: "0.85rem",
              color: "rgba(237,238,242,0.65)",
              margin: "0 0 24px 0",
            }}
          >
            Redémarrez ensuite <code>pnpm dev</code> et rechargez{" "}
            <code>/studio</code> pour accéder à l&apos;éditeur Sanity complet.
          </p>

          <a
            href="/blog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#0004f6",
              color: "#ffffff",
              padding: "12px 20px",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: "0.9rem",
              textDecoration: "none",
            }}
          >
            ← Retourner au blogue
          </a>
        </div>
      </main>
    );
  }

  return <StudioClient />;
}
