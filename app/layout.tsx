import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/data/site';
import { DEFAULT_THEME, themeInitScript, THEME_COLORS } from '@/lib/theme';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
    images: [
      {
        url: '/og.png?v=2',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name}. ${siteConfig.oneliner} ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/og.png?v=2'],
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'National University of Computer and Emerging Sciences (FAST NUCES), Islamabad',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Tells browsers that both themes exist, so none has to darken the page itself.
  // The theme in use is set by color-scheme in styles/globals.css.
  colorScheme: 'light dark',
  themeColor: THEME_COLORS[DEFAULT_THEME],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sets the saved theme before the first paint. See lib/theme.ts. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* The fonts come from this site. See public/fonts/fonts.css. */}
        <link rel="preload" href="/fonts/inter-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/space-grotesk-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link href="/fonts/fonts.css" rel="stylesheet" />
        {/* "Back to ..." after a jump, shared with the dashboard. See public/return.js. */}
        <script src="/return.js" defer />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
