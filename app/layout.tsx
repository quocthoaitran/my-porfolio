import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import { MotionProvider } from '@/components/motion-provider'
import { themeInitScript } from '@/components/theme-toggle'
import { getSiteContent } from '@/lib/content'

import './globals.css'

const geist = Geist({ subsets: ['latin', 'vietnamese'], variable: '--font-geist', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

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
          url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='28' fill='%2318181b'/><text x='50' y='67' font-family='sans-serif' font-size='50' font-weight='700' fill='%23e0592a' text-anchor='middle'>T</text></svg>",
        },
      ],
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Inline and first in the document: applies the stored theme before the
            page paints, and marks JS as available for the reveal animations.
            An inline script is rendered in place (unlike next/script, which the
            runtime injects after hydration has already read the class). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />

        {/* Motion renders its `initial` state into the SSR markup, so without JS
            every animated element would stay at opacity 0. This reveals them. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"],[style*="blur("]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>

        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
