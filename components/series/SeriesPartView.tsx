import { createElement, type ReactNode } from "react";
import Link from "next/link";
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
 * and passes in what differs between the series: where "Series" and "Back"
 * lead, how a part's URL is built, and, for Series 2, the dashboard link.
 *
 * Series 2 also passes `guide`, its reading guide body (Series2Guide). With
 * it, the hero shows the dashboard link as a button and no chip list, and
 * the guide replaces the explainer, brief, method and sources blocks.
 * Without it (Series 1) the page renders exactly as before.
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
  /** Text of the eyebrow link, such as "Series". */
  seriesLabel: string;
  /** Text of the Back card on the first part. */
  backLabel: string;
  /** Link to this part in a dashboard, if the series has one. */
  dashboard?: { href: string; label: string };
  /** Series 2 only: the page body that replaces the standard blocks. */
  guide?: ReactNode;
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
}: SeriesPartViewProps) {
  const n = part.meta.number;
  const total = parts.length;
  const prev = parts.find((p) => p.number === n - 1);
  const next = parts.find((p) => p.number === n + 1);

  return (
    <div className="page">
      <Navbar base="/" cv={cvLink()} />
      <main id="main" className="series-page">
        <header className="series-hero">
          {/* Built with createElement so that a page without a dashboard
              link renders exactly as before, with no empty slot. */}
          {createElement(
            "div",
            { className: "container" },
            <p className="eyebrow">
              <Link href={backHref}>{seriesLabel}</Link> · Part {n} of {total}
            </p>,
            <h1 className="series-title">{part.title}</h1>,
            part.meta.finding && <p className="series-finding">{part.meta.finding}</p>,
            part.asOf && <p className="source-note">Evidence as of {formatMonth(part.asOf)}</p>,
            ...(dashboard
              ? [
                  guide ? (
                    <p key="dashboard" className="series-dashboard-link s2-dash">
                      <a className="btn btn-secondary" href={dashboard.href}>
                        {dashboard.label}
                      </a>
                    </p>
                  ) : (
                    <p key="dashboard" className="series-dashboard-link">
                      <a className="text-link" href={dashboard.href}>
                        {dashboard.label}
                      </a>
                    </p>
                  ),
                ]
              : []),
            !guide && <nav className="series-toc" aria-label="On this page">
              <a href="#explainer">In plain words</a>
              {part.data && part.meta.data && <a href="#data">{part.meta.data.label}</a>}
              <a href="#brief">Full brief</a>
              {part.methodHtml && <a href="#method">Method</a>}
              <a href="#sources">Sources</a>
            </nav>,
          )}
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
              <h2 className="section-title">Method and decisions</h2>
              <details className="disclosure brief-disclosure">
                <summary>Read the method and decision log</summary>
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
              <Link className="card pager-link" href={backHref}>
                <span className="eyebrow">Back</span>
                <span>{backLabel}</span>
              </Link>
            )}
            {next && (
              live.has(next.number) ? (
                <a className="card pager-link pager-next" href={pathFor(next.number)}>
                  <span className="eyebrow">Next</span>
                  <span>Part {next.number}: {next.title}</span>
                </a>
              ) : (
                <div className="card pager-link pager-next is-pending">
                  <span className="eyebrow">Next, in progress</span>
                  <span>Part {next.number}: {next.title}</span>
                </div>
              )
            )}
          </div>
        </nav>
      </main>
      <Footer />
      <Enhancements />
    </div>
  );
}
