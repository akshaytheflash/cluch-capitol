"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  MapPin,
  PhoneCall,
  Star,
} from "lucide-react";

type Query = { make: string; model: string; fuel: string; city: string };

type SampleMechanic = {
  name: string;
  initials: string;
  path: string;
  makes: string[];
  models: string[] | "all";
  fuels: string[];
  rating: string;
  bio: string;
};

const MAKES: Record<string, string[]> = {
  Hyundai: ["Creta", "i20", "Venue", "Tucson"],
  "Maruti Suzuki": ["Swift", "Baleno", "Brezza", "Ertiga"],
  Tata: ["Nexon", "Punch", "Harrier", "Safari"],
  Mahindra: ["Scorpio-N", "Thar", "XUV700"],
  Honda: ["City", "Amaze"],
  Toyota: ["Innova Crysta", "Fortuner"],
  Kia: ["Seltos", "Sonet"],
};

const FUELS = ["Any fuel", "Petrol", "Diesel", "CNG", "Electric", "Hybrid"];

/* Illustrative sample supply for the homepage demonstration only.
   Real matching runs server-side against verified mechanics later. */
const SAMPLE_MECHANICS: SampleMechanic[] = [
  {
    name: "Sample mechanic — R. Verma",
    initials: "RV",
    path: "Verified · Path A",
    makes: ["Hyundai"],
    models: ["Creta", "i20", "Venue"],
    fuels: ["Petrol", "Diesel"],
    rating: "4.8",
    bio: "Eight years at a Hyundai-authorised workshop. Daily work: petrol and diesel Creta inspections, paint and accident checks.",
  },
  {
    name: "Sample mechanic — S. Qureshi",
    initials: "SQ",
    path: "Verified · Path B",
    makes: ["Hyundai", "Maruti Suzuki"],
    models: "all",
    fuels: ["Petrol", "Diesel", "CNG"],
    rating: "4.7",
    bio: "Eleven years across Delhi workshops. Covers all Hyundai and Maruti models; known for odometer and service-history checks.",
  },
  {
    name: "Sample mechanic — A. Negi",
    initials: "AN",
    path: "Verified · Path A",
    makes: ["Tata", "Mahindra"],
    models: ["Nexon", "Punch", "Scorpio-N", "XUV700"],
    fuels: ["Petrol", "Diesel", "Electric"],
    rating: "4.9",
    bio: "Diploma mechanic, six years on Tata and Mahindra EVs and diesels. Brings OBD scanner and paint-thickness meter to every visit.",
  },
  {
    name: "Sample mechanic — K. Anand",
    initials: "KA",
    path: "Verified · Path A",
    makes: ["Honda", "Toyota", "Kia"],
    models: "all",
    fuels: ["Petrol", "Hybrid"],
    rating: "4.6",
    bio: "Seven years on Honda, Toyota and Kia automatics and hybrids. Specialises in transmission and test-drive assessment.",
  },
];

function matches(m: SampleMechanic, q: Query) {
  if (!m.makes.includes(q.make)) return false;
  if (m.models !== "all" && !m.models.includes(q.model)) return false;
  if (q.fuel !== "Any fuel" && !m.fuels.includes(q.fuel)) return false;
  return true;
}

const selectClasses =
  "w-full appearance-none bg-paper text-ink font-sans text-lg font-medium px-4 py-3 pr-11 border-2 border-ink sm:py-3.5";

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-display text-taxi tracking-wide text-lg mb-2"
      >
        {label}
      </label>
      <div className="relative">
        {children}
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-alert-dark"
          size={22}
        />
      </div>
    </div>
  );
}

export default function MatchForm() {
  const [make, setMake] = useState("Hyundai");
  const [model, setModel] = useState("Creta");
  const [fuel, setFuel] = useState("Any fuel");
  const [city, setCity] = useState("Delhi");
  const [query, setQuery] = useState<Query | null>(null);
  const [openCard, setOpenCard] = useState<string | null>(null);

  const results = query ? SAMPLE_MECHANICS.filter((m) => matches(m, query)) : [];
  const resultRef = useRef<HTMLElement>(null);

  /* Move focus (and the viewport) to the result heading on submit so the
     feedback lands where the click happened. The page's reduced-motion CSS
     keeps this jump instant for users who opt out of smooth scrolling. */
  useEffect(() => {
    if (query) resultRef.current?.focus({ preventScroll: false });
  }, [query]);

  function onMakeChange(value: string) {
    setMake(value);
    if (!MAKES[value].includes(model)) setModel(MAKES[value][0]);
  }

  return (
    <div id="match" className="scroll-mt-24">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setQuery({ make, model, fuel, city });
          setOpenCard(null);
        }}
        className="bg-ink text-paper border-[3px] border-ink p-4 sm:p-6"
      >
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1fr_1fr_0.8fr_auto] lg:items-end">
          <Field id="make" label="MAKE">
            <select
              id="make"
              className={selectClasses}
              value={make}
              onChange={(e) => onMakeChange(e.target.value)}
            >
              {Object.keys(MAKES).map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </Field>
          <Field id="model" label="MODEL">
            <select
              id="model"
              className={selectClasses}
              value={model}
              onChange={(e) => setModel(e.target.value)}
            >
              {MAKES[make].map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </Field>
          <Field id="fuel" label="FUEL">
            <select
              id="fuel"
              className={selectClasses}
              value={fuel}
              onChange={(e) => setFuel(e.target.value)}
            >
              {FUELS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </Field>
          <Field id="city" label="CITY">
            <select
              id="city"
              className={selectClasses}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option>Delhi</option>
            </select>
          </Field>
          <button
            type="submit"
            className="notched col-span-2 bg-alert text-white font-display uppercase tracking-wide text-xl px-7 py-4 inline-flex items-center justify-center gap-2 hover:bg-alert-dark transition-colors lg:col-span-1 lg:mb-0.5"
          >
            Show matched mechanics
            <ArrowRight aria-hidden size={22} />
          </button>
        </div>
        <p className="mt-3 hidden max-w-[70ch] text-base text-paper/70 sm:block">
          Launching in Delhi first. You will only ever see mechanics whose
          verified expertise matches this car — there is no “show all” list.
        </p>
      </form>

      <div aria-live="polite">
        {query && results.length > 0 && (
          <section
            ref={resultRef}
            tabIndex={-1}
            className="scroll-mt-28 bg-paper border-[3px] border-ink border-t-0 p-5 sm:p-7 outline-none"
          >
            <h2 className="font-display uppercase text-2xl sm:text-3xl leading-tight">
              {results.length} sample verified{" "}
              {results.length === 1 ? "mechanic matches" : "mechanics match"}{" "}
              <span className="text-alert-dark">
                {query.make} {query.model}
              </span>
              {query.fuel !== "Any fuel" ? ` · ${query.fuel}` : ""} · {query.city}
            </h2>
            <p className="mt-2 text-ink/75 max-w-[70ch]">
              Illustrative sample profiles for this homepage demo. Live
              accounts will show real verified mechanics matched the same way.
            </p>
            <ul className="mt-6 divide-y-[3px] divide-ink border-y-[3px] border-ink">
              {results.map((m) => (
                <li key={m.name} className="py-5">
                  <div className="flex flex-wrap items-start gap-4">
                    <span
                      aria-hidden
                      className="notched-frame inline-block h-fit bg-ink p-[2px]"
                    >
                      <span className="notched block bg-taxi px-3 py-2 font-display text-2xl">
                        {m.initials}
                      </span>
                    </span>
                    <div className="flex-1 min-w-[220px]">
                      <h3 className="font-display uppercase text-xl sm:text-2xl">
                        {m.name}
                      </h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink/80">
                        <span className="inline-flex items-center gap-1 font-semibold text-ink">
                          <BadgeCheck aria-hidden size={18} className="text-alert-dark" />
                          {m.path}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin aria-hidden size={18} className="text-alert-dark" />
                          Serves {query.city}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Star aria-hidden size={18} className="fill-alert text-alert-dark" />
                          {m.rating} sample rating
                        </span>
                      </p>
                      <p className="mt-2 text-ink/80">
                        Matches:{" "}
                        <strong className="text-ink">
                          {query.make} {query.model}
                        </strong>{" "}
                        · {m.fuels.join(", ")}
                      </p>
                      {openCard === m.name && (
                        <p className="mt-3 max-w-[65ch] text-ink/85">{m.bio}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-expanded={openCard === m.name}
                      onClick={() =>
                        setOpenCard(openCard === m.name ? null : m.name)
                      }
                      className="notched-frame group bg-ink p-[3px]"
                    >
                      <span className="notched block bg-paper px-5 py-2.5 font-display uppercase transition-colors group-hover:bg-taxi">
                        {openCard === m.name ? "Hide sample" : "Sample profile"}
                      </span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {query && results.length === 0 && (
          <section
            ref={resultRef}
            tabIndex={-1}
            className="scroll-mt-28 bg-paper border-[3px] border-ink border-t-0 p-5 sm:p-7 outline-none"
          >
            <h2 className="font-display uppercase text-2xl sm:text-3xl leading-tight">
              No sample mechanic matches that combination yet
            </h2>
            <p className="mt-3 max-w-[65ch] text-ink/85">
              Live matching works the same way: if no verified mechanic covers
              your car in {query.city}, we will not show you an unrelated
              catalogue. Talk to our representative instead — they will call
              you back with a plan.
            </p>
            <a
              href="#representative"
              className="notched mt-5 inline-flex items-center gap-2 bg-alert text-white font-display uppercase text-lg px-6 py-3 hover:bg-alert-dark transition-colors"
            >
              <PhoneCall aria-hidden size={20} />
              Talk to our representative
            </a>
          </section>
        )}
      </div>
    </div>
  );
}
