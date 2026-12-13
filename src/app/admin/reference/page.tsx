import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { createCity, createMake, createModel, deleteCityFor, deleteMakeFor, deleteModelFor } from "@/app/actions/admin";
import ActionForm from "@/components/action-form";
import { inputCls, labelCls } from "@/lib/ui";

export const instant = false;

export default async function AdminReferencePage() {
  await requireRole("ADMIN");
  const [makes, cities] = await Promise.all([
    db.carMake.findMany({
      orderBy: { name: "asc" },
      include: { models: { orderBy: { name: "asc" } }, _count: { select: { expertise: true } } },
    }),
    db.city.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-5xl uppercase leading-none">Reference data</h1>
        <p className="mt-3 max-w-[65ch] text-lg text-ink/80">
          Car makes/models and cities used across mechanic expertise and (later) customer matching.
          Deleting a make also removes its models and any mechanic expertise rows pointing at it.
        </p>
      </div>

      <section>
        <h2 className="font-display text-3xl uppercase">Car makes &amp; models</h2>
        <ActionForm action={createMake} submitLabel="Add / update make" className="mt-4 flex max-w-xl items-end gap-3 border-[3px] border-ink bg-white p-5">
          <div className="flex-1"><label htmlFor="make-name" className={labelCls}>Make name</label><input id="make-name" name="name" required className={inputCls} placeholder="e.g. Maruti Suzuki" /></div>
        </ActionForm>

        <ul className="mt-5 space-y-4">
          {makes.map((make) => (
            <li key={make.id} className="border-[3px] border-ink bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-2xl uppercase">
                  {make.name} <span className="text-base text-ink/60">({make.models.length} models · {make._count.expertise} mechanic(s))</span>
                </h3>
                <form action={deleteMakeFor.bind(null, make.id)}>
                  <button type="submit" className="border-2 border-alert-dark px-3 py-1 font-bold text-alert-dark hover:bg-alert hover:text-white">Delete make</button>
                </form>
              </div>
              <p className="mt-2 text-ink/75">
                {make.models.length ? make.models.map((m) => m.name).join(" · ") : "No models yet."}
              </p>
              <ul className="mt-2 space-y-1">
                {make.models.map((m) => (
                  <li key={m.id} className="flex items-center gap-3">
                    <span>{m.name}</span>
                    <form action={deleteModelFor.bind(null, m.id)}>
                      <button type="submit" className="text-sm font-bold text-alert-dark underline underline-offset-2 hover:text-ink">delete</button>
                    </form>
                  </li>
                ))}
              </ul>
              <ActionForm action={createModel} submitLabel="Add model" className="mt-3 flex max-w-lg items-end gap-3">
                <input type="hidden" name="makeId" value={make.id} />
                <div className="flex-1"><label htmlFor={`model-${make.id}`} className={labelCls}>New model for {make.name}</label><input id={`model-${make.id}`} name="name" required className={inputCls} /></div>
              </ActionForm>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-3xl uppercase">Cities</h2>
        <ActionForm action={createCity} submitLabel="Add / update city" className="mt-4 grid max-w-xl items-end gap-3 border-[3px] border-ink bg-white p-5 sm:grid-cols-[1fr_1fr_auto]">
          <div><label htmlFor="city-name" className={labelCls}>City</label><input id="city-name" name="name" required className={inputCls} placeholder="e.g. Gurugram" /></div>
          <div><label htmlFor="city-state" className={labelCls}>State</label><input id="city-state" name="state" className={inputCls} placeholder="Haryana" /></div>
        </ActionForm>
        <ul className="mt-4 flex flex-wrap gap-2">
          {cities.map((c) => (
            <li key={c.id} className="flex items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 font-bold">
              {c.name}{c.state ? <span className="font-normal text-ink/60">· {c.state}</span> : null}
              <form action={deleteCityFor.bind(null, c.id)}>
                <button type="submit" aria-label={`Delete city ${c.name}`} className="text-alert-dark hover:text-ink">✕</button>
              </form>
            </li>
          ))}
          {cities.length === 0 && <li className="text-lg">No cities yet.</li>}
        </ul>
      </section>
    </div>
  );
}
