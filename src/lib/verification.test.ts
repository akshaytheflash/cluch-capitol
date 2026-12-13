import { describe, expect, it } from "vitest";
import { evaluateMechanic, scoreAnswers, type GateInput } from "./verification";

const base: GateInput = {
  hasPhoto: true,
  hasPhone: true,
  yearsExperience: 6,
  hasMatric: true,
  hasInter: true,
  hasDiploma: true,
  documentKinds: ["MATRIC_CERT", "INTER_CERT", "DIPLOMA_MARKSHEET"],
  testPassed: true,
  bypassedGates: [],
};

describe("evaluateMechanic", () => {
  it("Path A: diploma path with all docs + 5y+ is ready", () => {
    const r = evaluateMechanic(base);
    expect(r.eligiblePath).toBe("A_DIPLOMA_5Y");
    expect(r.readyToVerify).toBe(true);
  });

  it("diploma selected without marksheet fails DOCUMENTS/ELIGIBILITY gates", () => {
    const r = evaluateMechanic({ ...base, documentKinds: ["MATRIC_CERT", "INTER_CERT"] });
    expect(r.eligiblePath).toBeNull();
    expect(r.readyToVerify).toBe(false);
    expect(r.missingGates).toContain("DOCUMENTS");
    expect(r.missingGates).toContain("ELIGIBILITY");
  });

  it("Path B: 10y + experience proof without diploma is eligible", () => {
    const r = evaluateMechanic({
      ...base,
      yearsExperience: 10,
      hasDiploma: false,
      documentKinds: ["EXPERIENCE_PROOF"],
    });
    expect(r.eligiblePath).toBe("B_EXPERIENCE_10Y");
    expect(r.readyToVerify).toBe(true);
  });

  it("Path B fails below 10 years or without experience proof", () => {
    expect(
      evaluateMechanic({ ...base, yearsExperience: 9, hasDiploma: false, documentKinds: ["EXPERIENCE_PROOF"] }).eligiblePath,
    ).toBeNull();
    expect(
      evaluateMechanic({ ...base, yearsExperience: 12, hasDiploma: false, documentKinds: [] }).eligiblePath,
    ).toBeNull();
  });

  it("failing the test blocks readiness unless TEST is bypassed", () => {
    const failed = evaluateMechanic({ ...base, testPassed: false });
    expect(failed.readyToVerify).toBe(false);
    expect(failed.missingGates).toEqual(["TEST"]);

    const bypassed = evaluateMechanic({ ...base, testPassed: false, bypassedGates: ["TEST"] });
    expect(bypassed.readyToVerify).toBe(true);
    expect(bypassed.gates.find((g) => g.gate === "TEST")?.bypassed).toBe(true);
  });

  it("DOCUMENTS + ELIGIBILITY bypasses can waive the evidence path entirely", () => {
    const r = evaluateMechanic({
      ...base,
      hasDiploma: false,
      yearsExperience: 2,
      documentKinds: [],
      bypassedGates: ["DOCUMENTS", "ELIGIBILITY"],
    });
    expect(r.readyToVerify).toBe(true);
    expect(r.eligiblePath).toBeNull(); // computed eligibility stays honest; admin applied the bypass
  });

  it("missing photo blocks readiness", () => {
    const r = evaluateMechanic({ ...base, hasPhoto: false });
    expect(r.missingGates).toContain("PHOTO");
    expect(r.readyToVerify).toBe(false);
  });
});

describe("scoreAnswers", () => {
  const qs = [
    { id: "a", correctIndex: 0 },
    { id: "b", correctIndex: 2 },
    { id: "c", correctIndex: 1 },
    { id: "d", correctIndex: 3 },
  ];

  it("scores and snapshots unanswered questions as wrong", () => {
    const r = scoreAnswers(qs, { a: 0, b: 1 }, 70);
    expect(r.correctCount).toBe(1);
    expect(r.total).toBe(4);
    expect(r.scorePercent).toBe(25);
    expect(r.passed).toBe(false);
    expect(r.snapshot[2]).toEqual({ questionId: "c", selectedIndex: null, correctIndex: 1 });
  });

  it("passes at exactly the pass mark", () => {
    const r = scoreAnswers(qs.slice(0, 3), { a: 0, b: 0, c: 1 }, 33);
    expect(r.scorePercent).toBe(67);
    expect(r.passed).toBe(true);
    const r2 = scoreAnswers(qs, { a: 0, b: 2, c: 1, d: 0 }, 75);
    expect(r2.passed).toBe(true); // exactly 75%
  });

  it("empty question set never passes", () => {
    expect(scoreAnswers([], {}, 0).passed).toBe(false);
  });
});
