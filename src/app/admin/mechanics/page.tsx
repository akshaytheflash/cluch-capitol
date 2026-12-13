import Link from "next/link";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { thCls, tdCls } from "@/lib/ui";
import type { VerificationStatus } from "@prisma/client";

export const instant = false;

const FILTERS: Array<{ label: string; value: VerificationStatus | "ALL" }> = [
  { label: "All", value: "ALL" },
  { label: "Pending", value: "PENDING" },
  { label: "Needs info", value: "NEEDS_MORE_INFO" },
  { label: "Verified", value: "VERIFIED" },
  { label: "Rejected", value: "REJECTED" },
  { label: "Suspended", value: "SUSPENDED" },
  { label: "Not submitted", value: "NOT_SUBMITTED" },
];

export default async function AdminMechanicsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireRole("ADMIN");
  const { status } = await searchParams;
  const valid = FILTERS.some((f) => f.value === status) ? (status as VerificationStatus | "ALL") : "ALL";

  const mechanics = await db.mechanicProfile.findMany({
    where: valid === "ALL" ? {} : { verificationStatus: valid },
    orderBy: { updatedAt: "desc" },
    take: 200,
    include: {
      user: { select: { email: true, status: true } },
      _count: { select: { testAttempts: true, gateBypasses: { where: { revokedAt: null } } } },
    },
  });

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Mechanics</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/80">
        Open a mechanic to see gate-by-gate eligibility, documents, test attempts, grant/revoke bypasses,
        and record approve / reject / needs-more-info decisions.
      </p>

      <nav aria-label="Filter by verification status" className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f.value}
            href={f.value === "ALL" ? "/admin/mechanics" : `/admin/mechanics?status=${f.value}`}
            aria-current={valid === f.value ? "page" : undefined}
            className={valid === f.value ? "bg-ink px-4 py-2 font-bold text-taxi" : "border-2 border-ink bg-white px-4 py-2 font-bold hover:bg-taxi"}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      <section className="mt-6 overflow-x-auto border-[3px] border-ink bg-white">
        <table className="w-full min-w-[760px] border-collapse">
          <caption className="sr-only">Mechanic verification queue</caption>
          <thead className="bg-taxi">
            <tr>
              <th scope="col" className={thCls}>Mechanic</th>
              <th scope="col" className={thCls}>Status</th>
              <th scope="col" className={thCls}>Path signals</th>
              <th scope="col" className={thCls}>Exp.</th>
              <th scope="col" className={thCls}>Test attempts</th>
              <th scope="col" className={thCls}>Bypasses</th>
              <th scope="col" className={thCls}>City</th>
            </tr>
          </thead>
          <tbody>
            {mechanics.length === 0 && (
              <tr><td className={tdCls} colSpan={7}>No mechanics match this filter.</td></tr>
            )}
            {mechanics.map((m) => (
              <tr key={m.userId} className="border-t-2 border-ink/15 hover:bg-paper">
                <td className={tdCls}>
                  <Link href={`/admin/mechanics/${m.userId}`} className="font-bold underline underline-offset-4 hover:text-alert-dark">
                    {m.fullName || m.user.email}
                  </Link>
                  <br /><span className="text-ink/70">{m.user.email}</span>
                  {m.user.status !== "ACTIVE" && <><br /><span className="font-bold text-alert-dark">Account {m.user.status.toLowerCase()}</span></>}
                </td>
                <td className={tdCls}>{m.verificationStatus.replaceAll("_", " ").toLowerCase()}</td>
                <td className={tdCls}>
                  {[m.hasMatric && "Matric", m.hasInter && "Inter", m.hasDiploma && "Diploma"].filter(Boolean).join(" + ") || "—"}
                </td>
                <td className={tdCls}>{m.yearsExperience}y</td>
                <td className={tdCls}>{m._count.testAttempts}</td>
                <td className={tdCls}>{m._count.gateBypasses}</td>
                <td className={tdCls}>{m.city ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
