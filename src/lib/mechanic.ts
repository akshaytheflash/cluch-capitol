import "server-only";
import { cache } from "react";
import { db } from "@/lib/db";
import { evaluateMechanic, type Evaluation, type GateName } from "@/lib/verification";

export interface PlatformSettings {
  testPassPercent: number;
  testMaxAttempts: number;
}

export const getSettings = cache(async (): Promise<PlatformSettings> => {
  const row = await db.platformSetting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });
  return { testPassPercent: row.testPassPercent, testMaxAttempts: row.testMaxAttempts };
});

export interface MechanicGateState {
  userId: string;
  evaluation: Evaluation;
  attemptsUsed: number;
  attemptsLeft: number;
  testPassed: boolean;
  settings: PlatformSettings;
  bypassedGates: GateName[];
}

/** Load a mechanic's live gate state from profile + media index + attempts + bypasses. */
export async function loadGateState(userId: string): Promise<MechanicGateState | null> {
  const profile = await db.mechanicProfile.findUnique({
    where: { userId },
    include: {
      mediaFiles: {
        where: { deletedAt: null },
        select: { kind: true },
      },
      testAttempts: { select: { passed: true } },
      gateBypasses: { where: { revokedAt: null }, select: { gate: true } },
    },
  });
  if (!profile) return null;

  const settings = await getSettings();
  const testPassed = profile.testAttempts.some((a) => a.passed);
  const bypassedGates = profile.gateBypasses.map((b) => b.gate as GateName);

  const evaluation = evaluateMechanic({
    hasPhoto: Boolean(profile.photoMediaId),
    hasPhone: Boolean(profile.phone?.trim()),
    yearsExperience: profile.yearsExperience,
    hasMatric: profile.hasMatric,
    hasInter: profile.hasInter,
    hasDiploma: profile.hasDiploma,
    documentKinds: profile.mediaFiles.map((m) => m.kind),
    testPassed,
    bypassedGates,
  });

  const attemptsUsed = profile.testAttempts.length;
  return {
    userId,
    evaluation,
    attemptsUsed,
    attemptsLeft: Math.max(0, settings.testMaxAttempts - attemptsUsed),
    testPassed,
    settings,
    bypassedGates,
  };
}

/** Create the role profile shell for a freshly created user (signup/admin-create). */
export async function ensureProfileShell(user: {
  id: string;
  role: "CUSTOMER" | "MECHANIC" | "ADMIN";
  email: string;
}): Promise<void> {
  if (user.role === "MECHANIC") {
    await db.mechanicProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, fullName: "", phone: "" },
    });
  } else if (user.role === "CUSTOMER") {
    await db.customerProfile.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, fullName: "" },
    });
  }
}
