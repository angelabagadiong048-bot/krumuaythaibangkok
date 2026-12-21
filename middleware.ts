import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Staff admin: simple password prompt (set ADMIN_PASSWORD in Vercel).
  if (pathname.startsWith("/admin")) {
    const pass = process.env.ADMIN_PASSWORD;
    const auth = req.headers.get("authorization") || "";
    const [, encoded] = auth.split(" ");
    const given = encoded ? atob(encoded).split(":").slice(1).join(":") : "";
    if (!pass || given !== pass) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Kru Muay Thai admin"' },
      });
    }
    return NextResponse.next();
  }

  // Thai pages live under /th already.
  if (pathname === "/th" || pathname.startsWith("/th/")) return NextResponse.next();

  // Keep one address per English page: /en/fight -> /fight
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Everything else is English: serve /en/... internally.
  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
