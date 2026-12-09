/*
 * Reads the series content at build time: Series 1 from
 * content/series/partN/, Series 2 from content/series2/partN/.
 * Server only: it uses the file system, so import it only from pages and
 * server components, never from a "use client" file.
 *
 * The markdown is our own content, so it is rendered as is (no sanitising).
 */
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { seriesParts, type SeriesPart } from "@/data/series";
import { series2Parts } from "@/data/series2";
import { allStrings, readData, type DataView } from "@/lib/series-data";

const REQUIRED = ["brief.md", "explainer.md", "sources.md"];

/** Where a series' content lives and which parts it has. */
export interface SeriesSource {
  /** Folder inside content/. */
  folder: string;
  parts: SeriesPart[];
}

/** Series 1, the default for every function below. */
export const SERIES_1: SeriesSource = { folder: "series", parts: seriesParts };
/** Series 2. Its parts have no table data, so pages show only the text. */
export const SERIES_2: SeriesSource = { folder: "series2", parts: series2Parts };

/**
 * One source as shown on a part page: only its name, publisher, link and
 * evidence label. Dates read, page notes and access dates in sources.md are
 * for checking and are not shown or kept here.
 */
export interface Source {
  id: string; // "S1"
  title: string;
  publisher: string;
  /** The document's own URL, or "" if sources.md gives none. */
  url: string;
  /** "Primary" or "Secondary" (other labels are kept as written, in sentence case). */
  label: string;
}

export interface LoadedPart {
  meta: SeriesPart;
  title: string;
  explainerHtml: string;
  briefHtml: string;
  sources: Source[];
  sourceNotesHtml: string;
  /** The part's table data, ready to render, if it has any. */
  data: DataView | null;
  /** Date the evidence runs to, from the data file (YYYY-MM-DD). */
  asOf?: string;
  /** Method and decision log, rendered from method.md, if present. */
  methodHtml: string;
  /** Every source id cited anywhere on the page, for checks. */
  citedIds: string[];
}

function dir(n: number, series: SeriesSource) {
  return path.join(process.cwd(), "content", series.folder, `part${n}`);
}

/** A part is published when its required files are in the repo. */
export function isPublished(n: number, series: SeriesSource = SERIES_1): boolean {
  return REQUIRED.every((f) => fs.existsSync(path.join(dir(n, series), f)));
}

export function publishedParts(series: SeriesSource = SERIES_1): SeriesPart[] {
  return series.parts.filter((p) => isPublished(p.number, series));
}

function readFile(n: number, file: string, series: SeriesSource): string | null {
  const p = path.join(dir(n, series), file);
  return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
}

/** Removes the first level one heading and returns it with the rest. */
function splitTitle(md: string): [string, string] {
  const m = md.match(/^#\s+(.+)\n/m);
  if (!m) return ["", md];
  return [m[1].trim(), md.replace(m[0], "")];
}

/** Removes a level two section (heading to the next level two heading or the end). */
function dropSection(md: string, heading: string): string {
  const re = new RegExp(`\\n## ${heading}\\s*\\n[\\s\\S]*?(?=\\n## |$)`);
  return md.replace(re, "\n");
}

const SOURCE_ID = /\bS(\d{1,3})\b/g;

/**
 * Turns source ids such as S2 in rendered text into links to the Sources
 * list on the same page. Text inside links, code and headings is left alone.
 * Ids not in `known` (for example a source the notes say was removed) stay
 * plain text, so no link ever points at a missing entry.
 */
function linkSources(html: string, cited: Set<string>, known: Set<string>): string {
  let skip = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<(a|code|h[1-6])\b/i.test(part)) skip++;
        else if (/^<\/(a|code|h[1-6])>/i.test(part)) skip = Math.max(0, skip - 1);
        return part;
      }
      if (skip) return part;
      return part.replace(SOURCE_ID, (id) => {
        if (!known.has(id)) return id;
        cited.add(id);
        return `<a class="source-ref" href="#source-${id}">${id}</a>`;
      });
    })
    .join("");
}

/** Wraps tables so they scroll inside their box on small screens. */
function wrapTables(html: string): string {
  return html
    .replace(
      /<table>/g,
      '<div class="table-scroll" role="region" aria-label="Table, scrolls sideways" tabindex="0"><table>',
    )
    .replace(/<\/table>/g, "</table></div>");
}

function render(md: string, cited: Set<string>, known: Set<string>): string {
  return wrapTables(linkSources(marked.parse(md, { async: false }) as string, cited, known));
}

const URL_RE = /https?:\/\/[^\s<>()|`]+[^\s<>()|`.,;:]/;

/** First web address in a cell, from a markdown link or a bare URL. */
function firstUrl(cell: string): string {
  const md = cell.match(/\]\((https?:\/\/[^)\s]+)\)/);
  if (md) return md[1];
  return cell.match(URL_RE)?.[0] ?? "";
}

/** "PRIMARY" becomes "Primary". */
function sentenceCase(label: string): string {
  const t = label.replace(/[*_`]/g, "").trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : t;
}

/**
 * Reads the sources table in sources.md. Columns are found by their header
 * names, so the table can gain or lose columns (for example the Accessed
 * column) without breaking the page:
 *   ID (or #); Title (or Name, Source); Publisher; Label (or Evidence, Type);
 *   the link comes from a Link or URL column if there is one. Without one,
 *   it comes from the title written as a markdown link, otherwise from the
 *   first web address in any other cell of the row.
 * Series 1 tables use "ID | Title | Publisher | Link | Label"; Series 2
 * tables use "# | Source | Type | Used for" and have no publisher.
 */
function parseSources(md: string): { sources: Source[]; rest: string } {
  const sources: Source[] = [];
  const keep: string[] = [];
  let cols: string[] | null = null;
  const splitRow = (line: string) =>
    line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  const col = (names: string[]) =>
    cols ? cols.findIndex((c) => names.some((n) => c.startsWith(n))) : -1;

  for (const line of md.split("\n")) {
    const cells = line.trim().startsWith("|") ? splitRow(line) : null;
    if (cells && (cells[0].toLowerCase() === "id" || cells[0] === "#")) {
      cols = cells.map((c) => c.toLowerCase());
      continue; // header row
    }
    if (cells && /^-+$/.test(cells[0].replace(/:/g, ""))) continue; // divider row
    if (cells && /^S\d+$/.test(cells[0])) {
      const at = (i: number) => (i >= 0 ? cells[i] ?? "" : "");
      const iTitle = cols ? col(["title", "name", "source"]) : 1;
      const iPub = cols ? col(["publisher"]) : 2;
      const iLabel = cols ? col(["label", "evidence", "type"]) : cells.length - 1;
      const iLink = cols ? col(["link", "url"]) : -1;
      const url =
        firstUrl(at(iLink)) ||
        (cols && iLink < 0 ? firstUrl(at(iTitle)) : "") ||
        cells.map((c, i) => (i === iTitle || i === iPub || i === iLabel ? "" : firstUrl(c))).find(Boolean) ||
        firstUrl(at(iTitle)) ||
        "";
      sources.push({
        id: cells[0],
        title: at(iTitle),
        publisher: at(iPub),
        url,
        label: sentenceCase(at(iLabel)),
      });
      continue;
    }
    keep.push(line);
  }
  return { sources, rest: keep.join("\n") };
}

/** Renders inline markdown (backticks, links, emphasis) for one source field. */
export function inline(md: string): string {
  return marked.parseInline(md, { async: false }) as string;
}

export function loadPart(n: number, series: SeriesSource = SERIES_1): LoadedPart | null {
  const meta = series.parts.find((p) => p.number === n);
  if (!meta || !isPublished(n, series)) return null;
  const read = (n: number, file: string) => readFile(n, file, series);
  const cited = new Set<string>();

  const { sources, rest } = parseSources(read(n, "sources.md")!);
  const known = new Set(sources.map((src) => src.id));

  const [title, briefBody] = splitTitle(read(n, "brief.md")!);
  // The page has its own Sources list, so the brief's short list is not repeated.
  const briefHtml = render(dropSection(briefBody, "Sources"), cited, known);

  const [, explainerBody] = splitTitle(read(n, "explainer.md")!);
  const explainerHtml = render(explainerBody, cited, known);

  const methodMd = read(n, "method.md");
  const methodHtml = methodMd ? render(splitTitle(methodMd)[1], cited, known) : "";

  const [, notesBody] = splitTitle(rest);
  const sourceNotesHtml = render(notesBody.trim(), cited, known);

  let data: DataView | null = null;
  let asOf: string | undefined;
  const raw = meta.data ? read(n, meta.data.file) : null;
  if (meta.data && raw) {
    const json = JSON.parse(raw);
    asOf = json.asOf;
    data = readData(meta.data.shape, json);
    for (const text of allStrings(json))
      for (const m of text.matchAll(SOURCE_ID)) cited.add(m[0]);
  }

  return {
    meta,
    title: title || meta.title,
    explainerHtml,
    briefHtml,
    sources,
    sourceNotesHtml,
    methodHtml,
    data,
    asOf,
    citedIds: [...cited],
  };
}

/** Splits a scorecard source string like "S1 p.16; S19" into linked pieces. */
export function sourceRefParts(text: string): { text: string; id?: string }[] {
  const out: { text: string; id?: string }[] = [];
  let last = 0;
  for (const m of text.matchAll(SOURCE_ID)) {
    if (m.index! > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[0], id: m[0] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

/* ------------------------------------------------------------------------
 * Reading guide, used by both series (READABILITY_SPEC.md, "One job map").
 *
 * The page is built from two files, each with one job:
 * - explainer.md holds only "## In short": the question in bold, a one line
 *   answer and three key points, each a pointer to its section.
 * - brief.md holds everything else, once. Each "## " section opens with a
 *   bold one line takeaway. Text before the first "### " shows open; every
 *   "### " block is a closed row. "## Next..." becomes the note on the pager's
 *   Next card, "## Limits..." goes to Limits and method, "## Sources" is
 *   replaced by the page's source list.
 * Series 2 (spine: true) has four sections, matched to the spine steps and
 * numbered. Series 1 (spine: false) keeps its own sections.
 *
 * Stable ids: a heading may end with {#some-id}; otherwise its id is made
 * from its text. The dashboard links to these ids, so keep them stable.
 * ---------------------------------------------------------------------- */

/** The four spine steps of Series 2, matched by the start of each "## " heading. */
const SPINE = [
  { re: /^How it works/i, label: "How it works" },
  { re: /^Where the friction/i, label: "Where it breaks" },
  { re: /^How to (mitigate|fix)/i, label: "How to fix it" },
  { re: /^What changes/i, label: "What changes for the customer" },
];

export interface GuideDetail {
  id: string;
  title: string;
  html: string;
}

export interface GuideSection {
  /** Step number (Series 2 only). */
  n?: number;
  id: string;
  /** Short label for the "On this page" list. */
  label: string;
  /** Section heading. */
  title: string;
  /** The bold opening line, as inline HTML. */
  takeaway: string;
  /** Text before the first "### ". */
  introHtml: string;
  /** Each "### " block, shown closed. */
  details: GuideDetail[];
}

export interface PartGuide {
  spine: boolean;
  /** The brief's lines before its first "## ": subtitle and evidence note. */
  leadHtml: string;
  /** "## In short" from explainer.md. */
  shortHtml: string;
  sections: GuideSection[];
  /** "## Next..." from brief.md, shown on the pager's Next card. */
  nextHtml: string;
  /** "## Limits..." from brief.md, if any. */
  limitsHtml: string;
}

/** "Title {#id}" gives ["Title", "id"]; without an id the id is made from the title. */
function headingId(raw: string): [string, string] {
  const m = raw.match(/^(.*?)\s*\{#([a-z0-9-]+)\}\s*$/);
  if (m) return [m[1].trim(), m[2]];
  const title = raw.trim();
  return [title, slug(title)];
}

function h2Sections(md: string): { heading: string; body: string }[] {
  return md
    .split(/^## /m)
    .slice(1)
    .map((chunk) => {
      const nl = chunk.indexOf("\n");
      return { heading: chunk.slice(0, nl).trim(), body: chunk.slice(nl + 1) };
    });
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80)
    .replace(/-$/, "");
}

/** "#### Title {#id}" (or without an id) becomes a heading that carries its id. */
function h4WithIds(md: string): string {
  return md.replace(/^#### (.+)$/gm, (_, raw: string) => {
    const [title, id] = headingId(raw);
    return `<h4 id="${id}">${title}</h4>`;
  });
}

/**
 * Proposals ("1. **Proposal: ...**") become cards with ids proposal-1 and so
 * on: the evidence line opens on request and the customer line sits at the
 * foot of the card.
 */
function proposalCards(html: string): string {
  if (!html.includes("<li><strong>Proposal:")) return html;
  let k = 0;
  return html
    .replace(/<ol>(\s*<li><strong>Proposal:)/, '<ol class="s2-proposals">$1')
    .replace(/<li><strong>Proposal:/g, () => `<li class="card s2-proposal" id="proposal-${++k}"><strong>Proposal:`)
    .replace(
      /<li><strong>(Evidence it (?:can )?works?):<\/strong>\s*([\s\S]*?)<\/li>/g,
      '<li class="s2-proposal-evidence"><details class="disclosure"><summary>$1</summary><div class="disclosure-body">$2</div></details></li>',
    )
    .replace(
      /<li><strong>What changes for the customer:<\/strong>/g,
      '<li class="s2-proposal-customer"><strong>What changes for the customer:</strong>',
    );
}

/** A short label for the "On this page" list: up to the first full stop or question mark, then the colon if still long. */
function navLabel(title: string): string {
  const stop = title.search(/[.?](\s|$)/);
  let label = stop > 3 ? title.slice(0, stop) : title;
  if (label.length > 40 && label.includes(":")) label = label.slice(0, label.indexOf(":"));
  return label;
}

export function loadGuide(
  n: number,
  series: SeriesSource,
  known: Set<string>,
  spine: boolean,
): PartGuide | null {
  const brief = readFile(n, "brief.md", series);
  const explainer = readFile(n, "explainer.md", series);
  if (!brief || !explainer) return null;
  const cited = new Set<string>();
  const md = (text: string) => render(h4WithIds(text), cited, known);
  const inlineMd = (text: string) =>
    linkSources(marked.parseInline(text, { async: false }) as string, cited, known);

  const shortSec = h2Sections(splitTitle(explainer)[1]).find((s) => /^In short/i.test(s.heading));

  const sections: GuideSection[] = [];
  let limitsHtml = "";
  let nextHtml = "";
  const briefBody = splitTitle(brief)[1];
  const leadHtml = md(briefBody.split(/^## /m)[0]);
  for (const sec of h2Sections(briefBody)) {
    if (/^Sources/i.test(sec.heading)) continue;
    if (/^Limits/i.test(sec.heading)) {
      // "Limits: the draft may change, ..." keeps its own words as a lead line.
      const sub = headingId(sec.heading)[0].replace(/^Limits[^:]*:?\s*/i, "");
      const lead = sub ? `**${sub.charAt(0).toUpperCase()}${sub.slice(1)}.**\n\n` : "";
      limitsHtml = md(lead + sec.body);
      continue;
    }
    if (/^Next\b/i.test(sec.heading)) {
      nextHtml = inlineMd(sec.body.trim().replace(/\n+/g, " "));
      continue;
    }
    const [title, ownId] = headingId(sec.heading);
    const k = spine ? SPINE.findIndex((s) => s.re.test(title)) : -1;
    const take = sec.body.match(/^\s*\*\*([^\n]+?)\*\*\s*\n/);
    const rest = take ? sec.body.slice(take[0].length) : sec.body;
    const [intro, ...blocks] = rest.split(/^### /m);
    const id = k >= 0 ? `step-${k + 1}` : ownId;
    sections.push({
      n: k >= 0 ? k + 1 : undefined,
      id,
      label: k >= 0 ? SPINE[k].label : navLabel(title),
      title: k >= 0 ? SPINE[k].label : title,
      takeaway: take ? inlineMd(take[1]) : "",
      introHtml: proposalCards(md(intro)),
      details: blocks.map((b) => {
        const nl = b.indexOf("\n");
        const [dTitle, dId] = headingId(b.slice(0, nl));
        return { id: dId, title: dTitle, html: md(b.slice(nl + 1)) };
      }),
    });
  }
  if (spine) {
    // A closing section that is not a step (Part 3's series conclusion) keeps its place after step 4.
    const steps = sections.filter((s) => s.n).sort((a, b) => a.n! - b.n!);
    const others = sections.filter((s) => !s.n);
    sections.splice(0, sections.length, ...steps, ...others);
  }
  return { spine, leadHtml, shortHtml: md(shortSec?.body ?? ""), sections, nextHtml, limitsHtml };
}
