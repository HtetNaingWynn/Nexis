import { clearSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function POST(_request: NextRequest) {
  await clearSession();
  redirect("/login");
}
