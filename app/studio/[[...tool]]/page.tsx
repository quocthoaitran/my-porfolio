import { NextStudio } from 'next-sanity/studio'

import config from '@/sanity.config'
import { cmsEnabled } from '@/sanity/env'

export const dynamic = 'force-static'
export const metadata = {
  title: 'Content Studio',
  robots: { index: false, follow: false },
}

export default function StudioPage() {
  if (!cmsEnabled) {
    return (
      <main style={{ padding: '4rem 1.5rem', fontFamily: 'system-ui, sans-serif', maxWidth: 640, margin: '0 auto' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Studio not configured</h1>
        <p style={{ marginTop: '1rem', lineHeight: 1.6 }}>
          Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> to
          <code> .env.local</code>, then reload. The public site keeps rendering from the local seed content
          until then.
        </p>
      </main>
    )
  }

  return <NextStudio config={config} />
}
