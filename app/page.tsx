import { Capabilities } from '@/components/capabilities'
import { Experience } from '@/components/experience'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'
import { Hero } from '@/components/hero'
import { Navbar } from '@/components/navbar'
import { StackMarquee } from '@/components/stack-marquee'
import { Testimonials } from '@/components/testimonials'
import { Work } from '@/components/work'
import { getSiteContent } from '@/lib/content'
import { portraitSrc } from '@/sanity/image'

// ISR: content refreshes from the CMS every minute without a redeploy.
export const revalidate = 60

export default async function HomePage() {
  const { settings, capabilities, projects, experience, testimonials } = await getSiteContent()

  const portrait = portraitSrc(settings, 800)

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings.name,
    jobTitle: 'Fullstack Engineer',
    email: `mailto:${settings.email}`,
    url: settings.siteUrl,
    address: { '@type': 'PostalAddress', addressLocality: 'Da Nang', addressCountry: 'VN' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Da Nang University of Science and Technology' },
    knowsAbout: settings.stack,
    sameAs: [settings.github, settings.linkedin].filter(Boolean),
    ...(portrait ? { image: new URL(portrait, settings.siteUrl).toString() } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <Navbar settings={settings} />

      <main id="top">
        <Hero settings={settings} />
        <StackMarquee stack={settings.stack} />
        <Work projects={projects} />
        <Capabilities items={capabilities} />
        <Experience items={experience} />
        <Testimonials items={testimonials} />
        <FinalCta settings={settings} />
      </main>

      <Footer settings={settings} />
    </>
  )
}
