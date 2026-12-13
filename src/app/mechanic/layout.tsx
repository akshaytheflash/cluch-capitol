import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { requireRole } from "@/lib/auth";

export const instant = false;

const LINKS: Array<[string, string]> = [
  ["Overview", "/mechanic"],
  ["Profile & documents", "/mechanic/onboarding"],
  ["Proficiency test", "/mechanic/test"],
  ["Verification", "/mechanic/verification"],
];

export default async function MechanicLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("MECHANIC");
  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-taxi">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link href="/mechanic" className="font-display text-2xl uppercase leading-none">
            Cluch <span className="text-alert-dark">Capitol</span>
            <span className="ml-3 hidden bg-ink px-2 py-1 text-sm text-taxi sm:inline">Mechanic</span>
          </Link>
          <nav aria-label="Mechanic" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} className="hover:underline underline-offset-4">{label}</Link>
            ))}
            <span className="hidden text-ink/60 lg:inline">{user.email}</span>
            <form action={logout}>
              <button type="submit" className="border-2 border-ink bg-paper px-3 py-1.5 font-bold hover:bg-white">Log out</button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
