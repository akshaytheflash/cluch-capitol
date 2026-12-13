---
name: Cluch Capitol
description: A pasted street poster that shouts one warning and turns the shout into a verified-mechanic match.
world: "brand-identity-canon-scher-street-typography"
colors:
  taxi: "#ffd100"
  alert: "#ff3b1f"
  alert-dark: "#d92b12"
  ink: "#0a0a0a"
  paper: "#f2efe6"
  newsprint: "#d8d2c4"
  signal-white: "#ffffff"
typography:
  display:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "clamp(3.4rem, 10.5vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 0.95
  title:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Archivo, system-ui, -apple-system, \"Segoe UI\", sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    letterSpacing: "0.025em"
  button:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
  data:
    fontFamily: "ui-monospace, \"Cascadia Mono\", Consolas, monospace"
    fontSize: "1rem"
    fontWeight: 400
rounded:
  none: "0px"
spacing:
  page-gutter: "20px"
  page-gutter-sm: "32px"
  section-block: "80px"
components:
  button-primary:
    backgroundColor: "{colors.alert}"
    textColor: "{colors.signal-white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.alert-dark}"
    textColor: "{colors.signal-white}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-ink-hover:
    backgroundColor: "{colors.alert-dark}"
    textColor: "{colors.paper}"
  button-taxi:
    backgroundColor: "{colors.taxi}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-taxi-hover:
    backgroundColor: "{colors.alert}"
    textColor: "{colors.signal-white}"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-paper-hover:
    backgroundColor: "{colors.taxi}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.signal-white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-white}"
  input-select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "14px 44px 14px 16px"
  chip-initials:
    backgroundColor: "{colors.taxi}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
  nav-header:
    backgroundColor: "{colors.taxi}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  card-sample-report:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Design System: Cluch Capitol

## Overview

**Creative North Star: "The Pasted Street Poster"**

The built homepage is a poster wall pasted up in sections, not a calm product hero. Taxi yellow and paper grounds alternate with ink-black reversed sections, ink-black compressed all-caps Anton type does the shouting at architectural scale, and one alert-red band crosses the hero as the action word. Ruled 3px ink borders, square corners, small rotations, stamps, and tabular figures hold the loudness to a plate-and-poster discipline, so the page still reads as one wall with all copy removed.

Under the shout, the mechanism stays plain and legible: Archivo body text in ink at 85% explains verified-before-visible, matched-to-your-car, and scored-verdict in ordinary sentences, and the black match-form bar turns the poster itself into the working door. The system refuses the category default it was built against — a calm SaaS hero over stock car photography with equal feature cards — and refuses generic purple-gradient SaaS entirely. Alert red is rationed to action, verdict, and focus; everything else is taxi, paper, or ink.

**Key Characteristics:**

- Taxi-yellow poster wall with paper sheets pasted on it, ruled in 3px ink, flat — no shadows, no rounded corners.
- Anton compressed all-caps display at clamp scale; Archivo carries every explanation; monospace and tabular numerals carry the plate data.
- One alert-red voice for the submit, the verdict band, hovers, focus, and the closing poster ground; deep alert red does the smaller working roles.
- Notched-corner buttons (one 18px top-right cut) are the only clipped shape in the system.
- Slight rotations (-2deg to 1deg), a CSS halftone dot grain, and one authored band-in motion keep the wall pasted-up, never gridded-flat.

## Colors

A three-ground poster palette: taxi yellow is the wall, paper is the sheet pasted on it, ink is the type and ruling — with alert red rationed on top.

### Primary

- **Taxi Poster Yellow** (#ffd100): The dominant ground — page background, sticky header, hero and sample-report sections, step-number tiles, and the taxi button on ink. Body text sits on it in ink; it is never used as body text on paper.

### Secondary

- **Alert Signal Red** (#ff3b1f): Reserved for the act and the verdict — the hero band-in strip, the match-form submit, "get your car checked" and representative-call buttons, safety/star icon fills, and the full closing poster ground. On it, text and borders are signal white, never paper or ink.
- **Alert Deep Red** (#d92b12): The working shade of alert — every hover state on alert and ink buttons, the wordmark accent ("Capitol"), small trust icons, the alert-dark "Poor" score state word, verdict-stamp and tag borders, chevrons, and the global focus outline. It is text-and-state red, not a second ground.

### Neutral

- **Poster Ink Black** (#0a0a0a): Type, 3px rules and borders, the reversed match-form bar and mechanics section, ink buttons, footer ground, and the reversed "blind." block in the hero (taxi type on ink).
- **Poster Paper** (#f2efe6): The pasted sheet — explanation panels, the sample report card, select fields, the match-results panel, and light sections. Secondary text on paper is ink at reduced opacity (85%/75%/70%), which is the same token, not a new colour.
- **Newsprint Gray** (#d8d2c4): Defined in the theme in `src/app/globals.css` but applied by no class in the built homepage or match form. Recorded here because the token exists; do not reach for it as a ground until a surface actually adopts it.
- **Signal White** (#ffffff): Tailwind's white utility, not a custom theme token. Used only on alert grounds (text and the 3px outline-button border on the closing poster) where paper would muddy the signal.

### Named Rules

**The Taxi Wall Rule.** Taxi yellow is the wall and paper is the sheet pasted on it; ink type and rules hold the two together. Sections alternate taxi, paper, ink, and one alert closing ground — never a blend, gradient, or photographic ground between them.

**The Alert-Is-Action Rule.** Full-strength alert marks the act, the verdict, and focus — never decoration. Alert-deep carries the smaller working roles (hovers, icons, state words, stamp borders); if alert appears somewhere nothing happens and nothing is decided, it is wrong.

## Typography

**Display Font:** Anton (fallback Archivo, sans-serif), self-hosted from `/fonts/anton-400-latin.woff2` and `/fonts/anton-400-latin-ext.woff2`, weight 400 only.
**Body Font:** Archivo (fallback system-ui, -apple-system, "Segoe UI", sans-serif), self-hosted variable font `100 900` from `/fonts/archivo-latin.woff2` and `/fonts/archivo-latin-ext.woff2`.
**Label/Mono Font:** Anton for uppercase labels; ui-monospace, "Cascadia Mono", Consolas, monospace for the sample-report plate row.

**Character:** A two-voice pairing — Anton is compressed wood-type shout, always uppercase, tight, and huge; Archivo is the plain-spoken expert underneath who explains the mechanism in sentences a buyer can act on. Anton never sets a paragraph, and Archivo never shouts.

### Hierarchy

- **Display** (Anton 400, clamp(3.4rem, 10.5vw, 6rem), line-height 0.88, letter-spacing -0.01em): The hero shout only — "DON'T BUY IT BLIND." — with "blind." reversed as taxi type on an ink block. The closing poster headline repeats this scale at clamp(3rem, 9vw, 6rem), line-height 0.9.
- **Headline** (Anton 400, clamp(2.6rem, 6vw, 4.4rem), line-height 0.95): Section shouts ("ONLY MECHANICS WHO KNOW YOUR CAR.", "A VERDICT, NOT AN OPINION.", "KNOW CARS? GET VERIFIED. GET BOOKED."), one accent word or trailing full stop set in alert-deep.
- **Title** (Anton 400, 1.5rem to 1.75rem, tight leading): Card and step titles, the aside headline at 28px, the match-results heading, path-card claims at 1.875rem. Always uppercase.
- **Body** (Archivo 400–600, 1.25rem introductions and 1.125rem lists/UI, line-height 1.625 where relaxed): Explanations capped around 46–72ch. Semibold Archivo is the quiet "note" voice under step titles; medium Archivo is select text.
- **Label** (Anton 400, 1.125rem–1.25rem, letter-spacing 0.025em where tracked wide, uppercase): Form labels in taxi on the ink bar, button text, tags and stamps, the ticker strip, and FAQ summaries. This is the instruction voice, not reading text.
- **Data** (Archivo/Anton with tabular-nums, plus the monospace plate row at 1rem–1.125rem): Scores out of ten, step numbers (01–04), kilometres, rupees, and ratings always align on tabular figures; the sample car's plate row is the one place the monospace face appears.

### Named Rules

**The Shout-and-Plate Rule.** Anton shouts in caps at architectural scale, Archivo explains at reading size, and figures lock into tabular alignment. Hierarchy is scale contrast alone — there is no mid-size decorative type between the shout and the explanation.

## Layout

A single centred column on a poster wall. Content sits in a max-width container (1280px) with a 20px gutter on mobile widening to 32px at the small breakpoint and up; the FAQ section narrows to 1024px. Sections stack full-bleed colour grounds with 80px vertical padding (the hero is tighter: 32px top / 48px bottom on mobile, 64px / 64px from the small breakpoint), so the page reads as pasted sheets rather than cards floating on a neutral canvas.

Inside sections the grid is coarse and asymmetric: the hero splits 1.45fr / 0.9fr at the large breakpoint with the form spanning both columns beneath; "how matching works" splits 1.25fr / 0.95fr with the ink match-rule panel sticky; the sample report splits 1.35fr / 0.85fr between section scores and the verdict column; mechanic paths sit in two equal columns from the medium breakpoint. The match form is a two-column grid on mobile (submit spanning both) becoming five columns — make, model, fuel, city, submit — at the large breakpoint. Breakpoints are the framework's small (640px), medium (768px), and large (1024px) steps applied through responsive classes; there are no custom breakpoint tokens, and the primary navigation is hidden below medium so the wordmark and the ink "Get matched" button carry the header on a 360px phone.

Density is poster-dense but ruled: 80px section rhythm outside, tight 10–20px gaps inside panels, and every major block separated by a full-width colour change or a 3px rule rather than by whitespace alone. Rotated elements live inside overflow-hidden sections so the wall never scrolls sideways.

## Elevation & Depth

Flat by construction. The system has no shadow vocabulary at all — no `box-shadow` token or class exists in the built code — and depth is conveyed instead by tonal reversal (ink panels on taxi, paper sheets on ink), 3px ink ruling around every sheet, slight rotations that lift a panel off the wall's grid, and sticky positioning (the taxi header at the top, the match-rule panel under it on large screens). The halftone dot grain on taxi and alert sections is print texture, not elevation.

### Named Rules

**The Flat Poster Rule.** Surfaces are flat at rest and stay flat. Depth comes from rule, reversal, and rotation — if a block needs to stand out, reverse its ground or rule it in 3px ink; never shadow it.

## Shapes

Every corner is square (0px radius throughout; no rounded utility is used anywhere). The form language is the ruled sheet: 3px ink borders on panels, cards, and the header's bottom rule; 2px ink borders on selects, step tiles, and the fine score-row dividers at reduced ink opacity; a 4px alert-deep border on the verdict stamp alone, the heaviest rule in the system.

One shape breaks the square: buttons carry a single clipped top-right corner (18px cut via clip-path) — the poster-board button — and the initials tile in match results borrows the same cut. Headlines sit on a -1deg rotation, the paper aside counter-rotates 1deg, stamps sit at -2deg, and the sample report at -0.5deg. The hero's alert band is a straight strip rotated -2.5deg that slams in once (band-in, 0.7s, cubic-bezier(0.16, 1, 0.3, 1)) rather than a diagonal crossing the cropped word as on the lineage board. Taxi and alert sections carry the halftone grain: 1px dots at 13% ink on a 7px grid. Motion elsewhere is colour-only hover transitions; the FAQ plus marker rotates 45deg when open.

### Named Rules

**The One Cut Rule.** The only cut corner in the system is the button's 18px top-right notch. Everything else stays square — a second clipped or rounded corner anywhere breaks the poster.

## Components

### Buttons

Poster-board buttons: Anton uppercase, square except the one 18px top-right cut, colour-only hover transitions, always with an arrow or file/phone icon at 20–22px when the label is an action.

- **Shape:** Notched top-right corner (18px clip), 0px radius everywhere else.
- **Primary (alert):** Alert ground, signal-white Anton text (1.25rem), 16px × 28px padding — the match-form submit, "Get your car checked first", and the representative-call button. Hover deepens to alert-deep.
- **Ink:** Ink ground, paper Anton text — the header "Get matched" (10px × 20px) and "Get verified" (12px × 24px). Hover deepens to alert-deep, paper text retained.
- **Taxi on ink:** Taxi ground, ink text, used on the ink mechanics section; hover flips the ground to alert and the text to signal white.
- **Paper on alert:** Paper ground, ink text on the closing alert poster; hover flips to taxi ground, ink text retained.
- **Outline on alert:** Transparent ground, 3px signal-white border, signal-white text; hover fills ink. The border lives in the sidecar snippet — the frontmatter carries ground and text only.
- **Quiet/paper secondary:** Paper ground with a 3px ink border and ink text (sample-profile toggle in match results); hover fills taxi.

### Chips, Tags, and Stamps

- **Style:** Anton uppercase on transparent or taxi grounds, ruled rather than filled — 3px ink borders on the "Sample · Illustrative" tag, 3px (aside tag) to 4px (verdict stamp) alert-deep borders with alert-deep text, rotated -2deg so they read as rubber stamps pasted over the sheet.
- **State:** The verdict stamp ("Buy with negotiation") is a decision, never a button. Step numbers are taxi tiles with 2px ink borders and tabular numerals. The mechanic initials tile is the one chip that borrows the button notch.

### Cards / Containers

- **Corner Style:** Square (0px), tilted -0.5deg to 1deg on the hero aside and sample report.
- **Background:** Paper sheets on taxi, ink panels on paper, transparent path cards ruled in 3px paper on the ink mechanics section.
- **Shadow Strategy:** None — see Elevation & Depth. Sheets are held by their 3px rules, not lifted.
- **Border:** 3px ink on paper sheets and ink panels; 3px paper on the mechanic path cards; 2px ink/20% hairlines inside the sample report only.
- **Internal Padding:** 20px mobile / 28px small for form and results panels; 24px / 36px for the sample report; 28px for path cards.

### Inputs / Fields

- **Style:** Square selects on paper with 2px ink borders, 18px medium Archivo text, 14px vertical / 16px horizontal padding with 44px right padding for the chevron, and an alert-deep chevron at 22px. Labels are taxi Anton uppercase on the ink form bar. There is no text-input styling in this build — the match form is selects only, city locked to Delhi.
- **Focus:** The global rule is a 3px alert outline with 3px offset and an alert caret, on ink-on-taxi selection colours. Built drift: the select class suppresses its own focus outline (`focus:outline-none`) with no replacement rule, so keyboard focus on a select is currently invisible — documented here, not endorsed.
- **Error / Disabled:** None built. The no-match state is a results panel (below), not a field error.

### Navigation

- **Style:** Sticky taxi header with a 3px ink bottom rule. Wordmark in Anton uppercase (1.5rem, 1.75rem from small) with "Capitol" in alert-deep; primary links in 18px semibold Archivo, hidden below the medium breakpoint, hover underlined with a 4px offset; the ink notched "Get matched" button is always present. The footer repeats the wordmark on ink with "Capitol" in full alert and plain hover-to-taxi links. A skip-to-content link appears on focus as an ink-on-taxi Anton label.

### Match Form and Results (signature)

The ink form bar is the poster's working surface: four labelled selects (make, model, fuel, city) and the alert notched submit, with a paper/70 note underneath stating the no-catalogue rule. Results post beneath as a paper panel sharing the form's 3px rule (border-top removed so the two read as one pasted sheet): a ruled list of sample mechanic rows — notched taxi initials tile, Anton name, badge-check "Verified · Path A/B" and city/rating lines with alert-deep icons, a "Matches:" line naming the exact car, and a quiet paper "Sample profile" toggle that expands the bio. The empty state swaps the list for the representative-call fallback button. Sample figures are always labelled sample in the row text, never by colour alone.

### Sample Inspection Report (signature)

The proof object of the system: a paper sheet ruled in 3px ink, tilted -0.5deg on the taxi wall. A monospace plate row (sample car, city, kilometres) heads ten section-score rows — name left, state word (Good/Fair/Poor) and tabular score right, hairline-ruled at 2px ink/15%. "Poor" is set in alert-deep and always paired with its word. The verdict column stacks the rotated alert-deep stamp, an oversized tabular overall score (Anton, 7xl), red-flag rows with alert-deep triangle icons, and a hairline-ruled estimate ledger in tabular numerals. A native details/summary trigger in Anton uppercase opens the mechanic's notes.

## Do's and Don'ts

### Do:

- Do set the shout in Anton uppercase at clamp scale (hero 0.88 leading, -0.01em tracking) and let Archivo carry every explanation at 18–20px in ink/paper at 85% or fuller.
- Do keep every corner square and every sheet ruled in 3px ink (2px for selects and tiles, 4px only on the verdict stamp).
- Do notch buttons with the single 18px top-right cut and transition colour only on hover.
- Do reserve full alert red for the submit, the verdict, focus, and the closing poster ground; use alert-deep for hovers, icons, state words, and stamp borders.
- Do put signal white only on alert grounds, and pair every score state and verdict with a word and tabular numerals — never colour alone.
- Do let depth come from ground reversal, ruling, rotation (-2deg to 1deg), and stickiness; keep the halftone grain (1px dots, 13% ink, 7px grid) on taxi and alert poster sections only.
- Do run the band-in motion once, rotate(-2.5deg) into place, and remove it (with smooth scrolling) under prefers-reduced-motion.

### Don't:

- Don't round corners, add shadows, glass, gradients, or photographic grounds — the poster is flat, ruled, and printed in four colours.
- Don't set body copy, form values, or explanations in Anton, and don't shout below headline scale outside labels, buttons, tags, and stamps.
- Don't spend alert red on decoration, dividers, or large quiet areas; don't use taxi as text on paper or paper as text on taxi at reading size.
- Don't adopt the board-only Wash Yellow or a separate halftone-black token — neither exists in the built code — and don't use Newsprint Gray as a ground until a surface actually applies it.
- Don't let the diagonal band or rotations become travelling decoration: one band-in, small tilts on sheets and stamps, sections overflow-hidden so nothing scrolls sideways.
- Don't hide match reasons, verification state, or score states behind colour or icon alone; every claim that matters carries its words.
