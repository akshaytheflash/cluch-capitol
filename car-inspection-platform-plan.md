# Used-Car Expert Inspection Platform — Full Plan & Agent Build Prompt

> Working name: **(TBD)**. Placeholder used below: `CarCheck`.

---

# PART 1 — PRODUCT PLAN

## 1. Vision

A two-sided platform where **buyers of secondhand cars** hire **verified, qualified mechanics** to inspect a car before purchase. The mechanic examines, test-drives, rates the car, and gives a clear verdict: *is this car worth buying?*

**Core promise:** every mechanic on the platform has been verified (education + experience), and every customer only sees mechanics who actually know the cars they are interested in.

## 2. Roles

| Role | Description |
|---|---|
| **Customer** | Wants a used car inspected before buying. |
| **Mechanic** | Verified professional who performs inspections and takes consultation calls. |
| **Admin / Company Representative** | Our staff. Verifies mechanics, takes support/consultation calls, moderates disputes. |

Role is chosen at sign-up and stored on the user record (`CUSTOMER` / `MECHANIC` / `ADMIN`). Admin accounts are created manually, never through public sign-up.

## 3. Authentication

- **Google OAuth** and **email + password**.
- Email verification (link or OTP) for password sign-ups.
- Password reset flow.
- First step of sign-up: choose role (Customer or Mechanic). For Google OAuth, role selection happens right after the OAuth callback, before the account is considered complete.
- Minimal base record (matches the design sketch): `email + password (nullable for OAuth) + role`.
- Sessions via secure httpOnly cookies. Rate limiting and lockout on login.

## 4. User Journeys

### 4.1 Customer journey

1. Land on homepage, click **Sign up**, choose **Customer**, register (Google or email/password).
2. **Onboarding wizard** (mandatory before browsing mechanics):
   - Which cars are you interested in buying? (make, model, optional year range, fuel type, transmission; allow multiple)
   - City / area (for in-person inspections)
   - Budget range (optional)
   - Phone number (optional for customers, required to book)
3. Land on **Mechanic Discovery** page showing **only mechanics whose expertise matches at least one of the customer's interested cars** (see §6 Matching).
4. Open a mechanic profile: expertise, experience, ratings, sample reports, availability, pricing.
5. Choose an action:
   - **Book a call** (with this mechanic or with a company representative), or
   - **Book an inspection** (in-person visit to see a car).
6. After booking: pay (if enabled), get confirmations, chat/notify.
7. On inspection day, the mechanic inspects and submits a report.
8. Customer receives the **Inspection Report** (rating + verdict), then reviews the mechanic.

### 4.2 Mechanic journey

1. Sign up, choose **Mechanic**.
2. **Mandatory phone number** (OTP-verified).
3. **Profile builder** (multi-step): personal details, specializations, brands/models handled, experience, service area, pricing, availability, bio, photo.
4. **Verification submission**: upload qualification documents and experience proof (see §5).
5. Status is **PENDING** until an admin reviews. Mechanic profile is **not publicly visible** until **VERIFIED**.
6. Once verified: set availability, receive call and inspection requests, accept/decline, conduct inspections, submit reports, receive payouts.

### 4.3 Admin / company representative journey

1. Review the verification queue; approve / reject (with reason) / request more documents.
2. Take scheduled consultation calls with customers.
3. Monitor bookings, handle disputes, moderate reviews, view platform metrics.

## 5. Mechanic Verification Rules

Directly from the design sketch:

A mechanic qualifies for **VERIFIED** if they satisfy **one** of the following paths:

- **Path A (qualified):** Matric (10th) **+** Inter (12th) **+** Diploma (mechanical/automobile) **+ 5 years** of experience.
- **Path B (experience-only):** **10 years** of experience **without a diploma**. (Matric/Inter documents still collected where available.)

**Required submissions**
- Government ID (for identity; stored securely, visible to admin only).
- Matric certificate, Inter certificate, Diploma certificate (Path A).
- Experience proof: experience letters, workshop employment/ownership proof, or work references (name + phone of at least one referee).
- Optional: other trade certifications (e.g. brand training, ASE-style certs), workshop photos, GST/shop registration.

**Verification statuses**
`NOT_SUBMITTED` → `PENDING` → `UNDER_REVIEW` → `VERIFIED` | `REJECTED` | `NEEDS_MORE_INFO`
Also `SUSPENDED` (admin action).

**Rules**
- The system computes **eligibility** automatically from declared years of experience + education; admin makes the final decision.
- Phone number must be OTP-verified before submission.
- Re-verification can be triggered by admin; verified badge shows date verified.
- Rejected mechanics see the reason and can resubmit.

## 6. Customer ↔ Mechanic Matching (Key Requirement)

> *"While onboarding, we ask the customer what cars they are interested in buying, and we only show the mechanics that are relevant to those cars."*

**Data**
- Customer: list of **interested cars** → `(make, model?, year_from?, year_to?, fuel_type?, transmission?)`.
- Mechanic: list of **expertise entries** → `(make, models[] or "all models", year_from?, year_to?, fuel_types[])`, plus general specialization tags (engine, transmission, EV/hybrid, electricals, bodywork/accident detection, etc.).

**Match rule**
A mechanic is shown if **at least one** of the customer's interested cars matches **at least one** of the mechanic's expertise entries:
- `make` must match (case-insensitive, normalized from a canonical makes/models table).
- `model`: match if mechanic covers that model **or** "all models" of the make; if customer left model blank, any model of the make matches.
- `year` ranges must overlap (if specified on both sides).
- `fuel_type` must overlap (if specified on both sides).
- Also filter by: **verified = true**, **active = true**, **serves the customer's city** (for in-person inspection; calls are location-independent).

**Ranking** (within matches): number of matched cars → rating → completed inspections → experience years → response time → distance.

**UX details**
- Every mechanic card shows *"Matches: Hyundai Creta, Maruti Swift"* chips so the customer sees why they're shown.
- Customer can edit interested cars at any time (profile → "Cars I'm interested in"); results update immediately.
- **No matches empty state:** show a friendly message and a prominent **"Talk to our representative"** CTA that books a company call.
- There is **no "show all mechanics" toggle** for customers; relevance filtering is a hard rule. (Admins can see everything.)
- Use a canonical `car_makes` / `car_models` reference table to prevent free-text mismatches.

## 7. Feature List

### 7.1 MVP (Phase 1)
- Auth (Google OAuth + email/password), role selection, email verification.
- Customer onboarding with interested cars.
- Mechanic onboarding, profile builder, phone OTP, document upload, verification workflow.
- Matching-based mechanic discovery + filters.
- Mechanic public profile page.
- **Schedule a call** (mechanic or company rep).
- **Book an inspection** with chosen mechanic (date, time, car details, location).
- Mechanic accept/decline/reschedule; booking status tracking.
- Inspection report submission (checklist, rating, verdict, photos).
- Customer views report (web + PDF download).
- Reviews and ratings.
- Notifications (email + in-app; SMS/WhatsApp for reminders if budget allows).
- Admin panel: verification queue, users, bookings, reviews moderation.

### 7.2 Phase 2
- Online payments (escrow-style: pay on booking, release after report), mechanic payouts, refunds, platform commission.
- In-app chat between customer and mechanic (per booking).
- Calendar sync (Google Calendar / .ics).
- Video call links auto-generated (Google Meet / Jitsi / Daily).
- Saved mechanics, saved cars, compare mechanics.
- VIN/registration-number lookup, car-history flags.
- Multi-language (English + Hindi).

### 7.3 Phase 3
- Mechanic subscriptions/featured listing.
- Seller-side "pre-inspected" badge listings.
- Mobile app (React Native) for mechanics on-site (offline checklist, photo capture).
- AI-assisted report summary and repair-cost estimates.
- Referral and loyalty programs.

## 8. Scheduling

### 8.1 "Schedule a call" button
Appears on: mechanic profile, mechanic card, homepage hero, empty states, customer dashboard.

Flow:
1. Click **Schedule a call**.
2. Choose **who**: *this mechanic* (on a mechanic's page) or *our representative* (always available).
3. Pick a date/time slot from the real availability of the chosen party (timezone-aware, default IST).
4. Add a short note (which car, what they want to ask).
5. Confirm → both parties get email/in-app notification with call link or phone-call instructions + calendar `.ics`.
6. Status: `REQUESTED → CONFIRMED → COMPLETED | CANCELLED | NO_SHOW`.

Representative calls are auto-assigned to the next free admin/representative; mechanic calls need mechanic confirmation (auto-confirm if the mechanic enabled it).

### 8.2 Inspection booking
1. Customer opens mechanic profile → **Book inspection**.
2. Enter **car details**: make, model, year, fuel, mileage (optional), registration number or VIN (optional), listing URL (optional), asking price (optional).
3. Enter **seller details & location**: address (map pin), seller contact (optional), notes.
4. Pick date/time from mechanic availability (slot length configurable, default 90 min; travel buffer included).
5. Review price (inspection fee + any travel charge) → confirm (and pay in Phase 2).
6. Mechanic gets request → **accept / decline / propose new time**.
7. Reminders at T-24h and T-2h to both sides.
8. On the day: mechanic marks **Started**, then **Completed** after submitting the report.

**Booking status machine**
`REQUESTED → ACCEPTED → (RESCHEDULE_PROPOSED →) CONFIRMED → IN_PROGRESS → REPORT_SUBMITTED → COMPLETED`
Side exits: `DECLINED`, `CANCELLED_BY_CUSTOMER`, `CANCELLED_BY_MECHANIC`, `NO_SHOW_CUSTOMER`, `NO_SHOW_MECHANIC`, `DISPUTED`.

Cancellation policy and refund rules are configurable by admin.

## 9. Inspection Report (Core Deliverable)

The mechanic examines, tests, rates, and gives a verdict.

**Sections (each scored 1–10 with notes + photos):**
1. Exterior & body (paint, panel gaps, rust, signs of accident repair)
2. Interior & electronics (seats, AC, infotainment, switches, warning lights)
3. Engine (leaks, noises, belts, fluids, compression/idle behaviour)
4. Transmission & clutch
5. Suspension, steering & brakes
6. Tyres & wheels
7. Electrical & battery
8. Undercarriage & chassis
9. **Test drive** (cold start, acceleration, braking, vibrations, handling)
10. Documents check (RC, insurance, service history, odometer consistency) — observation only

**Outputs**
- **Overall rating** (1–10, weighted) and per-section ratings.
- **Verdict**: `RECOMMENDED` / `BUY_WITH_NEGOTIATION` / `NOT_RECOMMENDED`.
- **Red flags** list (e.g. accident history, flood damage, odometer tampering, major mechanical issues).
- **Estimated repair costs** (itemized, with total) and **suggested negotiation range** (optional).
- Photos/videos with captions.
- Mechanic's written summary and remaining-life/maintenance advice.
- Auto-generated, branded **PDF**; immutable after submission (corrections via addendum, with audit trail).

## 10. Mechanic Profile (Fields)

**Identity & contact**
- Display name, photo, bio/tagline, languages spoken.
- **Phone number (mandatory, OTP-verified, never shown publicly)**; email; optional WhatsApp number.

**Expertise**
- **Brand/model expertise entries** (drives matching): make, models, year range, fuel types.
- Specialization tags: engine, transmission, suspension, electricals, AC, body/accident detection, EV/hybrid, diesel, luxury/European, performance.
- Number of cars inspected (platform-computed + self-declared prior).

**Experience & qualifications**
- Total years of experience (declared) and work history (workshop/employer, role, years).
- Education: Matric, Inter, Diploma (institution, year, certificate upload).
- Other certifications.
- Verification badge, date verified, verification path (A/B).

**Business**
- Workshop name & address (if any), service cities/areas + travel radius.
- Inspection fee (base + per-km travel), call consultation fee (or free first call).
- Availability: weekly schedule, time off, lead time, max inspections per day.
- Tools/equipment owned (OBD scanner, paint-thickness meter, compression tester, borescope, etc.) — a trust signal.

**Social proof**
- Ratings & reviews, completed inspections count, response rate/time, repeat customers.
- **Sample (anonymized) reports** opt-in.
- Gallery (workshop/work photos), optional intro video.

**Settings**
- Auto-accept bookings toggle, notification preferences, payout details (Phase 2; stored via payment provider, not raw).

## 11. Customer Profile (Fields)
- Name, photo (optional), email, phone, city.
- **Interested cars** (drives matching).
- Budget range, preferred inspection time windows.
- Booking history, reports, saved mechanics, reviews written.

## 12. Pages & Navigation

**Public**
- Home (hero, how it works, trust/verification explainer, sample report, FAQ, CTA to both roles)
- How it works, Pricing, About, Contact, FAQ, Terms, Privacy
- Sign up / Log in / Forgot password
- "For Mechanics" landing page (earnings, flexibility, requirements, apply)
- Public mechanic profile (visible to logged-in customers matching; indexable only if desired)

**Customer app**
- Onboarding wizard
- Dashboard (upcoming calls/inspections, recent reports)
- Find mechanics (matched list + filters)
- Mechanic profile → Schedule call / Book inspection
- My bookings, booking detail (status timeline, chat in Phase 2)
- Report viewer
- Profile & "Cars I'm interested in"
- Notifications, Settings

**Mechanic app**
- Onboarding & profile builder
- Verification center (status, documents, feedback)
- Dashboard (requests, today's schedule, earnings)
- Availability calendar
- Requests inbox (calls + inspections)
- Booking detail → **Inspection report form** (mobile-friendly, photo capture, offline-tolerant draft)
- Reviews, earnings/payouts (Phase 2), Settings

**Admin**
- Verification queue & document viewer
- Users (customers, mechanics), suspend/unsuspend
- Calls (representative schedule & assignment)
- Bookings & disputes, reviews moderation
- Reference data (makes/models, cities, fees), analytics, audit log

## 13. Data Model (Relational — PostgreSQL)

Keep the base `users` table exactly as sketched (**email + password + role**), then extend with role-specific tables.

```sql
-- Core
users (
  id uuid pk,
  email citext unique not null,
  password_hash text null,              -- null for pure Google OAuth accounts
  role enum('CUSTOMER','MECHANIC','ADMIN') not null,
  email_verified_at timestamptz,
  status enum('ACTIVE','SUSPENDED','DELETED') default 'ACTIVE',
  created_at, updated_at, last_login_at
)

oauth_accounts (
  id, user_id fk, provider ('google'), provider_account_id, unique(provider, provider_account_id)
)

-- Customer
customer_profiles (
  user_id pk fk, full_name, phone null, phone_verified_at null,
  city, state, budget_min, budget_max, onboarding_completed_at, avatar_url
)

customer_interested_cars (
  id, customer_id fk, make_id fk, model_id fk null,
  year_from int null, year_to int null, fuel_type null, transmission null
)

-- Mechanic
mechanic_profiles (
  user_id pk fk,
  full_name, display_name, bio, avatar_url,
  phone text not null,                       -- COMPULSORY
  phone_verified_at timestamptz,             -- required before submitting verification
  whatsapp_number null,
  years_experience int not null,
  languages text[],
  workshop_name null, workshop_address null,
  city, state, service_radius_km int,
  inspection_fee_inr int, call_fee_inr int default 0, travel_fee_per_km_inr int,
  auto_accept boolean default false,
  verification_status enum('NOT_SUBMITTED','PENDING','UNDER_REVIEW','NEEDS_MORE_INFO','VERIFIED','REJECTED','SUSPENDED'),
  verification_path enum('A_DIPLOMA_5Y','B_EXPERIENCE_10Y') null,
  verified_at, verified_by fk null,
  rating_avg numeric(3,2) default 0, rating_count int default 0, inspections_completed int default 0,
  is_active boolean default false             -- true only when VERIFIED and mechanic has enabled profile
)

mechanic_expertise (                           -- drives matching
  id, mechanic_id fk, make_id fk, covers_all_models boolean default false,
  year_from null, year_to null, fuel_types text[]
)
mechanic_expertise_models ( expertise_id fk, model_id fk, pk(expertise_id, model_id) )

mechanic_specializations ( mechanic_id fk, tag text, pk(mechanic_id, tag) )
mechanic_service_areas ( id, mechanic_id fk, city, state )
mechanic_equipment ( id, mechanic_id fk, name )
mechanic_work_history ( id, mechanic_id fk, employer, role, start_year, end_year null, description )

mechanic_education (
  id, mechanic_id fk, level enum('MATRIC','INTER','DIPLOMA','OTHER_CERT'),
  institution, board_or_field, year_completed, document_id fk
)

verification_documents (
  id, mechanic_id fk, type enum('GOVT_ID','MATRIC','INTER','DIPLOMA','EXPERIENCE_PROOF','REFERENCE','OTHER'),
  storage_key, original_filename, mime, uploaded_at, status enum('PENDING','ACCEPTED','REJECTED'), reviewer_note
)

verification_reviews (
  id, mechanic_id fk, admin_id fk, decision enum('APPROVED','REJECTED','NEEDS_MORE_INFO'),
  path_applied null, reason text, created_at
)

mechanic_availability_rules ( id, mechanic_id fk, weekday smallint, start_time, end_time )
mechanic_time_off ( id, mechanic_id fk, starts_at, ends_at, reason )

-- Reference
car_makes ( id, name unique, slug )
car_models ( id, make_id fk, name, slug, body_type, unique(make_id, name) )
cities ( id, name, state, lat, lng )

-- Scheduling
call_bookings (
  id, customer_id fk, with_type enum('MECHANIC','REPRESENTATIVE'),
  mechanic_id fk null, representative_id fk null,
  scheduled_start timestamptz, scheduled_end timestamptz,
  note text, meeting_url null,
  status enum('REQUESTED','CONFIRMED','COMPLETED','CANCELLED','NO_SHOW'),
  created_at
)

inspection_bookings (
  id, customer_id fk, mechanic_id fk,
  car_make_id fk, car_model_id fk, car_year int, fuel_type, mileage_km null,
  registration_no null, vin null, listing_url null, asking_price_inr null,
  location_address, location_lat, location_lng, seller_contact_name null, seller_contact_phone null,
  scheduled_start timestamptz, scheduled_end timestamptz,
  status enum('REQUESTED','ACCEPTED','RESCHEDULE_PROPOSED','CONFIRMED','IN_PROGRESS',
              'REPORT_SUBMITTED','COMPLETED','DECLINED','CANCELLED_BY_CUSTOMER',
              'CANCELLED_BY_MECHANIC','NO_SHOW_CUSTOMER','NO_SHOW_MECHANIC','DISPUTED'),
  fee_inr int, travel_fee_inr int, platform_fee_inr int, total_inr int,
  payment_status enum('UNPAID','PAID','REFUNDED','PARTIAL') default 'UNPAID',
  created_at, updated_at
)
booking_events ( id, booking_id, booking_type, actor_id, from_status, to_status, note, created_at )  -- audit trail

-- Reports & reviews
inspection_reports (
  id, booking_id unique fk, mechanic_id fk,
  overall_rating numeric(3,1), verdict enum('RECOMMENDED','BUY_WITH_NEGOTIATION','NOT_RECOMMENDED'),
  summary text, red_flags text[], estimated_repair_cost_inr int, suggested_negotiation_min_inr null,
  suggested_negotiation_max_inr null, test_drive_done boolean, odometer_reading_km int,
  pdf_storage_key null, submitted_at, locked boolean default true
)
report_sections ( id, report_id fk, section_key text, score smallint, notes text )
report_items ( id, report_id fk, section_key, item text, condition enum('GOOD','FAIR','POOR','NOT_CHECKED'), repair_cost_inr null, note )
report_media ( id, report_id fk, section_key null, storage_key, caption, type enum('PHOTO','VIDEO') )
report_addenda ( id, report_id fk, mechanic_id fk, text, created_at )

reviews (
  id, booking_id unique fk, customer_id fk, mechanic_id fk,
  rating smallint check 1..5, comment, mechanic_reply null, status enum('VISIBLE','HIDDEN'), created_at
)

-- Platform
notifications ( id, user_id fk, type, title, body, data jsonb, read_at null, created_at )
payments ( id, booking_id, provider, provider_ref, amount_inr, status, created_at )   -- Phase 2
audit_logs ( id, actor_id, action, entity_type, entity_id, metadata jsonb, ip, created_at )
```

**Indexes:** `mechanic_expertise(make_id)`, `mechanic_profiles(city, is_active)`, `customer_interested_cars(customer_id, make_id)`, `inspection_bookings(mechanic_id, scheduled_start)`, GIN on specialization tags if arrays.

## 14. API Surface (REST, versioned `/api/v1`)

**Auth:** `POST /auth/register`, `POST /auth/login`, `GET /auth/google`, `GET /auth/google/callback`, `POST /auth/select-role`, `POST /auth/verify-email`, `POST /auth/forgot-password`, `POST /auth/reset-password`, `POST /auth/logout`, `GET /me`

**Reference:** `GET /makes`, `GET /makes/:id/models`, `GET /cities`

**Customer:** `PUT /customer/profile`, `GET/POST/PUT/DELETE /customer/interested-cars`, `POST /customer/onboarding/complete`, `GET /customer/dashboard`

**Discovery:** `GET /mechanics` (auto-scoped by the logged-in customer's interested cars; supports city, rating, price, specialization, sort), `GET /mechanics/:id`

**Mechanic:** `PUT /mechanic/profile`, `POST /mechanic/phone/send-otp`, `POST /mechanic/phone/verify-otp`, `CRUD /mechanic/expertise`, `CRUD /mechanic/education`, `POST /mechanic/documents` (signed upload), `POST /mechanic/verification/submit`, `GET /mechanic/verification/status`, `CRUD /mechanic/availability`, `GET /mechanic/requests`

**Calls:** `GET /calls/slots?with=mechanic|representative&mechanicId=`, `POST /calls`, `PATCH /calls/:id` (confirm/cancel/reschedule)

**Inspections:** `GET /inspections/slots?mechanicId=`, `POST /inspections`, `PATCH /inspections/:id/(accept|decline|propose|confirm|cancel|start)`, `GET /inspections/:id`

**Reports:** `POST /inspections/:id/report` (draft/save/submit), `POST /reports/:id/media`, `GET /reports/:id`, `GET /reports/:id/pdf`, `POST /reports/:id/addendum`

**Reviews:** `POST /inspections/:id/review`, `POST /reviews/:id/reply`

**Admin:** `GET /admin/verifications`, `POST /admin/verifications/:mechanicId/decision`, `GET /admin/documents/:id` (signed URL), `GET/PATCH /admin/users`, `GET /admin/bookings`, `PATCH /admin/reviews/:id`, `CRUD /admin/reference/*`

All endpoints: input validation (Zod/Pydantic), consistent error format, role-based authorization, pagination, idempotency keys on booking and payment creation.

## 15. Recommended Tech Stack (swappable)

| Layer | Choice |
|---|---|
| Frontend | **Next.js (App Router) + TypeScript**, Tailwind CSS, shadcn/ui as a base only, React Hook Form + Zod, TanStack Query |
| Backend | Next.js route handlers/server actions **or** a separate FastAPI service; start monolithic |
| DB | **PostgreSQL** + Prisma (or Drizzle) migrations |
| Auth | Auth.js (NextAuth) with Google provider + credentials (argon2/bcrypt) |
| Storage | S3-compatible (Cloudflare R2 / AWS S3 / Supabase Storage), private bucket + signed URLs for documents |
| Phone OTP / SMS | Twilio Verify, MSG91, or Firebase Phone Auth |
| Email | Resend / SES |
| Realtime/Notifications | In-app via polling or SSE first; WebSockets/Pusher in Phase 2 |
| Jobs | BullMQ or Inngest/Trigger.dev (reminders, PDF generation, emails) |
| PDF | Playwright/Puppeteer HTML-to-PDF or `@react-pdf/renderer` |
| Maps | Google Maps / Mapbox (address autocomplete, distance) |
| Payments (Phase 2) | Razorpay |
| Video calls (Phase 2) | Google Meet link generation, Daily, or Jitsi |
| Hosting | Vercel + managed Postgres (Neon/Supabase), or a single Docker Compose on a VPS |
| Observability | Sentry, structured logs, uptime checks |
| Testing | Vitest/Jest, Playwright E2E, seed scripts |

## 16. Security, Privacy & Compliance

- Passwords hashed with argon2id; never logged.
- Verification documents are **private**, encrypted at rest, access via short-lived signed URLs, **admin-only** viewing, access logged.
- Mechanic **phone numbers never shown publicly**; contact happens through platform bookings/masked calls.
- RBAC enforced server-side on every route; row-level ownership checks (customers only see their own bookings/reports).
- CSRF protection, secure cookies, CSP headers, rate limiting, bot protection on sign-up/OTP endpoints.
- File upload validation (type, size, malware scan optional), image EXIF stripping for public images.
- OTP rate limits, expiry and attempt caps.
- Compliance: consent and privacy policy aligned with India's DPDP Act, data deletion/export on request, terms of service with inspection disclaimers (inspection is an expert opinion, not a warranty; platform is a marketplace).
- Reviews only from customers with a **completed** booking; fraud checks (mechanic can't review/self-book).
- Audit log for admin actions and verification decisions.

## 17. Non-Functional Requirements

- Mobile-first (mechanics will use phones on-site); responsive down to 360px.
- Core pages LCP < 2.5s on mid-range mobile; image optimization everywhere.
- WCAG 2.1 AA accessibility.
- Timezone-aware scheduling (store UTC, display in user's tz, default Asia/Kolkata).
- Daily DB backups, tested restore.
- Environments: local, staging, production, with seeded demo data on non-prod.

## 18. Metrics to Track
Sign-ups by role, onboarding completion rate, mechanic verification turnaround, match-rate (customers seeing ≥1 mechanic), call-to-booking conversion, booking acceptance rate, report turnaround time, average rating, repeat usage, cancellation/no-show rates, revenue and take-rate.

## 19. Build Roadmap

| Phase | Scope |
|---|---|
| **0 — Foundation** (week 1) | Repo, CI, design tokens, DB schema + migrations, seed data (makes/models/cities), auth skeleton |
| **1 — Accounts & Onboarding** (weeks 2–3) | Google + email auth, role selection, customer onboarding wizard, mechanic profile builder, phone OTP, document upload |
| **2 — Verification & Admin** (week 4) | Verification workflow, admin panel (queue, decisions), mechanic public profile |
| **3 — Discovery & Scheduling** (weeks 5–6) | Matching engine, mechanic listing + filters, availability, call scheduling, inspection booking and state machine |
| **4 — Inspection & Reports** (weeks 7–8) | Report form, media upload, PDF generation, customer report viewer, reviews |
| **5 — Polish & Launch** (weeks 9–10) | Notifications/reminders, SEO pages, E2E tests, security review, performance pass, soft launch in one city |
| **6 — Phase 2 features** | Payments, chat, video calls, calendar sync, VIN lookup |

## 20. Open Questions (decide before or during build)
1. Business model: per-inspection commission, flat platform fee, or mechanic subscription?
2. Launch geography (single city first is strongly recommended).
3. Who is liable if an inspection misses a defect? Needs legal-reviewed terms.
4. Are company representatives paid staff using the same app, or an external call-center tool?
5. Should the first consultation call with the company be free?
6. Do we allow sellers/dealers to request inspections too, or only buyers?

---

# PART 2 — PROMPT FOR THE AI BUILD AGENT

Copy everything inside the block below into your AI agent (Claude Code, Cursor, etc.). Keep Part 1 of this file in the repo as `PLAN.md` so the agent can refer to it.

````markdown
# ROLE
You are a senior full-stack engineer and product-minded designer. You will build a production-quality web application end to end: planning, database, backend, frontend, tests, and documentation. Work autonomously, make sensible decisions, and keep a running log of decisions in `DECISIONS.md`. The full product plan is in `PLAN.md` — treat it as the source of truth for scope, data model, flows, and rules. If this prompt and `PLAN.md` conflict, follow this prompt and note the conflict in `DECISIONS.md`.

# ⚠️ FRONTEND REQUIREMENT (MANDATORY)
**Use the `impeccable` skill to build the entire front end.** Before writing any UI code, load/read the impeccable skill and follow its guidance for every page, component, layout, typography, color, spacing, motion, and interaction. Do not ship generic template-looking UI. Every screen must be intentionally designed, polished, accessible, and responsive (mobile-first). If the impeccable skill is not available in your environment, stop and tell me instead of silently substituting something else.

# PRODUCT SUMMARY
A marketplace that connects people who want to buy a **secondhand car** with **verified mechanics** who inspect the car before purchase.

- Two public roles: **Customer** and **Mechanic**. Plus an internal **Admin / company representative** role.
- Sign-up with **Google OAuth** or **email + password**. User picks a role at sign-up. Base user record = email + password (nullable for OAuth) + role.
- **Mechanics must provide a phone number (compulsory, OTP-verified)** and submit qualifications for verification. They carry a verification status and specializations.
- **Mechanic verification rule:** Matric + Inter + Diploma + **5 years** experience, **OR** **10 years** experience without a diploma. Admin makes the final decision; the system computes eligibility automatically.
- Mechanics have a full profile: expertise (brands/models/years/fuel), specializations, experience, work history, education, service areas, fees, availability, equipment, bio, photo, ratings/reviews, sample reports.
- **Customer onboarding asks which cars they are interested in buying. Customers only ever see mechanics relevant to those cars** (match on make, model/all-models, year-range overlap, fuel overlap, plus verified + active + serves the customer's city). No "show all" option for customers. If no match, show an empty state with a "Talk to our representative" CTA.
- Customers can **schedule a call** with a mechanic or with a company representative, via a clear "Schedule a call" button.
- Customers can **book an in-person inspection** with a chosen mechanic at any available time. The mechanic examines, test-drives, **rates the car**, and gives a **verdict** (Recommended / Buy with negotiation / Not recommended) in a structured **inspection report** with scores, photos, red flags, estimated repair costs, and a downloadable PDF.
- After completion, the customer can review/rate the mechanic.
- Admin panel for verification queue, users, bookings, reviews moderation, reference data.

# TECH STACK (use unless you have a strong reason not to; log deviations)
- Next.js (App Router) + TypeScript, Tailwind CSS, React Hook Form + Zod, TanStack Query. (shadcn/ui may be used only as unstyled primitives and must be restyled per impeccable guidance.)
- PostgreSQL with Prisma (migrations + seed).
- Auth.js with Google provider + credentials provider (argon2id hashing), email verification, password reset.
- S3-compatible storage with private bucket + signed URLs (use a local/MinIO or filesystem adapter in dev).
- Phone OTP behind a provider interface (Twilio Verify / MSG91); implement a **mock provider for dev** that logs OTP to the console.
- Email behind a provider interface (Resend/SES); dev mock writes to console/MailHog.
- Background jobs for reminders, emails, PDF generation (BullMQ or Inngest; dev-friendly setup).
- PDF generation for inspection reports (server-side HTML-to-PDF).
- Maps/address autocomplete behind an interface (Google Maps/Mapbox); degrade gracefully without a key.
- Testing: Vitest for unit/integration, Playwright for E2E.
- Docker Compose for local dev (app, Postgres, MinIO, mail catcher, Redis if needed).

# WHAT TO BUILD (MVP — Phase 1 in PLAN.md)
Build all of the following, fully working and wired end to end:

1. **Auth & roles**
   - Register/login with email+password and Google OAuth; role selection (Customer/Mechanic) including after the Google callback; email verification; forgot/reset password; secure sessions; rate limiting.
   - Admin users created via seed/CLI only.
2. **Reference data**
   - Seed `car_makes`, `car_models` (a realistic list of cars popular in India, extensible), and `cities`.
3. **Customer onboarding wizard**
   - Steps: city → interested cars (multi-add: make → model optional → year range optional → fuel optional) → budget (optional) → phone (optional). Cannot skip the interested-cars step. Persist progress. Editable later from profile.
4. **Mechanic onboarding & profile builder**
   - Multi-step: personal details + **compulsory phone with OTP** → experience & work history → education → **brand/model expertise entries** → specializations/equipment → service areas, fees, availability → document upload → submit for verification.
   - Verification center showing status, per-document state, admin feedback, resubmission.
   - Profile hidden from customers until **VERIFIED**.
5. **Verification engine + admin review**
   - Eligibility computation for Path A (Matric+Inter+Diploma+≥5y) and Path B (≥10y).
   - Admin queue, document viewer via signed URLs, approve / reject (with reason) / request more info, audit log.
6. **Matching & discovery**
   - Implement the match rule exactly as in `PLAN.md §6` as a well-tested, isolated service (`matchMechanics(customerId, filters)`), with ranking and "why matched" chips. Add unit tests covering make/model/all-models/year-overlap/fuel-overlap/city/verified/inactive edge cases.
   - Listing page with filters (rating, price, specialization, city, sort) and a detailed public mechanic profile.
7. **Scheduling**
   - **Schedule a call** (mechanic or company representative): slot generation from availability rules minus time-off minus existing bookings, timezone-safe (store UTC, default Asia/Kolkata), confirmation flow, `.ics` download, notifications.
   - **Book inspection**: car details form, location (address + optional map pin), slot selection with travel buffer, fee summary, mechanic accept/decline/propose-new-time, full status machine with `booking_events` audit trail, reminders at T-24h and T-2h, cancellation rules.
   - Prevent double-booking with DB-level constraints/transactions.
8. **Inspection report**
   - Mobile-friendly stepper for the 10 sections in `PLAN.md §9` with per-item condition, per-section score, notes, and photo/video upload; autosave drafts; overall rating + verdict + red flags + repair cost estimate + negotiation range; submit locks the report (corrections via addendum); PDF generation; customer report viewer + download.
9. **Reviews**
   - Only from customers with completed bookings; one per booking; mechanic reply; admin moderation; rating aggregates update on mechanic profile.
10. **Notifications**
    - In-app notification center + emails for: registration, verification outcomes, booking events, reminders, report ready.
11. **Admin panel**
    - Verification queue, users, bookings, calls, reviews moderation, reference data CRUD, basic metrics.
12. **Marketing/public pages**
    - Home, How it works, For Mechanics, Pricing, FAQ, About, Contact, Terms, Privacy. Strong trust/verification messaging and a sample report preview.

Phase 2/3 items (payments, chat, video-call links, VIN lookup, mobile app) are **out of scope** for now, but design the code (provider interfaces, booking `payment_status`, etc.) so they can be added without rewrites.

# ENGINEERING RULES
- **Security:** argon2id; RBAC enforced server-side on every route/action; row-level ownership checks; zod validation on all inputs; CSRF/CORS/CSP headers; rate limiting on auth, OTP, and booking endpoints; private signed-URL access to verification documents (admin only) and audit logging of access; **never expose mechanic phone numbers publicly**; strip EXIF from public images; validate upload type/size.
- **Data integrity:** use transactions, unique constraints, and foreign keys; idempotency keys for booking creation; soft-delete where appropriate.
- **Architecture:** clean modular structure (feature folders: auth, customers, mechanics, verification, matching, scheduling, inspections, reports, reviews, notifications, admin). Business logic in services, not in route handlers or components. Provider interfaces for SMS, email, storage, maps, PDF so they can be swapped.
- **Quality:** strict TypeScript, ESLint + Prettier, no `any` without justification, meaningful error handling and user-friendly error states, loading/empty/error/skeleton states on every data-driven screen.
- **Accessibility & responsiveness:** WCAG 2.1 AA, keyboard navigable, proper focus states, labels, ARIA where needed, mobile-first (360px+).
- **Performance:** server components where sensible, image optimization, pagination, DB indexes per `PLAN.md §13`.
- **Testing:** unit tests for matching, eligibility, slot generation, booking state machine, report scoring; integration tests for key API flows; Playwright E2E for: customer sign-up → onboarding → see only matching mechanics → book call → book inspection; mechanic sign-up → verification submit → admin approve → accept booking → submit report → customer views report.
- **Dev experience:** `docker compose up` starts everything; `npm run seed` creates demo data (admin, several verified/pending/rejected mechanics across brands and cities, customers with different interested cars, sample bookings and a sample report); `.env.example` fully documented; clear `README.md` (setup, scripts, architecture, env vars, how to swap providers).

# FRONTEND / DESIGN DIRECTION
- **Use the `impeccable` skill for all front-end work** (design system, typography, color, layout, components, motion, forms, empty/error states, responsive behavior).
- Brand feel: **trustworthy, expert, transparent, modern** — think "a calm, confident automotive expert", not a flashy car-ad site. Avoid generic stock-SaaS and purple-gradient defaults.
- Make the **verification badge**, **match reasons**, **inspection verdict**, and **report scores** visually distinctive and instantly understandable (e.g., clear verdict states with color + icon + text, never color alone).
- The mechanic's inspection report form must feel excellent on a phone in a garage/street: large tap targets, camera-first photo capture, progress indicator, autosave.
- Define design tokens (color, type scale, spacing, radius, elevation, motion) once and reuse them throughout. Support light mode at minimum; dark mode if the impeccable skill's approach makes it straightforward.
- Include meaningful microinteractions, but respect `prefers-reduced-motion`.

# WORKFLOW (follow in order)
1. Read `PLAN.md` fully. Write a short implementation plan and file/folder structure to `DECISIONS.md`. Ask me questions **only** for true blockers; otherwise decide and log it.
2. Scaffold the repo, tooling, Docker Compose, CI (lint + typecheck + test).
3. **Load the impeccable skill**, then define the design system/tokens and base layout components before building screens.
4. Implement in the phase order of `PLAN.md §19` (Foundation → Accounts & Onboarding → Verification & Admin → Discovery & Scheduling → Inspection & Reports → Polish). After each phase: run tests, lint, typecheck, and a manual smoke pass; commit with clear messages.
5. Seed realistic data and verify the full end-to-end journeys listed under Testing.
6. Finish with: README, `.env.example`, a "known limitations / next steps" section listing Phase 2 work, and a short demo script describing how to click through each role's journey.

# DEFINITION OF DONE
- All 12 MVP areas above work end to end locally via `docker compose up` + `npm run seed`.
- A customer sees **only** mechanics whose expertise matches their interested cars, proven by automated tests.
- A mechanic cannot be seen or booked until verified; the 5-year-with-diploma / 10-year-without-diploma rule is enforced in eligibility checks and tested.
- Mechanic phone is mandatory, OTP-verified, and never publicly exposed.
- Customers can schedule a call (mechanic or representative) and book an inspection; mechanics can accept/decline/reschedule; reports can be submitted, locked, and downloaded as PDF; customers can review.
- UI built following the impeccable skill, responsive, accessible, with all loading/empty/error states.
- Lint, typecheck, unit, integration, and E2E tests pass in CI.
- Documentation is complete and a new developer can run the project in under 15 minutes.

Begin now. Start with step 1.
````

---

*End of document.*
