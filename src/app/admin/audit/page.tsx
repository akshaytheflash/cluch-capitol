import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { thCls, tdCls } from "@/lib/ui";

export const instant = false;

export default async function AdminAuditPage() {
  await requireRole("ADMIN");
  const logs = await db.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 150,
    include: { actor: { select: { email: true, role: true } } },
  });

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Audit log</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/80">
        Latest {logs.length} recorded actions — logins, uploads views of private documents, verification
        decisions, bypasses, and data changes. Nothing here can be edited from the admin UI.
      </p>
      <section className="mt-8 overflow-x-auto border-[3px] border-ink bg-white">
        <table className="w-full min-w-[820px] border-collapse">
          <caption className="sr-only">Audit log entries, newest first</caption>
          <thead className="bg-taxi">
            <tr>
              <th scope="col" className={thCls}>When</th>
              <th scope="col" className={thCls}>Actor</th>
              <th scope="col" className={thCls}>Action</th>
              <th scope="col" className={thCls}>Entity</th>
              <th scope="col" className={thCls}>Detail</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && (
              <tr><td className={tdCls} colSpan={5}>No audit entries yet.</td></tr>
            )}
            {logs.map((l) => (
              <tr key={l.id} className="border-t-2 border-ink/15 align-top">
                <td className={tdCls}>{new Date(l.createdAt).toLocaleString("en-IN")}</td>
                <td className={tdCls}>{l.actor ? `${l.actor.email} (${l.actor.role.toLowerCase()})` : "system"}</td>
                <td className={tdCls}><code className="text-sm">{l.action}</code></td>
                <td className={tdCls}>{l.entityType}<br /><span className="text-sm text-ink/60">{l.entityId}</span></td>
                <td className={tdCls}>
                  <code className="block max-w-[420px] whitespace-pre-wrap break-words text-sm">
                    {l.metadata ? JSON.stringify(l.metadata) : "—"}
                  </code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
