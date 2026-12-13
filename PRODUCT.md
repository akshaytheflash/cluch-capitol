# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: Next.js (App Router) + TypeScript, Tailwind CSS, PostgreSQL + Prisma, Auth.js (Google + credentials), React Hook Form + Zod, TanStack Query — the stack recommended in `car-inspection-platform-plan.md` §15 and Part 2. User delegated this choice in init (2026-12-13) over a static-prototype start. Provider swaps (SMS, email, storage, maps, PDF, payments) stay behind interfaces per the plan.

## Users

Two primary audiences, confirmed equal priority for launch:

- **Customer** — buying a secondhand car in India (Delhi first); found a listing, is unsure whether it is worth buying, and hires a verified mechanic to inspect and test-drive it before purchase.
- **Mechanic** — a qualified professional (workshop-employed or independent) who performs paid pre-purchase inspections and takes consultation calls; works on location, often on a phone at a seller's place or workshop.
- **Admin / company representative** (internal, not a public sign-up role) — verifies mechanics, takes representative consultation calls, moderates disputes and reviews.

## Product Purpose

A two-sided marketplace where buyers of used cars hire verified, qualified mechanics to inspect a car before purchase. The mechanic examines and test-drives the car, scores each section, and gives a clear verdict — Recommended / Buy with negotiation / Not recommended — in a structured inspection report the customer can trust and act on (including negotiation).

Success means: a customer can find a mechanic who genuinely knows the cars they are considering, book a call or an inspection, and receive a usable verdict report; a mechanic can get verified once, then receive relevant requests and get paid work without marketing themselves.

## Positioning

The mechanism a neighboring marketplace cannot truthfully copy: **relevance-filtered discovery plus verified-or-invisible supply.** A customer states the cars they are interested in during onboarding and only ever sees mechanics whose verified expertise matches those cars (make, model or all-models, overlapping year/fuel ranges, serving the customer's city) — there is no "show all mechanics" catalogue for customers. No mechanic is visible or bookable until verified under the qualification rules below. Every match explains itself with "Matches: …" reasons, and every inspection ends in a scored, section-by-section verdict rather than an opinion.

## Operating Context

- Launch geography: **Delhi first** (confirmed in init), then other Indian cities. Currency INR, timezone Asia/Kolkata, Indian used-car market (e.g. Maruti Suzuki, Hyundai, Tata, Mahindra models) and DPDP-aligned privacy duties per plan §16.
- Customer journey happens under purchase pressure: a specific listing, seller, and asking price, often needing a decision within days.
- Mechanic journey happens in the field: seller's location or workshop, phone-first, photos captured on site, later report completion on mobile.
- Admin journey is queue work: verification documents (private, signed-URL access only), booking/dispute monitoring, review moderation.

## Capabilities and Constraints

Confirmed from `car-inspection-platform-plan.md` (the source plan):

- **Auth & roles:** Google OAuth + email/password, role chosen at sign-up (Customer / Mechanic; Google picks role right after callback), email verification, password reset, secure httpOnly sessions. Base record: email + password (nullable for OAuth) + role. Admin accounts created manually only.
- **Customer onboarding (mandatory before discovery):** interested cars (make, model optional, year range, fuel, transmission; multiple allowed), city/area, optional budget and phone. Editable later; results update immediately.
- **Matching (hard rule):** mechanic shown only if verified + active + serves the customer's city (calls are location-independent) and at least one expertise entry matches at least one interested car. Ranking: matched cars → rating → completed inspections → experience → response time → distance. No-match state offers a "talk to our representative" call CTA.
- **Mechanic verification:** compulsory OTP-verified phone (never shown publicly). Path A: Matric + Inter + Diploma (mechanical/automobile) + 5 years experience. Path B: 10 years experience without a diploma. System computes eligibility; admin decides. Statuses NOT_SUBMITTED → PENDING → UNDER_REVIEW → VERIFIED / REJECTED / NEEDS_MORE_INFO, plus SUSPENDED. Profile stays invisible until VERIFIED.
- **Scheduling:** "Schedule a call" (mechanic or company representative, real availability, IST) and "Book an inspection" (car + seller + location details, slot, fee summary, mechanic accept/decline/propose-new-time, full status machine with audit trail, T-24h/T-2h reminders).
- **Inspection report (core deliverable):** 10 scored sections (exterior/body, interior/electronics, engine, transmission, suspension/steering/brakes, tyres, electrical, undercarriage, test drive, documents observation), overall weighted rating, verdict, red flags, itemized repair-cost estimate and optional negotiation range, captioned photos/video, branded PDF, locked after submission (corrections by addendum).
- **Reviews:** only from customers with a completed booking, one per booking, mechanic reply, admin moderation.
- **MVP scope:** plan §7.1 / Part 2 list (auth, onboarding, profile builder, verification + admin, matching discovery, calls, inspections, reports + PDF, reviews, notifications, admin panel, public marketing pages). Payments, in-app chat, video-call links, VIN lookup and the mobile app are Phase 2/3 — out of scope now, but provider interfaces and `payment_status` must not block them.
- **Platform bars:** mobile-first to 360px, WCAG 2.1 AA, IST-aware scheduling (store UTC), private verification documents (admin-only signed URLs, access logged), mechanic phone never public, RBAC server-side on every route.

Explicitly **undecided** (plan §20; do not invent): business model (commission vs flat fee vs subscription); legal liability for missed defects (needs reviewed terms with an "expert opinion, not a warranty" disclaimer); whether representative calls are staff in-app or an external call centre; whether the first company consultation call is free; whether sellers/dealers may also request inspections.

## Brand Commitments

- Name is **Cluch Capitol** (confirmed by the user in init, spelling as given; replaces the plan's `CarCheck` placeholder).
- Confirmed voice/feel from the brief: trustworthy, expert, transparent, modern — "a calm, confident automotive expert," not a flashy car-advertising site and not generic purple-gradient SaaS. Verification badge, match reasons, verdict, and report scores must be instantly understandable (never colour alone).
- No other name, logo, identity asset, or brand commitment exists yet.

## Evidence on Hand

- `car-inspection-platform-plan.md` — full product plan (vision, journeys, matching rule, verification rules, data model, API surface, stack, roadmap, open questions) and the Part 2 build prompt. This is the evidence base for this file.
- No testimonials, customer/mechanic names, pricing, ratings, photos, or case studies exist yet. Demo/seed data created during build must be labeled synthetic; future work must not fabricate proof, pricing claims, or market statistics.

## Product Principles

1. **Relevance over catalogue** — a customer sees only mechanics matched to the cars they actually want; a mechanic receives only relevant requests.
2. **Verified or invisible** — qualification is checked before visibility, booking, or trust is possible.
3. **A verdict, not an opinion** — every inspection ends in scored sections, red flags, costs, and one of three explicit verdicts.
4. **Transparency as the interface** — match reasons, verification path/date, fees, and booking status are shown, not implied.
5. **Built for the field** — mechanics work from a phone at a seller's location; customer decisions happen under time pressure on mobile first.

## Accessibility & Inclusion

WCAG 2.1 AA is a confirmed requirement (plan §17): keyboard navigation, visible focus, labelled controls, status conveyed by icon + text and never colour alone, and respect for `prefers-reduced-motion`. No further audience-specific inclusion needs have been established.
