import fs from "node:fs";
import path from "node:path";
import type { LoadedPart, PartGuide } from "@/lib/series";
import { buildChart } from "@/lib/series-charts";
import GuideNav, { type GuideNavItem } from "@/components/series/GuideNav";
import SourcesList from "@/components/series/SourcesList";
import BarChart from "@/components/series/BarChart";
import DataTables from "@/components/series/DataTables";

/**
 * Body of a part page in both series, in the order set in
 * series2/_shared/READABILITY_SPEC.md: In short, the sections (Series 2: the
 * four numbered steps), Limits and method, Sources. Each piece of content
 * has one home here; the dashboard links in with "See it move" links back.
 *
 * Its styles are styles/series2.css, read at build time and placed inline
 * (they started with Series 2 and now serve both series).
 */
const CSS = fs
  .readFileSync(path.join(process.cwd(), "styles", "series2.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .trim();

export interface PartGuideViewProps {
  part: LoadedPart;
  guide: PartGuide;
  /** Series 2: the dashboard tab, and "See it move" links by section id. */
  dashboard?: { href: string; label: string };
  moveLinks?: Record<string, string>;
  /** Series 2, Part 2: link from a flow step (id "flow-1-step-6") to the dashboard. */
  stepLink?: (flow: string, step: string) => string;
}

/** Adds a "See it move" line under each flow step heading in an Evidence block. */
function withStepLinks(html: string, stepLink?: (flow: string, step: string) => string) {
  if (!stepLink) return html;
  return html.replace(
    /<h4 id="flow-(\d)-step-(\d+)"[^>]*>[\s\S]*?<\/h4>/g,
    (heading, flow, step) =>
      `${heading}<p class="s2-move"><a href="${stepLink(flow, step)}">See it move in the dashboard</a></p>`,
  );
}

/**
 * The brief opens with a bold subtitle ("Part 2 of 3: ...") and a line with
 * the evidence date and how to read the source markers. The page's top
 * already says which part this is, so only that second line is kept, and it
 * sits with the sources it explains.
 */
function evidenceNote(leadHtml: string) {
  return leadHtml.replace(/^\s*<p>\s*<strong>[\s\S]*?<\/strong>\s*<\/p>/, "").trim();
}

export default function PartGuideView({ part, guide, dashboard, moveLinks = {}, stepLink }: PartGuideViewProps) {
  const items: GuideNavItem[] = [
    { id: "in-short", label: "In short" },
    ...guide.sections.map((s) => ({ id: s.id, label: s.label, num: s.n })),
    { id: "limits", label: "Limits and method" },
    { id: "sources", label: "Sources" },
  ];
  const note = evidenceNote(guide.leadHtml);
  const steps = guide.sections.filter((s) => s.n).length;
  const dataIn = part.data && part.meta.data ? (part.meta.dataIn ?? guide.sections.at(-1)?.id) : undefined;

  return (
    <div className="container s2-layout">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <GuideNav items={items} />
      <div className="s2-main">
        <section id="in-short" data-place="In short" className="s2-short" aria-labelledby="in-short-title">
          <h2 id="in-short-title" className="eyebrow s2-short-label">
            In short
          </h2>
          <div className="md s2-short-body" dangerouslySetInnerHTML={{ __html: guide.shortHtml }} />
        </section>
        {dashboard && (
          <p className="s2-dash s2-dash-top">
            <a className="btn btn-secondary" href={dashboard.href}>
              {dashboard.label}
            </a>
          </p>
        )}

        {guide.sections.map((s) => (
          <section key={s.id} id={s.id} data-place={s.label} className="s2-step" aria-labelledby={`${s.id}-title`}>
            {s.n && (
              <p className="eyebrow s2-step-num">
                Step {s.n} of {steps}
              </p>
            )}
            <h2 id={`${s.id}-title`} className="s2-step-title">
              {s.title}
            </h2>
            {s.takeaway && <p className="s2-takeaway" dangerouslySetInnerHTML={{ __html: s.takeaway }} />}
            {moveLinks[s.id] && (
              <p className="s2-move">
                <a href={moveLinks[s.id]}>See it move in the dashboard</a>
              </p>
            )}
            {s.introHtml.trim() && (
              <div className="prose md s2-intro" dangerouslySetInnerHTML={{ __html: s.introHtml }} />
            )}
            {dataIn === s.id && part.data && part.meta.data && (
              <div className="s2-data">
                {(part.meta.charts ?? []).map((spec, i) => (
                  <BarChart key={i} id={`chart-${i}`} chart={buildChart(spec, part.data!, part.meta.number)} />
                ))}
              </div>
            )}
            {(s.details.length > 0 || dataIn === s.id) && (
              <div className="s2-details">
                {s.details.map((d) => (
                  <details key={d.id} id={d.id} className="disclosure s2-detail">
                    <summary>
                      <span className="s2-detail-kind">{guide.spine ? "Evidence" : "Detail"}</span>
                      <span className="s2-detail-title">{d.title}</span>
                    </summary>
                    <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: withStepLinks(d.html, stepLink) }} />
                  </details>
                ))}
                {dataIn === s.id && part.data && part.meta.data && (
                  <details id="data" className="disclosure s2-detail">
                    <summary>
                      <span className="s2-detail-kind">Table</span>
                      <span className="s2-detail-title">{part.meta.data.label}: every value with its source</span>
                    </summary>
                    <div className="disclosure-body">
                      <DataTables view={part.data} id="data" />
                    </div>
                  </details>
                )}
              </div>
            )}
          </section>
        ))}

        <section id="limits" data-place="Limits and method" className="s2-end" aria-labelledby="limits-title">
          <h2 id="limits-title" className="s2-end-title">
            Limits and method
          </h2>
          {guide.limitsHtml && <div className="prose md" dangerouslySetInnerHTML={{ __html: guide.limitsHtml }} />}
          {part.methodHtml && (
            <details className="disclosure s2-detail" id="method">
              <summary>
                <span className="s2-detail-kind">Method</span>
                <span className="s2-detail-title">Scope, definitions and sources</span>
              </summary>
              <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: part.methodHtml }} />
            </details>
          )}
        </section>

        <section id="sources" data-place="Sources" className="s2-end" aria-labelledby="sources-title">
          <h2 id="sources-title" className="s2-end-title">
            Sources
          </h2>
          <p className="s2-sources-note">
            {part.sources.length} sources, each marked Primary or Secondary.
          </p>
          {note && <div className="md s2-sources-note" dangerouslySetInnerHTML={{ __html: note }} />}
          <details className="disclosure s2-detail" id="sources-list">
            <summary>
              <span className="s2-detail-kind">List</span>
              <span className="s2-detail-title">Show all {part.sources.length} sources</span>
            </summary>
            <div className="disclosure-body">
              <SourcesList sources={part.sources} />
            </div>
          </details>
          {part.sourceNotesHtml && (
            <details className="disclosure s2-detail">
              <summary>
                <span className="s2-detail-kind">Notes</span>
                <span className="s2-detail-title">Notes on the sources</span>
              </summary>
              <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: part.sourceNotesHtml }} />
            </details>
          )}
        </section>
      </div>
    </div>
  );
}
