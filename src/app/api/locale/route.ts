import { NextResponse } from "next/server";
import { LOCALE_COOKIE, LOCALES, type Locale } from "@/lib/i18n";

export async function POST(request: Request) {
  const body = await request.json();
  const locale: Locale = LOCALES.includes(body.locale) ? body.locale : "th";

  const response = NextResponse.json({ locale });
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: "lax",
    httpOnly: false, // readable by client so the toggle can reflect instantly
  });
  return response;
}
