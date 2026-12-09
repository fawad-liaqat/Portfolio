# Changelog

## One job per place (9 December 2026)

- Each piece of content has one home. The brief is the home of every point
  in both series; the explainer is now only In short (the question, a one
  line answer and three key points, each linking to its section). Unique
  plain words examples moved into the brief section they illustrate.
- Series 1 part pages read in the same pattern as Series 2: In short,
  sections that open with a bold takeaway, longer evidence in closed rows,
  charts open and the data table closed in their section, then Limits and
  method, and Sources. The hero shows only the title; the brief's Next line
  shows on the pager's Next card.
- Series 2 part pages lose the "In plain words" boxes, which restated each
  step, and gain "See it move" links to the matching dashboard block.
  Headings and proposal cards carry stable ids for deep links.
- The dashboard keeps its pictures and controls, one line frictions and fix
  titles, and one customer line per tab. Each links to its home on the part
  page ("Read the reasoning", "See the evidence"). Start offers "Read it" and
  "See it move" for each question. Hop sources stay.
- The key figures strip links to Series 1 Part 1, where the figures sit with
  their context.

## Series 2: reading guide (9 December 2026)

- Each Series 2 part page now reads in one order: In short (question, one
  line answer, three key points), then four numbered steps (how it works,
  where it breaks, how to fix it, what changes for the customer). Each step
  opens with its takeaway in bold and a plain words box; longer evidence
  sits in closed Evidence rows. Proposals show as cards. Then the closing
  section, Limits and method, and Sources, closed until an S2 link opens it.
- A sticky "On this page" list highlights the current section and shows
  reading progress; on narrow screens it is a row of chips. The dashboard
  link is a button at the top and the end.
- Built by `components/series/Series2Guide.tsx` and `GuideNav.tsx` with
  `loadGuide` in `lib/series.ts`; the heading rules are in
  `content/series2/README.md`. Styles are `styles/series2.css`, placed
  inline with a small inline script, so Series 1 pages build byte for byte
  as before.
- The dashboard has shorter tab and step labels, one line reading hints and
  a link from each tab to its part page.

## Series 2: How Pakistan's DPI fits together (8 December 2026)

- Series 2 is a separate series, so Series 1 keeps its content, pages and
  URLs. Its built HTML is the same as before.
- Content in `content/series2/part1` to `part3` (brief, explainer, sources,
  method and the dashboard data). Pages at `/series-2/part1/` to `part3/`
  show the explainer, brief, method and sources, with no table, and link to
  their dashboard tab.
- The dashboard is at `/series-2/dashboard/`, copied as is. It follows the
  site's stored light or dark theme.
- Work now has four groups: Series, Series 2, Articles, Projects. Series 2
  shows the owner's line and a card for the dashboard. The sitemap lists the
  new pages and the dashboard.
- `scripts/sync-series.sh` takes an optional target root:
  `bash scripts/sync-series.sh <series 2 folder> content/series2`. Without
  it, the script writes to `content/series/` as before.
- One part page component (`components/series/SeriesPartView.tsx`) serves
  both series. Source tables with a `#` and `Type` header are read too.

## Release 2: navigation, CV page, sources and themes (18 November 2026)

- One Work section, in this order: Series, Articles, Projects. Anchors
  `#work`, `#series` and `#research` still land in the right place
  (`#research` sits on the Articles group); new anchors `#articles` and
  `#projects`. Each group has a one line hook (`data/guide.ts`).
- "Where to start" under the hero: four questions, each with where to go
  (Part 1, the Raast tracker, Part 3, Part 4). Part 1 carries a "Start
  here" badge. Menu: Start, Work, Training, About, Connect.
- Removed from the site: Tariff Shock Simulator, CBDC Design Tradeoff
  Matrix, AI Fraud Detection model, Stablecoin Remittance Cost Comparison,
  the Tariff Cascades and Tokenized Remittances articles. Their repos stay
  on GitHub. No archived or earlier work lists remain.
- The name appears once, in the header (plus page titles and metadata).
  The footer shows only the year. The hero status line no longer repeats
  the education line, which stays under Training.
- New `/cv/` page: the CV as an image first, then Download PDF and a link
  back. Header, phone menu and contact links go there. No file sizes are
  shown anywhere. `scripts/make-cv-image.sh` redraws the image.
- Series sources show only name and publisher, the link, and Primary or
  Secondary. The table is read by its header names; the accessed field is
  gone from the data model.
- Theme: links to fawad-liaqat.github.io get `?theme=light|dark` at click
  time, and `?theme=` arriving on this site is stored and then removed
  from the address bar (`lib/theme.ts`). CSP unchanged.
- Series re-synced after the release 2 source pass (`bash
  scripts/sync-series.sh /home/claude/work`); all files byte identical.
  Synced again after the follow up source pass (Governor's report link,
  new SBP addresses, "Evidence as of November 2026" bylines).

## Release fix B5: method and decisions on part pages (18 November 2026)

- Each part page has a collapsed "Method and decisions" section, rendered
  from the part's `method.md` (reader ready versions from the research
  agents). Source ids in it link to the page's Sources list.
- `scripts/sync-series.sh` now copies `method.md` too. All four parts
  re-synced; every file matches the research folders byte for byte.

## Release fix: AwaazOnboard wording (18 November 2026)

- Summary now reads "In a team of four, I led the API architecture." No
  claims about security design or unit economics. "FAPI_1.0" is also
  dropped from the unused landing animation data.

## Release fix RL5: positioning copy (18 November 2026)

- Hero names financial inclusion; About 04 is now "Customer protection and
  experience". Each of the three phrases appears once on the home page.
- Contact lists product roles in open banking and embedded finance and
  short term technical assistance.
- The Raast tracker is now the first card in Work (cards follow the order
  in `data/projects.ts`), with a "Start here" pointer to Part 3 for readers
  who come for open banking (`siteConfig.startHere`).

## Release fix: share images for series pages (18 November 2026)

- One 1200x630 image per part in `public/og/series-part-N.png`, in the
  same style as `og.png`, with the part number, title and finding. Made by
  `scripts/make-series-og.py`; rerun it when a title or finding changes.
- Each part page's Open Graph and Twitter tags now use its own image
  (`summary_large_image`).

## Release fix: branded 404 page (18 November 2026)

- `app/not-found.tsx` replaces the default Next.js page: site header and
  footer, both themes, a link home and to the series, one title tag, and
  no conflicting robots tags (both say noindex).

## Release fix B4: article titles (18 November 2026)

- Three article titles now match the approved titles used on the article
  pages and the submitted resume.

## FY25 edition and progress links (18 November 2026)

- Raast tracker card and the behavioural last mile article now link to
  their FY25 edition and to the "Progress FY25 to FY26" view, as small
  secondary links (`links` field on projects and research).
- Targets checked against the sources-update branches: the tracker reads
  `?edition=fy25` in `src/main.jsx` and the progress block has
  `id="progress"`; the article has `fy25/index.html` and
  `<section id="progress">`. These pages go live when the owner pushes
  those repos.

## Final series sync after the fix pass (18 November 2026)

- Parts 1 to 4 re-synced from the research folders after the Verifier's
  fix pass and the reader facing source notes cleanup. The site copy matches
  the research files byte for byte.

## Compact key figures strip (18 November 2026)

- The QR merchants figure keeps a one line context ("under a government
  subsidy"); the approved dates and the November 2026 announcement, with
  their sources, sit behind "Details". Signals can now carry an optional
  `details` note in `data/signals.ts`. The strip is back to about 200px
  tall on desktop.

## Site copy: inclusion, protection and ease of use (17 November 2026)

- Hero sentence now names the people left out, and safety and ease of use.
- About pillars: "Adoption before technology" is now "Inclusion first"
  (names women as the largest gap, from Part 2); "Explain it plainly" is now
  "Protection and ease of use" (consent and recourse, from Part 3). Plain
  writing is still stated in the hero and the About text.
- QR merchants figure: approved wording on the Raast QR subsidy period and
  the November 2026 announcement (SITE_CHANGES.md addendum).

## Charts on series pages (17 November 2026)

- New bar charts above the data tables, declared per part in
  `data/series.ts` (`charts`) and built from the same table data by
  `lib/series-charts.ts`, so a chart can never disagree with its table. A
  chart that does not match its data stops the build.
- Part 1: account ownership and digital payment use in four countries.
  Part 2: account, digital payments, phone and internet use (table T1).
- Small multiples of horizontal bars in HTML and CSS (no chart library,
  no SVG text that shrinks on phones). Pakistan is highlighted. Each chart
  has a visible source line with linked ids and a text version for screen
  readers.

Still open
- Part 2 literacy and financial literacy gaps: add a chart entry once the
  research agent adds that table.
- Part 3 and Part 4: no chart yet. Their outcomes are different measures
  (users, consents, accounts) or text, so one bar scale would mislead.

## CV download (17 November 2026)

- "Download CV" button in the header (reads "CV" on narrow desktops, full
  name kept for screen readers), inside the phone menu, and in the contact
  section. All link to `/cv/Fawad_Liaqat_CV.pdf` with a `download`
  attribute; the size label ("PDF, 14 KB") is read at build time
  (`lib/cv.ts`).
- `public/cv/Fawad_Liaqat_CV.pdf` is a temporary "CV coming soon"
  placeholder made by `scripts/make-cv-placeholder.py`. Replace it with the
  final CV under the same name and rebuild.
- The CV is not added to the sitemap: sitemaps list pages, not downloads.

## Verifier fix F11 (17 November 2026)

- Stablecoin card: the four named countries are now described as the
  largest sources in June 2026, which is what the SBP release supports.
- Removed the "On-chain Analysis" tag; the project has no on chain data.
- Removed "PKR_612T" (an FY25 figure) and "PDPA_2023" (a bill, not a law)
  from the unused landing animation's word list.

## Phase 5c: all four parts, and Next.js security update (17 November 2026)

- Parts 2, 3 and 4 synced at `/series/part-2/` to `part-4/`.
- Each part declares its data file and table shape in `data/series.ts`.
  `lib/series-data.ts` reads four shapes (scorecard, comparison, tables,
  casebook) into two accessible table layouts; `components/series/DataTables.tsx`
  renders them with evidence labels and linked source ids.
- `scripts/sync-series.sh <work folder>` now syncs every complete part in
  one command.
- Sources read from owner supplied files show page references and the
  official URL only, never the local file name.
- Next.js and eslint-config-next upgraded to 15.5.29 (separate commit),
  which clears the critical Next.js advisory.

Still open
- npm audit still lists build time advisories in the ESLint toolchain
  (minimatch, moderate) and in source-map-js via PostCSS (high). None of it
  ships in the static site.
- Wording in the part files that refers to `sources.md` or data file names
  is being fixed at source.

## Phase 5b: the series (17 November 2026)

- New "Series" section on the homepage, first in the menu. Parts
  link to their page; the others show as "In progress" cards.
- New static page per part at `/series/part-N/`, built with
  `generateStaticParams`. Order: title and one line finding, the plain words
  explainer, the scorecard as an accessible table, the full brief behind
  "Read the full brief", then the numbered Sources list. Every source id in
  the text and the table links to its entry on the same page.
- Content lives in `content/series/partN/` and is rendered from markdown at
  build time (new dependency: `marked`). Adding a part is a data change:
  `bash scripts/sync-series.sh <folder> <N>`. The script copies a part only
  when its research folder also has `method.md` and `gaps.md`. Card text
  and findings are in `data/series.ts`.
- The stack diagram's data sharing panel links to Part 3.
- Part pages are in the sitemap.

Still open
- Parts 2 to 4. Part 2's table file is `adoption_data.json`; the page only
  renders `scorecard.json` shaped data so far.

## Phase 5a: project and article text on latest sources (17 November 2026)

- Applied the Sources agent's approved text (sources-audit/SITE_CHANGES.md):
  Raast tracker now on SBP FY26 and Findex 2025, regulatory timeline to
  October 2026, new title for the behavioural last mile article, updated
  descriptions for the CBDC, agentic AI and tokenized remittances articles.
- New optional `updated` field on projects and research, shown as
  "Updated November 2026" next to the status.

- Final entries applied in a second commit: CBDC matrix, stablecoin
  comparison (FY26 remittances, no more "$30 billion in FY25"), voice
  checker, and an "Archived. Not updated since March 2026." note on the
  tariff simulator, fraud model and tariff article, shown in the archive
  lists. Every current project and article is marked "Updated November
  2026" except AwaazOnboard, which is in progress.

## Phase 4: light mode and voice edits (17 November 2026)

Light mode
- A sun or moon button in the header (and a labelled one in the phone menu)
  switches between dark and light. Dark stays the default.
- The light theme overrides the same CSS tokens under `[data-theme="light"]`
  on `<html>`. Every text colour passes WCAG AA in both themes; the checked
  ratios are noted in `styles/globals.css`.
- The choice is kept in the visitor's own browser (localStorage, key
  `theme`). If storage is blocked, the theme still changes for that visit.
  The system colour setting is not followed: with nothing saved, the site
  opens dark.
- A small inline script in `<head>` (see `lib/theme.ts`) applies the saved
  theme before the first paint, so there is no flash on reload. It also sets
  the browser bar colour.
- With JavaScript off the page is dark and the buttons are not shown.
- Printing always uses the light colours.

Copy edits (owner's voice feedback)
- Hero status line now reads as an education line, without "student".
- AwaazOnboard summary names the team size and Fawad's role. The featured
  card now shows its whole summary.
- Connect intro invites feedback and other views.
- Training: "EAG Associate, 2026 cohort", now that the programme is complete.

Still open
- Everything listed as open under phase 3.

## Phase 3: "Signal" dark restyle (17 November 2026)

The light editorial look was rejected as too basic. The site is now dark and
precise, with calm motion and detail that opens when asked for. Structure and
data from phase 2 are kept. The light style is in git history (commit fcc50d6).

What changed
- `styles/globals.css` rewritten for the dark palette: near black blue
  background, one raised surface, one teal accent, amber for key figures.
  Fonts are Space Grotesk, Inter and IBM Plex Mono from the same Google Fonts
  link.
- Hero is short: label, headline, one sentence, status line, two buttons, with
  the stack diagram beside it.
- The stack diagram is now interactive. Each layer is a rail: Identity is a
  steady line, Payments has pulses moving along it, Data sharing is dashed.
  Choosing a layer (hover, tap or arrow keys) shows what exists in Pakistan
  and the projects on it. It is built from radio buttons and CSS, so it works
  without JavaScript. The inline SVG from phase 2 was replaced by HTML and CSS
  so text stays readable on phones. `data/stack.ts` gained `state`, `badge`
  and `note`. The data sharing layer shows "Part 3 of the series, in progress".
- Key figures count up once when they scroll into view. The final values are
  in the HTML.
- Less text on the page. Project cards show the first sentence or two of the
  summary, with the rest behind "Details". Research rows show the title, with
  the description behind "Summary". About is four tiles, with the three
  paragraphs behind "Read more". Training and Connect are compact tiles.
- Research categories now use the same scheme as projects: Payments, Digital
  currency, Regulation and AI. Titles and descriptions are unchanged.
- New `components/portfolio/Enhancements.tsx`: scroll reveal, count up,
  Escape to close an open disclosure, opening a card from a diagram link, and
  pausing the rail pulses when the diagram is off screen.
- Motion is CSS first and switches off under reduced motion. With JavaScript
  off, all content is visible and every disclosure still opens.
- `public/og.png`, `app/icon.svg` and the browser theme colour match the dark
  palette.

Still open
- Everything under "Still open" in phase 2 except the data sharing wording.
- Disclosures animate open in recent Chrome and Edge. Other browsers open
  them at once, without the animation.
- The diagram panel switch needs a browser that supports `:has()` in CSS
  (2023 or later). Older browsers show all three panels.
- Check on a real mid range Android phone, and with the real Google Fonts.

## Phase 2: redesign (16 November 2026)

The site moved from the dark purple look to a light editorial style
("Working Paper"): paper background, ink headings, green links, rust figures,
hairline rules. Content still lives in `data/` and nothing was deleted.

What changed
- `styles/globals.css` rewritten. Colours, fonts and widths are tokens at the
  top of the file. The old stylesheet is in git history.
- Fonts are now Source Serif 4, IBM Plex Sans and IBM Plex Mono, loaded by the
  same Google Fonts link in `app/layout.tsx`.
- The hero canvas animation is replaced by a static diagram of the identity,
  payments and data sharing layers, with current projects pinned to each
  layer. Layer text is in `data/stack.ts`. Pins come from the new `layer`
  field in `data/projects.ts`. The diagram has a wide drawing for desktop, a
  tall one for phones, and a "Read the diagram as text" version with links.
- The hero no longer fills the screen. The key figures start on the first
  screen on a 1280 by 800 desktop.
- New Training section after Research, from `data/credentials.ts`.
- Project cards show a theme tag, status, title, summary, "More detail" and
  "Open the tool". The subtitle moved inside "More detail". A project can now
  carry an optional `keyFigure` (value, label, source). None is set yet.
- Header shows the name as text. The mobile menu sets `aria-expanded`, closes
  on Escape and returns focus to the button. A "Skip to content" link was added.
- Connect is a plain list of links. Footer simplified.
- Social preview image `public/og.png` (made by `scripts/make-og.py`) and a
  favicon `app/icon.svg`. Twitter card is now `summary_large_image`.
- Browser theme colour set to the paper colour.

Kept in the repo, not mounted
- `components/portfolio/NetworkCanvas.tsx`, `components/landing/`,
  `components/ui/`, and the `networkNodes`, `networkEdges` and
  `particleFragments` lists in `data/site.ts` (the unmounted components still
  import them). Their old CSS is gone, so they would need styling to be reused.

Still open
- No project has a `keyFigure` yet. Add one only with a source.
- No project is pinned to the data sharing layer, so the diagram says
  "No project yet" there.
- No filter on project themes. Cards carry a `data-theme` attribute for later.
- Case study pages, Learn section, CV download.
- Raast tracker update to FY26 data.
- Check the live site on a real Android phone and with the real Google Fonts.
  Testing here used local copies of the same fonts.
- The menu button needs JavaScript. Without it, phone users scroll instead.

## Repositioning, phase 1 (16 November 2026)

Positioning moved from "FinTech Infrastructure, Blockchain, Emerging Markets"
to digital public infrastructure, payments and policy:
"Pakistan built the rails. Adoption is the hard part."

What changed
- The landing gate is no longer mounted, so the whole page is in the served
  HTML. `components/landing/` is kept in the repo, unused.
- New title, description, hero and About copy, all in `data/site.ts`.
- Key figures strip now shows four figures from the State Bank of Pakistan
  Payment Systems Review FY26 (provisional), in `data/signals.ts`.
- Every project has a short `summary`; the long text sits behind "More detail".
- Tariff simulator, fraud model and the tariff article are marked
  `archived: true` and listed under "Earlier work" and "Earlier writing".
  Nothing was deleted.
- Overclaims and em dashes removed from project and research text.
- Added canonical URL, Twitter card, Person structured data, `sitemap.xml`.
- Email link is now a plain `mailto:` link.
- Accessibility: higher contrast muted text, visible keyboard focus,
  reduced motion support. Scanline overlay removed.

Not yet done (phase 2)
- Light editorial redesign and the DPI stack diagram.
- Case study pages, Learn section, credentials block, CV download.
- Social preview image.
- Raast tracker update to FY26 data.
