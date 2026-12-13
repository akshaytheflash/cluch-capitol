// Idempotent seed: reference data (makes/models/cities), the starting
// proficiency-test question bank, platform settings, and the first admin.
// Runs with plain `node` (no TS loader) so the Docker runner can execute it.
import { PrismaClient } from "@prisma/client";
import argon2 from "argon2";

const db = new PrismaClient();

const slug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const MAKES = [
  ["Maruti Suzuki", ["Swift", "Baleno", "Creta-class Brezza", "Ertiga", "Wagon R", "Dzire"]],
  ["Hyundai", ["Creta", "Venue", "i20", "Verna", "Exter", "Alcazar"]],
  ["Tata", ["Nexon", "Punch", "Harrier", "Safari", "Altroz", "Tiago"]],
  ["Mahindra", ["Scorpio-N", "Thar", "XUV700", "Bolero", "XUV 3XO"]],
  ["Toyota", ["Innova Crysta", "Fortuner", "Hyryder", "Glanza", "Camry"]],
  ["Honda", ["City", "Elevate", "Amaze", "WR-V"]],
  ["Kia", ["Seltos", "Sonet", "Carens", "EV6"]],
  ["Volkswagen", ["Taigun", "Virtus", "Tiguan"]],
  ["Skoda", ["Kushaq", "Slavia", "Kodiaq"]],
  ["MG", ["Hector", "Astor", "Gloster", "Comet EV"]],
];

const CITIES = [
  ["Delhi", "Delhi"],
  ["Noida", "Uttar Pradesh"],
  ["Gurugram", "Haryana"],
  ["Ghaziabad", "Uttar Pradesh"],
  ["Faridabad", "Haryana"],
  ["Mumbai", "Maharashtra"],
  ["Pune", "Maharashtra"],
  ["Bengaluru", "Karnataka"],
  ["Hyderabad", "Telangana"],
  ["Chennai", "Tamil Nadu"],
  ["Kolkata", "West Bengal"],
  ["Jaipur", "Rajasthan"],
];

// correctIndex is 0-based. Seed content only — admins edit this bank in /admin/questions.
const QUESTIONS = [
  { category: "Engine", prompt: "A petrol engine cranks but will not start, and there is no spark at the plugs. What is the most likely area to check first?", options: ["Fuel tank level only", "Ignition system (coil, plugs, crank sensor)", "Wheel alignment", "AC compressor belt"], correctIndex: 1, explanation: "No spark points to ignition components before chasing fuel or alignment." },
  { category: "Engine", prompt: "Which symptom most strongly suggests a blown head gasket?", options: ["Mild steering pull", "Milky emulsion under the oil filler cap / coolant loss with white exhaust smoke", "Squeaky brakes", "Foggy headlamp covers"], correctIndex: 1, explanation: "Coolant in oil (emulsion), coolant loss and white smoke are classic head-gasket signs." },
  { category: "Engine", prompt: "Blue smoke from the exhaust mainly indicates:", options: ["Burning engine oil", "Rich fuel mixture only", "Worn tyres", "Weak battery"], correctIndex: 0, explanation: "Blue smoke = oil burning (rings/valve seals/turbo)." },
  { category: "Engine", prompt: "Black smoke from a diesel exhaust under load most commonly indicates:", options: ["Excess fuel / over-fuelling or clogged air filter", "Low coolant", "Worn brake pads", "Faulty horn"], correctIndex: 0, explanation: "Incomplete combustion from excess fuel/air restriction." },
  { category: "Cooling", prompt: "The temperature gauge climbs into the red in traffic but settles on the highway. Likely cause?", options: ["Faulty radiator fan / airflow at low speed", "Stone chips on the bonnet", "Low screen-wash", "Worn wiper blades"], correctIndex: 0, explanation: "No ram-air at low speed exposes a failed electric fan." },
  { category: "Cooling", prompt: "What should you check first on a car losing coolant with no visible external leak?", options: ["Tyre pressures", "For white smoke, emulsion, and a pressure test of the cooling system", "Headlamp aim", "Radio code"], correctIndex: 1, explanation: "Internal leaks (head gasket) need pressure testing." },
  { category: "Transmission", prompt: "A manual gearbox grinds when shifting into 2nd gear, worse when cold. Most likely worn part?", options: ["2nd-gear synchromesh ring", "Drive belt", "Radiator cap", "Starter motor"], correctIndex: 0, explanation: "Synchromesh wear causes grinding shifts." },
  { category: "Transmission", prompt: "In an automatic, delayed engagement (P/R/D takes seconds) with correct fluid level most suggests:", options: ["Worn clutch packs / low line pressure", "Flat tyre", "Dirty headlamps", "Low windscreen fluid"], correctIndex: 0, explanation: "Delayed engagement points at internal hydraulic/clutch wear." },
  { category: "Brakes", prompt: "A brake pedal that feels spongy and sinks slowly underfoot indicates:", options: ["Air in the hydraulic system or a fluid leak", "Strong brakes", "New tyres bedding in", "Healthy ABS"], correctIndex: 0, explanation: "Spongy pedal = air/moisture/leak in hydraulics; unsafe." },
  { category: "Brakes", prompt: "Vibration through the steering wheel only while braking hard from highway speed most commonly means:", options: ["Warped front brake discs", "Rear shock absorber", "Wheel balancing only at rest", "Faulty AC"], correctIndex: 0, explanation: "Disc thickness variation/warp shows under braking." },
  { category: "Suspension & Steering", prompt: "Uneven inner-edge tyre wear on both front tyres most often indicates:", options: ["Negative camber / alignment out of spec", "Over-inflation", "Rich running", "Low oil"], correctIndex: 0, explanation: "Inner-edge wear = excessive negative camber/toe issues." },
  { category: "Suspension & Steering", prompt: "A knocking sound over speed breakers with worn drop links is typically:", options: ["Normal", "Stabilizer (anti-roll) link/bush wear", "Engine knock only", "Exhaust note"], correctIndex: 1, explanation: "Drop-link knock over bumps is a classic." },
  { category: "Electrical", prompt: "A car that starts fine but the battery warning light stays on while driving most likely has:", options: ["Failed alternator/charging system", "Dead horn", "Fog lamps on", "Worn wipers"], correctIndex: 0, explanation: "Battery light while running = charging failure." },
  { category: "Electrical", prompt: "An OBD scan shows a stored crankshaft position sensor fault and the engine stalls when hot. Best next step?", options: ["Clear codes and sell the car", "Test sensor signal/resistance hot vs cold before replacing parts blindly", "Remove the battery terminal", "Ignore it"], correctIndex: 1, explanation: "Verify the sensor genuinely fails when hot." },
  { category: "Body & Accident", prompt: "Which is the strongest evidence of past accident repair on a panel?", options: ["Dust on the dashboard", "Overspray on rubber seals, paint-thickness readings far above factory, and non-factory welds/bolt marks", "New floor mats", "Dealer sticker"], correctIndex: 1, explanation: "Physical repair evidence outweighs cosmetics." },
  { category: "Body & Accident", prompt: "Uneven panel gaps concentrated on one corner of a car suggests:", options: ["Previous impact damage/repair at that corner", "Factory design", "Sun exposure", "Driver preference"], correctIndex: 0, explanation: "Asymmetric gaps point at repaired damage." },
  { category: "Test Drive", prompt: "During a test drive, a vibration at 80–100 km/h that disappears above 110 km/h most likely indicates:", options: ["Wheel balance issue", "Engine mounts only", "Fuel quality", "Perfectly normal"], correctIndex: 0, explanation: "Speed-band vibration = wheel balance/tyre issue." },
  { category: "Documents & Odometer", prompt: "Odometer readings inconsistent with service history (much lower than invoices show) indicate:", options: ["Odometer tampering/rollback", "Careful driving", "New tyres", "Premium fuel"], correctIndex: 0, explanation: "Cross-checking history exposes rollback." },
  { category: "Tyres", prompt: "Tyre tread depth below the wear indicators (roughly <1.6 mm in India) means:", options: ["Tyre is illegal/unsafe and must be replaced", "Tyre is new", "Only rotation needed forever", "Alignment is perfect"], correctIndex: 0, explanation: "At/below tread-wear bars = replace." },
  { category: "Safety & Ethics", prompt: "You find accident repair evidence the customer didn't know about. Correct professional action?", options: ["Hide it to keep the deal/test-drive pleasant", "Report it clearly with photos and include it in the verdict/red flags", "Call the seller angrily", "Offer to fix paperwork instead"], correctIndex: 1, explanation: "The inspector's job is honest reporting with evidence." },
];

async function main() {
  for (const [name, models] of MAKES) {
    const make = await db.carMake.upsert({
      where: { slug: slug(name) },
      update: { name },
      create: { name, slug: slug(name) },
    });
    for (const model of models) {
      await db.carModel.upsert({
        where: { makeId_name: { makeId: make.id, name: model } },
        update: {},
        create: { makeId: make.id, name: model, slug: slug(model) },
      });
    }
  }

  for (const [name, state] of CITIES) {
    await db.city.upsert({ where: { name }, update: { state }, create: { name, state } });
  }

  await db.platformSetting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, testPassPercent: 70, testMaxAttempts: 3 },
  });

  // Seed questions only when the bank is completely empty, so admin edits are never overwritten.
  const existing = await db.testQuestion.count();
  if (existing === 0) {
    await db.testQuestion.createMany({
      data: QUESTIONS.map((q, i) => ({ ...q, sortOrder: i + 1, isActive: true })),
    });
    console.log(`Seeded ${QUESTIONS.length} test questions.`);
  } else {
    console.log(`Question bank already has ${existing} rows — left untouched.`);
  }

  const adminEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "";
  if (adminEmail && adminPassword) {
    const found = await db.user.findUnique({ where: { email: adminEmail } });
    if (!found) {
      await db.user.create({
        data: {
          email: adminEmail,
          passwordHash: await argon2.hash(adminPassword, { type: argon2.argon2id }),
          role: "ADMIN",
          status: "ACTIVE",
        },
      });
      console.log(`Created admin ${adminEmail}.`);
    } else {
      console.log(`Admin ${adminEmail} already exists — password left unchanged.`);
    }
  } else {
    console.log("ADMIN_EMAIL/ADMIN_PASSWORD not set — skipping admin creation.");
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
