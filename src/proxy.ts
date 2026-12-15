import { NextResponse, type NextRequest } from "next/server";

// Bangla is served at the root ("/", "/about"); English under "/en".
// Internally every page lives under app/[lang], so root paths are rewritten to /bn/*.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  // Canonical Bangla URLs have no prefix.
  if (pathname === "/bn" || pathname.startsWith("/bn/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/bn${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API, admin and any file with an extension (images, fonts, robots.txt...).
  matcher: ["/((?!_next|api|admin|.*\\..*).*)"],
};
