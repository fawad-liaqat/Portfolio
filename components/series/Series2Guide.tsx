import fs from "node:fs";
import path from "node:path";
import type { LoadedPart, PartGuide } from "@/lib/series";
import GuideNav, { type GuideNavItem } from "@/components/series/GuideNav";
import SourcesList from "@/components/series/SourcesList";

/**
 * Body of a Series 2 part page, in the order set in
 * series2/_shared/READABILITY_SPEC.md: In short, the four numbered steps,
 * the closing section, Limits and method, Sources. Rendered by
 * SeriesPartView only when the Series 2 route passes it in, so Series 1
 * pages are untouched.
 *
 * Its styles are styles/series2.css, read at build time and placed inline:
 * a separate CSS file would change the build's shared runtime and so every
 * Series 1 page.
 */
const CSS = fs.readFileSync(path.join(process.cwd(), "styles", "series2.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ")
  .trim();
export default function Series2Guide({
  part,
  guide,
  dashboard,
}: {
  part: LoadedPart;
  guide: PartGuide;
  dashboard?: { href: string; label: string };
}) {
  const items: GuideNavItem[] = [
    { id: "in-short", label: "In short" },
    ...guide.steps.map((s) => ({ id: s.id, label: s.label, num: s.n })),
    { id: "limits", label: "Limits and method" },
    { id: "sources", label: "Sources" },
  ];
  const total = guide.steps.length;

  return (
    <div className="container s2-layout">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <GuideNav items={items} />
      <div className="s2-main">
        {guide.leadHtml.trim() && (
          <div className="md s2-lead" dangerouslySetInnerHTML={{ __html: guide.leadHtml }} />
        )}
        <section id="in-short" className="s2-short" aria-labelledby="in-short-title">
          <h2 id="in-short-title" className="eyebrow s2-short-label">
            In short
          </h2>
          <div className="md s2-short-body" dangerouslySetInnerHTML={{ __html: guide.shortHtml }} />
        </section>

        {guide.steps.map((s) => (
          <section key={s.id} id={s.id} className="s2-step" aria-labelledby={`${s.id}-title`}>
            <p className="eyebrow s2-step-num">
              Step {s.n} of {total}
            </p>
            <h2 id={`${s.id}-title`} className="s2-step-title">
              {s.label}
            </h2>
            {s.takeaway && <p className="s2-takeaway" dangerouslySetInnerHTML={{ __html: s.takeaway }} />}
            {s.plainHtml && (
              <div className="s2-plain">
                <p className="eyebrow">In plain words</p>
                <div className="md" dangerouslySetInnerHTML={{ __html: s.plainHtml }} />
              </div>
            )}
            {s.introHtml.trim() && (
              <div className="prose md s2-intro" dangerouslySetInnerHTML={{ __html: s.introHtml }} />
            )}
            {s.details.length > 0 && (
              <div className="s2-details">
                {s.details.map((d) => (
                  <details key={d.id} id={d.id} className="disclosure s2-detail">
                    <summary>
                      <span className="s2-detail-kind">Evidence</span>
                      <span className="s2-detail-title">{d.title}</span>
                    </summary>
                    <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: d.html }} />
                  </details>
                ))}
              </div>
            )}
          </section>
        ))}

        {guide.closing.map((c) => (
          <section key={c.id} id={c.id} className="s2-closing" aria-labelledby={`${c.id}-title`}>
            <h2 id={`${c.id}-title`} className="s2-closing-title">
              {c.title}
            </h2>
            {c.plainHtml && (
              <div className="s2-plain">
                <p className="eyebrow">In plain words</p>
                <div className="md" dangerouslySetInnerHTML={{ __html: c.plainHtml }} />
              </div>
            )}
            <div className="prose md" dangerouslySetInnerHTML={{ __html: c.html }} />
            {dashboard && (
              <p className="s2-dash-end">
                <a className="btn btn-secondary" href={dashboard.href}>
                  {dashboard.label}
                </a>
              </p>
            )}
          </section>
        ))}

        <section id="limits" className="s2-end" aria-labelledby="limits-title">
          <h2 id="limits-title" className="s2-end-title">
            Limits and method
          </h2>
          {guide.limitsHtml && <div className="prose md" dangerouslySetInnerHTML={{ __html: guide.limitsHtml }} />}
          {part.methodHtml && (
            <details className="disclosure s2-detail" id="method">
              <summary>
                <span className="s2-detail-kind">Method</span>
                <span className="s2-detail-title">How evidence was chosen, definitions and what was left out</span>
              </summary>
              <div className="disclosure-body prose md" dangerouslySetInnerHTML={{ __html: part.methodHtml }} />
            </details>
          )}
        </section>

        <section id="sources" className="s2-end" aria-labelledby="sources-title">
          <h2 id="sources-title" className="s2-end-title">
            Sources
          </h2>
          <p className="s2-sources-note">
            {part.sources.length} sources, each marked Primary or Secondary. A source id such as S2 in the text
            opens this list at that source.
          </p>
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
