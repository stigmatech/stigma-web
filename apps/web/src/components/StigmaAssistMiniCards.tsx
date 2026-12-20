import "./StigmaAssistConsole.css";

interface MiniCardProps {
  lang?: "fr" | "en";
}

export function StigmaAssistSlaCard({ lang = "fr" }: MiniCardProps) {
  const isEn = lang === "en";

  const rows = isEn
    ? [
        {
          title: "Priority P1 · Blocking",
          sub: "VPN, access, frozen workstation, email",
          metric: "< 15 min",
          accent: "lime" as const,
        },
        {
          title: "HR Onboarding & Access",
          sub: "Autopilot laptop prep & M365 licenses",
          metric: "Same day",
          accent: "blue" as const,
        },
        {
          title: "Major Projects · vCIO",
          sub: "Migrations, network overhaul, AI rollout",
          metric: "Scheduled",
          accent: "blue" as const,
        },
      ]
    : [
        {
          title: "Priorité P1 · Bloquant",
          sub: "VPN, accès, poste figé, courriel",
          metric: "< 15 min",
          accent: "lime" as const,
        },
        {
          title: "Accueil RH & Accès",
          sub: "Poste Autopilot & licences Microsoft 365",
          metric: "Même jour",
          accent: "blue" as const,
        },
        {
          title: "Projets majeurs · vCIO",
          sub: "Migrations, refonte réseau, IA",
          metric: "Planifié",
          accent: "blue" as const,
        },
      ];

  return (
    <div
      className="sac-mini"
      role="img"
      aria-label={
        isEn
          ? "Stigma Assist 24/7 SLA commitments card"
          : "Carte des engagements SLA 24/7 Stigma Assist"
      }
    >
      <div className="sac-mini__head">
        <span className="sac-mini__title">
          <span className="sac__mark" aria-hidden="true">
            <img src="/assets/img/mark-white.svg" alt="" width="17" height="17" />
          </span>
          {isEn ? "SLA Tracker · 24/7" : "Suivi SLA · 24/7"}
        </span>
        <span className="sac-mini__tag">
          {isEn ? "Live" : "En direct"}
        </span>
      </div>
      <div className="sac-mini__body">
        {rows.map((r) => (
          <div className="sac-mini__row" key={r.title}>
            <div className="sac-mini__row-info">
              <strong>{r.title}</strong>
              <span>{r.sub}</span>
            </div>
            <span
              className={`sac-mini__metric ${
                r.accent === "blue" ? "sac-mini__metric--blue" : ""
              }`}
            >
              {r.metric}
            </span>
          </div>
        ))}
      </div>
      <div className="sac-mini__foot">
        <span>{isEn ? "Montreal Helpdesk · FR/EN" : "Helpdesk Montréal · FR/EN"}</span>
        <strong>{isEn ? "99.8% uptime" : "99,8 % dispo"}</strong>
      </div>
    </div>
  );
}

export function StigmaAssistScopeCard({ lang = "fr" }: MiniCardProps) {
  const isEn = lang === "en";

  const modules = isEn
    ? [
        { title: "Autopilot · Zero-Touch", sub: "Pre-configured Windows & macOS" },
        { title: "Entra ID · MFA & SSO", sub: "Conditional access enforced" },
        { title: "SentinelOne EDR/XDR", sub: "24/7 behavioral threat defense" },
        { title: "Patching & Executive Report", sub: "Automated OS updates + KPIs" },
      ]
    : [
        { title: "Autopilot · Zéro contact", sub: "Postes Windows & macOS préconfigurés" },
        { title: "Entra ID · MFA & SSO", sub: "Accès conditionnel imposé" },
        { title: "SentinelOne EDR/XDR", sub: "Défense comportementale 24/7" },
        { title: "Correctifs & Bilan exécutif", sub: "Mises à jour auto + KPI mensuels" },
      ];

  return (
    <div
      className="sac-mini"
      role="img"
      aria-label={
        isEn
          ? "Standardized IT & Helpdesk plan modules card"
          : "Carte des modules standardisés inclus dans le forfait Soutien TI"
      }
    >
      <div className="sac-mini__head">
        <span className="sac-mini__title">
          <span className="sac__mark" aria-hidden="true">
            <img src="/assets/img/mark-white.svg" alt="" width="17" height="17" />
          </span>
          {isEn ? "Active Plan Modules" : "Modules du forfait"}
        </span>
        <span className="sac-mini__tag sac-mini__tag--blue">
          {isEn ? "Included" : "Inclus"}
        </span>
      </div>
      <div className="sac-mini__body">
        {modules.map((m) => (
          <div className="sac-mini__row" key={m.title}>
            <div className="sac-mini__row-info">
              <strong>{m.title}</strong>
              <span>{m.sub}</span>
            </div>
            <span className="sac-mini__toggle" aria-hidden="true" />
          </div>
        ))}
      </div>
      <div className="sac-mini__foot">
        <span>{isEn ? "Fixed monthly rate / user" : "Mensualité fixe / utilisateur"}</span>
        <strong>{isEn ? "No surprises" : "Sans surprise"}</strong>
      </div>
    </div>
  );
}
