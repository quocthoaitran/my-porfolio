import type { SiteSettings } from '@/lib/types'

import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from './icons'

const portfolioLinks = [
  { href: '#work', label: 'Selected work' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#experience', label: 'Experience' },
  { href: '#stack', label: 'Tech stack' },
]

const serviceLinks = [
  'Next.js development',
  'Nest.js API & microservices',
  'Multi-tenant SaaS build',
  'Micro-frontend migration',
  'Performance & accessibility audit',
]

const moreLinks = [
  { href: '#contact', label: 'Contact' },
  { href: '#feedback', label: 'References' },
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of use' },
  { href: '/sitemap.xml', label: 'Sitemap' },
]

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer
      className="relative z-10 border-t"
      style={{ borderColor: 'var(--border)', background: 'color-mix(in srgb, var(--bg) 82%, transparent)' }}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex cursor-pointer items-center gap-3 transition-all">
              <span className="orb-core grid h-10 w-10 place-items-center rounded-[0.75rem] text-sm font-bold text-white">
                {settings.initials}
              </span>
              <span className="text-[0.95rem] font-bold tracking-tight">{settings.name}</span>
            </a>

            <p className="muted mt-5 max-w-[38ch] text-sm leading-[1.65]">
              Fullstack JavaScript Engineer building multi-tenant platforms, micro-frontends and design systems
              from {settings.location}.
            </p>

            <div className="mt-6 flex gap-2">
              <a
                href={settings.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass grid h-10 w-10 cursor-pointer place-items-center transition-all hover:scale-110 hover:text-[color:var(--ink-a)]"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass grid h-10 w-10 cursor-pointer place-items-center transition-all hover:scale-110 hover:text-[color:var(--ink-a)]"
              >
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                aria-label="Send an email"
                className="glass grid h-10 w-10 cursor-pointer place-items-center transition-all hover:scale-110 hover:text-[color:var(--ink-b)]"
              >
                <MailIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={settings.phoneHref}
                aria-label="Call by phone"
                className="glass grid h-10 w-10 cursor-pointer place-items-center transition-all hover:scale-110 hover:text-[color:var(--ink-c)]"
              >
                <PhoneIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <nav aria-label="Portfolio">
            <h3 className="label-caps faint">Portfolio</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {portfolioLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="muted cursor-pointer transition-all hover:text-[color:var(--ink-a)]">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={settings.resumeUrl}
                  download
                  className="muted cursor-pointer transition-all hover:text-[color:var(--ink-a)]"
                >
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="label-caps faint">Services</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <a href="#capabilities" className="muted cursor-pointer transition-all hover:text-[color:var(--ink-b)]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="More">
            <h3 className="label-caps faint">More</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm">
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="muted cursor-pointer transition-all hover:text-[color:var(--ink-c)]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="divider my-10" />
        <p className="label-caps faint">Hire a fullstack engineer for</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs">
          {settings.seoLinks.map((label) => (
            <li key={label}>
              {/* inline-block: an inline <a> ignores vertical padding for line-box
                  height, which makes wrapped chip rows overlap */}
              <a
                href="#work"
                className="glass muted inline-block cursor-pointer px-3 py-1.5 leading-5 transition-all hover:text-[color:var(--text)]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="divider my-10" />
        <div className="flex flex-col items-center justify-between gap-4 text-xs sm:flex-row">
          <p className="faint">© 2026 {settings.name}. All rights reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <li>
              <a href="/privacy" className="faint cursor-pointer transition-all hover:text-[color:var(--text)]">
                Privacy
              </a>
            </li>
            <li>
              <a href="/terms" className="faint cursor-pointer transition-all hover:text-[color:var(--text)]">
                Terms
              </a>
            </li>
            <li>
              <a href="#contact" className="faint cursor-pointer transition-all hover:text-[color:var(--text)]">
                Contact
              </a>
            </li>
            <li>
              <a href="#top" className="faint cursor-pointer transition-all hover:text-[color:var(--text)]">
                Back to top
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
