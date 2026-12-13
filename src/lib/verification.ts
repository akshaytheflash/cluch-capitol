// Pure verification/test logic — no DB, no Next imports, unit-tested directly.
// The system *computes* gate state; an admin's GateBypass rows can waive
// individual gates (TEST / DOCUMENTS / ELIGIBILITY / PHOTO) with a reason.

export type GateName = "PHOTO" | "TEST" | "DOCUMENTS" | "ELIGIBILITY";

export type VerificationPath = "A_DIPLOMA_5Y" | "B_EXPERIENCE_10Y";

export interface GateInput {
  hasPhoto: boolean;
  hasPhone: boolean;
  yearsExperience: number;
  hasMatric: boolean;
  hasInter: boolean;
  hasDiploma: boolean;
  /** Media kinds present for this mechanic, e.g. "DIPLOMA_MARKSHEET". */
  documentKinds: string[];
  testPassed: boolean;
  bypassedGates: GateName[];
}

export interface GateResult {
  gate: GateName;
  label: string;
  satisfied: boolean;
  bypassed: boolean;
  detail: string;
}

export interface Evaluation {
  gates: GateResult[];
  /** Best applicable path, or null when neither path's rules are met. */
  eligiblePath: VerificationPath | null;
  pathARulesMet: boolean;
  pathBRulesMet: boolean;
  /** All gates satisfied (by evidence or bypass). Photo/phone are never bypassable in effect:
      PHOTO bypass exists for admin discretion, phone is collected at onboarding save-time. */
  readyToVerify: boolean;
  missingGates: GateName[];
}

export function evaluateMechanic(input: GateInput): Evaluation {
  const bypassed = new Set(input.bypassedGates);

  const has = (k: string) => input.documentKinds.includes(k);

  // Path A: Matric + Inter + Diploma + >=5y, with a document per level.
  // Selecting "has diploma" makes the diploma marksheet mandatory (conditional doc rule).
  const pathA =
    input.hasMatric &&
    input.hasInter &&
    input.hasDiploma &&
    input.yearsExperience >= 5 &&
    has("MATRIC_CERT") &&
    has("INTER_CERT") &&
    has("DIPLOMA_MARKSHEET");

  // Path B: >=10y experience without the diploma route, proven by experience docs.
  const pathB = input.yearsExperience >= 10 && has("EXPERIENCE_PROOF");

  const eligiblePath: VerificationPath | null = pathA
    ? "A_DIPLOMA_5Y"
    : pathB
      ? "B_EXPERIENCE_10Y"
      : null;

  const gate = (
    name: GateName,
    label: string,
    ok: boolean,
    detail: string,
  ): GateResult => ({
    gate: name,
    label,
    satisfied: ok || bypassed.has(name),
    bypassed: !ok && bypassed.has(name),
    detail,
  });

  const gates: GateResult[] = [
    gate(
      "PHOTO",
      "Photo",
      input.hasPhoto,
      input.hasPhoto ? "Profile photo uploaded." : "Upload a clear photo of yourself.",
    ),
    gate(
      "TEST",
      "Proficiency test",
      input.testPassed,
      input.testPassed
        ? "Test passed."
        : "Pass the proficiency test (see attempts left on the test page).",
    ),
    gate(
      "DOCUMENTS",
      "Qualification documents",
      eligiblePath !== null,
      eligiblePath === "A_DIPLOMA_5Y"
        ? "Matric, Inter and diploma marksheet on file."
        : eligiblePath === "B_EXPERIENCE_10Y"
          ? "Experience proof on file."
          : "Upload the documents for your path: Path A needs Matric + Inter certificates and the diploma marksheet; Path B needs experience proof.",
    ),
    gate(
      "ELIGIBILITY",
      "Eligibility (Path A or B)",
      eligiblePath !== null,
      eligiblePath
        ? `Eligible via ${eligiblePath === "A_DIPLOMA_5Y" ? "Path A (diploma + 5y)" : "Path B (10y experience)"}.`
        : "Path A: Matric + Inter + Diploma + 5y. Path B: 10y experience. Neither is met yet.",
    ),
  ];

  const missingGates = gates.filter((g) => !g.satisfied).map((g) => g.gate);

  return {
    gates,
    eligiblePath,
    pathARulesMet: pathA,
    pathBRulesMet: pathB,
    readyToVerify: missingGates.length === 0 && input.hasPhone,
    missingGates,
  };
}

/** Score a submitted test. answers[i] is the selected option index per question. */
export function scoreAnswers(
  questions: Array<{ id: string; correctIndex: number }>,
  answers: Record<string, number>,
  passPercent: number,
): { correctCount: number; total: number; scorePercent: number; passed: boolean; snapshot: Array<{ questionId: string; selectedIndex: number | null; correctIndex: number }> } {
  let correctCount = 0;
  const snapshot = questions.map((q) => {
    const selected = answers[q.id];
    const selectedIndex = typeof selected === "number" ? selected : null;
    if (selectedIndex === q.correctIndex) correctCount += 1;
    return { questionId: q.id, selectedIndex, correctIndex: q.correctIndex };
  });
  const total = questions.length;
  const scorePercent = total === 0 ? 0 : Math.round((correctCount / total) * 100);
  return {
    correctCount,
    total,
    scorePercent,
    passed: total > 0 && scorePercent >= passPercent,
    snapshot,
  };
}
