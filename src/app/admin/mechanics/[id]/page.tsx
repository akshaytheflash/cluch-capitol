import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { loadGateState } from "@/lib/mechanic";
import { decideFor, grantBypassFor, revokeBypassFor } from "@/app/actions/admin";
import ActionForm from "@/components/action-form";
import { inputCls, labelCls } from "@/lib/ui";

export const instant = false;

const KIND_LABELS: Record<string, string> = {
  PHOTO: "Photo",
  DIPLOMA_MARKSHEET: "Diploma marksheet",
  MATRIC_CERT: "Matric certificate",
  INTER_CERT: "Inter certificate",
  EXPERIENCE_PROOF: "Experience proof",
  GOVT_ID: "Government ID",
  OTHER: "Other",
};

export default async function AdminMechanicDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole("ADMIN");
  const { id } = await params;

  const profile = await db.mechanicProfile.findUnique({
    where: { userId: id },
    include: {
      user: { select: { email: true, status: true, createdAt: true } },
      education: true,
      expertise: { include: { make: { select: { name: true } } } },
      mediaFiles: { where: { deletedAt: null }, orderBy: { createdAt: "desc" } },
      testAttempts: { orderBy: { submittedAt: "desc" } },
      gateBypasses: { include: { createdBy: { select: { email: true } } }, orderBy: { createdAt: "desc" } },
      reviews: { include: { admin: { select: { email: true } } }, orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
  if (!profile) notFound();

  const gateState = await loadGateState(id);
  const ev = gateState?.evaluation;

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin/mechanics" className="font-bold underline underline-offset-4 hover:text-alert-dark">← All mechanics</Link>
        <h1 className="mt-3 font-display text-5xl uppercase leading-none">{profile.fullName || profile.user.email}</h1>
        <p className="mt-2 text-lg text-ink/80">
          {profile.user.email} · account {profile.user.status.toLowerCase()} · joined {new Date(profile.user.createdAt).toLocaleDateString("en-IN")}
        </p>
      </div>

      <section className="border-[3px] border-ink bg-ink p-6 text-paper">
        <p className="font-display text-2xl uppercase text-taxi">Verification status</p>
        <p className="mt-1 text-2xl font-bold">{profile.verificationStatus.replaceAll("_", " ").toLowerCase()}</p>
        {profile.statusReason && <p className="mt-1 text-paper/85">Last reason: {profile.statusReason}</p>}
        {profile.verificationPath && <p className="text-paper/70">Path: {profile.verificationPath === "A_DIPLOMA_5Y" ? "A — diploma + 5y" : "B — 10y experience"}</p>}
        {profile.verifiedAt && <p className="text-paper/70">Verified {new Date(profile.verifiedAt).toLocaleString("en-IN")}</p>}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border-[3px] border-ink bg-white p-6">
          <h2 className="font-display text-2xl uppercase">Profile &amp; qualifications</h2>
          <dl className="mt-4 space-y-2">
            <div className="flex justify-between gap-4"><dt className="font-bold">Phone (unverified)</dt><dd>{profile.phone || "—"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">City / state</dt><dd>{[profile.city, profile.state].filter(Boolean).join(", ") || "—"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Workshop</dt><dd>{profile.workshopName ?? "—"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Experience</dt><dd>{profile.yearsExperience} years</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Declared education</dt><dd>{[profile.hasMatric && "Matric", profile.hasInter && "Inter", profile.hasDiploma && `Diploma${profile.diplomaField ? ` (${profile.diplomaField})` : ""}`].filter(Boolean).join(" + ") || "None declared"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Specializations</dt><dd className="text-right">{profile.specializations.join(", ") || "—"}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Known makes</dt><dd className="text-right">{profile.expertise.map((e) => e.make.name).join(", ") || "—"}</dd></div>
          </dl>
          {profile.experienceSummary && (
            <div className="mt-4 border-t-2 border-ink/15 pt-3">
              <p className="font-bold">Work history / experience summary</p>
              <p className="mt-1 whitespace-pre-wrap">{profile.experienceSummary}</p>
            </div>
          )}
          {profile.education.length > 0 && (
            <div className="mt-4 border-t-2 border-ink/15 pt-3">
              <p className="font-bold">Education rows</p>
              <ul className="mt-1 list-disc pl-5">
                {profile.education.map((e) => (
                  <li key={e.id}>{e.level.toLowerCase()} — {e.institution ?? "institution not recorded"}{e.year ? ` (${e.year})` : ""}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="border-[3px] border-ink bg-white p-6">
          <h2 className="font-display text-2xl uppercase">Gate eligibility (computed)</h2>
          {ev ? (
            <>
              <ul className="mt-4 space-y-2.5">
                {ev.gates.map((g) => (
                  <li key={g.gate} className="flex items-start gap-3">
                    <span aria-hidden className={g.satisfied ? "bg-alert-dark px-2 py-0.5 font-bold text-white" : "border-2 border-ink bg-paper px-2 py-0.5 font-bold"}>
                      {g.satisfied ? "✓" : "!"}
                    </span>
                    <span><strong>{g.label}</strong> — {g.detail}{g.bypassed && <em className="text-alert-dark"> (waived)</em>}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-bold">
                {ev.readyToVerify ? "Ready to verify ✓" : `Not ready — missing: ${ev.gates.filter((g) => !g.satisfied).map((g) => g.label).join(", ")}`}
              </p>
              <p className="text-ink/70">Path A rules met: {ev.pathARulesMet ? "yes" : "no"} · Path B rules met: {ev.pathBRulesMet ? "yes" : "no"}</p>
            </>
          ) : (
            <p className="mt-3">No profile data.</p>
          )}

          <h3 className="mt-6 font-display text-xl uppercase">Documents &amp; photo ({profile.mediaFiles.length})</h3>
          {profile.mediaFiles.length === 0 ? (
            <p className="mt-2">None uploaded.</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {profile.mediaFiles.map((m) => (
                <li key={m.id} className="flex flex-wrap gap-x-3">
                  <span className="font-bold">{KIND_LABELS[m.kind] ?? m.kind}:</span>
                  <a className="underline underline-offset-2 hover:text-alert-dark" href={`/api/media/${m.id}`} target="_blank" rel="noreferrer">{m.originalName}</a>
                  <span className="text-ink/60">{(m.sizeBytes / 1024).toFixed(0)} KB · {new Date(m.createdAt).toLocaleDateString("en-IN")}</span>
                </li>
              ))}
            </ul>
          )}

          <h3 className="mt-6 font-display text-xl uppercase">Test attempts ({profile.testAttempts.length}{gateState ? ` / ${gateState.settings.testMaxAttempts}` : ""}, pass {gateState?.settings.testPassPercent}%)</h3>
          {profile.testAttempts.length === 0 ? (
            <p className="mt-2">No attempts yet.</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {profile.testAttempts.map((a) => (
                <li key={a.id} className="flex flex-wrap gap-x-3">
                  <span>{new Date(a.submittedAt).toLocaleString("en-IN")}</span>
                  <strong className="tabular-nums">{a.correctCount}/{a.total} · {a.scorePercent}%</strong>
                  <span className={a.passed ? "font-bold text-alert-dark" : ""}>{a.passed ? "Passed ✓" : "Not passed"}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="border-[3px] border-alert-dark bg-white p-6">
        <h2 className="font-display text-2xl uppercase text-alert-dark">Admin bypasses</h2>
        <p className="mt-2 max-w-[70ch] text-ink/80">
          Waive a single gate for this mechanic — e.g. test, documents, or overall eligibility. A reason is
          compulsory, stored permanently, and shown in the audit log. Granting a new bypass for a gate revokes the previous one.
        </p>
        {profile.gateBypasses.length > 0 && (
          <ul className="mt-4 space-y-2">
            {profile.gateBypasses.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-2 border-ink/20 bg-paper px-3 py-2">
                <strong>{b.gate}</strong>
                <span className="max-w-[50ch]">{b.reason}</span>
                <span className="text-ink/60">by {b.createdBy.email} · {new Date(b.createdAt).toLocaleDateString("en-IN")}</span>
                {b.revokedAt ? (
                  <span className="font-bold text-ink/50">Revoked {new Date(b.revokedAt).toLocaleDateString("en-IN")}</span>
                ) : (
                  <form action={revokeBypassFor.bind(null, b.id)}>
                    <input type="hidden" name="mechanicId" value={profile.userId} />
                    <button type="submit" className="border-2 border-alert-dark px-3 py-1 font-bold text-alert-dark hover:bg-alert hover:text-white">Revoke</button>
                  </form>
                )}
              </li>
            ))}
          </ul>
        )}
        <ActionForm
          action={grantBypassFor.bind(null, profile.userId)}
          submitLabel="Grant bypass"
          className="mt-4 grid gap-4 sm:grid-cols-[200px_1fr_auto] sm:items-end"
        >
          <div>
            <label htmlFor="gate" className={labelCls}>Gate to waive</label>
            <select id="gate" name="gate" required defaultValue="TEST" className={inputCls}>
              <option value="TEST">Proficiency test</option>
              <option value="DOCUMENTS">Documents</option>
              <option value="ELIGIBILITY">Eligibility (Path A/B)</option>
              <option value="PHOTO">Photo</option>
            </select>
          </div>
          <div>
            <label htmlFor="reason" className={labelCls}>Reason (required, audit-logged)</label>
            <input id="reason" name="reason" required minLength={5} placeholder="e.g. Verified 12y at XYZ workshop in person; test skipped." className={inputCls} />
          </div>
        </ActionForm>
      </section>

      <section className="border-[3px] border-ink bg-white p-6">
        <h2 className="font-display text-2xl uppercase">Verification decision</h2>
        <p className="mt-2 text-ink/80">
          Approve is blocked until every gate is satisfied (by evidence or bypass above). Reject / needs-more-info /
          suspend require a reason the mechanic can see.
        </p>
        <ActionForm action={decideFor.bind(null, profile.userId)} submitLabel="Record decision" className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="decision" className={labelCls}>Decision</label>
            <select id="decision" name="decision" required defaultValue="APPROVED" className={inputCls}>
              <option value="APPROVED">Approve (verify)</option>
              <option value="REJECTED">Reject</option>
              <option value="NEEDS_MORE_INFO">Needs more info</option>
              <option value="SUSPENDED">Suspend</option>
              <option value="REINSTATED">Reinstate (re-verify)</option>
            </select>
          </div>
          <div>
            <label htmlFor="path" className={labelCls}>Path to apply</label>
            <select id="path" name="path" defaultValue="" className={inputCls}>
              <option value="">Auto (computed eligibility)</option>
              <option value="A_DIPLOMA_5Y">Path A — diploma + 5y</option>
              <option value="B_EXPERIENCE_10Y">Path B — 10y experience</option>
            </select>
          </div>
          <div>
            <label htmlFor="d-reason" className={labelCls}>Reason (for reject / needs-info / suspend)</label>
            <input id="d-reason" name="reason" className={inputCls} placeholder="Seen by the mechanic for non-approve decisions" />
          </div>
        </ActionForm>

        {profile.reviews.length > 0 && (
          <>
            <h3 className="mt-6 font-display text-xl uppercase">Decision history</h3>
            <ul className="mt-2 space-y-1.5">
              {profile.reviews.map((r) => (
                <li key={r.id} className="flex flex-wrap gap-x-3">
                  <span>{new Date(r.createdAt).toLocaleString("en-IN")}</span>
                  <strong>{r.decision.replaceAll("_", " ").toLowerCase()}</strong>
                  {r.pathApplied && <span>via {r.pathApplied === "A_DIPLOMA_5Y" ? "Path A" : "Path B"}</span>}
                  <span className="text-ink/70">by {r.admin.email}</span>
                  {r.reason && <span>— {r.reason}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
