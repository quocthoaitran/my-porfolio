import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { getSiteContent } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms governing use of this portfolio site.',
}

export default async function TermsPage() {
  const { settings } = await getSiteContent()

  return (
    <LegalPage settings={settings} title="Terms of Use" updated="Last updated: 14 August 2026">
      <h2>Purpose of this site</h2>
      <p>
        This site presents my professional background and the kinds of engagement I take on. It is
        informational; nothing here is a binding offer of services.
      </p>

      <h2>Rates and engagements</h2>
      <p>
        Rates shown on this site are indicative starting points for remote work. Final scope, rate and terms
        are agreed in a written contract before any work begins.
      </p>

      <h2>Client work and confidentiality</h2>
      <p>
        Projects are described at the level permitted by my agreements with each client. Product names and
        trademarks belong to their respective owners and appear here to describe work I contributed to, not to
        imply endorsement.
      </p>

      <h2>Content ownership</h2>
      <p>
        The text, design and code of this site are mine. You may quote short passages with attribution; please
        do not republish the site wholesale.
      </p>

      <h2>Accuracy</h2>
      <p>
        I keep this site current, but it is provided as-is without warranty. If something looks wrong, tell me
        at <a href={`mailto:${settings.email}`}>{settings.email}</a> and I will correct it.
      </p>
    </LegalPage>
  )
}
