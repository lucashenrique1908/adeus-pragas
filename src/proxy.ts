import { NextResponse, type NextRequest } from "next/server";

const DEFAULT_LOCALE = "pt-PT";
const ENGLISH_LOCALE = "en";

function getPreferredLocale(request: NextRequest) {
  const savedLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (savedLocale === ENGLISH_LOCALE || savedLocale === DEFAULT_LOCALE) {
    return savedLocale;
  }

  const acceptedLanguages = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((item) => {
      const [tag, quality] = item.trim().split(";q=");
      return { tag: tag.toLowerCase(), quality: Number(quality ?? 1) };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of acceptedLanguages) {
    if (tag === "*" || tag.startsWith("pt")) return DEFAULT_LOCALE;
    if (tag.startsWith("en")) return ENGLISH_LOCALE;
  }

  return DEFAULT_LOCALE;
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    return NextResponse.next();
  }

  if (pathname === "/pt-PT" || pathname.startsWith("/pt-PT/")) {
    return NextResponse.next();
  }

  if (getPreferredLocale(request) === ENGLISH_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
