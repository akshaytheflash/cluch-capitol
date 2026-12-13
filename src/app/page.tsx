import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Camera,
  Check,
  ClipboardCheck,
  FileText,
  GraduationCap,
  PhoneCall,
  ShieldCheck,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import MatchForm from "@/components/match-form";

const SCORE_ROWS: Array<[string, number, string]> = [
  ["Exterior & body", 8, "Good"],
  ["Interior & electronics", 8, "Good"],
  ["Engine", 7, "Fair"],
  ["Transmission & clutch", 8, "Good"],
  ["Suspension, steering & brakes", 6, "Fair"],
  ["Tyres & wheels", 5, "Poor"],
  ["Electrical & battery", 7, "Fair"],
  ["Undercarriage & chassis", 8, "Good"],
  ["Test drive", 7, "Fair"],
  ["Documents observed", 9, "Good"],
];

const STEPS: Array<[string, string, string]> = [
  [
    "Tell us the cars you’re eyeing",
    "Make, model, fuel, year range — add every serious candidate. Two minutes, no account maze.",
    "This one step drives everything. We won’t show you mechanics for cars you aren’t considering.",
  ],
  [
    "See only mechanics who know that car",
    "Verified expertise matched against your list, serving your city. Every profile shows why it matched.",
    "No catalogue. No “show all” toggle. If nobody matches, a representative call is the fallback.",
  ],
  [
    "Book the check before you pay",
    "A call first, or an in-person inspection at the seller’s place. You see the fee before you confirm.",
    "The mechanic examines, test-drives, photographs, and scores ten sections.",
  ],
  [
    "Get a verdict you can negotiate with",
    "Overall score, red flags, estimated repairs, and one of three verdicts — in a report you can keep.",
    "Recommended, buy with negotiation, or not recommended. Plain words, backed by photos.",
  ],
];

const FAQS: Array<[string, string]> = [
  [
    "Why can’t I just browse all mechanics?",
    "Because an unrelated specialist wastes your time and theirs. On Cluch Capitol your shortlist of cars filters discovery first — relevance is the product, not a filter you can switch off.",
  ],
  [
    "How is a mechanic verified?",
    "Two paths, checked by our team from real documents: Matric + Inter + a mechanical/automobile diploma with 5 years of experience, or 10 years of experience without a diploma. Mechanics also upload a photo and pass a short proficiency test. A phone number is compulsory and never shown publicly. Profiles stay invisible until verification passes.",
  ],
  [
    "What does the inspection cover?",
    "Ten scored sections: exterior and body, interior and electronics, engine, transmission, suspension/steering/brakes, tyres, electrical, undercarriage, a real test drive, and documents observed. Expect photos, red flags, and an itemised repair estimate in the report.",
  ],
  [
    "What does an inspection cost?",
    "Each mechanic sets their own inspection and call fees, shown on their profile before you book. We are not publishing a single platform price while supply is being verified in Delhi.",
  ],
  [
    "Can sellers book inspections too?",
    "Launch is built for buyers making a purchase decision. Whether sellers and dealers can request inspections is an open decision we have not made — so we are not selling it today.",
  ],
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:text-taxi focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 bg-taxi border-b-[3px] border-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 sm:px-8 sm:py-3">
          <a
            href="#top"
            className="font-display uppercase text-2xl sm:text-[28px] leading-none tracking-wide"
          >
            Cluch <span className="text-alert-dark">Capitol</span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-7 text-lg font-semibold md:flex">
            <a className="hover:underline underline-offset-4" href="#how">How matching works</a>
            <a className="hover:underline underline-offset-4" href="#sample">Sample report</a>
            <a className="hover:underline underline-offset-4" href="#mechanics">For mechanics</a>
            <a className="hover:underline underline-offset-4" href="#faq">FAQ</a>
          </nav>
          <span className="flex items-center gap-4">
            <a className="hover:underline underline-offset-4 hidden sm:inline" href="/login">Log in</a>
            <a
              href="/signup?role=CUSTOMER"
              className="notched bg-ink text-paper font-display uppercase px-5 py-2.5 text-lg hover:bg-alert-dark transition-colors"
            >
              Get matched
            </a>
          </span>
        </div>
      </header>

      <main id="main">
        {/* ── Hero poster ─────────────────────────────────────────────── */}
        <section id="top" className="halftone bg-taxi overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 pt-6 pb-12 sm:px-8 sm:pt-8 sm:pb-14">
            <div className="grid gap-6 lg:grid-cols-[1.45fr_0.9fr] lg:gap-x-14 lg:gap-y-4">
              <div className="order-1">
                <div className="-rotate-2 origin-left">
                  <h1 className="font-display uppercase leading-[0.88] tracking-[-0.01em] text-[clamp(3.1rem,10.5vw,6rem)]">
                    Don’t buy
                    <br />
                    it{" "}
                    <span className="bg-ink text-taxi px-3 box-decoration-clone">
                      blind.
                    </span>
                  </h1>
                  <p className="band-in relative z-10 -mt-3 ml-1 inline-block bg-alert-bright text-white font-display uppercase tracking-wide text-[clamp(1.5rem,3.2vw,2.4rem)] leading-none px-5 py-3 sm:-mt-5">
                    Check it first.
                  </p>
                </div>
                <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-ink/85 sm:mt-6 sm:text-xl">
                  A Delhi listing won’t tell you about accident repairs, flood
                  damage, or a rolled-back odometer. A verified mechanic who
                  knows that exact car will — before you pay.
                </p>
                <p className="mt-6 hidden flex-wrap gap-2 font-data text-base font-bold tracking-wide sm:flex">
                  <span className="border-2 border-ink bg-paper px-2.5 py-1">DL · DELHI</span>
                  <span className="border-2 border-ink bg-paper px-2.5 py-1">VERIFIED MECHANICS</span>
                  <span className="border-2 border-ink bg-ink text-taxi px-2.5 py-1">SAMPLE 7.8/10 INSIDE</span>
                </p>
              </div>

              <aside className="order-4 rotate-1 self-start border-[3px] border-ink bg-paper p-5 lg:order-2">
                <h2 className="font-display uppercase text-2xl leading-tight sm:text-[28px]">
                  Built for Delhi buyers.
                  <br />
                  Made for a verdict.
                </h2>
                <ul className="mt-4 space-y-2 text-base text-ink/85 sm:space-y-3 sm:text-lg">
                  <li className="flex gap-3">
                    <BadgeCheck aria-hidden className="mt-1 shrink-0 text-alert-dark" size={22} />
                    <span>
                      <strong className="text-ink">Verified before visible.</strong>{" "}
                      Diploma + 5 years, or 10 years of experience — checked from documents.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Wrench aria-hidden className="mt-1 shrink-0 text-alert-dark" size={22} />
                    <span>
                      <strong className="text-ink">Matched to your car.</strong>{" "}
                      You only see mechanics who cover the make and model on your list.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <ClipboardCheck aria-hidden className="mt-1 shrink-0 text-alert-dark" size={22} />
                    <span>
                      <strong className="text-ink">Scored, photographed, signed off.</strong>{" "}
                      Ten sections, red flags, repair estimates, one clear verdict.
                    </span>
                  </li>
                </ul>
                <p className="mt-4 inline-block -rotate-2 border-[3px] border-alert-dark px-3 py-1.5 font-display uppercase text-alert-dark text-lg">
                  Sample report · 7.8/10 · Illustrative
                </p>
              </aside>

              <div className="order-2 lg:order-3 lg:col-span-2">
                <MatchForm />
              </div>

              <div className="order-3 flex flex-wrap items-center justify-between gap-3 border-[3px] border-ink bg-paper px-5 py-3 sm:px-6 lg:order-4 lg:col-span-2">
              <p className="text-base sm:text-lg">
                <strong className="font-display uppercase text-xl tracking-wide">
                  Mechanic?{" "}
                </strong>
                <span className="hidden sm:inline">
                  Diploma + 5 years, or 10 years’ experience, gets you verified
                  and booked.
                </span>
              </p>
              <a
                href="#mechanics"
                className="notched inline-flex items-center gap-2 bg-ink text-paper font-display uppercase text-lg px-6 py-2.5 hover:bg-alert-dark transition-colors"
              >
                Get verified
                <ArrowRight aria-hidden size={20} />
              </a>
              </div>
            </div>
          </div>
        </section>

        <div aria-hidden className="bg-ink text-taxi py-3">
          <p className="px-4 text-center font-display uppercase text-lg leading-snug tracking-wide text-balance sm:text-xl">
            Verified or invisible • Matched to your car • Scored verdict • Delhi first •
          </p>
        </div>

        {/* ── How matching works ──────────────────────────────────────── */}
        <section id="how" className="scroll-mt-20 bg-paper">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.25fr_0.95fr]">
            <div>
              <h2 className="font-display uppercase leading-[0.95] text-[clamp(2.6rem,6vw,4.4rem)]">
                Only mechanics
                <br />
                who know
                <br />
                <span className="text-alert-dark">your car.</span>
              </h2>
              <p className="mt-6 max-w-[62ch] text-xl leading-relaxed text-ink/85">
                Most marketplaces show you everyone and let you gamble. We ask
                first which cars you are actually considering — then the list
                builds itself around that answer.
              </p>
              <ol className="mt-10">
                {STEPS.map(([title, body, note], i) => (
                  <li
                    key={title}
                    className="flex gap-5 border-t-[3px] border-ink py-6 last:border-b-[3px]"
                  >
                    <span
                      aria-hidden
                      className="font-display text-2xl h-fit bg-taxi border-2 border-ink px-2.5 py-1 tabular-nums"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display uppercase text-2xl">{title}</h3>
                      <p className="mt-2 max-w-[62ch] text-lg text-ink/85">{body}</p>
                      <p className="mt-1.5 max-w-[62ch] font-semibold text-ink">{note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="self-start bg-ink text-paper p-7 sm:p-8 lg:sticky lg:top-28">
              <h3 className="font-display uppercase text-3xl text-taxi">
                The match rule
              </h3>
              <ul className="mt-6 space-y-5 text-lg text-paper/90">
                {[
                  "Make must match exactly — from a fixed list, never free text.",
                  "Model matches if the mechanic covers it, or every model of that make.",
                  "Year and fuel ranges must overlap yours.",
                  "Mechanic is verified, active, and serves your city.",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <Check aria-hidden className="mt-1 shrink-0 text-taxi" size={22} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t-2 border-paper/30 pt-6 font-display uppercase text-2xl leading-snug">
                No catalogue.
                <br />
                No show-all toggle.
              </p>
              <p className="mt-3 text-paper/75">
                Ranking then weighs matched cars, rating, completed
                inspections, experience, and response time.
              </p>
            </aside>
          </div>
        </section>

        {/* ── Sample report ───────────────────────────────────────────── */}
        <section id="sample" className="halftone scroll-mt-20 bg-taxi">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
              <h2 className="font-display uppercase leading-[0.95] text-[clamp(2.6rem,6vw,4.4rem)]">
                A verdict,
                <br />
                not an opinion.
              </h2>
              <p className="mb-2 border-[3px] border-ink bg-paper px-3 py-1.5 font-display uppercase">
                Sample · Illustrative
              </p>
            </div>
            <p className="mt-5 max-w-[68ch] text-xl leading-relaxed text-ink/85">
              This is the shape of every Cluch Capitol report: ten sections
              scored out of ten, photographs attached, red flags named, repair
              costs estimated — ending in words you can act on.
            </p>

            <article className="mt-10 -rotate-[0.5deg] border-[3px] border-ink bg-paper p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b-[3px] border-ink pb-5 font-data text-base sm:text-lg">
                <span className="font-bold">SAMPLE CAR</span>
                <span>Hyundai Creta 2021</span>
                <span>Petrol automatic</span>
                <span>Delhi</span>
                <span className="tabular-nums">48,200 km shown</span>
              </div>

              <div className="grid gap-10 pt-7 lg:grid-cols-[1.35fr_0.85fr]">
                <div>
                  <h3 className="font-display uppercase text-2xl">
                    Section scores
                  </h3>
                  <ul className="mt-4">
                    {SCORE_ROWS.map(([name, score, state]) => (
                      <li
                        key={name}
                        className="flex items-baseline justify-between gap-4 border-b-2 border-ink/15 py-2.5"
                      >
                        <span className="text-lg text-ink/90">{name}</span>
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`font-display uppercase text-base ${
                              state === "Poor" ? "text-alert-dark" : "text-ink/70"
                            }`}
                          >
                            {state}
                          </span>
                          <span className="font-display text-2xl tabular-nums">
                            {score}
                            <span className="text-ink/50 text-lg">/10</span>
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-center gap-2 text-ink/70">
                    <Camera aria-hidden size={20} className="text-alert-dark" />
                    Sample photos and mechanic notes attach to every section in
                    the real report.
                  </p>
                </div>

                <div>
                  <p className="inline-block -rotate-2 border-4 border-alert-dark px-4 py-2 font-display uppercase text-2xl text-alert-dark">
                    Buy with negotiation
                  </p>
                  <p className="mt-5 font-display text-7xl leading-none tabular-nums">
                    7.8<span className="text-3xl text-ink/50">/10</span>
                  </p>
                  <h3 className="mt-7 font-display uppercase text-2xl">
                    Red flags
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-lg text-ink/90">
                    <li className="flex gap-2.5">
                      <TriangleAlert aria-hidden className="mt-1 shrink-0 text-alert-dark" size={20} />
                      Front-right tyre wearing unevenly — alignment check advised.
                    </li>
                    <li className="flex gap-2.5">
                      <TriangleAlert aria-hidden className="mt-1 shrink-0 text-alert-dark" size={20} />
                      Battery health low; budget a replacement within a year.
                    </li>
                  </ul>
                  <dl className="mt-7 space-y-2 border-t-2 border-ink/20 pt-5 text-lg">
                    <div className="flex justify-between tabular-nums">
                      <dt className="text-ink/75">Estimated repairs (sample)</dt>
                      <dd className="font-bold">₹46,000</dd>
                    </div>
                    <div className="flex justify-between tabular-nums">
                      <dt className="text-ink/75">Suggested negotiation (sample)</dt>
                      <dd className="font-bold">₹25,000–40,000</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <details className="mt-8 border-t-[3px] border-ink pt-5">
                <summary className="cursor-pointer font-display uppercase text-xl hover:text-alert-dark">
                  Read the sample mechanic’s notes
                </summary>
                <p className="mt-4 max-w-[72ch] text-lg leading-relaxed text-ink/85">
                  “Cold-started cleanly, no smoke. Paint readings are factory on
                  every panel we measured, gaps even. The car has been looked
                  after — what stops a straight “recommended” is the front-right
                  tyre wear and a tired battery. Neither is a deal-breaker.
                  Price the tyres and battery into your offer and this is a
                  sound buy.” — Sample report, illustrative only.
                </p>
              </details>
            </article>

            <a
              href="#match"
              className="notched mt-9 inline-flex items-center gap-2 bg-alert text-white font-display uppercase text-xl px-7 py-4 hover:bg-alert-dark transition-colors"
            >
              Get your car checked first
              <ArrowRight aria-hidden size={22} />
            </a>
          </div>
        </section>

        {/* ── For mechanics ───────────────────────────────────────────── */}
        <section id="mechanics" className="scroll-mt-20 bg-ink text-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
            <h2 className="font-display uppercase leading-[0.95] text-[clamp(2.6rem,6vw,4.4rem)] text-taxi">
              Know cars?
              <br />
              Get verified. Get booked.
            </h2>
            <p className="mt-5 max-w-[68ch] text-xl leading-relaxed text-paper/85">
              No profile goes live until verification passes — that is what
              makes buyers trust the badge, and the badge worth earning.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <article className="border-[3px] border-paper p-7">
                <p className="flex items-center gap-2 font-display uppercase text-xl text-taxi">
                  <GraduationCap aria-hidden size={24} /> Path A — Qualified
                </p>
                <p className="mt-4 font-display uppercase text-3xl leading-tight">
                  Matric + Inter + Diploma
                  <br />
                  + 5 years’ experience
                </p>
                <p className="mt-4 text-lg text-paper/85">
                  Mechanical or automobile diploma required, with certificates
                  for each level of education uploaded for review.
                </p>
              </article>
              <article className="border-[3px] border-paper p-7">
                <p className="flex items-center gap-2 font-display uppercase text-xl text-taxi">
                  <Briefcase aria-hidden size={24} /> Path B — Experience
                </p>
                <p className="mt-4 font-display uppercase text-3xl leading-tight">
                  10 years’ experience
                  <br />
                  No diploma needed
                </p>
                <p className="mt-4 text-lg text-paper/85">
                  Proven workshop employment or ownership, experience letters,
                  or work references with a contactable referee.
                </p>
              </article>
            </div>

            <ul className="mt-8 grid gap-x-8 gap-y-3 text-lg text-paper/90 sm:grid-cols-2">
              {[
                "Phone number compulsory — and never shown publicly.",
                "Government ID and certificates stay private; admins only.",
                "List the cars you truly know — that list decides who sees you.",
                "Set your own inspection fee and availability.",
                "Tools on your profile (scanner, paint meter) build trust.",
                "Accepted, declined, and rescheduled requests, tracked in one inbox.",
              ].map((line) => (
                <li key={line} className="flex gap-2.5">
                  <ShieldCheck aria-hidden className="mt-1 shrink-0 text-taxi" size={20} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <a
              href="/signup?role=MECHANIC"
              className="notched mt-9 inline-flex items-center gap-2 bg-taxi text-ink font-display uppercase text-xl px-7 py-4 hover:bg-alert hover:text-white transition-colors"
            >
              <FileText aria-hidden size={22} />
              Apply for verification
            </a>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────── */}
        <section id="faq" className="scroll-mt-20 bg-paper">
          <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8">
            <h2 className="font-display uppercase leading-[0.95] text-[clamp(2.6rem,6vw,4.2rem)]">
              Asked
              <br />
              before buying<span className="text-alert-dark">.</span>
            </h2>
            <div className="mt-10">
              {FAQS.map(([q, a]) => (
                <details key={q} className="group border-t-[3px] border-ink last:border-b-[3px]">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 font-display uppercase text-xl sm:text-2xl list-none marker:hidden [&::-webkit-details-marker]:hidden">
                    {q}
                    <span aria-hidden className="font-display text-alert-dark text-3xl leading-none group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[68ch] pb-6 text-lg leading-relaxed text-ink/85">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final poster ────────────────────────────────────────────── */}
        <section id="representative" className="halftone scroll-mt-20 bg-alert text-white overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
            <h2 className="font-display uppercase leading-[0.9] text-[clamp(3rem,9vw,6rem)]">
              Don’t buy it blind.
            </h2>
            <p className="mx-auto mt-6 max-w-[58ch] text-xl leading-relaxed text-white">
              No matched mechanic for your car? A company representative call
              is the fallback — never an unrelated catalogue. Start with the
              car you are considering.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href="#match"
                className="notched inline-flex items-center gap-2 bg-paper text-ink font-display uppercase text-xl px-7 py-4 hover:bg-taxi transition-colors"
              >
                Start with your car
                <ArrowRight aria-hidden size={22} />
              </a>
              <a
                href="/signup?role=MECHANIC"
                className="notched-frame group inline-flex bg-white p-[3px]"
              >
                <span className="notched flex items-center gap-2 bg-alert px-7 py-4 font-display uppercase text-xl transition-colors group-hover:bg-ink">
                  <PhoneCall aria-hidden size={22} />
                  Mechanic verification
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-paper">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <p className="font-display uppercase text-3xl">
                Cluch <span className="text-alert">Capitol</span>
              </p>
              <p className="mt-3 max-w-[42ch] text-paper/75">
                Verified mechanics, matched to the exact car, returning a
                scored verdict before you buy. Launching in Delhi.
              </p>
            </div>
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 text-lg font-medium">
              <a className="hover:text-taxi" href="#how">How matching works</a>
              <a className="hover:text-taxi" href="#sample">Sample report</a>
              <a className="hover:text-taxi" href="#mechanics">For mechanics</a>
              <a className="hover:text-taxi" href="#faq">FAQ</a>
              <a className="hover:text-taxi" href="#match">Get matched</a>
              <a className="hover:text-taxi" href="#top">Back to top</a>
            </nav>
          </div>
          <p className="mt-10 border-t-2 border-paper/25 pt-6 text-paper/65 tabular-nums">
            © 2026 Cluch Capitol. Sample mechanics, ratings, and report figures
            on this page are illustrative demonstrations, clearly labelled —
            live profiles appear only after verification.
          </p>
        </div>
      </footer>
    </>
  );
}
