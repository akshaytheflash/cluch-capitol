import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { createUser, updateUserFor } from "@/app/actions/admin";
import ActionForm from "@/components/action-form";
import { inputCls, labelCls, thCls, tdCls } from "@/lib/ui";

export const instant = false;

export default async function AdminUsersPage() {
  const actor = await requireRole("ADMIN");
  const users = await db.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: {
      mechanicProfile: { select: { fullName: true, phone: true, verificationStatus: true } },
      customerProfile: { select: { fullName: true, phone: true } },
    },
  });

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Users</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/80">
        Create, edit, suspend or delete (soft-delete) accounts. Deleting sets status to DELETED and kills
        sessions immediately; the row is kept for audit history. You cannot suspend/delete your own account.
      </p>

      <section className="mt-8 border-[3px] border-ink bg-white p-6">
        <h2 className="font-display text-2xl uppercase">Create account</h2>
        <ActionForm action={createUser} submitLabel="Create user" className="mt-4 grid gap-4 sm:grid-cols-2">
          <div><label htmlFor="cu-name" className={labelCls}>Full name</label><input id="cu-name" name="name" required className={inputCls} /></div>
          <div><label htmlFor="cu-email" className={labelCls}>Email</label><input id="cu-email" name="email" type="email" required className={inputCls} /></div>
          <div><label htmlFor="cu-password" className={labelCls}>Password</label><input id="cu-password" name="password" type="text" required minLength={8} className={inputCls} /></div>
          <div>
            <label htmlFor="cu-role" className={labelCls}>Role</label>
            <select id="cu-role" name="role" defaultValue="CUSTOMER" className={inputCls}>
              <option value="CUSTOMER">Customer</option>
              <option value="MECHANIC">Mechanic</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
        </ActionForm>
      </section>

      <section className="mt-8 overflow-x-auto border-[3px] border-ink bg-white">
        <table className="w-full min-w-[820px] border-collapse">
          <caption className="sr-only">All user accounts</caption>
          <thead className="bg-taxi">
            <tr>
              <th scope="col" className={thCls}>Name / email</th>
              <th scope="col" className={thCls}>Role</th>
              <th scope="col" className={thCls}>Status</th>
              <th scope="col" className={thCls}>Phone</th>
              <th scope="col" className={thCls}>Edit</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const name = u.mechanicProfile?.fullName || u.customerProfile?.fullName || "—";
              const phone = u.mechanicProfile?.phone || u.customerProfile?.phone || "";
              const isSelf = u.id === actor.id;
              return (
                <tr key={u.id} className="border-t-2 border-ink/15">
                  <td className={tdCls}>
                    <strong>{name}</strong>
                    <br /><span className="text-ink/70">{u.email}</span>
                    {u.mechanicProfile && <><br /><span className="text-sm">Mechanic: {u.mechanicProfile.verificationStatus.replaceAll("_", " ").toLowerCase()}</span></>}
                    {isSelf && <><br /><span className="text-sm font-bold">You</span></>}
                  </td>
                  <td className={tdCls}>{u.role.toLowerCase()}</td>
                  <td className={tdCls}>{u.status.toLowerCase()}</td>
                  <td className={tdCls}>{phone || "—"}</td>
                  <td className={tdCls}>
                    <details>
                      <summary className="cursor-pointer font-bold underline underline-offset-4 hover:text-alert-dark">Edit</summary>
                      <ActionForm
                        action={updateUserFor.bind(null, u.id)}
                        submitLabel="Save changes"
                        className="mt-3 grid min-w-[320px] gap-3 border-2 border-ink bg-paper p-4"
                      >
                        <div><label htmlFor={`name-${u.id}`} className={labelCls}>Full name</label><input id={`name-${u.id}`} name="name" defaultValue={name === "—" ? "" : name} className={inputCls} /></div>
                        <div><label htmlFor={`email-${u.id}`} className={labelCls}>Email</label><input id={`email-${u.id}`} name="email" type="email" defaultValue={u.email} className={inputCls} /></div>
                        <div><label htmlFor={`phone-${u.id}`} className={labelCls}>Phone</label><input id={`phone-${u.id}`} name="phone" defaultValue={phone} className={inputCls} /></div>
                        <div>
                          <label htmlFor={`role-${u.id}`} className={labelCls}>Role</label>
                          <select id={`role-${u.id}`} name="role" defaultValue={u.role} className={inputCls}>
                            <option value="CUSTOMER">Customer</option>
                            <option value="MECHANIC">Mechanic</option>
                            <option value="ADMIN">Admin</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor={`status-${u.id}`} className={labelCls}>Status</label>
                          <select id={`status-${u.id}`} name="status" defaultValue={u.status} disabled={isSelf} className={inputCls}>
                            <option value="ACTIVE">Active</option>
                            <option value="SUSPENDED">Suspended</option>
                            <option value="DELETED">Deleted (soft)</option>
                          </select>
                          {isSelf && <p className="mt-1 text-sm">Your own status can’t be changed here.</p>}
                        </div>
                        <div><label htmlFor={`pw-${u.id}`} className={labelCls}>Reset password (leave blank to keep)</label><input id={`pw-${u.id}`} name="passwordReset" type="text" minLength={8} className={inputCls} /></div>
                      </ActionForm>
                    </details>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
