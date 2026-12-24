import type { ReactNode } from "react";
import type { SeriesPart } from "@/data/series";
import type { LoadedPart } from "@/lib/series";
import Navbar from "@/components/portfolio/Navbar";
import { cvLink } from "@/lib/cv";
import Footer from "@/components/portfolio/Footer";
import Enhancements from "@/components/portfolio/Enhancements";
import DataTables from "@/components/series/DataTables";
import BarChart from "@/components/series/BarChart";
import { buildChart } from "@/lib/series-charts";
import SourcesList from "@/components/series/SourcesList";

/**
 * One series part page, shared by Series 1 (app/series/[part]/page.tsx)
 * and Series 2 (app/series-2/[part]/page.tsx). Each route loads the part
 * and passes in what differs between the series: its name, where "Back"
 * leads, how a part's URL is built, and, for Series 2, the dashboard link.
 *
 * The top of every page is the same: the series name and its part numbers as
 * links, then the short title from the home page card. Both series pass
 * `guide`, the reading guide body (PartGuideView), which starts with the In
 * short box and replaces the explainer, brief, method and sources blocks.
 * `nextNote` is the brief's "Next" line, shown on the pager's Next card.
 * `after` is the Next card of the last part. Without a guide the page falls
 * back to the older layout.
 */
export interface SeriesPartViewProps {
  part: LoadedPart;
  /** All parts of the series, in order (published or not). */
  parts: SeriesPart[];
  /** Numbers of the published parts. */
  live: Set<number>;
  pathFor: (n: number) => string;
  /** The series' group on the home page, such as "/#series". */
  backHref: string;
  /** Name of the series, such as "Series 2". */
  seriesLabel: string;
  /** Text of the Back card on the first part. */
  backLabel: string;
  /** Link to this part in a dashboard, if the series has one. */
  dashboard?: { href: string; label: string };
  /** The reading guide body that replaces the standard blocks. */
  guide?: ReactNode;
  /** The brief's "Next" line as inline HTML, shown on the Next card. */
  nextNote?: string;
  /** Next card for the last part of the series, which leads out of it. */
  after?: { label: string; title: string; note: string; href: string };
}

function formatMonth(iso?: string) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

export default function SeriesPartView({
  part,
  parts,
  live,
  pathFor,
  backHref,
  seriesLabel,
  backLabel,
  dashboard,
  guide,
  nextNote,
  after,
}: SeriesPartViewProps) {
  const n = part.meta.number;
  const prev = parts.find((p) => p.number === n - 1);
  const next = parts.find((p) => p.number === n + 1);

  return (
    <div className="page">
      <Navbar base="/" cv={cvLink()} />
      <main id="main" className="series-page">
        <header className="series-hero" data-place="the top">
          <div className="container">
          <nav className="part-line" aria-label={`Parts of ${seriesLabel}`}>
            <a className="part-series" href={backHref}>{seriesLabel}</a>
            <span className="part-word" aria-hidden="true">Part</span>
            <ol>
              {parts
                .filter((p) => live.has(p.number))
                .map((p) => (
                  <li key={p.number}>
                    <a
                      href={pathFor(p.number)}
                      aria-current={p.number === n ? "page" : undefined}
                      aria-label={`Part ${p.number}: ${p.title}`}
                      title={p.title}
                    >
                      {p.number}
                    </a>
                  </li>
                ))}
            </ol>
          </nav>
          <h1 className="series-title">{part.meta.title}</h1>
          {!guide && part.meta.finding && <p className="series-finding">{part.meta.finding}</p>}
          {!guide && part.asOf && <p className="source-note">Evidence as of {formatMonth(part.asOf)}</p>}
          {!guide && dashboard && (
            <p className="series-dashboard-link">
              <a className="text-link" href={dashboard.href}>
                {dashboard.label}
              </a>
            </p>
          )}
          {!guide && (
            <nav className="series-toc" aria-label="On this page">
              <a href="#explainer">In plain words</a>
              {part.data && part.meta.data && <a href="#data">{part.meta.data.label}</a>}
              <a href="#brief">Full brief</a>
              {part.methodHtml && <a href="#method">Method</a>}
              <a href="#sources">Sources</a>
            </nav>
          )}
          </div>
        </header>

        {guide ?? (
          <section id="explainer" className="section series-block">
            <div className="container">
              <h2 className="section-title">In plain words</h2>
              <div className="prose md" dangerouslySetInnerHTML={{ __html: part.explainerHtml }} />
            </div>
          </section>
        )}

        {!guide && part.data && part.meta.data && (
          <section id="data" className="section series-block">
            <div className="container">
              <h2 className="section-title">{part.meta.data.label}</h2>
              {(part.meta.charts ?? []).map((spec, i) => (
                <BarChart key={i} id={`chart-${i}`} chart={buildChart(spec, part.data!, n)} />
              ))}
              <DataTables view={part.data} id="data" />
            </div>
          </section>
        )}

        {!guide && (
          <section id="brief" className="section series-block">
            <div className="container">
              <h2 className="section-title">Full brief</h2>
              <details className="disclosure brief-disclosure">
                <summary>Read the full brief</summary>
                <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: part.briefHtml }} />
              </details>
            </div>
          </section>
        )}

        {!guide && part.methodHtml && (
          <section id="method" className="section series-block">
            <div className="container">
              <h2 className="section-title">Method</h2>
              <details className="disclosure brief-disclosure">
                <summary>Read the method</summary>
                <div
                  className="disclosure-body prose md"
                  dangerouslySetInnerHTML={{ __html: part.methodHtml }}
                />
              </details>
            </div>
          </section>
        )}

        {!guide && (
          <section id="sources" className="section series-block">
            <div className="container">
              <h2 className="section-title">Sources</h2>
              <SourcesList sources={part.sources} />
              {part.sourceNotesHtml && (
                <details className="disclosure">
                  <summary>Notes on the sources</summary>
                  <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: part.sourceNotesHtml }} />
                </details>
              )}
            </div>
          </section>
        )}

        <nav className="section series-pager" aria-label="Series">
          <div className="container series-pager-inner">
            {prev ? (
              live.has(prev.number) ? (
                <a className="card pager-link" href={pathFor(prev.number)}>
                  <span className="eyebrow">Previous</span>
                  <span>Part {prev.number}: {prev.title}</span>
                </a>
              ) : (
                <span />
              )
            ) : (
              <a className="card pager-link" href={backHref}>
                <span className="eyebrow">Back</span>
                <span>{backLabel}</span>
              </a>
            )}
            {next && (
              live.has(next.number) ? (
                <a className="card pager-link pager-next" href={pathFor(next.number)}>
                  <span className="eyebrow">Next</span>
                  <span>Part {next.number}: {next.title}</span>
                  {nextNote && <span className="pager-note" dangerouslySetInnerHTML={{ __html: nextNote }} />}
                </a>
              ) : (
                <div className="card pager-link pager-next is-pending">
                  <span className="eyebrow">Next, in progress</span>
                  <span>Part {next.number}: {next.title}</span>
                </div>
              )
            )}
            {!next && after && (
              <a className="card pager-link pager-next" href={after.href}>
                <span className="eyebrow">{after.label}</span>
                <span>{after.title}</span>
                <span className="pager-note">{after.note}</span>
              </a>
            )}
          </div>
        </nav>
      </main>
      <Footer />
      <Enhancements />
    </div>
  );
}
