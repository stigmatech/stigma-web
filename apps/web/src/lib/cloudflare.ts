interface TurnstileVerifyResponse {
  success: boolean;
  "error-codes"?: string[];
  hostname?: string;
}

const RATE_LIMIT_STORE = new Map<string, { count: number; resetAt: number }>();

/**
 * Extrait l'adresse IP réelle du visiteur, en donnant priorité à l'en-tête
 * Cloudflare `cf-connecting-ip` lorsque le trafic passe par le proxy Cloudflare.
 */
export function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp && cfIp.trim()) return cfIp.trim();

  const realIp = request.headers.get("x-real-ip");
  if (realIp && realIp.trim()) return realIp.trim();

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded && forwarded.trim()) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return "unknown";
}

/**
 * Limiteur de débit léger en mémoire par IP pour protéger les routes API
 * contre les rafales automatisées.
 */
export function checkRateLimit(
  key: string,
  maxRequests = 8,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = RATE_LIMIT_STORE.get(key);

  if (!existing || existing.resetAt <= now) {
    RATE_LIMIT_STORE.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      retryAfterSeconds: 0,
    };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  RATE_LIMIT_STORE.set(key, existing);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - existing.count),
    retryAfterSeconds: 0,
  };
}

/**
 * Vérifie le jeton Cloudflare Turnstile auprès de l'API officielle.
 * Si TURNSTILE_SECRET_KEY n'est pas configuré (ex. environnement local),
 * retourne ok: true afin de ne pas bloquer les tests.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp?: string
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true, skipped: true };
  }

  const cleanToken = String(token || "").trim();
  if (!cleanToken) {
    return {
      ok: false,
      error: "Veuillez valider la vérification de sécurité Cloudflare avant d'envoyer.",
    };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: cleanToken,
    });
    if (remoteIp && remoteIp !== "unknown") {
      body.set("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      }
    );

    const data = (await res.json()) as TurnstileVerifyResponse;
    if (!data.success) {
      return {
        ok: false,
        error:
          "La vérification anti-robot Cloudflare a expiré ou échoué. Veuillez réessayer.",
      };
    }

    return { ok: true };
  } catch (err) {
    console.error("[Cloudflare Turnstile] Erreur de vérification :", err);
    return {
      ok: false,
      error:
        "Impossible de vérifier la protection Cloudflare pour le moment. Veuillez réessayer.",
    };
  }
}
