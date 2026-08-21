import type { Metadata, Viewport } from 'next'

import { MotionProvider } from '@/components/motion-provider'
import { themeInitScript } from '@/components/theme-toggle'
import { getSiteContent } from '@/lib/content'

import './globals.css'

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteContent()
  const url = settings.siteUrl

  return {
    metadataBase: new URL(url),
    title: settings.seoTitle,
    description: settings.seoDescription,
    keywords: settings.seoKeywords,
    authors: [{ name: settings.name, url }],
    creator: settings.name,
    alternates: { canonical: '/' },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      siteName: settings.name,
      title: settings.seoTitle,
      description: settings.seoDescription,
      locale: 'en_US',
      images: settings.ogImage ? [{ url: settings.ogImage, width: 1200, height: 630, alt: settings.name }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.seoTitle,
      description: settings.seoDescription,
      images: settings.ogImage ? [settings.ogImage] : [],
    },
    icons: {
      icon: [
        {
          url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%230080FF'/><stop offset='0.5' stop-color='%23FF1493'/><stop offset='1' stop-color='%2300FFFF'/></linearGradient></defs><rect width='100' height='100' rx='24' fill='url(%23g)'/><text x='50' y='68' font-family='sans-serif' font-size='52' font-weight='700' fill='white' text-anchor='middle'>T</text></svg>",
        },
      ],
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#080910',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Inline and first in the document: applies the stored theme before the
            page paints, and marks JS as available for the reveal animations.
            An inline script is rendered in place (unlike next/script, which the
            runtime injects after hydration has already read the class). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />

        {/* Motion renders its `initial` state into the SSR markup, so without JS
            every animated element would stay at opacity 0. This reveals them. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
