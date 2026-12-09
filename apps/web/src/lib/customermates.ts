import crypto from "node:crypto";

export interface ContactEnquiryPayload {
  fullName: string;
  email: string;
  company: string;
  website?: string;
  followUpConsent?: boolean;
  engagement: string;
  services: string[];
  goals?: string;
  projectBudget?: string;
  monthlyBudget?: string;
  companySize: string;
  industry: string;
  timing: string;
  websiteConfirmation?: string;
  source?: string;
  dealTitle?: string;
  nextStep?: string;
}

interface CmType {
  id: string;
  label: string;
  pluralLabel: string;
  icon?: string;
  primaryFieldId: string;
}

interface CmOption {
  id: string;
  label: string;
}

interface CmField {
  id: string;
  typeId: string;
  label: string;
  valueType: string;
  options?: CmOption[];
  format?: { currency?: string | null };
}

interface CmRelationship {
  id: string;
  sourceTypeId: string;
  targetTypeId: string;
}

interface CmModelResponse {
  revision: number;
  types: CmType[];
  fields: CmField[];
  relationships: CmRelationship[];
}

const SERVICE_LABELS: Record<string, string> = {
  "managed-it": "Services TI gérés (Stigma Sentinel & Assist)",
  "cloud-azure": "Migration Cloud Microsoft 365 & Azure",
  "backup-dr": "Sauvegardes immuables & Continuité Veeam/Acronis",
  helpdesk: "Soutien Helpdesk illimité 24/7",
  "edr-xdr": "Protection EDR/XDR SentinelOne",
  "loi-25": "Audit & Mise en conformité Loi 25 Québec",
  hrm: "Human Risk Management (HRM) & Anti-hameçonnage",
  "email-security": "Sécurité courriel & Anti-hameçonnage Proofpoint",
  soc: "Surveillance SOC 24/7 & Détection des menaces",
  fde: "Ingénierie IA embarquée (FDE) en 30 jours",
  "ai-agents": "Déploiement d'agents IA autonomes",
  "scale-ai": "Financement Scale AI & ESSOR (jusqu'à 85%)",
  "urgent-cyber": "Urgence Cyber / Intervention prioritaire",
  "ai-training": "Formation Copilot & ChatGPT pour les équipes",
  "legacy-bridge": "Passerelle systèmes existants (Legacy Bridging)",
  guidance: "Souhaite être conseillé sur la meilleure solution",
};

const ENGAGEMENT_LABELS: Record<string, string> = {
  monthly: "Services TI gérés récurrents (MIP)",
  project: "Projet ponctuel",
  both: "Projet + Soutien récurrent",
  unsure: "À déterminer",
};

function normalizeLabel(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function estimateDealValueCad(payload: ContactEnquiryPayload): string | null {
  const projectMap: Record<string, string> = {
    "5-10": "7500",
    "10-25": "17500",
    "25-50": "37500",
    "50-100": "75000",
    "100+": "125000",
  };
  const monthlyMap: Record<string, string> = {
    "0-3": "2000",
    "3-5": "3750",
    "5-10": "7500",
    "10-20": "15000",
    "20+": "25000",
  };

  if (payload.monthlyBudget && monthlyMap[payload.monthlyBudget]) {
    return monthlyMap[payload.monthlyBudget] ?? null;
  }
  if (payload.projectBudget && projectMap[payload.projectBudget]) {
    return projectMap[payload.projectBudget] ?? null;
  }
  return null;
}

function normalizeUrl(raw?: string): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function buildProseMirrorNotes(payload: ContactEnquiryPayload): string {
  const lines = [
    `Source : ${payload.source || "Formulaire stigmatech.ca (/contact)"}`,
    `Type d'accompagnement : ${ENGAGEMENT_LABELS[payload.engagement] || payload.engagement}`,
    `Services demandés : ${payload.services.map((s) => SERVICE_LABELS[s] || s).join(", ")}`,
    `Taille de l'entreprise : ${payload.companySize}`,
    `Secteur d'activité : ${payload.industry}`,
    `Échéancier souhaité : ${payload.timing}`,
    payload.projectBudget ? `Budget projet : ${payload.projectBudget} (CAD)` : null,
    payload.monthlyBudget ? `Budget mensuel : ${payload.monthlyBudget} (CAD/mois)` : null,
    `Consentement suivi courriel : ${payload.followUpConsent ? "Oui" : "Non"}`,
    payload.goals?.trim() ? `Objectifs & défis : ${payload.goals.trim()}` : null,
  ].filter(Boolean) as string[];

  return JSON.stringify({
    type: "doc",
    content: lines.map((line) => ({
      type: "paragraph",
      content: [{ type: "text", text: line }],
    })),
  });
}

function formatDateYmd(date: Date): string {
  return date.toISOString().slice(0, 10);
}

async function cmFetch<T>(
  baseUrl: string,
  apiKey: string,
  endpoint: string,
  body: unknown
): Promise<T> {
  const res = await fetch(`${baseUrl.replace(/\/+$/, "")}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const text = await res.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }

  if (!res.ok) {
    throw new Error(
      `CustomerMates ${endpoint} HTTP ${res.status}: ${JSON.stringify(json)}`
    );
  }

  return json as T;
}

function extractCreatedRecordId(response: unknown): string {
  if (!response || typeof response !== "object") {
    throw new Error("Réponse CustomerMates invalide lors de la création.");
  }
  const obj = response as Record<string, unknown>;
  const refsArr = Array.isArray(obj.refs)
    ? (obj.refs as Array<Record<string, unknown>>)
    : [];
  const direct =
    refsArr[0]?.recordId ??
    (obj.record as Record<string, unknown> | undefined)?.recordId ??
    (obj.record as Record<string, unknown> | undefined)?.id ??
    (obj.ref as Record<string, unknown> | undefined)?.recordId ??
    obj.recordId ??
    obj.id;

  if (typeof direct === "string" && direct.length > 0) {
    return direct;
  }

  throw new Error(
    `Impossible d'extraire recordId depuis CustomerMates : ${JSON.stringify(response)}`
  );
}

function findType(types: CmType[], icon: string, labelPattern: RegExp): CmType | undefined {
  return (
    types.find((t) => t.icon === icon) ||
    types.find((t) => labelPattern.test(normalizeLabel(t.label)))
  );
}

function findField(
  fields: CmField[],
  typeId: string,
  matcher: (f: CmField) => boolean
): CmField | undefined {
  return fields.find((f) => f.typeId === typeId && matcher(f));
}

function findOptionId(field: CmField | undefined, preferredIds: string[]): string | null {
  if (!field?.options?.length) return null;
  for (const wanted of preferredIds) {
    const exact = field.options.find(
      (o) => o.id.toLowerCase() === wanted.toLowerCase()
    );
    if (exact) return exact.id;
  }
  return field.options[0]?.id ?? null;
}

function findRelation(
  relationships: CmRelationship[],
  sourceTypeId: string,
  targetTypeId: string
): { relationId: string; direction: "outgoing" | "incoming" } | null {
  const outgoing = relationships.find(
    (r) => r.sourceTypeId === sourceTypeId && r.targetTypeId === targetTypeId
  );
  if (outgoing) return { relationId: outgoing.id, direction: "outgoing" };

  const incoming = relationships.find(
    (r) => r.sourceTypeId === targetTypeId && r.targetTypeId === sourceTypeId
  );
  if (incoming) return { relationId: incoming.id, direction: "incoming" };

  return null;
}

export async function syncEnquiryToCustomerMates(
  payload: ContactEnquiryPayload
): Promise<{ clientId: string; contactId: string; dealId: string }> {
  const baseUrl = process.env.CRM_API_URL || "http://localhost:4000";
  const apiKey = process.env.CRM_API_KEY;

  if (!apiKey) {
    throw new Error(
      "CRM_API_KEY manquant dans apps/web/.env.local. Générez une clé API dans CustomerMates (/settings/api-keys)."
    );
  }

  // 1. Découverte dynamique du modèle de l'espace de travail CustomerMates
  const model = await cmFetch<CmModelResponse>(
    baseUrl,
    apiKey,
    "/api/v1/model/read",
    {}
  );

  const expectedRevision = model.revision;
  const companyType = findType(model.types, "building", /entreprise|client|compan|organis/);
  const contactType = findType(model.types, "contact", /contact|person/);
  const dealType = findType(model.types, "deal", /opportunit|deal|affaire/);

  if (!companyType || !contactType || !dealType) {
    throw new Error(
      "Le workspace CustomerMates ne contient pas les listes Entreprise, Contact et Opportunité."
    );
  }

  const requestId = crypto.randomUUID();
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
  const websiteUrl = normalizeUrl(payload.website);

  // 2. Créer l'Entreprise (Client)
  const companyFields: Array<{ fieldId: string; value: unknown }> = [
    {
      fieldId: companyType.primaryFieldId,
      value: { kind: "text", value: payload.company.trim() },
    },
  ];

  const statusField = findField(
    model.fields,
    companyType.id,
    (f) => f.valueType === "select" && /statut|status/.test(normalizeLabel(f.label))
  );
  const prospectOpt = findOptionId(statusField, ["prospect"]);
  if (statusField && prospectOpt) {
    companyFields.push({
      fieldId: statusField.id,
      value: { kind: "select", value: prospectOpt },
    });
  }

  const industryField = findField(
    model.fields,
    companyType.id,
    (f) => /secteur|industry/.test(normalizeLabel(f.label))
  );
  if (industryField) {
    if (industryField.valueType === "text") {
      companyFields.push({
        fieldId: industryField.id,
        value: { kind: "text", value: payload.industry },
      });
    } else if (industryField.valueType === "select") {
      const lower = normalizeLabel(payload.industry);
      const preferred = lower.includes("construction")
        ? ["construction", "other"]
        : lower.includes("sante")
          ? ["healthcare", "other"]
          : lower.includes("tech")
            ? ["it", "other"]
            : ["other"];
      const optId = findOptionId(industryField, preferred);
      if (optId) {
        companyFields.push({
          fieldId: industryField.id,
          value: { kind: "select", value: optId },
        });
      }
    }
  }

  const sizeField = findField(
    model.fields,
    companyType.id,
    (f) => f.valueType === "text" && /taille|size/.test(normalizeLabel(f.label))
  );
  if (sizeField) {
    companyFields.push({
      fieldId: sizeField.id,
      value: { kind: "text", value: payload.companySize },
    });
  }

  const websiteField = findField(
    model.fields,
    companyType.id,
    (f) => f.valueType === "url" || /site|website/.test(normalizeLabel(f.label))
  );
  if (websiteField && websiteUrl) {
    companyFields.push({
      fieldId: websiteField.id,
      value: { kind: "text", value: websiteUrl },
    });
  }

  const lastContactField = findField(
    model.fields,
    companyType.id,
    (f) => f.valueType === "date" && /dernier|last/.test(normalizeLabel(f.label))
  );
  if (lastContactField) {
    companyFields.push({
      fieldId: lastContactField.id,
      value: { kind: "date", value: formatDateYmd(today) },
    });
  }

  const clientRes = await cmFetch<unknown>(baseUrl, apiKey, "/api/v1/records/mutate", {
    expectedRevision,
    idempotencyKey: `stigma-client-${requestId}`,
    mutation: {
      action: "create",
      typeId: companyType.id,
      fields: companyFields,
    },
  });
  const clientId = extractCreatedRecordId(clientRes);

  // 3. Créer le Contact (avec identité courriel) lié à l'Entreprise
  const contactFields: Array<{ fieldId: string; value: unknown }> = [
    {
      fieldId: contactType.primaryFieldId,
      value: { kind: "text", value: payload.fullName.trim() },
    },
  ];
  const consentField = findField(
    model.fields,
    contactType.id,
    (f) => f.valueType === "boolean" && /consent/.test(normalizeLabel(f.label))
  );
  if (consentField) {
    contactFields.push({
      fieldId: consentField.id,
      value: { kind: "boolean", value: Boolean(payload.followUpConsent) },
    });
  }

  const contactCompanyRel = findRelation(
    model.relationships,
    contactType.id,
    companyType.id
  );

  const contactRes = await cmFetch<unknown>(baseUrl, apiKey, "/api/v1/records/mutate", {
    expectedRevision,
    idempotencyKey: `stigma-contact-${requestId}`,
    mutation: {
      action: "create",
      typeId: contactType.id,
      fields: contactFields,
      identities: [
        {
          provider: "mail",
          value: payload.email.trim().toLowerCase(),
          displayName: payload.fullName.trim(),
        },
      ],
      ...(contactCompanyRel
        ? {
            links: [
              {
                relationId: contactCompanyRel.relationId,
                direction: contactCompanyRel.direction,
                record: { typeId: companyType.id, recordId: clientId },
              },
            ],
          }
        : {}),
    },
  });
  const contactId = extractCreatedRecordId(contactRes);

  // 4. Créer l'Opportunité (Deal) liée à l'Entreprise et au Contact
  const engagementShort = ENGAGEMENT_LABELS[payload.engagement] || "Demande web";
  const dealFields: Array<{ fieldId: string; value: unknown }> = [
    {
      fieldId: dealType.primaryFieldId,
      value: {
        kind: "text",
        value:
          payload.dealTitle?.trim() ||
          `${payload.company.trim()} — ${engagementShort}`,
      },
    },
  ];

  const stageField = findField(
    model.fields,
    dealType.id,
    (f) => f.valueType === "select" && /etape|stage/.test(normalizeLabel(f.label))
  );
  const stageOpt = findOptionId(stageField, ["nouvelleDemande", "newInquiry"]);
  if (stageField && stageOpt) {
    dealFields.push({
      fieldId: stageField.id,
      value: { kind: "select", value: stageOpt },
    });
  }

  const engagementField = findField(
    model.fields,
    dealType.id,
    (f) =>
      f.valueType === "select" &&
      /accompagnement|billing|cycle/.test(normalizeLabel(f.label))
  );
  const engagementOpt = findOptionId(engagementField, [
    payload.engagement,
    payload.engagement === "project" ? "yearly" : "monthly",
  ]);
  if (engagementField && engagementOpt) {
    dealFields.push({
      fieldId: engagementField.id,
      value: { kind: "select", value: engagementOpt },
    });
  }

  const valueField = findField(
    model.fields,
    dealType.id,
    (f) =>
      f.valueType === "currency" &&
      !/weighted|pondere/.test(normalizeLabel(f.label))
  );
  const estimatedValue = estimateDealValueCad(payload);
  if (valueField && estimatedValue) {
    dealFields.push({
      fieldId: valueField.id,
      value: {
        kind: "decimal",
        value: estimatedValue,
        currency: valueField.format?.currency || "CAD",
      },
    });
  }

  const nextStepField = findField(
    model.fields,
    dealType.id,
    (f) => f.valueType === "text" && /prochaine|next/.test(normalizeLabel(f.label))
  );
  if (nextStepField) {
    dealFields.push({
      fieldId: nextStepField.id,
      value: {
        kind: "text",
        value:
          payload.nextStep?.trim() ||
          "Contacter le prospect sous 24h ouvrables (stigmatech.ca)",
      },
    });
  }

  const nextStepDateField = findField(
    model.fields,
    dealType.id,
    (f) => f.valueType === "date" && /prochaine|next/.test(normalizeLabel(f.label))
  );
  if (nextStepDateField) {
    dealFields.push({
      fieldId: nextStepDateField.id,
      value: { kind: "date", value: formatDateYmd(tomorrow) },
    });
  }

  const notesField = findField(
    model.fields,
    dealType.id,
    (f) => f.valueType === "richText"
  );
  if (notesField) {
    dealFields.push({
      fieldId: notesField.id,
      value: { kind: "richText", documentJson: buildProseMirrorNotes(payload) },
    });
  }

  const dealLinks: Array<{
    relationId: string;
    direction: "outgoing" | "incoming";
    record: { typeId: string; recordId: string };
  }> = [];

  const dealCompanyRel = findRelation(model.relationships, dealType.id, companyType.id);
  if (dealCompanyRel) {
    dealLinks.push({
      relationId: dealCompanyRel.relationId,
      direction: dealCompanyRel.direction,
      record: { typeId: companyType.id, recordId: clientId },
    });
  }

  const dealContactRel = findRelation(model.relationships, dealType.id, contactType.id);
  if (dealContactRel) {
    dealLinks.push({
      relationId: dealContactRel.relationId,
      direction: dealContactRel.direction,
      record: { typeId: contactType.id, recordId: contactId },
    });
  }

  const dealRes = await cmFetch<unknown>(baseUrl, apiKey, "/api/v1/records/mutate", {
    expectedRevision,
    idempotencyKey: `stigma-deal-${requestId}`,
    mutation: {
      action: "create",
      typeId: dealType.id,
      fields: dealFields,
      ...(dealLinks.length > 0 ? { links: dealLinks } : {}),
    },
  });
  const dealId = extractCreatedRecordId(dealRes);

  return { clientId, contactId, dealId };
}
