import { ArrowUp, EnvelopeSimple, GithubLogo, LinkedinLogo, Phone } from '@phosphor-icons/react/ssr'

import type { SiteSettings } from '@/lib/types'

const portfolioLinks = [
  { href: '/#work', label: 'Selected work' },
  { href: '/#capabilities', label: 'Capabilities' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#stack', label: 'Tech stack' },
]

const serviceLinks = [
  'Next.js development',
  'Nest.js API & microservices',
  'Multi-tenant SaaS build',
  'Micro-frontend migration',
  'Performance & accessibility audit',
]

const moreLinks = [
  { href: '/#contact', label: 'Contact' },
  { href: '/#feedback', label: 'References' },
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of use' },
  { href: '/sitemap.xml', label: 'Sitemap' },
]

const linkClass = 'muted transition-colors duration-300 hover:text-(--strong)'

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h3 className="meta">{title}</h3>
      <ul className="mt-5 flex flex-col gap-3 text-sm">{children}</ul>
    </nav>
  )
}

export function Footer({ settings }: { settings: SiteSettings }) {
  const social = [
    { href: settings.github, label: 'GitHub profile', Icon: GithubLogo, external: true },
    { href: settings.linkedin, label: 'LinkedIn profile', Icon: LinkedinLogo, external: true },
    { href: `mailto:${settings.email}`, label: 'Send an email', Icon: EnvelopeSimple, external: false },
    { href: settings.phoneHref, label: 'Call by phone', Icon: Phone, external: false },
  ]

  return (
    <footer className="relative border-t border-(--glass-line)">
      <div className="shell pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="/#top" className="group inline-flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-(--strong) font-mono text-[12px] font-semibold text-(--bg) transition-colors duration-300 group-hover:bg-ember group-hover:text-white">
                {settings.initials}
              </span>
              <span className="strong text-[15px] font-semibold tracking-[-0.02em]">{settings.name}</span>
            </a>

            <p className="muted mt-5 max-w-[38ch] text-sm leading-relaxed">
              Senior frontend engineer with fullstack depth, building multi-tenant platforms and micro-frontends from{' '}
              {settings.location}.
            </p>

            <div className="mt-6 flex gap-2">
              {social.map(({ href, label, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="icon-btn"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <Column title="Portfolio">
              {portfolioLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={settings.resumeUrl} download className={linkClass}>
                  Résumé (PDF)
                </a>
              </li>
            </Column>

            <Column title="Services">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <a href="/#capabilities" className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </Column>

            <Column title="More">
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </Column>
          </div>
        </div>

        <div className="rule my-10" />
        <p className="meta">Hire a senior frontend engineer for</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {settings.seoLinks.map((label) => (
            <li key={label}>
              <a href="/#work" className="chip transition-colors duration-300 hover:border-(--line-strong) hover:text-(--strong)">
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Wordmark: decorative, clipped at the baseline. */}
        <p
          aria-hidden="true"
          className="mt-16 select-none overflow-hidden whitespace-nowrap text-[clamp(2.5rem,10.5vw,10rem)] font-semibold leading-[0.8] tracking-tighter text-(--line-strong)"
        >
          {settings.name}
        </p>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-(--line) pt-6 sm:flex-row">
          <p className="meta">© 2026 {settings.name}. All rights reserved.</p>
          <ul className="meta flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <li>
              <a href="/privacy" className="transition-colors hover:text-(--strong)">
                Privacy
              </a>
            </li>
            <li>
              <a href="/terms" className="transition-colors hover:text-(--strong)">
                Terms
              </a>
            </li>
            <li>
              <a href="/#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-(--strong)">
                Back to top
                <ArrowUp className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
