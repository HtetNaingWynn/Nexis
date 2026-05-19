import { clearSession } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  await clearSession();

  const redirectTo = request.nextUrl.searchParams.get("redirect") || "/login";
  const safeRedirect =
    redirectTo.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/login";

  return NextResponse.redirect(new URL(safeRedirect, request.url));
}
