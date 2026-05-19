import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "./prisma";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
const COOKIE_NAME = "session";

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
}

export async function signToken(payload: JWTPayload): Promise<string> {
  return new SignJWT(payload as any)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function setSession(payload: JWTPayload): Promise<void> {
  const token = await signToken(payload);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
    path: "/",
  });
}

export async function clearSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  phone: true,
  address: true,
} as const;

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;

  return prisma.user.findUnique({
    where: { id: session.userId },
    select: userSelect,
  });
}

export async function requireAuth(redirectPath = "/") {
  const session = await getSession();
  const next = redirectPath.startsWith("/") ? redirectPath : "/";
  const loginUrl = `/login?redirect=${encodeURIComponent(next)}`;

  if (!session) {
    redirect(loginUrl);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: userSelect,
  });

  if (!user) {
    redirect(`/api/auth/clear-session?redirect=${encodeURIComponent(loginUrl)}`);
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireAuth("/admin");
  if (user.role !== "ADMIN") redirect("/");
  return user;
}
