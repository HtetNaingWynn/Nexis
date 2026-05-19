"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setSession, clearSession } from "@/lib/auth";
import { loginSchema, registerSchema } from "@/lib/validations";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const parsed = loginSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };

  const valid = await bcrypt.compare(data.password, user.password);
  if (!valid) return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" };

  await clearSession();
  await setSession({ userId: user.id, email: user.email, role: user.role });

  const redirectTo = (formData.get("redirect") as string) || "/";
  const safeRedirect = redirectTo.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/";
  redirect(safeRedirect);
}

export async function registerAction(formData: FormData) {
  const data = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    phone: formData.get("phone") as string,
    address: formData.get("address") as string,
  };

  const parsed = registerSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.errors[0].message };
  }

  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) return { error: "อีเมลนี้มีผู้ใช้งานแล้ว" };

  const hashed = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
      phone: data.phone || "",
      address: data.address || "",
    },
  });

  await clearSession();
  await setSession({ userId: user.id, email: user.email, role: user.role });
  redirect("/");
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
