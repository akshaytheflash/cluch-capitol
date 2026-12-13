import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { requireRole } from "@/lib/auth";

export const instant = false;

const LINKS: Array<[string, string]> = [
  ["Dashboard", "/admin"],
  ["Mechanics", "/admin/mechanics"],
  ["Users", "/admin/users"],
  ["Test questions", "/admin/questions"],
  ["Test settings", "/admin/settings"],
  ["Reference data", "/admin/reference"],
  ["Audit log", "/admin/audit"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("ADMIN");
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-ink text-paper">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link href="/admin" className="font-display text-2xl uppercase leading-none text-taxi">
            Cluch Capitol <span className="ml-2 bg-alert px-2 py-1 text-sm text-white">Admin</span>
          </Link>
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold text-paper">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-taxi hover:underline underline-offset-4">{label}</Link>
            ))}
            <span className="hidden text-paper/60 lg:inline">{user.email}</span>
            <form action={logout}>
              <button type="submit" className="border-2 border-paper px-3 py-1.5 font-bold hover:bg-paper hover:text-ink">Log out</button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
