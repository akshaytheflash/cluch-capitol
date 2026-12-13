import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { saveTestSettings } from "@/app/actions/admin";
import ActionForm from "@/components/action-form";
import { inputCls, labelCls } from "@/lib/ui";

export const instant = false;

export default async function AdminSettingsPage() {
  await requireRole("ADMIN");
  const settings = await db.platformSetting.findUnique({ where: { id: 1 } });

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-5xl uppercase leading-none">Test settings</h1>
      <p className="mt-3 text-lg text-ink/80">
        Pass mark and retake limit for the mechanic proficiency test. Changes apply to new attempts
        immediately; bypasses remain available per mechanic.
      </p>
      <ActionForm action={saveTestSettings} submitLabel="Save settings" className="mt-8 grid gap-4 border-[3px] border-ink bg-white p-6 sm:grid-cols-2">
        <div>
          <label htmlFor="pass" className={labelCls}>Pass mark (%)</label>
          <input id="pass" name="testPassPercent" type="number" min={0} max={100} required defaultValue={settings?.testPassPercent ?? 70} className={inputCls} />
        </div>
        <div>
          <label htmlFor="attempts" className={labelCls}>Max attempts per mechanic</label>
          <input id="attempts" name="testMaxAttempts" type="number" min={1} max={20} required defaultValue={settings?.testMaxAttempts ?? 3} className={inputCls} />
        </div>
      </ActionForm>
      {settings?.updatedAt && (
        <p className="mt-3 text-sm text-ink/60">Last updated {new Date(settings.updatedAt).toLocaleString("en-IN")}.</p>
      )}
    </div>
  );
}
