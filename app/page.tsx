import { AuroraField } from '@/components/aurora-field'
import { Capabilities } from '@/components/capabilities'
import { Experience } from '@/components/experience'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { Navbar } from '@/components/navbar'
import { Pricing } from '@/components/pricing'
import { StackMarquee } from '@/components/stack-marquee'
import { Testimonials } from '@/components/testimonials'
import { Work } from '@/components/work'
import { getSiteContent } from '@/lib/content'

// ISR: content refreshes from the CMS every minute without a redeploy.
export const revalidate = 60

export default async function HomePage() {
  const { settings, capabilities, projects, experience, testimonials, pricing } = await getSiteContent()

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings.name,
    jobTitle: 'Fullstack JavaScript Engineer',
    email: `mailto:${settings.email}`,
    url: settings.siteUrl,
    address: { '@type': 'PostalAddress', addressLocality: 'Da Nang', addressCountry: 'VN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Da Nang University of Science and Technology' },
    knowsAbout: settings.stack,
    sameAs: [settings.github, settings.linkedin].filter(Boolean),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <AuroraField />
      <Navbar settings={settings} />

      <main id="top" className="relative z-10">
        <Hero settings={settings} />
        <StackMarquee stack={settings.stack} />
        <Capabilities items={capabilities} />
        <Work projects={projects} />
        <Experience items={experience} />
        <Testimonials items={testimonials} />
        <Pricing tiers={pricing} />
        <FinalCta settings={settings} />
      </main>

      <Footer settings={settings} />
    </>
  )
}
