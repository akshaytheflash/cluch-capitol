# Cluch Capitol

Delhi's used-car inspection marketplace: buyers hire **verified mechanics matched to the exact car they are considering**, who inspect and test-drive it and return a scored verdict — *Recommended / Buy with negotiation / Not recommended* — before money changes hands.

> Birth name and rules live in [`PRODUCT.md`](PRODUCT.md); the full product plan is in [`car-inspection-platform-plan.md`](car-inspection-platform-plan.md). The visual system is documented in [`DESIGN.md`](DESIGN.md).

## Status

Homepage surface (Persuade, both buyer and mechanic doors) plus **Backend Increment 1**: real accounts, mechanic verification (photo, qualification documents, proficiency test), and a full admin panel. Still to come per the plan roadmap: customer onboarding + matching discovery → scheduling → inspection reports + PDF. The homepage sample matcher/report remain clearly-labeled illustrations until then.

### What Increment 1 includes

- **Auth (email/password only):** sign-up choosing Customer or Mechanic, argon2id hashing, httpOnly signed sessions (jose JWT), login rate-limiting. No email verification / Google / phone OTP yet — by product decision for now; mechanic phone is collected but labelled unverified, never shown publicly.
- **Mechanic sign-up:** profile builder with compulsory photo, phone, experience, education, and car-make expertise. Uploads (photo, Matric/Inter certificates, **diploma marksheet — mandatory when “Diploma” is ticked**, experience proof) are stored in an indexed media folder (`MEDIA_DIR`, DB-indexed in `media_files`) and served privately (owner + admins only, views audit-logged).
- **Proficiency test:** seeded question bank (admin-editable), fixed pass mark (default 70%) and retake limit (default 3 attempts), both admin-configurable. Attempts are snapshotted so question edits never rewrite history.
- **Verification gates (computed server-side):** Photo · Test · Documents · Eligibility. Path A = Matric + Inter + Diploma + ≥5y with a document per level; Path B = ≥10y + experience proof. Submit is blocked until all gates pass; admins make the final approve / reject / needs-more-info decision.
- **Admin panel (`/admin`, accounts created via seed/CLI only):** dashboard + review queue, user CRUD (create/edit/suspend/soft-delete/password-reset), mechanic detail with documents/attempts, **per-gate bypasses** (TEST / DOCUMENTS / ELIGIBILITY / PHOTO — reason required, revokable, audit-logged), test-question CRUD, test settings, reference data (makes/models/cities), and an audit-log viewer. `GET /api/health` reports DB connectivity.

Known demo honesty: sample mechanics, ratings, and report figures on the homepage are **illustrative and labelled as such** — live profiles appear only after mechanic verification.

## Run locally

```bash
npm install
```

You need a PostgreSQL database (e.g. `docker compose up db`, or any local Postgres). Then:

```bash
cp .env.example .env   # set DATABASE_URL, SESSION_SECRET (min 32 chars), MEDIA_DIR, ADMIN_EMAIL/PASSWORD
npm run db:generate
npm run db:migrate     # prisma migrate deploy
npm run seed           # makes/models/cities, test questions, settings, first admin
npm run dev            # http://localhost:3000
```

Checks: `npm run lint`, `npm run typecheck`, `npm test` (Vitest — gate eligibility, conditional-document, bypass, and test-scoring logic).

Production (standalone output): `npm run build`, then `node .next/standalone/server.js` (copy `.next/static` next to it as in the Dockerfile — or just use Docker below).

## Host it (Docker Compose, single VPS)

```bash
cp .env.example .env   # set SESSION_SECRET, POSTGRES_PASSWORD, ADMIN_EMAIL, ADMIN_PASSWORD
docker compose up -d --build
```

This starts PostgreSQL + the app (`next` standalone server) with a persistent `media_data` volume for uploads and `db_data` for Postgres. On every boot the app container runs `prisma migrate deploy`, then the idempotent seed (reference data, question bank if empty, first admin if `ADMIN_PASSWORD` is set), then serves on port `${APP_PORT:-3000}`.

Back up both volumes (`db_data`, `media_data`) together — documents live on disk and are indexed in the DB.

## Stack

Next.js 16 (App Router) + TypeScript · Tailwind CSS v4 · PostgreSQL + Prisma 6 · argon2id + jose cookie sessions · Zod validation · Vitest. Self-hosted fonts (Anton, Archivo) live in `public/fonts/`.

Notes / known limitations (Increment 1): no email verification or password-reset emails (admins reset passwords in `/admin/users`), no phone OTP, single-instance in-memory login rate limiting, uploads on local disk (S3-compatible storage can replace `src/lib/media.ts` later behind the same index), homepage sample report/matcher are labelled illustrations until matching ships.
