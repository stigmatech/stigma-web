import "./StigmaAssistConsole.css";

interface StigmaAssistConsoleProps {
  lang?: "fr" | "en";
}

export default function StigmaAssistConsole({
  lang = "fr",
}: StigmaAssistConsoleProps) {
  const isEn = lang === "en";

  const kpis = isEn
    ? [
        {
          label: "Managed & encrypted devices",
          value: "148/148",
          delta: "100%",
          foot: "BitLocker · FileVault · Intune",
        },
        {
          label: "Average initial response",
          value: "11 min",
          delta: "< 15 min",
          foot: "24/7 SLA · Montreal engineers",
        },
        {
          label: "Security & Law 25 compliance",
          value: "99.8%",
          delta: "Verified",
          foot: "Automated OS & app patching",
        },
        {
          label: "Open critical incidents",
          value: "0",
          delta: "Protected",
          foot: "SentinelOne EDR 24/7 active",
        },
      ]
    : [
        {
          label: "Postes gérés & chiffrés",
          value: "148/148",
          delta: "100 %",
          foot: "BitLocker · FileVault · Intune",
        },
        {
          label: "Prise en charge moyenne",
          value: "11 min",
          delta: "< 15 min",
          foot: "SLA 24/7 · Ingénieurs à Montréal",
        },
        {
          label: "Conformité sécurité & Loi 25",
          value: "99,8 %",
          delta: "Vérifié",
          foot: "Correctifs OS et apps automatisés",
        },
        {
          label: "Incidents critiques ouverts",
          value: "0",
          delta: "Protégé",
          foot: "SentinelOne EDR actif 24/7",
        },
      ];

  const deployments = isEn
    ? [
        {
          device: "MTL-FIN-042",
          os: "Windows 11 Pro · Finance",
          profile: "Autopilot Onboarding",
          status: "Deployed",
          kind: "ok" as const,
          progress: 100,
          time: "4 min",
        },
        {
          device: "MTL-DIR-008",
          os: "MacBook Pro M3 · Executive",
          profile: "FileVault + MDM Policy",
          status: "Compliant",
          kind: "ok" as const,
          progress: 100,
          time: "Synced",
        },
        {
          device: "QC-LOG-119",
          os: "Windows 11 Pro · Operations",
          profile: "Critical Patch KB5048",
          status: "Rolling out",
          kind: "prog" as const,
          progress: 84,
          time: "84%",
        },
        {
          device: "MTL-JUR-021",
          os: "Entra ID · Legal Access",
          profile: "MFA + SSO + SharePoint",
          status: "Verified",
          kind: "ok" as const,
          progress: 100,
          time: "2 min",
        },
      ]
    : [
        {
          device: "MTL-FIN-042",
          os: "Windows 11 Pro · Finance",
          profile: "Intégration Autopilot",
          status: "Déployé",
          kind: "ok" as const,
          progress: 100,
          time: "4 min",
        },
        {
          device: "MTL-DIR-008",
          os: "MacBook Pro M3 · Direction",
          profile: "Politique FileVault + MDM",
          status: "Conforme",
          kind: "ok" as const,
          progress: 100,
          time: "Sync",
        },
        {
          device: "QC-LOG-119",
          os: "Windows 11 Pro · Opérations",
          profile: "Correctif critique KB5048",
          status: "En cours",
          kind: "prog" as const,
          progress: 84,
          time: "84 %",
        },
        {
          device: "MTL-JUR-021",
          os: "Entra ID · Accès Juridique",
          profile: "MFA + SSO + SharePoint",
          status: "Vérifié",
          kind: "ok" as const,
          progress: 100,
          time: "2 min",
        },
      ];

  const tickets = isEn
    ? [
        {
          id: "#4812 · HR Onboarding",
          sla: "6 min",
          title: "New financial analyst workstation & M365",
          desc: "Account, Intune profile, MFA, and SharePoint role groups provisioned automatically.",
        },
        {
          id: "#4810 · Priority P1",
          sla: "9 min",
          title: "VPN token locked before client presentation",
          desc: "Entra ID session refreshed remotely by our Montreal desk with zero delay.",
        },
        {
          id: "RMM #104 · Proactive",
          sla: "Auto",
          title: "ERP server disk threshold alert at 6:30 a.m.",
          desc: "Automated cleanup completed before offices opened. Zero user impact.",
        },
      ]
    : [
        {
          id: "#4812 · Accueil RH",
          sla: "6 min",
          title: "Nouveau poste analyste & accès Microsoft 365",
          desc: "Compte, profil Intune, MFA et groupes SharePoint provisionnés automatiquement.",
        },
        {
          id: "#4810 · Priorité P1",
          sla: "9 min",
          title: "Accès VPN bloqué avant une présentation client",
          desc: "Session Entra ID réinitialisée à distance par notre équipe à Montréal.",
        },
        {
          id: "RMM #104 · Proactivité",
          sla: "Auto",
          title: "Alerte espace disque serveur ERP à 6 h 30",
          desc: "Nettoyage automatisé exécuté avant l’ouverture des bureaux. Aucun impact.",
        },
      ];

  const policies = isEn
    ? [
        "BitLocker / FileVault",
        "Entra ID MFA",
        "SentinelOne EDR",
        "Weekly OS patching",
        "M365 backup (Canada)",
        "Law 25 audit logs",
      ]
    : [
        "BitLocker / FileVault",
        "MFA Entra ID",
        "SentinelOne EDR",
        "Correctifs hebdo",
        "Sauvegarde M365 Canada",
        "Journaux Loi 25",
      ];

  return (
    <div
      className="sac"
      role="img"
      aria-label={
        isEn
          ? "Stigma Assist console showing Microsoft Intune automated workstation deployments, compliance KPIs, and 24/7 helpdesk tickets"
          : "Console Stigma Assist présentant les déploiements automatisés Microsoft Intune, les indicateurs de conformité et la file Helpdesk 24/7"
      }
    >
      <div className="sac__topbar">
        <div className="sac__brand">
          <span className="sac__mark" aria-hidden="true">
            <img src="/assets/img/mark-white.svg" alt="" width="17" height="17" />
          </span>
          <span>Stigma Assist</span>
          <span className="sac__divider" aria-hidden="true">
            /
          </span>
          <span className="sac__brand-sub">
            {isEn
              ? "Endpoint & Helpdesk Console"
              : "Console Parc & Helpdesk"}
          </span>
        </div>
        <div className="sac__top-pills">
          <span className="sac__pill">
            <span className="sac__dot sac__dot--blue" aria-hidden="true" />
            {isEn ? "Microsoft Intune · Synced" : "Microsoft Intune · Synchronisé"}
          </span>
          <span className="sac__pill sac__pill--live">
            <span className="sac__dot" aria-hidden="true" />
            {isEn ? "24/7 SLA < 15 min" : "SLA 24/7 < 15 min"}
          </span>
        </div>
      </div>

      <div className="sac__body">
        <div className="sac__kpis">
          {kpis.map((k) => (
            <div className="sac__kpi" key={k.label}>
              <span className="sac__kpi-label">{k.label}</span>
              <div className="sac__kpi-val">
                <span>{k.value}</span>
                <span className="sac__kpi-delta">{k.delta}</span>
              </div>
              <span className="sac__kpi-foot">{k.foot}</span>
            </div>
          ))}
        </div>

        <div className="sac__grid">
          <div className="sac__panel">
            <div className="sac__panel-head">
              <h3 className="sac__panel-title">
                {isEn
                  ? "Automated Deployments & Standards (Intune)"
                  : "Déploiements automatisés & Standards (Intune)"}
              </h3>
              <span className="sac__panel-meta">
                {isEn ? "Quebec Fleet · Live" : "Parc Québec · En direct"}
              </span>
            </div>
            <table className="sac__table">
              <thead>
                <tr>
                  <th>{isEn ? "Endpoint / Identity" : "Poste / Identité"}</th>
                  <th>{isEn ? "Applied profile" : "Profil appliqué"}</th>
                  <th>{isEn ? "Status" : "Statut"}</th>
                  <th>{isEn ? "Progress" : "Exécution"}</th>
                </tr>
              </thead>
              <tbody>
                {deployments.map((d) => (
                  <tr key={d.device}>
                    <td>
                      <div className="sac__dev">
                        <strong>{d.device}</strong>
                        <span>{d.os}</span>
                      </div>
                    </td>
                    <td>{d.profile}</td>
                    <td>
                      <span
                        className={`sac__badge ${
                          d.kind === "ok" ? "sac__badge--ok" : "sac__badge--prog"
                        }`}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td>
                      <div className="sac__bar-wrap">
                        <span className="sac__bar" aria-hidden="true">
                          <i style={{ width: `${d.progress}%` }} />
                        </span>
                        <span>{d.time}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sac__panel">
            <div className="sac__panel-head">
              <h3 className="sac__panel-title">
                {isEn
                  ? "Helpdesk & Automations"
                  : "File Helpdesk & Automatisations"}
              </h3>
              <span className="sac__panel-meta">
                {isEn ? "Teams · Portal · Phone" : "Teams · Portail · Tél."}
              </span>
            </div>
            <div className="sac__tickets">
              {tickets.map((t) => (
                <div className="sac__ticket" key={t.id}>
                  <div className="sac__ticket-top">
                    <span className="sac__ticket-id">{t.id}</span>
                    <span className="sac__ticket-sla">{t.sla}</span>
                  </div>
                  <p className="sac__ticket-title">{t.title}</p>
                  <p className="sac__ticket-desc">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sac__policies">
          <span className="sac__policies-label">
            {isEn
              ? "Pre-validated baseline policies"
              : "Politiques de base prévalidées"}
          </span>
          <div className="sac__policy-list">
            {policies.map((p) => (
              <span className="sac__policy" key={p}>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
