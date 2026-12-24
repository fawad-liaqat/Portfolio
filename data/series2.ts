/**
 * Series 2, "How Pakistan's DPI fits together": three parts, kept apart
 * from Series 1 (data/series.ts) so its pages and URLs never change.
 * Content for each part is in content/series2/partN/ (see
 * content/series2/README.md). A part becomes a page at /series-2/partN/
 * once its files are there.
 *
 * `title` is the short title used on cards; the page title comes from the
 * part's brief.md. `scope` is the part's subtitle line from brief.md.
 * `finding` is the one line shown on the card and under the page title,
 * taken from the part's own brief.
 *
 * The parts' JSON files (ladder.json, flows.json, consent.json) feed the
 * dashboard, not the pages: they do not match the table readers in
 * lib/series-data.ts, so no `data` is set here.
 */
import type { SeriesPart } from "./series";

export interface Series2Part extends SeriesPart {
  /** The part's tab in the dashboard: an anchor such as "identity". */
  dashboardTab: string;
}

export const series2Title = "How Pakistan's DPI fits together";
/** The owner's line for Series 2. */
export const series2Intro =
  "After we discussed what DPI is, we look at how it works at different layers.";

export const series2Parts: Series2Part[] = [
  {
    number: 1,
    title: "Identity: digitized or digital",
    scope:
      "What separates a digitized ID from a digital ID, where Pakistan stands, and who is left out.",
    // From the heading "Pakistan proves identity well in person, and only in
    // pieces remotely" in part1/brief.md (step 1).
    finding: "Pakistan proves identity well in person, and only in pieces remotely.",
    dashboardTab: "identity",
  },
  {
    number: 2,
    title: "Layers in motion",
    scope:
      "How the layers of digital public infrastructure hand off to each other, and where each handoff breaks.",
    // From the takeaway "The flows break mostly at the handoffs between
    // layers" in part2/brief.md (step 2).
    finding: "The flows break mostly at the handoffs between layers.",
    dashboardTab: "layers",
  },
  {
    number: 3,
    title: "Consent: the gate between layers",
    scope:
      "What consent does in each layer of Pakistan's DPI, set against India, Brazil and the UK.",
    // From "How Pakistan's DPI fits together" in part3/brief.md.
    finding:
      "Consent matches India, Brazil and the UK on paper but assumes an app, a smartphone and a reader.",
    dashboardTab: "consent",
  },
];

/** URL path of a Series 2 part's page. */
export function series2Path(n: number) {
  return `/series-2/part${n}/`;
}

/** The dashboard, served as is from public/series-2/dashboard/. */
export const series2DashboardPath = "/series-2/dashboard/";

/** Link to a tab of the dashboard, such as /series-2/dashboard/#identity. */
export function series2DashboardLink(tab: string) {
  return `${series2DashboardPath}#${tab}`;
}

/** The Next card on the last part of Series 2. */
export const nextAfterSeries = {
  label: "Next",
  title: "Articles",
  note: "One question each, argued in depth.",
  href: "/#articles",
};
