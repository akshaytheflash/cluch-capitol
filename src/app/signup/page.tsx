import Link from "next/link";
import { SignupForm } from "@/components/auth-forms";

export const instant = false;

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  const initialRole = role === "MECHANIC" ? "MECHANIC" : "CUSTOMER";
  return (
    <main className="min-h-screen bg-taxi halftone px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-md">
        <Link href="/" className="font-display text-2xl uppercase">Cluch <span className="text-alert-dark">Capitol</span></Link>
        <h1 className="mt-6 font-display text-5xl uppercase leading-none">Sign up</h1>
        <p className="mt-3 max-w-[46ch] text-lg text-ink/85">
          Buyers get matched to verified mechanics. Mechanics complete verification — photo, qualifications and a
          short proficiency test — before their profile can go live.
        </p>
        <div className="mt-6 border-[3px] border-ink bg-paper p-6">
          <SignupForm initialRole={initialRole} />
          <p className="mt-4 text-center text-base">
            Already have an account?{" "}
            <Link href="/login" className="font-bold underline underline-offset-4 hover:text-alert-dark">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
