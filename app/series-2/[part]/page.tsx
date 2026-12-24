import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  nextAfterSeries,
  series2DashboardLink,
  series2Parts,
  series2Path,
  series2Title,
} from "@/data/series2";
import { siteConfig } from "@/data/site";
import { loadGuide, loadPart, publishedParts, SERIES_2 } from "@/lib/series";
import SeriesPartView from "@/components/series/SeriesPartView";
import PartGuideView from "@/components/series/PartGuideView";

// One static page per published Series 2 part: /series-2/part1/ and so on.
// Content: content/series2/partN/. Series 1 pages are in app/series/.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedParts(SERIES_2).map((p) => ({ part: `part${p.number}` }));
}

function partNumber(param: string) {
  const m = param.match(/^part(\d+)$/);
  return m ? Number(m[1]) : NaN;
}

type Props = { params: Promise<{ part: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const part = loadPart(partNumber((await params).part), SERIES_2);
  if (!part) return {};
  const title = `Series 2, Part ${part.meta.number}: ${part.title} · ${siteConfig.name}`;
  const description = part.meta.finding ?? part.meta.scope;
  // Share image made by scripts/make-series-og.py --series 2.
  const image = {
    url: `/og/series2-part-${part.meta.number}.png`,
    width: 1200,
    height: 630,
    alt: `${series2Title}, Part ${part.meta.number}`,
  };
  return {
    title,
    description,
    alternates: { canonical: series2Path(part.meta.number) },
    openGraph: {
      title,
      description,
      url: series2Path(part.meta.number),
      type: "article",
      siteName: siteConfig.name,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function Series2PartPage({ params }: Props) {
  const part = loadPart(partNumber((await params).part), SERIES_2);
  if (!part) notFound();
  const meta = series2Parts.find((p) => p.number === part.meta.number)!;
  const dashboard = {
    href: series2DashboardLink(meta.dashboardTab),
    label: `Open Part ${meta.number} in the dashboard`,
  };
  const guide = loadGuide(part.meta.number, SERIES_2, new Set(part.sources.map((s) => s.id)), true);
  // "See it move": each step links to the matching block of its dashboard tab.
  const tab = meta.dashboardTab;
  const moveLinks = {
    "step-1": series2DashboardLink(`${tab}-how`),
    "step-2": series2DashboardLink(`${tab}-breaks`),
    "step-3": series2DashboardLink(`${tab}-fix`),
  };
  // Each numbered step of the two flows in Part 2 opens the same step in the
  // dashboard's step player: #layers-g2p-6 is step 6 of the BISP payment.
  const stepLink = (flow: string, step: string) =>
    series2DashboardLink(`layers-${flow === "1" ? "g2p" : "data"}-${step}`);
  return (
    <SeriesPartView
      part={part}
      parts={series2Parts}
      live={new Set(publishedParts(SERIES_2).map((p) => p.number))}
      pathFor={series2Path}
      backHref="/#series-2"
      seriesLabel="Series 2"
      backLabel="All parts of Series 2"
      dashboard={dashboard}
      guide={guide ? <PartGuideView part={part} guide={guide} dashboard={dashboard} moveLinks={moveLinks} stepLink={stepLink} /> : undefined}
      nextNote={guide?.nextHtml || undefined}
      after={nextAfterSeries}
    />
  );
}
