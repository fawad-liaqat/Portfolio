# Series content

Each part of the series lives in its own folder here: `part1/`, `part2/`, and
so on. The site reads these files at build time. This folder is the source of the
text: edit it here.

Files a part needs before it appears as a page:

- `brief.md` the full brief, and the single home of every point. Its first
  heading is used as the page title.
- `explainer.md` only `## In short`: the bold question, a one line answer
  and three key points, each ending with a link to its section.
- `sources.md` the source list. Its table rows (`| S1 | ... |`) become the
  numbered Sources list on the page.

Optional:

- A data file (`scorecard.json`, `adoption_data.json`, `comparison.json`,
  `casebook.json`). Its name and shape are declared for each part in
  `data/series.ts`; `lib/series-data.ts` turns each shape into a table.

- `method.md` the method, shown collapsed as "Method and
  decisions".

How the page reads (components/series/PartGuideView.tsx, `loadGuide` in
lib/series.ts): In short at the top; then each `## ` section of the brief,
opening with a bold one line takeaway, with text before its first `### `
open and each `### ` block as a closed row; the charts open and the data
table closed in the section named by `dataIn` in `data/series.ts`; then
Limits and method, and Sources, closed. `## Next...` becomes the note on the
pager's Next card. A heading may end with `{#id}` for a stable link.

Until a part has the three required files, the series section shows it as an
"In progress" card. The short finding and the card text for each part are in
`data/series.ts`.

Sources read from local files are shown with their page
references and official URL only; the local file name is never shown.
