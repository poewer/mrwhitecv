import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["en", "pl"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1];
  if (LOCALES.includes(first)) return NextResponse.next();

  const cookie = req.cookies.get("NEXT_LOCALE")?.value;
  let locale: string;
  if (cookie && LOCALES.includes(cookie)) {
    locale = cookie;
  } else {
    const accept = (req.headers.get("accept-language") || "").trim().toLowerCase();
    locale = accept.startsWith("pl") ? "pl" : "en";
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
