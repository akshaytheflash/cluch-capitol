import Link from "next/link";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { loadGateState } from "@/lib/mechanic";
import { submitForVerification } from "@/app/actions/mechanic";

export const instant = false;

const KIND_LABELS: Record<string, string> = {
  PHOTO: "Photo",
  DIPLOMA_MARKSHEET: "Diploma marksheet",
  MATRIC_CERT: "Matric certificate",
  INTER_CERT: "Inter certificate",
  EXPERIENCE_PROOF: "Experience proof",
  GOVT_ID: "Government ID",
  OTHER: "Other document",
};

export default async function VerificationPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const user = await requireRole("MECHANIC");
  const [profile, gateState, media] = await Promise.all([
    db.mechanicProfile.findUnique({ where: { userId: user.id } }),
    loadGateState(user.id),
    db.mediaFile.findMany({
      where: { mechanicId: user.id, deletedAt: null },
      orderBy: { createdAt: "desc" },
      select: { id: true, kind: true, originalName: true, createdAt: true },
    }),
  ]);

  const status = profile?.verificationStatus ?? "NOT_SUBMITTED";

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Verification</h1>

      {error && (
        <p role="alert" className="mt-5 border-2 border-alert bg-white px-4 py-3 font-bold text-alert-dark">{error}</p>
      )}

      <div className="mt-6 border-[3px] border-ink bg-ink p-6 text-paper">
        <p className="font-display text-2xl uppercase text-taxi">Current status</p>
        <p className="mt-2 text-2xl font-bold">
          {status.replaceAll("_", " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}
          {profile?.verificationPath && status === "VERIFIED"
            ? ` — via ${profile.verificationPath === "A_DIPLOMA_5Y" ? "Path A (diploma + 5y)" : "Path B (10y experience)"}`
            : ""}
        </p>
        {profile?.statusReason && <p className="mt-2 max-w-[65ch] text-paper/85">Admin note: {profile.statusReason}</p>}
        {profile?.submittedAt && status !== "VERIFIED" && (
          <p className="mt-1 text-paper/70 text-sm">Submitted {new Date(profile.submittedAt).toLocaleString("en-IN")}</p>
        )}
      </div>

      {gateState && (
        <section aria-label="Requirements checklist" className="mt-6 border-[3px] border-ink bg-white p-6">
          <h2 className="font-display text-2xl uppercase">Requirements</h2>
          <ul className="mt-4 space-y-3">
            {gateState.evaluation.gates.map((g) => (
              <li key={g.gate} className="flex items-start gap-3 text-lg">
                <span aria-hidden className={g.satisfied ? "bg-alert-dark px-2 py-0.5 font-bold text-white" : "border-2 border-ink bg-paper px-2 py-0.5 font-bold"}>
                  {g.satisfied ? "✓" : "!"}
                </span>
                <span>
                  <strong>{g.label}</strong> — {g.detail}
                  {g.bypassed && <em className="text-alert-dark"> Waived by an admin.</em>}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-ink/70">
            Phone on file: {profile?.phone ? profile.phone : "missing"}. Experience declared: {profile?.yearsExperience ?? 0} year(s).
            {" "}Eligible path: {gateState.evaluation.eligiblePath ? (gateState.evaluation.eligiblePath === "A_DIPLOMA_5Y" ? "A (diploma + 5y)" : "B (10y)") : "none yet"}.
          </p>
        </section>
      )}

      <section aria-label="Your uploaded documents" className="mt-6 border-[3px] border-ink bg-white p-6">
        <h2 className="font-display text-2xl uppercase">Your documents</h2>
        {media.length === 0 ? (
          <p className="mt-3 text-lg">Nothing uploaded yet. <Link className="font-bold underline underline-offset-4 hover:text-alert-dark" href="/mechanic/onboarding">Add your photo and documents</Link>.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {media.map((m) => (
              <li key={m.id} className="flex flex-wrap gap-x-3">
                <span className="font-bold">{KIND_LABELS[m.kind] ?? m.kind}:</span>
                <a className="underline underline-offset-2 hover:text-alert-dark" href={`/api/media/${m.id}`} target="_blank" rel="noreferrer">{m.originalName}</a>
                <span className="text-ink/60">{new Date(m.createdAt).toLocaleDateString("en-IN")}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {status === "VERIFIED" ? (
        <p className="mt-6 border-[3px] border-ink bg-taxi p-5 text-xl font-bold">You’re verified ✓. Matching and bookings arrive in the next increment.</p>
      ) : status === "PENDING" || status === "UNDER_REVIEW" ? (
        <p className="mt-6 border-[3px] border-ink bg-white p-5 text-lg">
          Submitted and waiting for an admin. You’ll be able to resubmit after a rejection or a request for more information.
        </p>
      ) : (
        <form action={submitForVerification} className="mt-6">
          <button
            type="submit"
            className="notched bg-alert px-7 py-3.5 font-display text-xl uppercase text-white hover:bg-alert-dark disabled:opacity-50"
          >
            Submit for verification
          </button>
          <p className="mt-2 text-sm text-ink/60">
            Submitting again is allowed after fixes. An admin makes the final decision on your documents.
          </p>
        </form>
      )}
    </div>
  );
}
