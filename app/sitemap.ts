import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { seriesPath } from '@/data/series';
import { series2DashboardPath, series2Path } from '@/data/series2';
import { publishedParts, SERIES_2 } from '@/lib/series';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, '');
  const series2 = publishedParts(SERIES_2);
  return [
    { url: siteConfig.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/cv/`, changeFrequency: 'monthly', priority: 0.6 },
    ...publishedParts().map((p) => ({
      url: `${base}${seriesPath(p.number)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...series2.map((p) => ({
      url: `${base}${series2Path(p.number)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    // The Series 2 dashboard is a static file in public/series-2/dashboard/.
    ...(series2.length
      ? [{ url: `${base}${series2DashboardPath}`, changeFrequency: 'monthly' as const, priority: 0.7 }]
      : []),
  ];
}
