import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { deactivateQuestionFor, saveQuestionFor } from "@/app/actions/admin";
import ActionForm from "@/components/action-form";
import { inputCls, labelCls } from "@/lib/ui";

export const instant = false;

function QuestionFields({ q }: { q?: { prompt: string; options: string[]; correctIndex: number; explanation?: string | null; category: string; sortOrder: number; isActive: boolean } }) {
  return (
    <div className="grid gap-3">
      <div><label htmlFor={`prompt-${q?.prompt ?? "new"}`} className={labelCls}>Question</label><input id={`prompt-${q?.prompt ?? "new"}`} name="prompt" required defaultValue={q?.prompt ?? ""} className={inputCls} /></div>
      <div><label htmlFor={`options-${q?.prompt ?? "new"}`} className={labelCls}>Options (one per line, 2–6)</label><textarea id={`options-${q?.prompt ?? "new"}`} name="options" required rows={4} defaultValue={q ? q.options.join("\n") : ""} className={inputCls} /></div>
      <div className="grid gap-3 sm:grid-cols-4">
        <div>
          <label htmlFor={`correct-${q?.prompt ?? "new"}`} className={labelCls}>Correct option # (1-based)</label>
          <input id={`correct-${q?.prompt ?? "new"}`} name="correctIndexDisplay" type="hidden" value="" />
          <input name="correctIndex" type="number" min={1} required defaultValue={q ? q.correctIndex + 1 : 1} className={inputCls} aria-label="Correct option number, 1-based" />
        </div>
        <div><label htmlFor={`cat-${q?.prompt ?? "new"}`} className={labelCls}>Category</label><input id={`cat-${q?.prompt ?? "new"}`} name="category" defaultValue={q?.category ?? "General"} className={inputCls} /></div>
        <div><label htmlFor={`sort-${q?.prompt ?? "new"}`} className={labelCls}>Sort order</label><input id={`sort-${q?.prompt ?? "new"}`} name="sortOrder" type="number" defaultValue={q?.sortOrder ?? 0} className={inputCls} /></div>
        <label className="flex items-end gap-2 pb-2 font-bold"><input type="checkbox" name="isActive" defaultChecked={q?.isActive ?? true} className="h-5 w-5 accent-[#b91e06]" /> Active</label>
      </div>
      <div><label htmlFor={`expl-${q?.prompt ?? "new"}`} className={labelCls}>Explanation (optional, never shown to mechanics)</label><input id={`expl-${q?.prompt ?? "new"}`} name="explanation" defaultValue={q?.explanation ?? ""} className={inputCls} /></div>
    </div>
  );
}

export default async function AdminQuestionsPage() {
  await requireRole("ADMIN");
  const questions = await db.testQuestion.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Test questions</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/80">
        The seeded bank is a starting point — edit it freely. Deactivating a question keeps past attempt
        snapshots intact. Correct answers are never sent to the mechanic’s browser.
      </p>

      <section className="mt-8 border-[3px] border-ink bg-white p-6">
        <h2 className="font-display text-2xl uppercase">Add question</h2>
        <ActionForm action={saveQuestionFor.bind(null, "new")} submitLabel="Add question" className="mt-4">
          <QuestionFields />
        </ActionForm>
      </section>

      <section className="mt-8 space-y-4">
        {questions.map((q, i) => (
          <article key={q.id} className="border-[3px] border-ink bg-white p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-lg font-bold">
                {i + 1}. {q.prompt}{" "}
                <span className="bg-paper px-2 py-0.5 text-sm uppercase">{q.category}</span>{" "}
                <span className={q.isActive ? "text-alert-dark" : "text-ink/50"}>{q.isActive ? "Active" : "Inactive"}</span>
              </h2>
              <details>
                <summary className="cursor-pointer font-bold underline underline-offset-4 hover:text-alert-dark">Edit</summary>
                <ActionForm action={saveQuestionFor.bind(null, q.id)} submitLabel="Save question" className="mt-3 border-2 border-ink bg-paper p-4">
                  <QuestionFields q={q} />
                </ActionForm>
              </details>
            </div>
            <ol className="mt-2 list-decimal space-y-1 pl-6">
              {q.options.map((o, oi) => (
                <li key={oi} className={oi === q.correctIndex ? "font-bold text-alert-dark" : ""}>
                  {o}{oi === q.correctIndex ? " ← correct" : ""}
                </li>
              ))}
            </ol>
            {q.explanation && <p className="mt-2 text-ink/70">Explanation: {q.explanation}</p>}
            {q.isActive && (
              <form action={deactivateQuestionFor.bind(null, q.id)} className="mt-3">
                <button type="submit" className="border-2 border-alert-dark px-3 py-1 font-bold text-alert-dark hover:bg-alert hover:text-white">Deactivate</button>
              </form>
            )}
          </article>
        ))}
        {questions.length === 0 && <p className="border-[3px] border-ink bg-white p-5 text-lg">No questions yet — add the first one above.</p>}
      </section>
    </div>
  );
}
