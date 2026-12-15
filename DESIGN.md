# Usalama Reforms Forum — DESIGN.md

Design system for the Usalama Reforms Forum website (Next.js, plain CSS).
Source of truth for every UI decision on this site. When building or
changing any page, follow this file; do not invent colours, fonts, spacing
or component styles outside it.

Built 2026-12-08 from three free Agensi skills (all free, no purchase):
- DESIGN.md skill (Shogun Labs) — brand references pulled with the
  `getdesign` CLI: Al Jazeera (flat news paper, hairline rules, one accent
  as a marker, numbered rows) and Anthropic (warm ivory paper, sans lead
  into serif sentence, ruled lists, no shadows).
- Frontend Design skill (Shogun Labs) — commit to one bold direction.
- Anti-Slop Design (Tanish Sharma) — scanned the codebase first
  (41/100, grade C) and fixed the structural tells.

## Direction

**Warm Swiss Editorial, adapted to the Forum brand.** The site reads like
a printed annual report: warm paper, hairline rules instead of cards,
numbered rows, one green accent used as a marker pen, display serif
headlines with negative tracking over a cold grotesque body. Brand
guideline beats any reference: the Forum's navy and green stay.

Three non-negotiables:
1. **No shadows anywhere; separation by hairline rules only.**
2. **One green accent, only at decision points** (CTAs, active states,
   key numerals, the section eyebrow bar). Gold appears only on the
   research spotlight badge.
3. **Display type is Fraunces with negative tracking; body is Archivo;
   every home section carries a number in the margin (01–06).**

One memorable thing: the number-led editorial spine — big Fraunces
numerals and hairline rules down the whole home page, like a report
you can skim by the numbers.

## 1. Visual theme & atmosphere

A printed research journal, not a SaaS dashboard. Warm paper, dense
real photography with square corners, type carrying the hierarchy.
Light, light, dark rhythm: ivory bands end in the navy footer and the
navy stats ledger. No gradients as decoration (the hero/CTA navy
bands are flat brand colour), no blurred blobs, no glass.

## 2. Colour palette & roles

| Token | Hex | Role |
|---|---|---|
| `--navy` | #0a2540 | Dark bands, footer, spotlight card, headings on light |
| `--navy-2` | #0e3357 | Dark band variation |
| `--green` | #0f9d6a | The one accent: CTAs, links, active states, eyebrow bar |
| `--green-dark` | #0b7a52 | Accent hover, meta labels |
| `--green-soft` | #e6f5ee | Icon tiles, tinted panel |
| `--paper` | #f8f7f2 | Page background (warm ivory) |
| `--panel` | #efede6 | Alt-section background |
| `--paper-text` | #f4f1ea | Text on dark surfaces (tinted off-white, never pure #fff) |
| `--ink` | #14202c | Body text (tinted near-black, never pure #000) |
| `--muted` | #5b6b7a | Secondary text |
| `--line` | #dcd8cb | Hairline rules (warm-tinted) |
| `--gold` | #c9a227 | Support only: research spotlight badge, warning boxes |

Pure `#000` / `#fff` never appear as text or surface colour.

## 3. Typography rules

Self-hosted, Latin subsets only, `font-display: swap`:
- **Fraunces** (variable, opsz 9–144, wght 400–900) —
  `public/fonts/fraunces-latin.woff2`. Display face: h1, h2, quotes,
  stats numerals, section numbers.
- **Archivo** (variable, wght 400–700) —
  `public/fonts/archivo-latin.woff2`. Text face: body, UI, labels,
  buttons, metadata.

| Token | Face | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| Display | Fraunces | clamp(38px, 6vw, 64px) | 600 | 1.05 | -0.03em | Hero h1 |
| H2 | Fraunces | clamp(28px, 4vw, 40px) | 600 | 1.15 | -0.03em | Section titles |
| H3 | Fraunces | 20–24px | 600 | 1.25 | -0.02em | Card / row titles |
| Lead | Archivo | 20px | 400 | 1.6 | 0 | Hero lede |
| Body | Archivo | 16–17px | 400 | 1.6 | 0 | Body copy |
| Small | Archivo | 14px | 400 | 1.5 | 0 | Secondary copy |
| Label | Archivo | 12–13px | 700 | 1.35 | +0.12em uppercase | Kickers, meta, eyebrows |
| Numeral | Fraunces | 34–40px | 600 | 1.1 | -0.02em | Stats, row numbers |

Body measure for reading copy: 62–68ch. Never set body below 15px.

## 4. Component stylings

- **Buttons**: rectangular, radius 2px, padding 12px 20px, Archivo 600.
  Primary: green fill, paper text. Ghost on dark: 1px paper border,
  paper text. Hover: lift 2px, no shadow. No pill buttons.
- **Header**: solid paper background, 1px hairline bottom border, no
  blur, no shadow (scrolled state keeps the hairline only). Logo
  72px, 52px when scrolled. Nav links get a green underline that
  draws in on hover.
- **Cards**: 1px hairline border, radius 2px, paper background.
  No shadow on hover — border turns green instead. Cards are for
  genuinely discrete objects only (destinations with a photo);
  rows of text are numbered rows, not cards. Card grids: `.card-grid`
  (3 columns) and `.grid-2` (2 columns). Listing pages (Programmes,
  Focus areas, About, Who we are, Vision/Mission/Values, Community
  safety) keep card layouts; the home page keeps numbered rows for
  programmes and How we work.
- **Detail-page hero** (`.page-hero--media`): the page heading sits
  on a banner image (the page's own representative photo) under a
  navy gradient (97% → 62% left to right) so the white heading stays
  legible. Used on all six programme detail pages and the five About
  sub-pages.
- **Numbered rows** (`.num-row`): hairline top rule, big Fraunces
  number (01–06) in green-dark, thumb at left (120px, square
  corners), title + body + "Read more →". Used for How we work
  on the home page. Programme listings are cards, not rows.
- **Feature row** (`.feature-row`): 7/5 split — photo left, text
  right, hairline rule above and below. The lead item of a list.
- **Section eyebrow lockup** (`.section-kicker`): an 8px green bar
  flush against an uppercase label with its section number
  ("01 · Our programmes"). Every home section opens with one.
- **Stats ledger** (`.stats-inner`): one ruled row, Fraunces
  numerals, hairline dividers between items, no boxes.
- **Spotlight card**: navy fill, paper text, radius 2px, gold badge.
- **Partner logos**: 4-column ruled index, logo on paper, name +
  role below; dark logos sit on a navy tile.
- **Dropdowns / mega menu**: paper background, 1px hairline border,
  radius 2px, no shadow. Mega-menu feature panel stays navy.
- **Icon tiles**: 48px, green-soft fill, green-dark glyph; turn
  solid green with paper glyph on hover.
- **Forms**: inputs 1px hairline border, radius 2px, paper fill.
- **Footer**: navy, paper-muted text, hairline top rule on the
  bottom bar.

## 5. Layout principles

- Container: 1120px, 24px gutters. Sections: 80px desktop, 48px mobile.
- One alignment spine: everything left-aligned to the container edge.
  Centering is a deliberate exception for one block (the CTA band),
  never the default.
- Asymmetry over thirds: 7/5 splits beat 6/6; feature + rows beat
  three identical columns. No `repeat(3, 1fr)` grid anywhere.
- Space rhythm: tight group 4/8/12/16; breath 48/80/128. Uniform
  spacing everywhere is a flat page — vary density: tight block,
  then air.
- Breakpoints: 1020px (grids step down), 820px (single column,
  hamburger menu), 480px (tight spacing). Mobile is a reflow, not a
  shrink: decide what disappears at 320px.

## 6. Depth & elevation

Borders **or** shadows, never both — this system chooses borders.
One elevation rule: none. Hairlines at 1px `--line`; strong rules
at 2px navy for section boundaries. Photography supplies all depth.
Dropdowns and menus use a 1px border only.

## 7. Do's and don'ts

Do:
- Keep green to decision points; let hairlines and type do the rest.
- Open every home section with the eyebrow lockup (green bar +
  number + uppercase label).
- Number rows (01, 02, 03) with the number in Fraunces.
- Keep photography square-cornered and dense; real photos first,
  generated images only where labelled as such in the README.
- Set long copy in Archivo at 16–17px / 1.6; keep the 62–68ch measure.

Don't:
- Don't use shadows, blur, gradients or glass anywhere.
- Don't round anything beyond 2px; no pill buttons or pill badges.
- Don't use pure #000 / #fff as text or surface.
- Don't use system font stacks, Inter, Roboto or Arial.
- Don't add a third column of identical cards, a dark-mode toggle,
  or any unrequested section, link or widget.
- Don't use filler vocabulary (seamless, unleash, elevate, empower,
  cutting-edge, robust, leverage, game-changer, next-gen).
- Don't invent facts, metrics, dates, names, testimonials, partners
  or logos. Real content or nothing.

## 8. Responsive behaviour

- ≤1020px: feature rows stack, partner index drops to 2 columns,
  mega menu collapses to one column.
- ≤820px: single column everywhere; nav hides behind the hamburger;
  slider and stats reflow to one/two columns; section padding 48px.
- ≤480px: tight gutters, hero type scales down, stats ledger wraps
  to two columns.
- Touch targets ≥44px. Focus ring: 3px green outline on every stop.
- `prefers-reduced-motion`: all entrance animation rests, nothing
  hidden without JavaScript.

## 9. Agent prompt guide

When building or changing UI on this site:
1. Read this file first. Colours, fonts, spacing, radius and
   component styles come from here only.
2. Check the change against the Anti-Slop scan:
   `python3 /tmp/slop_scan_run.py app components --top 8`
   (script is a temp file, not part of the repo). Ship at grade A
   (≤10, zero high findings) or B (≤24, no high findings).
3. Keep the Forum brand (navy/green, official logo, real photos)
   ahead of any reference system.
4. Build, then verify live in a real browser after deploy
   propagation; a fresh load can still show the old deploy.

## 10. Borrowed from NairoBits Trust (2026-12-08)

Studied https://www.nairobitstrust.org/ on Morris's instruction
("borrow heavily"). Devices taken, adapted to the Forum brand:
- **Two-tier sticky header**: slim navy utility bar above the main
  bar (email + Nairobi, Kenya left; Get in touch right).
- **Pastel tint cards**: How we work is four tinted cards
  (`.tint-grid`, `.tint-card` tint-1 paper / tint-2 pale green /
  tint-3 pale blue / tint-4 pale gold) with a big pale Fraunces
  number top-right — the NairoBits "Four ways" device.
- **Echo text**: a faint oversized outlined word behind each home
  section heading (`.section-echo`, 10% navy stroke, hidden ≤820px).
- **Footer headings**: small-caps green, NairoBits-style amber
  uppercase column headings translated to the Forum's green.
Adaptation rules (brand beats reference): navy/green palette stays,
Fraunces display + Archivo body stay, radius stays 2px, no shadows,
no pill buttons, no serif removal. Not borrowed: the photo slider
stays (Morris asked for it), no newsletter form (none exists),
no language/dark-mode toggles, no accessibility button.

Sitewide rollout (2026-12-08, Morris: "do the same to each and
every page"): the utility bar and green footer caps are sitewide by
construction (SiteChrome + global CSS). The echo device is now on
every page hero (`.page-echo`, light paper stroke on the navy hero,
hidden ≤820px) with a single-word echo per page: About, History,
People, Identity, Leadership, Values, Focus, Research, Contact,
Programmes, Reform, Security, Community, Peace, Extractive,
Partners, News. Listing-card grids cycle the four tints with a big
pale number in the card body (home programmes, Programmes index,
Focus areas, About overview, Who we are, Vision/Mission/Values;
Community safety themes take tints only — their titles are already
numbered 1.–4.). Partner logo cards stay white; ruled lists
(Research, News) take the hero echo only.

## Hero slider (manual) & stat counters (2026-12-08)

- The hero slider is MANUAL: no auto-advance, no crossfade, no text
  entrance animation, no zoom. Slides switch instantly on arrows, dots
  or keyboard (←/→). Controls: square (2px) arrows, bar dots
  (26×4px, active 40px green) and a "01 / 05" counter.
- Stats strip numbers count up from 0 once when scrolled into view
  (`components/StatCounter.tsx`, 1.6s ease-out, IntersectionObserver).
  Reduced motion = static final values; no-JS = final values.

## Menu icons (2026-12-08)

- Every menu item carries a small stroke icon (same authored set as the
  programme cards, plus Home and Mail icons). Top-level: Home, About
  (people), Programmes (layers), Research (document), Partners (heart),
  News (news), Contact (mail). Dropdown and mega-menu items reuse the
  programme-card icons where they match (shield, scale, people, eye,
  pick, chart). Icons sit left of the label; dropdown/mega icons are
  green-dark 20px, top-level 17px. Mobile menu uses the same icons.

## Hero slider height & photo zoom (2026-12-08)

- The slider never resizes between slides: all slides stack in one
  grid cell (`display: grid` on `.slider`, every `.slide` at
  `grid-area: 1 / 1`), so the height is always the tallest slide's
  height. (The old absolute/relative switch let the height follow
  whichever slide was active.)
- The active slide's photo zooms in slowly (Ken Burns, scale 1 → 1.06
  over 7s, `.slide-bg` element behind the text). No zoom under
  reduced motion.

## Mega menu & nav spacing (2026-12-08)

- The mega menu is a direct child of the header, absolutely positioned
  at `top: 100%` — it always sits directly below the whole header,
  never overlapping the nav row. (The old `position: fixed; top: 81px`
  predated the utility bar and covered the nav labels once the header
  grew taller.) Menus close when the mouse leaves the header.
- Nav spacing tightened: 2px gaps, 8–9px horizontal link padding.
  (Also fixed: the icon rule used `.nav a` and caught the mega-feature
  card — now scoped to `.nav > a`.)

## History lineage (2026-12-08)

- The History page is a lineage in four eras (Foundations 2008–2011,
  Building the programme 2012–2016, Evidence & standards 2019–2023,
  Rights & accountability 2026–today): year in Fraunces at left, a
  vertical rail with green square dots, tinted icon cards, and a navy
  "Today" card. 14 entries, all sourced from the research report.
  On mobile the rail hides and the year sits above the card.
- Chevron fix (same round): hover opens a menu and the first click
  after a hover-open only confirms it open — the old toggle shut it
  again, which read as an unresponsive chevron.
- Contact CTA keeps white text when it is the active page
  (`.nav a.cta.active`); the generic active green-dark colour made
  the label unreadable on the green button.

## Chevron fix, corrected (2026-12-08)

- The first attempt (43f3be2) only landed the toggle half: the two
  nav-item `onMouseEnter` handlers still called `setOpenMenu`
  directly, so `openedByHover` was never set and the click still
  toggled a hover-opened menu shut. The live check caught it.
  Fixed properly here: both handlers call `openByHover`, which sets
  the ref. No `onMouseLeave` on the header — it would close the mega
  menu the moment the mouse crosses the header's bottom edge into it
  (the menu hangs below the header box), so menus close via Escape,
  outside click, link click, or the chevron.

## Menus close on mouse-leave & scroll (2026-12-08)

- The header carries `onMouseLeave={closeMenus}`: moving the pointer
  away from the nav closes any open dropdown or mega menu. Moving
  INTO the mega menu does not close it — it is a DOM child of the
  header, so React's leave check (relatedTarget inside the header)
  suppresses the event. Correction to the earlier note: the fear
  that a header leave-handler would kill the mega menu was wrong.
- Scrolling the page also closes any open menu (listener added only
  while a menu is open). The mobile menu is unaffected.

## Mega menu links must navigate (2026-12-08)

- The outside-click dismiss listener must listen for `click`, NOT
  `mousedown`. The mega menu sits outside `navRef`, so a `mousedown`
  on one of its links closed the menu and unmounted the link before
  the click event could complete — the link never navigated. With
  `click`, the link navigates first and the menu closes after. The
  About/Research dropdowns live inside `navRef`, which is why only
  the mega menu was broken. (The earlier claim that "clicking inside
  the mega menu counts as an outside-click, desired on navigation
  anyway" was wrong — it killed the navigation.)

## Diagonal moves must not kill the open menu (2026-12-08)

- Hovering a nav item opens its menu instantly when nothing is open,
  but switching to another menu waits 120ms. A fast diagonal move
  from the open item toward its panel crosses a neighbouring nav item;
  without the wait that transit switched menus and the panel the
  pointer was heading for vanished mid-flight, so the click missed.
  The pending switch is cancelled when the pointer enters the open
  panel, leaves the header, scrolls, or uses the chevron.

## Mobile menu positioning (2026-12-08)

- The mobile menu must be `position: absolute; top: 100%` inside the
  header (like the mega menu), with `height: calc(100dvh - 100%)`
  (vh fallback first). NEVER `position: fixed; top: 81px` — the
  header is ~136px tall on phones (utility bar + 72px logo), so the
  fixed 81px top left a 54px strip: all links trapped in a tiny
  scrollable slit and the panel covering the hamburger, so the X
  could not be tapped. Worse, the header's `headerIn` entrance
  animation (fill `both`) leaves a computed identity transform on
  the header forever, which makes the header the containing block
  for fixed descendants — so `bottom: 0` resolved against the header,
  not the viewport. `headerIn` is now opacity-only, so the header
  never retains a transform.

## Footer social links (2026-12-15)

- The footer brand column carries a "Follow us" row linking the
  Forum's confirmed accounts: Facebook (facebook.com/usalamaReforms),
  X (@usalamaforum) and YouTube (@usalamaforum). TikTok and LinkedIn
  do not exist yet — add them to the same row once created and
  confirmed, never before. Note the Facebook username is
  "usalamaReforms", not "usalamaforum" like X/YouTube.
