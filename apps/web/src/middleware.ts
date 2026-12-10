import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-stigma-lang", lang);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets|favicon.ico|icon.*|apple-touch-icon.png|studio|api).*)"],
};
