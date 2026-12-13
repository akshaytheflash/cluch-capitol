# Cluch Capitol

Delhi's used-car inspection marketplace: buyers hire **verified mechanics matched to the exact car they are considering**, who inspect and test-drive it and return a scored verdict — *Recommended / Buy with negotiation / Not recommended* — before money changes hands.

> Birth name and rules live in [`PRODUCT.md`](PRODUCT.md); the full product plan is in [`car-inspection-platform-plan.md`](car-inspection-platform-plan.md). The visual system is documented in [`DESIGN.md`](DESIGN.md).

## Status

Homepage surface is built (Persuade, both buyer and mechanic doors) with an interactive sample matcher and a clearly-labeled synthetic sample report. Backend increments follow the plan's roadmap: auth + onboarding → mechanic verification + admin → matching discovery + scheduling → inspection reports + PDF.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start      # http://localhost:3000
```

## Stack (delegated per plan)

Next.js (App Router) + TypeScript · Tailwind CSS v4 · PostgreSQL + Prisma (next increment) · Auth.js (next increment). Self-hosted fonts (Anton, Archivo) live in `public/fonts/`.

Known demo honesty: sample mechanics, ratings, and report figures on the homepage are **illustrative and labelled as such** — live profiles appear only after mechanic verification.
