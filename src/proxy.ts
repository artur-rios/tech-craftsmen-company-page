import { NextResponse, type NextRequest } from "next/server";
import { routeLocale } from "@/i18n/config";

/**
 * English keeps the plain addresses: /services is served by app/[lang]/services as /en/services, and /en/services
 * redirects to /services so each page has one address. /pt-br/... is served as it is.
 */
export function proxy(request: NextRequest) {
  const route = routeLocale(request.nextUrl.pathname);

  if (route.kind === "next") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = route.pathname;

  return route.kind === "rewrite"
    ? NextResponse.rewrite(url)
    : NextResponse.redirect(url, 308);
}

export const config = {
  // Pages only: not the contact route, the health check, Next's own files, or a file with an extension (the photos,
  // the brand files, favicon.ico, the manifest).
  matcher: ["/((?!api/|healthz|_next/|.*\\.[^/]+$).*)"],
};
