# Series 2 content

Series 2, "How Pakistan's DPI fits together", is kept apart from Series 1
(`content/series/`), so Series 1 pages and URLs never change. Each part
lives in its own folder here: `part1/` (identity), `part2/` (layers) and
`part3/` (consent). The site reads these files at build time and shows each
part at `/series-2/partN/`. The text is not edited in the site repo; change
it at the source and copy it in again.

Files a part needs before it appears as a page: `brief.md`, `explainer.md`
and `sources.md`. `method.md` is shown collapsed as "Method and decisions".
`gaps.md` stays with the research and is not copied here.

How a part page is built (components/series/Series2Guide.tsx, read by
`loadGuide` in lib/series.ts). Keep these headings, or the page loses its
shape:

- `explainer.md`: `## In short` (bold question, one line answer, three key
  points, the series line), then `## How it works`, `## Where the friction
  lies`, `## How to fix it`, `## What changes for the customer`, and
  `## Next` (Part 3: `## What the series found`).
- `brief.md`: one `## ` section per step, in that order, headed `## How it
  works`, `## Where the friction lies`, `## How to mitigate it`, `## What
  changes for the customer`. Each opens with one bold sentence, the step's
  takeaway. Text before the first `### ` shows open; each `### ` block is a
  closed Evidence row. Proposals stay a numbered list starting
  `**Proposal: ...**`, with `**Evidence it can work:**` and `**What changes
  for the customer:**` lines; they show as cards, and the dashboard build
  reads the customer lines. Then `## Next` (or the series conclusion),
  `## Limits` and `## Sources`.

The page shows: In short, steps 1 to 4 (takeaway, the explainer's plain
words, the brief's text and Evidence rows), the closing section, Limits and
method, and Sources (closed; an S2 link opens it). The "On this page" list
and its script are in components/series/GuideNav.tsx; the styles are in
styles/series2.css, placed inline so Series 1 pages never change.

The JSON files (`ladder.json`, `flows.json`, `consent.json`) are the data
behind the dashboard. They do not match the table readers in
`lib/series-data.ts`, so the part pages show no table. The card titles,
scope lines and findings are in `data/series2.ts`.

The dashboard is one self contained file, copied as is to
`public/series-2/dashboard/index.html`. Each part page links to its tab
(`#identity`, `#layers`, `#consent`).

To copy the parts in (from the repo root, normal user), name the target
root so Series 1 is never touched:

    bash scripts/sync-series.sh /path/to/series2 content/series2              (all parts)
    bash scripts/sync-series.sh /path/to/series2/part1-identity 1 content/series2   (one part)

To update the dashboard, copy the new build over the old file:

    cp /path/to/series2/dashboard/index.html public/series-2/dashboard/index.html
