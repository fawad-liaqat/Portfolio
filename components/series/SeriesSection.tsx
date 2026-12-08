import type { SeriesPart } from "@/data/series";
import { seriesParts, seriesPath, seriesTitle } from "@/data/series";
import {
  series2DashboardPath,
  series2Intro,
  series2Parts,
  series2Path,
  series2Title,
} from "@/data/series2";
import { workGroups } from "@/data/guide";
import { isPublished, SERIES_1, SERIES_2, type SeriesSource } from "@/lib/series";

interface SeriesGroupProps {
  /** Anchor of the group, such as "series". */
  id: string;
  /** Two digit number shown before the label. */
  index: string;
  label: string;
  title: string;
  hook: string;
  parts: SeriesPart[];
  source: SeriesSource;
  pathFor: (n: number) => string;
  /** Mark the first published part "Start here". */
  startHere?: boolean;
  /** One more card after the parts, such as a dashboard. */
  extra?: { meta: string; title: string; text: string; cta: string; href: string };
}

// One group of series cards in the Work section. A part links to its page
// once its content is in content/<series folder>/partN/; until then it
// shows as "In progress".
function SeriesGroup({
  id,
  index,
  label,
  title,
  hook,
  parts,
  source,
  pathFor,
  startHere,
  extra,
}: SeriesGroupProps) {
  return (
    <div id={id} className="work-group">
      <header className="group-head" data-reveal>
        <p className="group-label">
          <span className="group-index" aria-hidden="true">{index}</span>
          {label}
        </p>
        <h3 className="group-title">{title}</h3>
        <p className="group-hook">{hook}</p>
      </header>
      <ol className="series-grid">
        {parts.map((part) => {
          const live = isPublished(part.number, source);
          const body = (
            <>
              <span className="card-meta">
                <span className="series-num">Part {part.number}</span>
                {live && startHere && part.number === 1 ? (
                  <span className="status status-start">Start here</span>
                ) : (
                  <span className={live ? "status status-completed" : "status status-in-progress"}>
                    {live ? "Published" : "In progress"}
                  </span>
                )}
              </span>
              <span className="card-title">{part.title}</span>
              <span className="series-text">
                {live && part.finding ? part.finding : part.scope}
              </span>
              {live && <span className="series-cta">Read Part {part.number}</span>}
            </>
          );
          return (
            <li key={part.number} data-reveal>
              {live ? (
                <a className="card series-card is-live" href={pathFor(part.number)}>
                  {body}
                </a>
              ) : (
                <div className="card series-card is-pending">{body}</div>
              )}
            </li>
          );
        })}
        {extra && (
          <li data-reveal>
            <a className="card series-card is-live" href={extra.href}>
              <span className="card-meta">
                <span className="series-num">{extra.meta}</span>
              </span>
              <span className="card-title">{extra.title}</span>
              <span className="series-text">{extra.text}</span>
              <span className="series-cta">{extra.cta}</span>
            </a>
          </li>
        )}
      </ol>
    </div>
  );
}

// First group of the Work section (id "series", so old #series links land
// here): Series 1, content in content/series/partN/.
export default function SeriesSection() {
  return (
    <SeriesGroup
      id="series"
      index="01"
      label={workGroups.series.label}
      title={seriesTitle}
      hook={workGroups.series.hook}
      parts={seriesParts}
      source={SERIES_1}
      pathFor={seriesPath}
      startHere
    />
  );
}

// Second group of the Work section (id "series-2"): Series 2, content in
// content/series2/partN/, with a last card for its dashboard.
export function Series2Section() {
  return (
    <SeriesGroup
      id="series-2"
      index="02"
      label={workGroups.series2.label}
      title={series2Title}
      hook={series2Intro}
      parts={series2Parts}
      source={SERIES_2}
      pathFor={series2Path}
      extra={{
        meta: "Dashboard",
        title: "All three parts in one view",
        text: "Every number links to its source, marked Primary or Secondary.",
        cta: "Open the dashboard",
        href: series2DashboardPath,
      }}
    />
  );
}
