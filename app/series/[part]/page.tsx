import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { nextAfterSeries, seriesParts, seriesPath } from "@/data/series";
import { siteConfig } from "@/data/site";
import { loadGuide, loadPart, publishedParts, SERIES_1 } from "@/lib/series";
import SeriesPartView from "@/components/series/SeriesPartView";
import PartGuideView from "@/components/series/PartGuideView";

// One static page per published part: /series/part-1/ and so on.
// Parts without content are not built; they show as "In progress" cards.
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedParts().map((p) => ({ part: `part-${p.number}` }));
}

function partNumber(param: string) {
  const m = param.match(/^part-(\d+)$/);
  return m ? Number(m[1]) : NaN;
}

type Props = { params: Promise<{ part: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const part = loadPart(partNumber((await params).part));
  if (!part) return {};
  const title = `Series 1, Part ${part.meta.number}: ${part.title} · ${siteConfig.name}`;
  const description = part.meta.finding ?? part.meta.scope;
  // Share image made by scripts/make-series-og.py.
  const image = {
    url: `/og/series-part-${part.meta.number}.png`,
    width: 1200,
    height: 630,
    alt: `Series 1, Part ${part.meta.number}: ${part.title}`,
  };
  return {
    title,
    description,
    alternates: { canonical: seriesPath(part.meta.number) },
    openGraph: {
      title,
      description,
      url: seriesPath(part.meta.number),
      type: "article",
      siteName: siteConfig.name,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function SeriesPartPage({ params }: Props) {
  const part = loadPart(partNumber((await params).part));
  if (!part) notFound();
  const guide = loadGuide(part.meta.number, SERIES_1, new Set(part.sources.map((s) => s.id)), false);
  return (
    <SeriesPartView
      part={part}
      parts={seriesParts}
      live={new Set(publishedParts().map((p) => p.number))}
      pathFor={seriesPath}
      backHref="/#series"
      seriesLabel="Series 1"
      backLabel="All parts of Series 1"
      guide={guide ? <PartGuideView part={part} guide={guide} /> : undefined}
      nextNote={guide?.nextHtml || undefined}
      after={nextAfterSeries}
    />
  );
}
