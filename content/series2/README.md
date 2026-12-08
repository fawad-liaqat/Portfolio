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
