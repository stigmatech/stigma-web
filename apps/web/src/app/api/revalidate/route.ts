import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

interface SanityWebhookPayload {
  _type?: string;
  slug?: { current?: string } | string;
}

export async function POST(request: Request) {
  const configuredSecret = process.env.SANITY_REVALIDATE_SECRET;
  if (configuredSecret) {
    const url = new URL(request.url);
    const provided =
      request.headers.get("x-sanity-secret") ||
      url.searchParams.get("secret") ||
      "";
    if (provided !== configuredSecret) {
      return NextResponse.json(
        { ok: false, error: "Secret de revalidation invalide." },
        { status: 401 }
      );
    }
  }

  let body: SanityWebhookPayload = {};
  try {
    body = (await request.json()) as SanityWebhookPayload;
  } catch {
    // Allow empty body webhook pings
  }

  const slug =
    typeof body.slug === "string" ? body.slug : body.slug?.current || "";

  const revalidated: string[] = [];

  if (body._type === "post") {
    revalidatePath("/blog");
    revalidated.push("/blog");
    if (slug) {
      revalidatePath(`/blog/${slug}`);
      revalidated.push(`/blog/${slug}`);
    }
    revalidatePath("/sitemap.xml");
    revalidated.push("/sitemap.xml");
  } else if (body._type === "caseStudy") {
    revalidatePath("/etudes-de-cas");
    revalidated.push("/etudes-de-cas");
    revalidatePath("/case-studies");
    revalidated.push("/case-studies");
  } else if (body._type === "siteSettings") {
    revalidatePath("/", "layout");
    revalidated.push("/ (layout)");
  } else {
    revalidatePath("/blog");
    revalidatePath("/etudes-de-cas");
    revalidatePath("/sitemap.xml");
    revalidatePath("/");
    revalidated.push("/blog", "/etudes-de-cas", "/sitemap.xml", "/");
  }

  return NextResponse.json({
    ok: true,
    revalidated,
    timestamp: new Date().toISOString(),
  });
}
