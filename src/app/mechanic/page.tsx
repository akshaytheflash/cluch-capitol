import Link from "next/link";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { loadGateState } from "@/lib/mechanic";

export const instant = false;

const STATUS_COPY: Record<string, string> = {
  NOT_SUBMITTED: "Not submitted yet",
  PENDING: "Submitted — waiting for admin review",
  UNDER_REVIEW: "Under review",
  NEEDS_MORE_INFO: "Admin needs more information",
  VERIFIED: "Verified",
  REJECTED: "Rejected — see the reason below",
  SUSPENDED: "Suspended",
};

export default async function MechanicOverviewPage() {
  const user = await requireRole("MECHANIC");
  const [profile, gateState] = await Promise.all([
    db.mechanicProfile.findUnique({ where: { userId: user.id } }),
    loadGateState(user.id),
  ]);

  const status = profile?.verificationStatus ?? "NOT_SUBMITTED";

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Mechanic dashboard</h1>
      <p className="mt-3 max-w-[62ch] text-lg text-ink/85">
        Your profile is invisible to customers until verification passes. Work through the three steps —
        profile &amp; documents, proficiency test, then submit.
      </p>

      <div className="mt-8 border-[3px] border-ink bg-ink p-6 text-paper">
        <p className="font-display text-2xl uppercase text-taxi">Verification status</p>
        <p className="mt-2 text-2xl font-bold">{STATUS_COPY[status]}</p>
        {profile?.statusReason && (
          <p className="mt-2 max-w-[65ch] text-paper/85">Admin note: {profile.statusReason}</p>
        )}
        {status === "VERIFIED" && (
          <p className="mt-2 text-paper/85">
            Verified {profile?.verifiedAt ? new Date(profile.verifiedAt).toLocaleDateString("en-IN") : ""} — your
            profile goes live with customer matching in the next increment.
          </p>
        )}
      </div>

      {gateState && (
        <section aria-label="Verification checklist" className="mt-6 border-[3px] border-ink bg-white p-6">
          <h2 className="font-display text-2xl uppercase">Checklist</h2>
          <ul className="mt-4 space-y-2.5">
            {gateState.evaluation.gates.map((g) => (
              <li key={g.gate} className="flex items-start gap-3 text-lg">
                <span aria-hidden className={g.satisfied ? "bg-alert-dark px-2 py-0.5 font-bold text-white" : "border-2 border-ink bg-paper px-2 py-0.5 font-bold text-ink"}>
                  {g.satisfied ? "✓" : "!"}
                </span>
                <span>
                  <strong>{g.label}:</strong> {g.detail}
                  {g.bypassed && <em className="text-alert-dark"> (waived by admin)</em>}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-base text-ink/70">
            Test: {gateState.testPassed ? "passed" : `${gateState.attemptsLeft} attempt(s) left (pass mark ${gateState.settings.testPassPercent}%)`}
          </p>
        </section>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link href="/mechanic/onboarding" className="notched block bg-taxi p-5 font-display text-xl uppercase hover:bg-alert hover:text-white">1 · Profile &amp; documents</Link>
        <Link href="/mechanic/test" className="notched block bg-taxi p-5 font-display text-xl uppercase hover:bg-alert hover:text-white">2 · Proficiency test</Link>
        <Link href="/mechanic/verification" className="notched block bg-taxi p-5 font-display text-xl uppercase hover:bg-alert hover:text-white">3 · Submit for verification</Link>
      </div>
    </div>
  );
}
