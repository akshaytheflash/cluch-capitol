import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { saveOnboarding } from "@/app/actions/mechanic";
import ActionForm from "@/components/action-form";
import { inputCls, labelCls } from "@/lib/ui";
import type { EducationLevel, MediaKind } from "@prisma/client";

export const instant = false;

const KIND_LABELS: Record<MediaKind, string> = {
  PHOTO: "Photo",
  DIPLOMA_MARKSHEET: "Diploma marksheet",
  MATRIC_CERT: "Matric certificate",
  INTER_CERT: "Inter certificate",
  EXPERIENCE_PROOF: "Experience proof",
  GOVT_ID: "Government ID",
  OTHER: "Other",
};

export default async function OnboardingPage() {
  const user = await requireRole("MECHANIC");
  const [profile, education, expertise, makes, media] = await Promise.all([
    db.mechanicProfile.findUnique({ where: { userId: user.id } }),
    db.education.findMany({ where: { mechanicId: user.id } }),
    db.mechanicExpertise.findMany({ where: { mechanicId: user.id }, select: { makeId: true } }),
    db.carMake.findMany({ orderBy: { name: "asc" } }),
    db.mediaFile.findMany({
      where: { mechanicId: user.id, deletedAt: null },
      orderBy: { createdAt: "desc" },
      select: { id: true, kind: true, originalName: true, createdAt: true },
    }),
  ]);

  const edu = (level: EducationLevel) => education.find((e) => e.level === level);
  const selectedMakes = new Set(expertise.map((e) => e.makeId));
  const byKind = (kind: MediaKind) => media.filter((m) => m.kind === kind);

  const fileField = (name: string, kindLabel: string, requiredNote?: string) => (
    <div>
      <label htmlFor={name} className={labelCls}>{kindLabel}</label>
      <input id={name} name={name} type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="mt-1 block w-full border-2 border-ink bg-white px-3 py-2" />
      {requiredNote && <p className="mt-1 text-sm font-bold text-alert-dark">{requiredNote}</p>}
      {byKind(kindLabel === "Photo of you" ? "PHOTO" : kindLabel === "Diploma marksheet" ? "DIPLOMA_MARKSHEET" : kindLabel === "Matric certificate (10th)" ? "MATRIC_CERT" : kindLabel === "Inter certificate (12th)" ? "INTER_CERT" : "EXPERIENCE_PROOF").length > 0 && (
        <ul className="mt-1 space-y-1 text-sm">
          {byKind(kindLabel === "Photo of you" ? "PHOTO" : kindLabel === "Diploma marksheet" ? "DIPLOMA_MARKSHEET" : kindLabel === "Matric certificate (10th)" ? "MATRIC_CERT" : kindLabel === "Inter certificate (12th)" ? "INTER_CERT" : "EXPERIENCE_PROOF").map((m) => (
            <li key={m.id}>
              <a className="underline underline-offset-2 hover:text-alert-dark" href={`/api/media/${m.id}`} target="_blank" rel="noreferrer">
                {m.originalName}
              </a>{" "}
              <span className="text-ink/60">({new Date(m.createdAt).toLocaleDateString("en-IN")})</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div>
      <h1 className="font-display text-5xl uppercase leading-none">Profile &amp; documents</h1>
      <p className="mt-3 max-w-[65ch] text-lg text-ink/85">
        Everything here is saved for real. Documents are private — only you and Cluch Capitol admins can open them.
        You can save now and finish later; submission is blocked until the checklist on the verification page is complete.
      </p>

      <ActionForm action={saveOnboarding} submitLabel="Save profile" className="mt-8 space-y-8 border-[3px] border-ink bg-white p-6">
        {/* Identity */}
        <fieldset className="space-y-4">
          <legend className="font-display text-2xl uppercase">About you</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className={labelCls}>Full name *</label>
              <input id="fullName" name="fullName" required defaultValue={profile?.fullName ?? ""} className={inputCls} />
            </div>
            <div>
              <label htmlFor="phone" className={labelCls}>Phone number *</label>
              <input id="phone" name="phone" required type="tel" defaultValue={profile?.phone ?? ""} className={inputCls} />
              <p className="mt-1 text-sm text-ink/60">Compulsory. Never shown publicly. OTP verification arrives in a later increment.</p>
            </div>
            <div>
              <label htmlFor="city" className={labelCls}>City you serve</label>
              <input id="city" name="city" defaultValue={profile?.city ?? ""} placeholder="e.g. Delhi" className={inputCls} />
            </div>
            <div>
              <label htmlFor="state" className={labelCls}>State</label>
              <input id="state" name="state" defaultValue={profile?.state ?? ""} className={inputCls} />
            </div>
            <div>
              <label htmlFor="workshopName" className={labelCls}>Workshop name (if any)</label>
              <input id="workshopName" name="workshopName" defaultValue={profile?.workshopName ?? ""} className={inputCls} />
            </div>
            <div>
              <label htmlFor="yearsExperience" className={labelCls}>Years of experience *</label>
              <input id="yearsExperience" name="yearsExperience" type="number" min={0} max={60} required defaultValue={profile?.yearsExperience ?? 0} className={inputCls} />
            </div>
          </div>
          <div>
            <label htmlFor="experienceSummary" className={labelCls}>Work history &amp; experience proof details</label>
            <textarea id="experienceSummary" name="experienceSummary" rows={4} defaultValue={profile?.experienceSummary ?? ""} className={inputCls}
              placeholder="Employers/workshops, your role, years — plus a referee name + phone if you have one. This supports the 10-year experience path." />
          </div>
          <div>
            <label htmlFor="specializations" className={labelCls}>Specializations (comma-separated)</label>
            <input id="specializations" name="specializations" defaultValue={(profile?.specializations ?? []).join(", ")} placeholder="Engine, Transmission, Diesel, EV, Suspension…" className={inputCls} />
          </div>
          {fileField("photo", "Photo of you")}
        </fieldset>

        {/* Qualifications */}
        <fieldset className="space-y-4 border-t-[3px] border-ink pt-6">
          <legend className="font-display text-2xl uppercase">Qualifications</legend>
          <p className="max-w-[65ch] text-ink/80">
            Path A: Matric + Inter + Diploma (mechanical/automobile) + 5 years. Path B: 10 years’ experience, no diploma needed.
            <strong> If you tick Diploma, uploading the diploma marksheet becomes compulsory to submit.</strong>
          </p>

          <label className="flex items-center gap-3 border-2 border-ink bg-paper px-4 py-3 font-bold has-checked:bg-taxi">
            <input type="checkbox" name="hasMatric" defaultChecked={profile?.hasMatric ?? false} className="h-5 w-5 accent-[#b91e06]" />
            I have completed Matric (10th)
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="matricInstitution" className={labelCls}>School / board</label><input id="matricInstitution" name="matricInstitution" defaultValue={edu("MATRIC")?.institution ?? ""} className={inputCls} /></div>
            <div><label htmlFor="matricYear" className={labelCls}>Year</label><input id="matricYear" name="matricYear" inputMode="numeric" defaultValue={edu("MATRIC")?.year ?? ""} className={inputCls} /></div>
          </div>
          {fileField("matricCert", "Matric certificate (10th)")}

          <label className="flex items-center gap-3 border-2 border-ink bg-paper px-4 py-3 font-bold has-checked:bg-taxi">
            <input type="checkbox" name="hasInter" defaultChecked={profile?.hasInter ?? false} className="h-5 w-5 accent-[#b91e06]" />
            I have completed Inter (12th)
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="interInstitution" className={labelCls}>College / board</label><input id="interInstitution" name="interInstitution" defaultValue={edu("INTER")?.institution ?? ""} className={inputCls} /></div>
            <div><label htmlFor="interYear" className={labelCls}>Year</label><input id="interYear" name="interYear" inputMode="numeric" defaultValue={edu("INTER")?.year ?? ""} className={inputCls} /></div>
          </div>
          {fileField("interCert", "Inter certificate (12th)")}

          <label className="flex items-center gap-3 border-2 border-alert-dark bg-paper px-4 py-3 font-bold has-checked:bg-taxi">
            <input type="checkbox" name="hasDiploma" defaultChecked={profile?.hasDiploma ?? false} className="h-5 w-5 accent-[#b91e06]" />
            I hold a mechanical / automobile Diploma — marksheet required
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="diplomaField" className={labelCls}>Diploma field</label><input id="diplomaField" name="diplomaField" defaultValue={profile?.diplomaField ?? ""} placeholder="Mechanical / Automobile…" className={inputCls} /></div>
            <div><label htmlFor="diplomaInstitution" className={labelCls}>Institution</label><input id="diplomaInstitution" name="diplomaInstitution" defaultValue={edu("DIPLOMA")?.institution ?? ""} className={inputCls} /></div>
            <div><label htmlFor="diplomaYear" className={labelCls}>Year</label><input id="diplomaYear" name="diplomaYear" inputMode="numeric" defaultValue={edu("DIPLOMA")?.year ?? ""} className={inputCls} /></div>
          </div>
          {fileField("diplomaMarksheet", "Diploma marksheet", profile?.hasDiploma ? "Required: you have ticked Diploma — upload the marksheet to submit for verification." : undefined)}
          {fileField("experienceProof", "Experience proof")}
          <p className="-mt-2 text-sm text-ink/60">Experience proof: experience letters, workshop employment/ownership proof, or similar. Required for the 10-year path.</p>
        </fieldset>

        {/* Expertise */}
        <fieldset className="space-y-3 border-t-[3px] border-ink pt-6">
          <legend className="font-display text-2xl uppercase">Cars you know</legend>
          <p className="text-ink/80">Tick every make you can confidently inspect (all models of that make). This drives matching later — be honest.</p>
          {makes.length === 0 ? (
            <p className="font-bold text-alert-dark">No car makes are configured yet — ask an admin to add them under Admin → Reference data.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {makes.map((make) => (
                <label key={make.id} className="flex cursor-pointer items-center gap-2 border-2 border-ink bg-paper px-3 py-2.5 font-bold has-checked:bg-taxi">
                  <input type="checkbox" name="makeIds" value={make.id} defaultChecked={selectedMakes.has(make.id)} className="h-5 w-5 accent-[#b91e06]" />
                  {make.name}
                </label>
              ))}
            </div>
          )}
          <p className="text-sm text-ink/60">Uploaded so far: {media.length === 0 ? "nothing yet" : Object.entries(KIND_LABELS).filter(([k]) => byKind(k as MediaKind).length > 0).map(([, v]) => v).join(", ")}.</p>
        </fieldset>
      </ActionForm>
    </div>
  );
}
