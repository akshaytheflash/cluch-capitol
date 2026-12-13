"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { loadGateState } from "@/lib/mechanic";
import { allowedMimesFor, MAX_FILE_BYTES, saveUpload } from "@/lib/media";
import { scoreAnswers } from "@/lib/verification";
import { logAudit } from "@/lib/audit";
import type { FormState } from "@/lib/ui";
import type { EducationLevel, MediaKind } from "@prisma/client";

const onboardingSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100),
  phone: z.string().trim().min(7, "Phone number is compulsory.").max(20),
  city: z.string().trim().max(80).optional(),
  state: z.string().trim().max(80).optional(),
  workshopName: z.string().trim().max(120).optional(),
  yearsExperience: z.coerce.number().int().min(0).max(60),
  experienceSummary: z.string().trim().max(3000).optional(),
  hasMatric: z.boolean(),
  hasInter: z.boolean(),
  hasDiploma: z.boolean(),
  diplomaField: z.string().trim().max(80).optional(),
  matricInstitution: z.string().trim().max(160).optional(),
  matricYear: z.string().trim().max(4).optional(),
  interInstitution: z.string().trim().max(160).optional(),
  interYear: z.string().trim().max(4).optional(),
  diplomaInstitution: z.string().trim().max(160).optional(),
  diplomaYear: z.string().trim().max(4).optional(),
  specializations: z.string().trim().max(300).optional(),
});

const FILE_FIELDS: Array<{ field: string; kind: MediaKind }> = [
  { field: "photo", kind: "PHOTO" },
  { field: "matricCert", kind: "MATRIC_CERT" },
  { field: "interCert", kind: "INTER_CERT" },
  { field: "diplomaMarksheet", kind: "DIPLOMA_MARKSHEET" },
  { field: "experienceProof", kind: "EXPERIENCE_PROOF" },
];

function yearOrNull(s?: string): number | null {
  if (!s) return null;
  const n = Number.parseInt(s, 10);
  return Number.isFinite(n) && n >= 1900 && n <= 2100 ? n : null;
}

export async function saveOnboarding(
  _prev: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const user = await requireRole("MECHANIC");

  const parsed = onboardingSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    city: formData.get("city") || undefined,
    state: formData.get("state") || undefined,
    workshopName: formData.get("workshopName") || undefined,
    yearsExperience: formData.get("yearsExperience"),
    experienceSummary: formData.get("experienceSummary") || undefined,
    hasMatric: formData.get("hasMatric") === "on",
    hasInter: formData.get("hasInter") === "on",
    hasDiploma: formData.get("hasDiploma") === "on",
    diplomaField: formData.get("diplomaField") || undefined,
    matricInstitution: formData.get("matricInstitution") || undefined,
    matricYear: formData.get("matricYear") || undefined,
    interInstitution: formData.get("interInstitution") || undefined,
    interYear: formData.get("interYear") || undefined,
    diplomaInstitution: formData.get("diplomaInstitution") || undefined,
    diplomaYear: formData.get("diplomaYear") || undefined,
    specializations: formData.get("specializations") || undefined,
  });
  if (!parsed.success)
    return { errors: parsed.error.flatten().fieldErrors as Record<string, string[]> };
  const d = parsed.data;

  // Validate every file before writing any of them.
  const files: Array<{ kind: MediaKind; file: File }> = [];
  for (const { field, kind } of FILE_FIELDS) {
    const f = formData.get(field);
    if (f instanceof File && f.size > 0) {
      if (f.size > MAX_FILE_BYTES) return { error: `"${f.name}" is larger than 5 MB.` };
      if (!allowedMimesFor(kind).has(f.type))
        return { error: `"${f.name}" has an unsupported file type.` };
      files.push({ kind, file: f });
    }
  }

  const makeIds = formData
    .getAll("makeIds")
    .map(String)
    .filter((v) => /^[a-z0-9]+$/i.test(v));

  await db.$transaction(async (tx) => {
    await tx.mechanicProfile.upsert({
      where: { userId: user.id },
      update: {
        fullName: d.fullName,
        phone: d.phone,
        city: d.city || null,
        state: d.state || null,
        workshopName: d.workshopName || null,
        yearsExperience: d.yearsExperience,
        experienceSummary: d.experienceSummary || null,
        hasMatric: d.hasMatric,
        hasInter: d.hasInter,
        hasDiploma: d.hasDiploma,
        diplomaField: d.hasDiploma ? d.diplomaField || null : null,
        specializations: (d.specializations ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 20),
      },
      create: {
        userId: user.id,
        fullName: d.fullName,
        phone: d.phone,
        city: d.city || null,
        state: d.state || null,
        workshopName: d.workshopName || null,
        yearsExperience: d.yearsExperience,
        experienceSummary: d.experienceSummary || null,
        hasMatric: d.hasMatric,
        hasInter: d.hasInter,
        hasDiploma: d.hasDiploma,
        diplomaField: d.hasDiploma ? d.diplomaField || null : null,
        specializations: (d.specializations ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 20),
      },
    });

    // Education rows are replaced wholesale from the declared checkboxes.
    await tx.education.deleteMany({ where: { mechanicId: user.id } });
    const edu: Array<{ level: EducationLevel; institution?: string; year?: number }> = [];
    if (d.hasMatric) edu.push({ level: "MATRIC", institution: d.matricInstitution, year: yearOrNull(d.matricYear) ?? undefined });
    if (d.hasInter) edu.push({ level: "INTER", institution: d.interInstitution, year: yearOrNull(d.interYear) ?? undefined });
    if (d.hasDiploma) edu.push({ level: "DIPLOMA", institution: d.diplomaInstitution, year: yearOrNull(d.diplomaYear) ?? undefined });
    if (edu.length)
      await tx.education.createMany({
        data: edu.map((e) => ({ mechanicId: user.id, level: e.level, institution: e.institution || null, year: e.year ?? null })),
      });

    // Expertise: replace make list (all-models coverage; model granularity is increment 2).
    await tx.mechanicExpertise.deleteMany({ where: { mechanicId: user.id } });
    const uniqueMakes = [...new Set(makeIds)];
    if (uniqueMakes.length)
      await tx.mechanicExpertise.createMany({
        data: uniqueMakes.map((makeId) => ({ mechanicId: user.id, makeId, coversAllModels: true })),
        skipDuplicates: true,
      });
  });

  for (const { kind, file } of files) {
    const saved = await saveUpload({ file, kind, ownerUserId: user.id, mechanicId: user.id });
    if (kind === "PHOTO")
      await db.mechanicProfile.update({ where: { userId: user.id }, data: { photoMediaId: saved.id } });
  }

  await logAudit({ actorId: user.id, action: "mechanic.onboarding.save", entityType: "MechanicProfile", entityId: user.id });
  revalidatePath("/mechanic/onboarding");
  revalidatePath("/mechanic/verification");
  return { success: "Saved. Check the verification page for what is still missing." };
}

export async function submitForVerification(_formData?: FormData): Promise<void> {
  void _formData; // form action signature; this action reads state from the DB
  const user = await requireRole("MECHANIC");
  const state = await loadGateState(user.id);
  if (!state) redirect(`/mechanic/verification?error=${encodeURIComponent("Mechanic profile not found.")}`);
  if (!state.evaluation.readyToVerify) {
    const missing = state.evaluation.gates
      .filter((g) => !g.satisfied)
      .map((g) => g.label)
      .join(", ");
    redirect(`/mechanic/verification?error=${encodeURIComponent(`Cannot submit yet — still missing: ${missing}.`)}`);
  }
  await db.mechanicProfile.update({
    where: { userId: user.id },
    data: {
      verificationStatus: "PENDING",
      verificationPath: state.evaluation.eligiblePath ?? undefined,
      submittedAt: new Date(),
      statusReason: null,
    },
  });
  await logAudit({ actorId: user.id, action: "mechanic.verification.submit", entityType: "MechanicProfile", entityId: user.id });
  revalidatePath("/mechanic/verification");
  redirect("/mechanic/verification");
}

export async function submitTest(
  _prev: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const user = await requireRole("MECHANIC");
  const state = await loadGateState(user.id);
  if (!state) return { error: "Mechanic profile not found." };
  if (state.testPassed) return { error: "You have already passed the test." };
  if (state.attemptsLeft <= 0)
    return { error: "No attempts left. An admin can grant a TEST bypass or raise the attempt limit." };

  const questions = await db.testQuestion.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, correctIndex: true },
  });
  if (questions.length === 0) return { error: "The proficiency test is not configured yet." };

  const answers: Record<string, number> = {};
  for (const q of questions) {
    const v = formData.get(`q_${q.id}`);
    if (v !== null) {
      const n = Number(v);
      if (Number.isInteger(n)) answers[q.id] = n;
    }
  }

  const result = scoreAnswers(questions, answers, state.settings.testPassPercent);
  await db.testAttempt.create({
    data: {
      mechanicId: user.id,
      userId: user.id,
      scorePercent: result.scorePercent,
      correctCount: result.correctCount,
      total: result.total,
      passed: result.passed,
      answers: result.snapshot,
    },
  });
  await logAudit({
    actorId: user.id,
    action: "mechanic.test.submit",
    entityType: "TestAttempt",
    entityId: user.id,
    metadata: { scorePercent: result.scorePercent, passed: result.passed },
  });
  revalidatePath("/mechanic/test");
  revalidatePath("/mechanic/verification");
  return {
    success: result.passed
      ? `Passed — ${result.correctCount}/${result.total} (${result.scorePercent}%). You can now submit for verification once documents are complete.`
      : `Not passed — ${result.correctCount}/${result.total} (${result.scorePercent}%, pass mark ${state.settings.testPassPercent}%). Attempts left: ${state.attemptsLeft - 1}.`,
  };
}
