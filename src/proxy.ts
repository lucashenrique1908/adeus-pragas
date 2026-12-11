import { NextResponse, type NextRequest } from "next/server";

import { preferredLocale } from "./i18n/preferred-locale";

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  if (pathname === "/pt-PT" || pathname.startsWith("/pt-PT/")) {
    const response = NextResponse.next();
    if (request.headers.get("sec-fetch-mode") === "navigate") {
      response.cookies.set("NEXT_LOCALE", "pt-PT", {
        path: "/",
        sameSite: "lax",
      });
    }
    return response;
  }

  if (
    preferredLocale(
      request.headers.get("accept-language") ?? "",
      request.cookies.get("NEXT_LOCALE")?.value,
    ) === "en"
  ) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    const response = NextResponse.redirect(url);
    response.headers.append("Vary", "Accept-Language, Cookie");
    return response;
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/pt-PT" : `/pt-PT${pathname}`;
  const response = NextResponse.rewrite(url);
  response.headers.append("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
