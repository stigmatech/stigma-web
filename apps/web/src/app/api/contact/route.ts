import { NextResponse } from "next/server";
import {
  syncEnquiryToCustomerMates,
  type ContactEnquiryPayload,
} from "@/lib/customermates";
import {
  checkRateLimit,
  getClientIp,
  verifyTurnstileToken,
} from "@/lib/cloudflare";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rate = checkRateLimit(`contact:${clientIp}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: `Trop de tentatives depuis votre connexion. Veuillez réessayer dans ${rate.retryAfterSeconds} secondes ou nous appeler au +1 (844) 978-4462.`,
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Partial<ContactEnquiryPayload> & {
      turnstileToken?: string;
    };

    // Protection anti-spam Honeypot : renvoyer 200 silencieux si rempli par un bot
    if (body.websiteConfirmation && body.websiteConfirmation.trim().length > 0) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    // Protection Cloudflare Turnstile (active dès que TURNSTILE_SECRET_KEY est défini)
    const turnstile = await verifyTurnstileToken(body.turnstileToken, clientIp);
    if (!turnstile.ok) {
      return NextResponse.json(
        { ok: false, error: turnstile.error },
        { status: 403 }
      );
    }

    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const company = String(body.company || "").trim();
    const engagement = String(body.engagement || "").trim();
    const companySize = String(body.companySize || "").trim();
    const industry = String(body.industry || "").trim();
    const timing = String(body.timing || "").trim();
    const services = Array.isArray(body.services)
      ? body.services.map((s) => String(s)).filter(Boolean)
      : [];

    if (body.followUpConsent !== true) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Veuillez cocher la case de consentement (Loi 25) avant d'envoyer votre demande.",
        },
        { status: 400 }
      );
    }

    if (
      !fullName ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !company ||
      !engagement ||
      services.length === 0 ||
      !companySize ||
      !industry ||
      !timing
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Veuillez compléter tous les champs obligatoires du formulaire.",
        },
        { status: 400 }
      );
    }

    const payload: ContactEnquiryPayload = {
      fullName,
      email,
      company,
      website: body.website ? String(body.website).trim() : undefined,
      followUpConsent: Boolean(body.followUpConsent),
      engagement,
      services,
      goals: body.goals ? String(body.goals).trim() : undefined,
      projectBudget: body.projectBudget ? String(body.projectBudget) : undefined,
      monthlyBudget: body.monthlyBudget ? String(body.monthlyBudget) : undefined,
      companySize,
      industry,
      timing,
      source: body.source ? String(body.source).trim() : undefined,
      dealTitle: body.dealTitle ? String(body.dealTitle).trim() : undefined,
      nextStep: body.nextStep ? String(body.nextStep).trim() : undefined,
    };

    const result = await syncEnquiryToCustomerMates(payload);

    // Webhook sortant optionnel (n8n, Make, Zapier, Slack/Teams) pour automatiser
    // la réponse, les notifications et la préparation de soumission sur une instance
    // CustomerMates auto-hébergée. Non bloquant : la fiche CRM est déjà créée.
    const webhookUrl = process.env.CRM_LEAD_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      const webhookSecret = process.env.CRM_LEAD_WEBHOOK_SECRET?.trim();
      if (webhookSecret) {
        headers["x-webhook-secret"] = webhookSecret;
      }

      try {
        const whRes = await fetch(webhookUrl, {
          method: "POST",
          headers,
          body: JSON.stringify({
            event: "lead.created",
            timestamp: new Date().toISOString(),
            crm: result,
            lead: payload,
          }),
          signal: AbortSignal.timeout(5000),
        });
        if (!whRes.ok) {
          console.error(
            `[/api/contact] Webhook sortant HTTP ${whRes.status}`
          );
        }
      } catch (whError) {
        console.error("[/api/contact] Erreur webhook sortant :", whError);
      }
    }

    return NextResponse.json({
      ok: true,
      ...result,
    });
  } catch (error) {
    console.error("[/api/contact] Erreur CustomerMates :", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer ou nous joindre au +1 (844) 978-4462.",
      },
      { status: 502 }
    );
  }
}
