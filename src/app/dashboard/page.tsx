import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export const instant = false;

export default async function DashboardPage() {
  const user = await requireUser();
  const customer = user.role === "CUSTOMER"
    ? await db.customerProfile.findUnique({ where: { userId: user.id } })
    : null;

  return (
    <main className="min-h-screen bg-paper px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className="font-display text-2xl uppercase">Cluch <span className="text-alert-dark">Capitol</span></Link>
          <form action={logout}>
            <button type="submit" className="border-2 border-ink bg-white px-4 py-2 font-bold hover:bg-taxi">Log out</button>
          </form>
        </div>
        <h1 className="mt-8 font-display text-5xl uppercase leading-none">
          {customer?.fullName ? `Hello, ${customer.fullName.split(" ")[0]}` : "Your account"}
        </h1>
        <div className="mt-6 border-[3px] border-ink bg-white p-6">
          <dl className="space-y-2 text-lg">
            <div className="flex justify-between gap-4"><dt className="font-bold">Email</dt><dd>{user.email}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Role</dt><dd>{user.role.toLowerCase()}</dd></div>
            <div className="flex justify-between gap-4"><dt className="font-bold">Status</dt><dd>{user.status.toLowerCase()}</dd></div>
          </dl>
        </div>
        <div className="mt-6 border-[3px] border-ink bg-taxi p-6">
          <h2 className="font-display text-2xl uppercase">Coming next: car matching</h2>
          <p className="mt-2 max-w-[62ch] text-lg text-ink/85">
            Your account is saved. Customer onboarding (the cars you’re considering), mechanic matching,
            calls and inspection booking are the next build increment — this page will become your dashboard
            then. Nothing here is simulated; the matching screens simply don’t exist yet.
          </p>
        </div>
      </div>
    </main>
  );
}
