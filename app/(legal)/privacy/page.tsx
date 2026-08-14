import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'
import { getSiteContent } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How this site handles personal data.',
}

export default async function PrivacyPage() {
  const { settings } = await getSiteContent()

  return (
    <LegalPage settings={settings} title="Privacy Policy" updated="Last updated: 14 August 2026">
      <h2>What this site collects</h2>
      <p>
        This portfolio is a static site. It sets no advertising or tracking cookies, runs no third-party
        analytics by default, and does not build a profile of visitors.
      </p>

      <h2>Information you send me</h2>
      <p>
        If you contact me by email or phone using the links on this site, I receive whatever you choose to
        send: your name, contact details and the content of your message. I use it only to reply and to
        discuss potential work.
      </p>

      <h2>Retention</h2>
      <p>
        Correspondence is kept for as long as it is commercially relevant, then deleted. I do not sell or
        share it with third parties.
      </p>

      <h2>Hosting and logs</h2>
      <p>
        The site is served by a hosting provider that may keep standard request logs (IP address, user agent,
        timestamp) for security and operational purposes, under its own policy.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask me what correspondence I hold about you, ask for a copy, or ask me to delete it. Write to{' '}
        <a href={`mailto:${settings.email}`}>{settings.email}</a>.
      </p>
    </LegalPage>
  )
}
