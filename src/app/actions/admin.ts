"use server";

import { revalidatePath } from "next/cache";
import argon2 from "argon2";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole, type SessionUser } from "@/lib/auth";
import { loadGateState } from "@/lib/mechanic";
import { logAudit } from "@/lib/audit";
import type { FormState } from "@/lib/ui";
import type { Gate, ReviewDecision, Role, UserStatus, VerificationPath } from "@prisma/client";

async function admin(): Promise<SessionUser> {
  return requireRole("ADMIN");
}

function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
}

// ---------------- Users ----------------

const userCreateSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().trim().toLowerCase().max(254),
  password: z.string().min(8).max(200),
  role: z.enum(["CUSTOMER", "MECHANIC", "ADMIN"]),
});

export async function createUser(_prev: FormState | undefined, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const parsed = userCreateSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  const { name, email, password, role } = parsed.data;

  if (await db.user.findUnique({ where: { email }, select: { id: true } }))
    return { errors: { email: ["An account with this email already exists."] } };

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  const user = await db.user.create({ data: { email, passwordHash, role } });
  if (role === "MECHANIC")
    await db.mechanicProfile.create({ data: { userId: user.id, fullName: name, phone: "" } });
  else if (role === "CUSTOMER")
    await db.customerProfile.create({ data: { userId: user.id, fullName: name } });

  await logAudit({ actorId: actor.id, action: "user.create", entityType: "User", entityId: user.id, metadata: { role } });
  revalidatePath("/admin/users");
  return { success: `Created ${role.toLowerCase()} account for ${email}.` };
}

export async function updateUser(userId: string, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const target = await db.user.findUnique({ where: { id: userId } });
  if (!target) return { error: "User not found." };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const role = String(formData.get("role") ?? target.role) as Role;
  const status = String(formData.get("status") ?? target.status) as UserStatus;
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const passwordReset = String(formData.get("passwordReset") ?? "");

  if (!["CUSTOMER", "MECHANIC", "ADMIN"].includes(role)) return { error: "Invalid role." };
  if (!["ACTIVE", "SUSPENDED", "DELETED"].includes(status)) return { error: "Invalid status." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { errors: { email: ["Enter a valid email."] } };
  if (userId === actor.id && status !== "ACTIVE")
    return { error: "You cannot suspend or delete your own account." };
  if (email !== target.email) {
    const clash = await db.user.findUnique({ where: { email }, select: { id: true } });
    if (clash) return { errors: { email: ["That email is already in use."] } };
  }
  if (passwordReset && passwordReset.length < 8)
    return { errors: { passwordReset: ["New password must be at least 8 characters."] } };

  await db.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: {
        email,
        role,
        status,
        ...(passwordReset ? { passwordHash: await argon2.hash(passwordReset, { type: argon2.argon2id }) } : {}),
      },
    });
    if (name) {
      if (role === "MECHANIC")
        await tx.mechanicProfile.upsert({
          where: { userId },
          update: { fullName: name, ...(phone ? { phone } : {}) },
          create: { userId, fullName: name, phone },
        });
      else if (role === "CUSTOMER")
        await tx.customerProfile.upsert({
          where: { userId },
          update: { fullName: name, ...(phone ? { phone } : {}) },
          create: { userId, fullName: name, phone: phone || null },
        });
    }
    // Leaving the mechanic role (or being suspended/deleted) hides the profile.
    if (role !== "MECHANIC" || status !== "ACTIVE") {
      await tx.mechanicProfile.updateMany({ where: { userId }, data: { isActive: false } }).catch(() => undefined);
    }
  });

  await logAudit({
    actorId: actor.id,
    action: "user.update",
    entityType: "User",
    entityId: target.id,
    metadata: { role, status, emailChanged: email !== target.email, passwordReset: Boolean(passwordReset) },
  });
  revalidatePath("/admin/users");
  revalidatePath(`/admin/mechanics/${userId}`);
  return { success: "User updated." };
}

// ---------------- Verification decisions + bypasses ----------------

export async function grantBypass(mechanicId: string, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const gate = String(formData.get("gate") ?? "") as Gate;
  const reason = String(formData.get("reason") ?? "").trim();
  if (!["PHOTO", "TEST", "DOCUMENTS", "ELIGIBILITY"].includes(gate)) return { error: "Pick a gate to bypass." };
  if (reason.length < 5) return { error: "A bypass reason (min 5 characters) is required — it is stored in the audit log." };

  await db.$transaction(async (tx) => {
    await tx.gateBypass.updateMany({
      where: { mechanicId, gate, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    await tx.gateBypass.create({
      data: { mechanicId, subjectId: mechanicId, gate, reason, createdById: actor.id },
    });
  });
  await logAudit({ actorId: actor.id, action: "mechanic.bypass.grant", entityType: "MechanicProfile", entityId: mechanicId, metadata: { gate, reason } });
  revalidatePath(`/admin/mechanics/${mechanicId}`);
  revalidatePath("/admin/mechanics");
  return { success: `Bypass granted for ${gate}.` };
}

export async function revokeBypass(bypassId: string, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const mechanicId = String(formData.get("mechanicId") ?? "");
  const row = await db.gateBypass.findUnique({ where: { id: bypassId } });
  if (!row) return { error: "Bypass not found." };
  await db.gateBypass.update({ where: { id: bypassId }, data: { revokedAt: new Date() } });
  await logAudit({ actorId: actor.id, action: "mechanic.bypass.revoke", entityType: "GateBypass", entityId: bypassId, metadata: { gate: row.gate } });
  revalidatePath(`/admin/mechanics/${mechanicId}`);
  return { success: "Bypass revoked." };
}

export async function decideVerification(mechanicId: string, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const decision = String(formData.get("decision") ?? "") as ReviewDecision;
  const reason = String(formData.get("reason") ?? "").trim();
  const pathRaw = String(formData.get("path") ?? "");
  const pathApplied: VerificationPath | null =
    pathRaw === "A_DIPLOMA_5Y" || pathRaw === "B_EXPERIENCE_10Y" ? pathRaw : null;

  if (!["APPROVED", "REJECTED", "NEEDS_MORE_INFO", "SUSPENDED", "REINSTATED"].includes(decision))
    return { error: "Invalid decision." };
  if (["REJECTED", "NEEDS_MORE_INFO", "SUSPENDED"].includes(decision) && reason.length < 5)
    return { error: "Give a reason (min 5 characters) — the mechanic will see it." };

  const profile = await db.mechanicProfile.findUnique({ where: { userId: mechanicId }, include: { user: true } });
  if (!profile) return { error: "Mechanic profile not found." };

  const gateState = await loadGateState(mechanicId);

  if (decision === "APPROVED" || decision === "REINSTATED") {
    if (!gateState?.evaluation.readyToVerify) {
      const missing = gateState?.evaluation.gates.filter((g) => !g.satisfied).map((g) => g.label).join(", ") ?? "unknown";
      return { error: `Cannot verify yet — missing: ${missing}. Grant the needed bypass(es) first, or ask the mechanic to complete them.` };
    }
  }

  const finalPath =
    pathApplied ?? gateState?.evaluation.eligiblePath ??
    (profile.hasDiploma ? "A_DIPLOMA_5Y" : "B_EXPERIENCE_10Y");

  await db.$transaction(async (tx) => {
    await tx.verificationReview.create({
      data: { mechanicId, adminId: actor.id, decision, pathApplied: finalPath, reason: reason || null },
    });
    const base = { statusReason: reason || null };
    if (decision === "APPROVED" || decision === "REINSTATED") {
      await tx.mechanicProfile.update({
        where: { userId: mechanicId },
        data: {
          ...base,
          verificationStatus: "VERIFIED",
          verificationPath: finalPath,
          verifiedAt: new Date(),
          verifiedById: actor.id,
          isActive: profile.user.status === "ACTIVE",
        },
      });
    } else if (decision === "REJECTED") {
      await tx.mechanicProfile.update({ where: { userId: mechanicId }, data: { ...base, verificationStatus: "REJECTED", isActive: false } });
    } else if (decision === "NEEDS_MORE_INFO") {
      await tx.mechanicProfile.update({ where: { userId: mechanicId }, data: { ...base, verificationStatus: "NEEDS_MORE_INFO", isActive: false } });
    } else {
      await tx.mechanicProfile.update({ where: { userId: mechanicId }, data: { ...base, verificationStatus: "SUSPENDED", isActive: false } });
    }
  });

  await logAudit({ actorId: actor.id, action: "mechanic.verification.decision", entityType: "MechanicProfile", entityId: mechanicId, metadata: { decision, pathApplied: finalPath, reason } });
  revalidatePath(`/admin/mechanics/${mechanicId}`);
  revalidatePath("/admin/mechanics");
  revalidatePath("/admin");
  return { success: `Decision recorded: ${decision.replaceAll("_", " ").toLowerCase()}.` };
}

// ---------------- Test questions + settings ----------------

export async function saveQuestion(idOrNew: string, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const prompt = String(formData.get("prompt") ?? "").trim();
  const options = String(formData.get("options") ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  const correctIndex = Number(formData.get("correctIndex"));
  const explanation = String(formData.get("explanation") ?? "").trim();
  const category = String(formData.get("category") ?? "General").trim() || "General";
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  const isActive = formData.get("isActive") === "on";

  if (prompt.length < 5) return { error: "Question text is too short." };
  if (options.length < 2 || options.length > 6) return { error: "Provide 2–6 options, one per line." };
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= options.length)
    return { error: "Pick a valid correct answer." };

  const data = { prompt, options, correctIndex, explanation: explanation || null, category, sortOrder, isActive };
  if (idOrNew === "new") {
    const q = await db.testQuestion.create({ data });
    await logAudit({ actorId: actor.id, action: "test.question.create", entityType: "TestQuestion", entityId: q.id });
  } else {
    await db.testQuestion.update({ where: { id: idOrNew }, data });
    await logAudit({ actorId: actor.id, action: "test.question.update", entityType: "TestQuestion", entityId: idOrNew });
  }
  revalidatePath("/admin/questions");
  return { success: "Question saved." };
}

export async function deactivateQuestion(questionId: string): Promise<FormState> {
  const actor = await admin();
  // Soft-deactivate so past attempt snapshots stay meaningful.
  await db.testQuestion.update({ where: { id: questionId }, data: { isActive: false } });
  await logAudit({ actorId: actor.id, action: "test.question.deactivate", entityType: "TestQuestion", entityId: questionId });
  revalidatePath("/admin/questions");
  return { success: "Question deactivated (past attempts keep their snapshot)." };
}

export async function saveTestSettings(_prev: FormState | undefined, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const pass = Number(formData.get("testPassPercent"));
  const max = Number(formData.get("testMaxAttempts"));
  if (!Number.isInteger(pass) || pass < 0 || pass > 100) return { error: "Pass mark must be 0–100." };
  if (!Number.isInteger(max) || max < 1 || max > 20) return { error: "Max attempts must be 1–20." };
  await db.platformSetting.upsert({
    where: { id: 1 },
    update: { testPassPercent: pass, testMaxAttempts: max, updatedById: actor.id },
    create: { id: 1, testPassPercent: pass, testMaxAttempts: max, updatedById: actor.id },
  });
  await logAudit({ actorId: actor.id, action: "settings.test.update", entityType: "PlatformSetting", entityId: "1", metadata: { testPassPercent: pass, testMaxAttempts: max } });
  revalidatePath("/admin/settings");
  revalidatePath("/mechanic/test");
  return { success: "Settings saved." };
}

// ---------------- Reference data ----------------

export async function createMake(_p: FormState | undefined, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) return { error: "Make name too short." };
  const slug = slugify(name);
  await db.carMake.upsert({ where: { slug }, update: { name }, create: { name, slug } });
  await logAudit({ actorId: actor.id, action: "reference.make.create", entityType: "CarMake", entityId: slug });
  revalidatePath("/admin/reference");
  return { success: `Make "${name}" saved.` };
}

export async function deleteMake(makeId: string): Promise<FormState> {
  const actor = await admin();
  await db.carMake.delete({ where: { id: makeId } });
  await logAudit({ actorId: actor.id, action: "reference.make.delete", entityType: "CarMake", entityId: makeId });
  revalidatePath("/admin/reference");
  return { success: "Make deleted (its models and expertise links go with it)." };
}

export async function createModel(_p: FormState | undefined, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const makeId = String(formData.get("makeId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  if (!makeId || name.length < 1) return { error: "Pick a make and enter a model name." };
  await db.carModel.upsert({
    where: { makeId_name: { makeId, name } },
    update: {},
    create: { makeId, name, slug: slugify(name) },
  });
  await logAudit({ actorId: actor.id, action: "reference.model.create", entityType: "CarModel", entityId: `${makeId}:${name}` });
  revalidatePath("/admin/reference");
  return { success: `Model "${name}" saved.` };
}

export async function deleteModel(modelId: string): Promise<FormState> {
  const actor = await admin();
  await db.carModel.delete({ where: { id: modelId } });
  await logAudit({ actorId: actor.id, action: "reference.model.delete", entityType: "CarModel", entityId: modelId });
  revalidatePath("/admin/reference");
  return { success: "Model deleted." };
}

export async function createCity(_p: FormState | undefined, formData: FormData): Promise<FormState> {
  const actor = await admin();
  const name = String(formData.get("name") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  if (name.length < 2) return { error: "City name too short." };
  await db.city.upsert({ where: { name }, update: { state: state || null }, create: { name, state: state || null } });
  await logAudit({ actorId: actor.id, action: "reference.city.create", entityType: "City", entityId: name });
  revalidatePath("/admin/reference");
  return { success: `City "${name}" saved.` };
}

export async function deleteCity(cityId: string): Promise<FormState> {
  const actor = await admin();
  await db.city.delete({ where: { id: cityId } });
  await logAudit({ actorId: actor.id, action: "reference.city.delete", entityType: "City", entityId: cityId });
  revalidatePath("/admin/reference");
  return { success: "City deleted." };
}

// --- Form-ready wrappers -------------------------------------------------
// Pages bind the entity id as the first argument and pass the result to
// <ActionForm> (prevState, formData) or a plain server <form>. Named exported
// actions are required — inline arrow actions cannot cross to client
// components (see DECISIONS in README).

export async function updateUserFor(userId: string, _prev: FormState | undefined, formData: FormData): Promise<FormState> {
  return updateUser(userId, formData);
}

export async function grantBypassFor(mechanicId: string, _prev: FormState | undefined, formData: FormData): Promise<FormState> {
  return grantBypass(mechanicId, formData);
}

export async function decideFor(mechanicId: string, _prev: FormState | undefined, formData: FormData): Promise<FormState> {
  return decideVerification(mechanicId, formData);
}

export async function revokeBypassFor(bypassId: string, formData: FormData): Promise<void> {
  await revokeBypass(bypassId, formData);
}

export async function saveQuestionFor(idOrNew: string, _prev: FormState | undefined, formData: FormData): Promise<FormState> {
  // The admin form uses a 1-based "correct option #" field; storage is 0-based.
  const fd = new FormData();
  for (const [k, v] of formData.entries()) fd.append(k, v);
  const oneBased = Number(fd.get("correctIndex"));
  fd.set("correctIndex", String(Number.isFinite(oneBased) ? oneBased - 1 : -1));
  return saveQuestion(idOrNew, fd);
}

export async function deactivateQuestionFor(questionId: string): Promise<void> {
  await deactivateQuestion(questionId);
}

export async function deleteMakeFor(makeId: string): Promise<void> {
  await deleteMake(makeId);
}

export async function deleteModelFor(modelId: string): Promise<void> {
  await deleteModel(modelId);
}

export async function deleteCityFor(cityId: string): Promise<void> {
  await deleteCity(cityId);
}
