import Link from "next/link";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { cardCls } from "@/lib/ui";

export const instant = false;

export default async function AdminHomePage() {
  await requireRole("ADMIN");
  const [mechanicCount, pending, verified, userCount, questionCount, bypassCount] = await Promise.all([
    db.mechanicProfile.count(),
    db.mechanicProfile.count({ where: { verificationStatus: "PENDING" } }),
    db.mechanicProfile.count({ where: { verificationStatus: "VERIFIED" } }),
    db.user.count({ where: { status: "ACTIVE" } }),
    db.testQuestion.count({ where: { isActive: true } }),
    db.gateBypass.count({ where: { revokedAt: null } }),
  ]);

  const queue = await db.mechanicProfile.findMany({
    where: { verificationStatus: { in: ["PENDING", "NEEDS_MORE_INFO"] } },
    orderBy: { submittedAt: "desc" },
    take: 8,
    include: { user: { select: { email: true } } },
  });

  const stats: Array<[string, number, string]> = [
    ["Mechanics awaiting review", pending, "/admin/mechanics"],
    ["Verified mechanics", verified, "/admin/mechanics"],
    ["Mechanic profiles (all)", mechanicCount, "/admin/mechanics"],
    ["Active users", userCount, "/admin/users"],
    ["Active test questions", questionCount, "/admin/questions"],
    ["Active gate bypasses", bypassCount, "/admin/mechanics"],
  ];

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Admin dashboard</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/80">
        Review mechanic verification, manage accounts and data, grant or revoke gate bypasses. Every
        admin action is written to the audit log.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(([label, n, href]) => (
          <Link key={label} href={href} className={`${cardCls} block hover:bg-taxi`}>
            <p className="font-display text-5xl tabular-nums">{n}</p>
            <p className="mt-1 font-bold">{label}</p>
          </Link>
        ))}
      </div>

      <section className="mt-8">
        <h2 className="font-display text-3xl uppercase">Review queue</h2>
        {queue.length === 0 ? (
          <p className="mt-3 border-[3px] border-ink bg-white p-5 text-lg">Queue is empty — no mechanics are waiting for review.</p>
        ) : (
          <ul className="mt-4 divide-y-2 divide-ink border-[3px] border-ink bg-white">
            {queue.map((m) => (
              <li key={m.userId}>
                <Link href={`/admin/mechanics/${m.userId}`} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 hover:bg-taxi">
                  <span className="font-bold">{m.fullName || m.user.email}</span>
                  <span>{m.verificationStatus.replaceAll("_", " ")}</span>
                  <span className="text-ink/60">{m.submittedAt ? new Date(m.submittedAt).toLocaleString("en-IN") : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
