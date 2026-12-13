"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import argon2 from "argon2";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, deleteSession, rateLimited } from "@/lib/auth";
import { ensureProfileShell } from "@/lib/mechanic";
import type { FormState } from "@/lib/ui";

const signupSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(100),
  email: z.email("Enter a valid email address.").trim().toLowerCase().max(254),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(200)
    .regex(/[a-zA-Z]/, "Password needs at least one letter.")
    .regex(/[0-9]/, "Password needs at least one number."),
  role: z.enum(["CUSTOMER", "MECHANIC"], "Choose Customer or Mechanic."),
});

const loginSchema = z.object({
  email: z.email("Enter a valid email address.").trim().toLowerCase(),
  password: z.string().min(1, "Enter your password.").max(200),
});

function zodErrors(error: z.ZodError): FormState {
  return { errors: error.flatten().fieldErrors as Record<string, string[]> };
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

export async function signup(_prev: FormState | undefined, formData: FormData): Promise<FormState> {
  if (rateLimited(`signup:${await clientIp()}`, 10))
    return { error: "Too many sign-up attempts. Please wait a few minutes and try again." };

  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });
  if (!parsed.success) return zodErrors(parsed.error);
  const { name, email, password, role } = parsed.data;

  const existing = await db.user.findUnique({ where: { email }, select: { id: true, status: true } });
  if (existing && existing.status !== "DELETED")
    return { errors: { email: ["An account with this email already exists. Log in instead."] } };

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  const user = await db.$transaction(async (tx) => {
    const created = existing
      ? await tx.user.update({
          where: { id: existing.id },
          data: { passwordHash, role, status: "ACTIVE" },
        })
      : await tx.user.create({ data: { email, passwordHash, role } });
    if (role === "MECHANIC") {
      await tx.mechanicProfile.upsert({
        where: { userId: created.id },
        update: { fullName: name },
        create: { userId: created.id, fullName: name, phone: "" },
      });
    } else {
      await tx.customerProfile.upsert({
        where: { userId: created.id },
        update: { fullName: name },
        create: { userId: created.id, fullName: name },
      });
    }
    return created;
  });
  await ensureProfileShell(user).catch(() => undefined);

  await createSession(user.id);
  redirect(role === "MECHANIC" ? "/mechanic/onboarding" : "/dashboard");
}

export async function login(_prev: FormState | undefined, formData: FormData): Promise<FormState> {
  const emailRaw = String(formData.get("email") ?? "").toLowerCase();
  if (rateLimited(`login:${emailRaw}:${await clientIp()}`, 10))
    return { error: "Too many login attempts for this account. Wait a few minutes and try again." };

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return zodErrors(parsed.error);
  const { email, password } = parsed.data;

  const user = await db.user.findUnique({ where: { email } });
  const ok = user ? await argon2.verify(user.passwordHash, password).catch(() => false) : false;
  if (!user || !ok || user.status === "DELETED")
    return { error: "Invalid email or password." };
  if (user.status === "SUSPENDED")
    return { error: "This account is suspended. Contact Cluch Capitol support." };

  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await createSession(user.id);
  redirect(user.role === "ADMIN" ? "/admin" : user.role === "MECHANIC" ? "/mechanic" : "/dashboard");
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect("/");
}
