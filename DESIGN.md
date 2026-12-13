---
name: Cluch Capitol
description: A pasted street poster that shouts one warning and turns the shout into a verified-mechanic match.
world: "brand-identity-canon-scher-street-typography"
colors:
  taxi: "#ffd100"
  alert: "#d92b12"
  alert-bright: "#ff3b1f"
  alert-dark: "#b91e06"
  ink: "#0a0a0a"
  paper: "#f2efe6"
  newsprint: "#d8d2c4"
  signal-white: "#ffffff"
typography:
  display:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "clamp(3.1rem, 10.5vw, 6rem)"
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
  band:
    fontFamily: "Anton, Archivo, sans-serif"
    fontSize: "clamp(1.5rem, 3.2vw, 2.4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.025em"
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
  button-sample-profile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
  button-sample-profile-hover:
    backgroundColor: "{colors.taxi}"
    textColor: "{colors.ink}"
  button-outline:
    backgroundColor: "{colors.alert}"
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

The built homepage is a poster wall pasted up in sections, not a calm product hero. Taxi yellow and paper grounds alternate with ink-black reversed sections, ink-black compressed all-caps Anton type does the shouting at architectural scale, and one alert-bright band overlaps the foot of the hero headline as the action word. Ruled 3px ink borders, square corners, small rotations, stamps, and tabular figures hold the loudness to a plate-and-poster discipline, so the page still reads as one wall with all copy removed.

Under the shout, the mechanism stays plain and legible: Archivo body text in ink at 85% explains verified-before-visible, matched-to-your-car, and scored-verdict in ordinary sentences, and the black match-form bar turns the poster itself into the working door. The system refuses the category default it was built against — a calm SaaS hero over stock car photography with equal feature cards — and refuses generic purple-gradient SaaS entirely. Alert red is rationed to action, verdict, and focus — the alert token carries white text and the focus ring, while alert-bright is spent only on the one large CHECK IT FIRST. band; everything else is taxi, paper, or ink.

**Key Characteristics:**

- Taxi-yellow poster wall with paper sheets pasted on it, ruled in 3px ink, flat — no shadows, no rounded corners.
- Anton compressed all-caps display at clamp scale; Archivo carries every explanation; monospace and tabular numerals carry the plate data.
- Alert red rationed by role: the alert token carries white-text surfaces, verdict actions, focus, and the closing ground; alert-bright is reserved for the single large hero band; alert-dark does hovers, icons, chevrons, and state words.
- Notched-corner buttons (one 18px top-right cut) are the only clipped shape; bordered notched pieces are built as a clipped outer frame plus a clipped inner fill.
- Slight rotations (band-in keyframes at -2.5deg under a -2deg headline wrapper; stamps -2deg, aside +1deg, report -0.5deg), a CSS halftone dot grain, and one authored band-in motion keep the wall pasted-up, never gridded-flat.

## Colors

A three-ground poster palette: taxi yellow is the wall, paper is the sheet pasted on it, ink is the type and ruling — with alert red rationed on top.

### Primary

- **Taxi Poster Yellow** (#ffd100): The dominant ground — page background, sticky header, hero and sample-report sections, step-number tiles, and the taxi button on ink. Body text sits on it in ink; it is never used as body text on paper.

### Secondary

- **Alert Signal Red** (#d92b12): The AA red ground for white text (4.9:1) — the match-form submit, "get your car checked first" and representative-call buttons, star fills, and the full closing poster ground, on all of which text is signal white, never paper or ink. It also carries the global focus outline and the footer wordmark accent on ink. Hovers deepen to alert-dark.
- **Alert Bright Red** (#ff3b1f): Reserved for large display type only (≥24px) — the single hero CHECK IT FIRST. band, white Anton at clamp(1.5rem, 3.2vw, 2.4rem). White on bright is 3.6:1, which is large-text territory only, so bright never carries buttons, body text, icons, or focus.
- **Alert Deep Red** (#b91e06): The working shade of alert — hover ground on alert and ink buttons, the header wordmark accent ("Capitol"), small trust and state icons, chevrons, the "Poor" score state word, headline accent words, and verdict-stamp and tag borders. It is text-and-state red on taxi and paper, not a standalone ground.

### Neutral

- **Poster Ink Black** (#0a0a0a): Type, 3px rules and borders, the reversed match-form bar and mechanics section, ink buttons, footer ground, and the reversed "blind." block in the hero (taxi type on ink).
- **Poster Paper** (#f2efe6): The pasted sheet — explanation panels, the sample report card, select fields, the match-results panel, and light sections. Secondary text on paper is ink at reduced opacity (85%/75%/70%), which is the same token, not a new colour.
- **Newsprint Gray** (#d8d2c4): Defined in the theme in `src/app/globals.css` but applied by no class in the built homepage or match form. Recorded here because the token exists; do not reach for it as a ground until a surface actually adopts it.
- **Signal White** (#ffffff): Tailwind's white utility, not a custom theme token. Used only on alert grounds (text and the 3px white notched-frame of the closing outline button) where paper would muddy the signal.

### Named Rules

**The Taxi Wall Rule.** Taxi yellow is the wall and paper is the sheet pasted on it; ink type and rules hold the two together. Sections alternate taxi, paper, ink, and one alert closing ground — never a blend, gradient, or photographic ground between them.

**The Alert-Is-Action Rule.** The alert token marks the act, the verdict, and focus on red surfaces carrying white text — never decoration. Alert-bright is spent only on large display type (the hero band, ≥24px), and alert-dark carries the smaller working roles (hovers, icons, state words, stamp borders); if alert appears somewhere nothing happens and nothing is decided, it is wrong.

## Typography

**Display Font:** Anton (fallback Archivo, sans-serif), self-hosted from `/fonts/anton-400-latin.woff2` and `/fonts/anton-400-latin-ext.woff2`, weight 400 only.
**Body Font:** Archivo (fallback system-ui, -apple-system, "Segoe UI", sans-serif), self-hosted variable font `100 900` from `/fonts/archivo-latin.woff2` and `/fonts/archivo-latin-ext.woff2`.
**Label/Mono Font:** Anton for uppercase labels; ui-monospace, "Cascadia Mono", Consolas, monospace for the sample-report plate row and the hero plate chips.

**Character:** A two-voice pairing — Anton is compressed wood-type shout, always uppercase, tight, and huge; Archivo is the plain-spoken expert underneath who explains the mechanism in sentences a buyer can act on. Anton never sets a paragraph, and Archivo never shouts.

### Hierarchy

- **Display** (Anton 400, clamp(3.1rem, 10.5vw, 6rem), line-height 0.88, letter-spacing -0.01em): The hero shout only — "DON'T BUY IT BLIND." — with "blind." reversed as taxi type on an ink block. The closing poster headline repeats this scale at clamp(3rem, 9vw, 6rem), line-height 0.9.
- **Band** (Anton 400, clamp(1.5rem, 3.2vw, 2.4rem), line-height 1, letter-spacing 0.025em): The single CHECK IT FIRST. strip only — the one place alert-bright is allowed, at large display size (≥24px).
- **Headline** (Anton 400, clamp(2.6rem, 6vw, 4.4rem), line-height 0.95): Section shouts ("ONLY MECHANICS WHO KNOW YOUR CAR.", "A VERDICT, NOT AN OPINION.", "KNOW CARS? GET VERIFIED. GET BOOKED."), one accent word or trailing full stop set in alert-deep.
- **Title** (Anton 400, 1.5rem to 1.75rem, tight leading): Card and step titles, the aside headline at 28px, the match-results heading, path-card claims at 1.875rem. Always uppercase.
- **Body** (Archivo 400–600, 1.25rem introductions and 1.125rem lists/UI, line-height 1.625 where relaxed): Explanations capped around 46–72ch. Semibold Archivo is the quiet "note" voice under step titles; medium Archivo is select text.
- **Label** (Anton 400, 1.125rem–1.25rem, letter-spacing 0.025em where tracked wide, uppercase): Form labels in taxi on the ink bar, button text, tags and stamps, the ticker strip, and FAQ summaries. This is the instruction voice, not reading text.
- **Data** (Archivo/Anton with tabular-nums, plus the monospace plate rows at 1rem–1.125rem): Scores out of ten, step numbers (01–04), kilometres, rupees, and ratings always align on tabular figures; the sample car's plate row and the hero plate chips are the places the monospace face appears.

### Named Rules

**The Shout-and-Plate Rule.** Anton shouts in caps at architectural scale, Archivo explains at reading size, and figures lock into tabular alignment. Hierarchy is scale contrast alone — there is no mid-size decorative type between the shout and the explanation.

## Layout

A single centred column on a poster wall. Content sits in a max-width container (1280px) with a 20px gutter on mobile widening to 32px at the small breakpoint and up; the FAQ section narrows to 1024px. Sections stack full-bleed colour grounds with 80px vertical padding (the hero is tighter: 24px top / 48px bottom on mobile, 32px / 56px from the small breakpoint), so the page reads as pasted sheets rather than cards floating on a neutral canvas. Anchored sections clear the sticky header with scroll margins — 80px on the page sections, 96px (scroll-mt-24) on the #match wrapper, and 112px (scroll-mt-28) on the match-result sections.

Inside sections the grid is coarse and asymmetric. The hero is a 1.45fr / 0.9fr grid at the large breakpoint with explicit order: the headline block first, the rotated paper aside beside it at large (below everything on mobile), then the match form spanning both columns, then the mechanic strip spanning both columns beneath the form — so on mobile the order is headline, buyer door (the form), mechanic door (the strip), aside, with both doors inside the hero section and placed to sit in the first viewport at 1440×900 and 390×844. The hero also carries a monospace plate-chips row under the intro text, shown from the small breakpoint up and hidden on phones, and the ink ticker strip after the hero is a centred Anton line that wraps on mobile (text-balance, no nowrap, no marquee). "How matching works" splits 1.25fr / 0.95fr with the ink match-rule panel sticky; the sample report splits 1.35fr / 0.85fr between section scores and the verdict column; mechanic paths sit in two equal columns from the medium breakpoint. The match form is a two-column grid on mobile (submit spanning both) becoming five columns — make, model, fuel, city, submit — at the large breakpoint. Breakpoints are the framework's small (640px), medium (768px), and large (1024px) steps applied through responsive classes; there are no custom breakpoint tokens, and the primary navigation is hidden below medium so the wordmark and the ink "Get matched" button carry the header on a 360px phone.

Density is poster-dense but ruled: 80px section rhythm outside, tight 10–20px gaps inside panels, and every major block separated by a full-width colour change or a 3px rule rather than by whitespace alone. Rotated elements live inside overflow-hidden sections so the wall never scrolls sideways.

## Elevation & Depth

Flat by construction. The system has no shadow vocabulary at all — no `box-shadow` token or class exists in the built code — and depth is conveyed instead by tonal reversal (ink panels on taxi, paper sheets on ink), 3px ink ruling around every sheet, slight rotations that lift a panel off the wall's grid, and sticky positioning (the taxi header at the top, the match-rule panel under it on large screens). The halftone dot grain on taxi and alert sections is print texture, not elevation.

### Named Rules

**The Flat Poster Rule.** Surfaces are flat at rest and stay flat. Depth comes from rule, reversal, and rotation — if a block needs to stand out, reverse its ground or rule it in 3px ink; never shadow it.

## Shapes

Every corner is square (0px radius throughout; no rounded utility is used anywhere). The form language is the ruled sheet: 3px ink borders on panels, cards, and the header's bottom rule; 2px ink borders on selects, step tiles, and the fine score-row dividers at reduced ink opacity; a 4px alert-deep border on the verdict stamp alone, the heaviest rule in the system.

One shape breaks the square: buttons carry a single clipped top-right corner (18px cut via clip-path) — the poster-board button. Bordered notched pieces never put a border on the clipped element (the clip would slice the border); they use the notched-frame technique — an outer element clipped in the border colour wraps an inner element clipped again in its fill colour: the closing outline button (3px white frame around an alert fill, hover ink), the sample-profile toggle (3px ink frame around a paper fill, hover taxi), and the initials tile (2px ink frame around a taxi fill). The hero headline block sits in a -2deg wrapper (origin-left); inside it, the alert-bright band (relative, z-10, pulled up with -mt-3 / sm:-mt-5) overlaps the foot of the BLIND block and slams in once (band-in, 0.7s, cubic-bezier(0.16, 1, 0.3, 1), keyframes ending at -2.5deg). The paper aside counter-rotates 1deg, stamps sit at -2deg, and the sample report at -0.5deg. Taxi and alert sections carry the halftone grain: 1px dots at 13% ink on a 7px grid. Motion elsewhere is colour-only hover transitions; the FAQ plus marker rotates 45deg when open.

### Named Rules

**The One Cut Rule.** The only cut corner in the system is the button's 18px top-right notch. Everything else stays square — a second clipped or rounded corner anywhere breaks the poster. The notched-frame technique reuses the same cut twice, nested; it does not add a second corner.

**The Notched-Frame Rule.** An outlined notched component is two clipped pieces — an outer frame clipped in the border colour and an inner fill clipped in its own colour (3px white frame on the closing outline button, 3px ink on the sample-profile toggle, 2px ink on the initials tile). Never border + clip-path on the same element: the cut slices the border.

## Components

### Buttons

Poster-board buttons: Anton uppercase, square except the one 18px top-right cut, colour-only hover transitions, always with an arrow or file/phone icon at 20–22px when the label is an action.

- **Shape:** Notched top-right corner (18px clip), 0px radius everywhere else.
- **Primary (alert):** Alert ground, signal-white Anton text (1.25rem), 16px × 28px padding — the match-form submit, "Get your car checked first", and the representative-call button. Hover deepens to alert-dark, signal white retained.
- **Ink:** Ink ground, paper Anton text — the header "Get matched" (10px × 20px) and "Get verified" (12px × 24px). Hover deepens to alert-dark, paper text retained.
- **Taxi on ink:** Taxi ground, ink text, used on the ink mechanics section; hover flips the ground to alert and the text to signal white.
- **Paper on alert:** Paper ground, ink text on the closing alert poster; hover flips to taxi ground, ink text retained.
- **Outline on alert (notched-frame):** A clipped outer frame in signal white (3px of white padding) wraps a clipped inner fill in the alert ground with signal-white Anton text (16px × 28px inner padding); group-hover fills the inner with ink. The frame follows the cut — there is no border on any clipped element.
- **Sample-profile toggle (notched-frame):** A clipped outer frame in ink (3px padding) wraps a clipped inner fill in paper with ink Anton text (10px × 20px inner padding); group-hover fills the inner with taxi. The button carries aria-expanded and toggles the sample bio.

### Chips, Tags, and Stamps

- **Style:** Anton uppercase on transparent or taxi grounds, ruled rather than filled — 3px ink borders on the "Sample · Illustrative" tag, 3px (aside tag) to 4px (verdict stamp) alert-deep borders with alert-deep text, rotated -2deg so they read as rubber stamps pasted over the sheet.
- **State:** The verdict stamp ("Buy with negotiation") is a decision, never a button. Step numbers are taxi tiles with 2px ink borders and tabular numerals. The mechanic initials tile is the one chip that borrows the button notch, built as a notched-frame: a 2px clipped ink outer frame around a clipped taxi inner fill (inner padding 8px × 12px).
- **Hero plate chips:** A monospace bold row under the hero intro, shown from the small breakpoint up and hidden on phones — two paper chips with 2px ink borders (DL · DELHI, VERIFIED MECHANICS, 4px × 10px padding) and one inverted ink chip with taxi text (SAMPLE 7.8/10 INSIDE). Plate voice, never interactive.

### Cards / Containers

- **Corner Style:** Square (0px), tilted -0.5deg to 1deg on the hero aside and sample report.
- **Background:** Paper sheets on taxi, ink panels on paper, transparent path cards ruled in 3px paper on the ink mechanics section.
- **Shadow Strategy:** None — see Elevation & Depth. Sheets are held by their 3px rules, not lifted.
- **Border:** 3px ink on paper sheets and ink panels; 3px paper on the mechanic path cards; 2px ink/20% hairlines inside the sample report only.
- **Internal Padding:** 20px mobile / 28px small for form and results panels; 24px / 36px for the sample report; 28px for path cards.

### Inputs / Fields

- **Style:** Square selects on paper with 2px ink borders, 18px medium Archivo text, 14px vertical / 16px horizontal padding with 44px right padding for the chevron, and an alert-deep chevron at 22px. Labels are taxi Anton uppercase on the ink form bar. There is no text-input styling in this build — the match form is selects only, city locked to Delhi.
- **Focus:** The global `:focus-visible` rule applies unmodified to selects and every control — a 3px solid alert outline with 3px offset, an alert caret in fields, and ink-on-taxi selection colours. No select-level outline suppression remains in the build. The only suppressed outline is the match-result section's own (a tabIndex=-1 programmatic focus landing on submit, not a field) — see Match Form and Results.
- **Error / Disabled:** None built. The no-match state is a results panel (below), not a field error.

### Navigation

- **Style:** Sticky taxi header with a 3px ink bottom rule. Wordmark in Anton uppercase (1.5rem, 1.75rem from small) with "Capitol" in alert-deep; primary links in 18px semibold Archivo, hidden below the medium breakpoint, hover underlined with a 4px offset; the ink notched "Get matched" button is always present. The footer repeats the wordmark on ink with "Capitol" in full alert and plain hover-to-taxi links. A skip-to-content link appears on focus as an ink-on-taxi Anton label.

### Hero Verdict Band (signature)

The CHECK IT FIRST. strip: white Anton at clamp(1.5rem, 3.2vw, 2.4rem) on the alert-bright ground (20px × 12px padding), sitting inside the -2deg origin-left headline wrapper as a relative, z-10 element pulled up with a negative top margin (-mt-3 on mobile, sm:-mt-5) so it overlaps the foot of the BLIND headline block. The band-in motion slams it in once on load (0.7s, cubic-bezier(0.16, 1, 0.3, 1), fill both; keyframes from rotate(-2.5deg) translateX(-7%) at opacity 0 to rotate(-2.5deg) translateX(0) at opacity 1) and is removed under prefers-reduced-motion. It is the only alert-bright surface in the system, and it is large display type only.

### Match Form and Results (signature)

The ink form bar is the poster's working surface: four labelled selects (make, model, fuel, city — Delhi locked for launch) and the alert notched submit, with a paper/70 note underneath (shown from the small breakpoint up) stating the no-catalogue rule. The #match wrapper carries scroll-mt-24 (96px) so anchor jumps clear the sticky header. On submit, focus and the viewport move programmatically to the result section (tabIndex=-1, scroll-mt-28, its own outline suppressed as a container landing) inside an aria-live="polite" region — `focus({ preventScroll: false })` on the section the moment the query lands, smooth-scrolling unless the user prefers reduced motion. Results post beneath as a paper panel sharing the form's 3px rule (border-top removed so the two read as one pasted sheet): a ruled list of sample mechanic rows — notched-frame taxi initials tile, Anton name, badge-check "Verified · Path A/B" and city/rating lines with alert-deep icons, a "Matches:" line naming the exact car, and a notched-frame paper "Sample profile" toggle (3px ink outer frame, paper inner fill, taxi on group-hover) that expands the bio. The empty state swaps the list for the representative-call fallback button behind the same scroll-mt-28 programmatic landing. Sample figures are always labelled sample in the row text, never by colour alone.

### Sample Inspection Report (signature)

The proof object of the system: a paper sheet ruled in 3px ink, tilted -0.5deg on the taxi wall. A monospace plate row (sample car, city, kilometres) heads ten section-score rows — name left, state word (Good/Fair/Poor) and tabular score right, hairline-ruled at 2px ink/15%. "Poor" is set in alert-deep and always paired with its word. The verdict column stacks the rotated alert-deep stamp, an oversized tabular overall score (Anton, 7xl), red-flag rows with alert-deep triangle icons, and a hairline-ruled estimate ledger in tabular numerals. A native details/summary trigger in Anton uppercase opens the mechanic's notes.

## Do's and Don'ts

### Do:

- Do set the shout in Anton uppercase at clamp scale (hero 0.88 leading, -0.01em tracking) and let Archivo carry every explanation at 18–20px in ink/paper at 85% or fuller.
- Do keep every corner square and every sheet ruled in 3px ink (2px for selects and tiles, 4px only on the verdict stamp).
- Do notch buttons with the single 18px top-right cut and transition colour only on hover; build outlined notched pieces as a notched-frame (clipped outer frame in the border colour + clipped inner fill), never border + clip-path on one element.
- Do reserve alert for the submit, verdict actions, focus, and the closing poster ground carrying white text; reserve alert-bright for large display type only (the ≥24px hero CHECK IT FIRST. band); use alert-dark for hovers, icons, state words, and stamp borders.
- Do put signal white only on alert grounds, and pair every score state and verdict with a word and tabular numerals — never colour alone.
- Do let depth come from ground reversal, ruling, rotation (-2.5deg band-in under a -2deg wrapper, stamps -2deg, aside +1deg, report -0.5deg), and stickiness; keep the halftone grain (1px dots, 13% ink, 7px grid) on taxi and alert poster sections only.
- Do run the band-in motion once, rotate(-2.5deg) into place overlapping the foot of the BLIND block (-mt, z-10) under the -2deg headline wrapper, and remove it (with smooth scrolling) under prefers-reduced-motion.
- Do keep #match at scroll-mt-24 and the result sections at scroll-mt-28, and on submit move focus and the viewport to the result section so the feedback lands clear of the sticky header.

### Don't:

- Don't round corners, add shadows, glass, gradients, or photographic grounds — the poster is flat, ruled, and printed in four colours.
- Don't set body copy, form values, or explanations in Anton, and don't shout below headline scale outside labels, buttons, tags, and stamps.
- Don't spend alert red on decoration, dividers, or large quiet areas; don't put alert-bright under small text, buttons, icons, or focus (large display type ≥24px only — white on bright is 3.6:1); don't use taxi as text on paper or paper as text on taxi at reading size.
- Don't adopt the board-only Wash Yellow or a separate halftone-black token — neither exists in the built code — and don't use Newsprint Gray as a ground until a surface actually applies it.
- Don't let the band or rotations become travelling decoration: one band-in overlapping the BLIND headline block, small tilts on sheets and stamps, sections overflow-hidden so nothing scrolls sideways.
- Don't hide match reasons, verification state, or score states behind colour or icon alone; every claim that matters carries its words.
