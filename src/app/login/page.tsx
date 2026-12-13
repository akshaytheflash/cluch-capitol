import Link from "next/link";
import { LoginForm } from "@/components/auth-forms";

export const instant = false;

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-taxi halftone px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-md">
        <Link href="/" className="font-display text-2xl uppercase">Cluch <span className="text-alert-dark">Capitol</span></Link>
        <h1 className="mt-6 font-display text-5xl uppercase leading-none">Log in</h1>
        <div className="mt-6 border-[3px] border-ink bg-paper p-6">
          <LoginForm />
          <p className="mt-4 text-center text-base">
            New here?{" "}
            <Link href="/signup" className="font-bold underline underline-offset-4 hover:text-alert-dark">
              Create an account
            </Link>
          </p>
        </div>
        <p className="mt-4 text-center text-sm text-ink/70">
          Admin accounts are created by the Cluch Capitol team only — there is no public admin sign-up.
        </p>
      </div>
    </main>
  );
}
