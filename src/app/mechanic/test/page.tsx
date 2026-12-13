import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { loadGateState } from "@/lib/mechanic";
import { submitTest } from "@/app/actions/mechanic";
import ActionForm from "@/components/action-form";

export const instant = false;

export default async function TestPage() {
  const user = await requireRole("MECHANIC");
  const [state, questions, attempts] = await Promise.all([
    loadGateState(user.id),
    db.testQuestion.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true, prompt: true, options: true, category: true },
    }),
    db.testAttempt.findMany({
      where: { mechanicId: user.id },
      orderBy: { submittedAt: "desc" },
      select: { id: true, scorePercent: true, passed: true, correctCount: true, total: true, submittedAt: true },
    }),
  ]);

  const settings = state?.settings ?? { testPassPercent: 70, testMaxAttempts: 3 };

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Proficiency test</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/85">
        Pass mark <strong>{settings.testPassPercent}%</strong>. You have{" "}
        <strong>{state?.attemptsLeft ?? settings.testMaxAttempts}</strong> of {settings.testMaxAttempts} attempt(s) left.
        An admin can waive this test for you individually if needed.
      </p>

      {attempts.length > 0 && (
        <section aria-label="Your previous attempts" className="mt-6 border-[3px] border-ink bg-white p-5">
          <h2 className="font-display text-xl uppercase">Your attempts</h2>
          <ul className="mt-3 space-y-1.5">
            {attempts.map((a) => (
              <li key={a.id} className="flex flex-wrap gap-x-4">
                <span>{new Date(a.submittedAt).toLocaleString("en-IN")}</span>
                <span className="font-bold tabular-nums">{a.correctCount}/{a.total} · {a.scorePercent}%</span>
                <span className={a.passed ? "font-bold text-alert-dark" : "font-bold"}>{a.passed ? "Passed ✓" : "Not passed"}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {state?.testPassed ? (
        <p className="mt-6 border-[3px] border-ink bg-taxi p-5 text-xl font-bold">Test passed ✓ — head to the verification page to submit.</p>
      ) : state && state.attemptsLeft <= 0 ? (
        <p className="mt-6 border-[3px] border-alert-dark bg-white p-5 text-xl font-bold text-alert-dark">
          No attempts left. Ask a Cluch Capitol admin to grant a test bypass, or to raise the attempt limit.
        </p>
      ) : questions.length === 0 ? (
        <p className="mt-6 border-[3px] border-ink bg-white p-5 text-lg font-bold">The test is not configured yet — no active questions. Please come back later.</p>
      ) : (
        <ActionForm action={submitTest} submitLabel="Submit answers" className="mt-6 border-[3px] border-ink bg-white p-6">
          <ol className="space-y-7">
            {questions.map((q, qi) => (
              <li key={q.id}>
                <fieldset>
                  <legend className="font-bold text-lg">
                    {qi + 1}. {q.prompt}{" "}
                    <span className="ml-1 bg-paper px-2 py-0.5 text-sm uppercase">{q.category}</span>
                  </legend>
                  <div className="mt-2 space-y-1.5">
                    {q.options.map((opt, oi) => (
                      <label key={oi} className="flex cursor-pointer items-center gap-2.5 border-2 border-ink/20 bg-paper px-3 py-2 hover:border-ink has-checked:border-ink has-checked:bg-taxi">
                        <input type="radio" name={`q_${q.id}`} value={oi} className="h-5 w-5 accent-[#b91e06]" />
                        {opt}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>
        </ActionForm>
      )}
    </div>
  );
}
