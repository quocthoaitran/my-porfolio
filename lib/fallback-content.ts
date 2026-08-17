import type {
  Capability,
  Experience,
  PricingTier,
  Project,
  SiteSettings,
  Testimonial,
} from './types'

/**
 * Seed content transcribed from ThoaiTran.docx.pdf.
 * The site renders from this until the Sanity dataset is populated; the same
 * shapes are mirrored by the CMS schemas in /sanity/schemas.
 */

export const fallbackSettings: SiteSettings = {
  name: 'Tran Quoc Thoai',
  role: 'Fullstack JS Engineer',
  initials: 'TQ',
  location: 'Da Nang, Vietnam',
  timezone: 'UTC+7 · replies within one business day',
  email: 'quocthoaitran@gmail.com',
  phone: '0327 005 115',
  phoneHref: 'tel:+84327005115',
  github: 'https://github.com/ThoaiTran',
  linkedin: 'https://www.linkedin.com/in/thoaitran',
  resumeUrl: '/ThoaiTran.docx.pdf',
  availability: 'Open to fullstack roles & contracts',
  headlineLead: 'I build',
  headlineAccent: 'multi-tenant platforms',
  headlineTail: 'that survive real traffic.',
  intro:
    "I'm Thoai — a Fullstack JavaScript Engineer in Da Nang, Vietnam. Six years across Next.js, Nest.js, React and TypeScript, shipping booking SaaS, credit-reporting apps at million-user scale, micro-frontend migrations and design systems for teams in the UK, Malaysia, Australia and Hong Kong.",
  stats: [
    { label: 'Experience', value: '6+ yrs' },
    { label: 'Projects shipped', value: '14+' },
    { label: 'Largest team', value: '30 devs' },
    { label: 'Client regions', value: '4' },
  ],
  stack: [
    'Next.js',
    'Nest.js',
    'React',
    'TypeScript',
    'Node.js',
    'Vue / Nuxt 3',
    'Angular',
    'TailwindCSS',
    'PostgreSQL',
    'MySQL',
    'Docker',
    'Kafka',
    'Redis',
    'Stripe',
    'Builder.io',
    'Zustand',
    'React Query',
    'Cypress',
  ],
  seoTitle: 'Tran Quoc Thoai — Fullstack JavaScript Engineer (Next.js / Nest.js)',
  seoDescription:
    'Tran Quoc Thoai — Fullstack JavaScript Engineer in Da Nang, Vietnam. 6+ years building multi-tenant SaaS, micro-frontends and design systems with Next.js, Nest.js, React and TypeScript for teams in the UK, Malaysia, Australia and Hong Kong.',
  seoKeywords: [
    'Tran Quoc Thoai',
    'Fullstack JavaScript Developer',
    'Next.js developer',
    'Nest.js',
    'React',
    'TypeScript',
    'micro frontend',
    'multi-tenant SaaS',
    'Da Nang',
    'Vietnam',
    'freelance frontend engineer',
  ],
  siteUrl: 'https://thoaitran.dev',
  ogImage: null,
  seoLinks: [
    'Next.js developer Vietnam',
    'React engineer Da Nang',
    'Nest.js microservices',
    'TypeScript contractor',
    'Multi-tenant SaaS developer',
    'Micro-frontend architect',
    'Stripe integration specialist',
    'Vue & Nuxt 3 developer',
  ],
}

export const fallbackCapabilities: Capability[] = [
  {
    _id: 'cap-1',
    title: 'Multi-tenant product architecture',
    description:
      'Tenant-aware routing, theming and permissions from day one. I built the comparison and recommendation platform Drivvn ships to Audi, Volvo and Motability from a single multi-tenant codebase, and a test-drive booking SaaS where every dealership gets its own branded surface, embeddable iFrame widgets and real-time availability.',
    icon: 'grid',
    accent: 'blue',
    tags: ['tenant theming', 'RBAC', 'iFrame widgets', 'Nest.js microservices', 'Kafka'],
    featured: true,
    order: 0,
  },
  {
    _id: 'cap-2',
    title: 'Legacy rescue & micro-frontends',
    description:
      "Decoupling monoliths without a freeze. At CTOS — Malaysia's credit bureau serving over a million users — I split the platform into a micro-frontend system on a mono-repo, handled VAPT vulnerability cycles and BAU alongside feature work. At Selazar I migrated a dated React fulfilment app to a modern stack and pulled its performance back up.",
    icon: 'code',
    accent: 'magenta',
    tags: ['mono-repo', 'Angular + BackboneJS interop', 'VAPT remediation', 'Zustand'],
    featured: false,
    order: 1,
  },
  {
    _id: 'cap-3',
    title: 'Performance, payments & accessibility',
    description:
      'Lighthouse budgets held under feature pressure, custom Google Pay flows on Braintree, Stripe subscriptions and live payments, Xero invoicing. On Motability I went deep on accessibility so disabled drivers could complete the whole vehicle journey unaided.',
    icon: 'bolt',
    accent: 'cyan',
    tags: ['Lighthouse', 'Stripe / Braintree', 'WCAG', 'Jest · Cypress · Enzyme'],
    featured: false,
    order: 2,
  },
]

export const fallbackProjects: Project[] = [
  {
    _id: 'proj-1',
    title: 'Sell it today',
    meta: 'Digital Unicorn · 05/2026 – Present · Team of 20',
    description:
      'One system to sell, get paid and run a business: CRM with pages and funnels, payments, invoicing and accounts, plus automations and AI on top. The wider platform also covers marketing campaigns, LMS, booking and calendar management, an affiliate program, subscriptions, workspace and user management, feedback, RSVP and settings. Google and Microsoft SSO, multi-language, light and dark themes, GDPR-compliant and hosted in Europe. I design and implement features across the Next.js frontend and the Nest.js microservice backend, then fix and optimise what traffic exposes.',
    tech: ['Next.js', 'Nest.js microservices', 'GrapesJS', 'Stripe.js', 'Kafka', 'Redis'],
    coverUrl: '/projects/sell-it-today.jpg',
    coverAlt: 'Sell it today sign-in screen: one system to sell, get paid and run your business',
    url: 'https://app.sell.it.today/',
    layout: 'feature',
    order: 0,
  },
  {
    _id: 'proj-2',
    title: 'MyTry — Test Drive Booking',
    meta: 'Digital Unicorn · 02/2026 – 04/2026 · Team of 10',
    description:
      'Try before you buy: a French-market platform where drivers book real test drives for cars and two-wheelers, filtering by brand, model, city and powertrain (electric, petrol, hybrid, plug-in hybrid) with slots confirmed instantly and no card required. Dealerships get their own multi-tenant back office for inventory, availability and lead tracking. Responsive UI on Next.js with a Nest.js backend, real-time booking workflows and scheduling, embeddable iFrame widgets so partner sites can host the flow directly, and Google Maps plus HubSpot CRM integrations.',
    tech: ['Next.js', 'Nest.js', 'Google Maps', 'HubSpot', 'i18n'],
    coverUrl: '/projects/mytry.jpg',
    coverAlt: 'MyTry home page with the test-drive search panel for cars and two-wheelers',
    url: 'https://mytry.volcanly.me/fr',
    layout: 'feature',
    order: 1,
  },
  {
    _id: 'proj-3',
    title: 'CTOS Applications',
    meta: 'SmartDev · CTOS (Malaysia) · 11/2023 – 05/2025 · Team of 20–30',
    description:
      "Malaysia's leading credit reporting agency, regulated by the Registrar of Credit Reporting Agencies and serving over a million users. The ecosystem spans consumer and business portals — MyCTOS Score reports, the SecureID fraud-protection and credit-monitoring subscription, loan and credit-card marketplaces, and calculators — all linked together on shared credit data. I designed and built the micro-frontend system that decoupled the legacy platform onto a mono-repo, implemented new features across the ecosystem, and kept the running system healthy: VAPT-cycle vulnerabilities, BAU tickets and web server issues.",
    tech: ['Next.js', 'Angular', 'BackboneJS', 'micro frontend', 'Zustand'],
    coverUrl: '/projects/ctos.jpg',
    coverAlt: 'CTOS consumer products: MyCTOS Score Report, CTOS SecureID and MyCTOS Basic Report',
    url: 'https://ctoscredit.com.my/',
    layout: 'feature',
    order: 2,
  },
  {
    _id: 'proj-4',
    title: 'Magic Memories',
    meta: 'SmartDev · Magic Memories (UK) · 01/2025 – 09/2025 · Team of 20',
    description:
      'A photo-access portal that lets visitors retrieve the moments captured at events, attractions and experiences — enter a unique photo code or scan a QR to open a personal gallery, then create an account to keep it. Recent codes are remembered, and the storefront runs in multiple languages and currencies for a global audience. I integrated Builder.io with Next.js so non-developer admins could compose new pages from real production components, built the multi-tenant layer, and shipped a custom Google Pay UI on Braintree Web.',
    tech: ['Next.js', 'Builder.io', 'Mantine UI', 'Recoil', 'React Query', 'Braintree'],
    coverUrl: '/projects/magic-memories.jpg',
    coverAlt: 'Magic Memories photo-code entry screen with QR scan option',
    url: 'https://shop.magicmemories.com/',
    layout: 'feature',
    order: 3,
  },
  {
    _id: 'proj-5',
    title: 'Car Comparison Platform',
    meta: 'Drivvn (UK) · 02/2022 – 11/2022',
    description:
      'Multi-tenant comparison and EV recommendation tools for Audi, Volvo and Motability. Built with a UK team, one system serving every brand, Google Maps integration, and a deep accessibility pass for disabled drivers on Motability.',
    tech: ['Next.js', 'Cypress', 'Enzyme', 'Docker'],
    layout: 'compact',
    order: 4,
  },
  {
    _id: 'proj-6',
    title: 'Fulfilment Platform',
    meta: 'Selazar (UK) · 02/2023 – 11/2023',
    description:
      'End-to-end fulfilment for eCommerce businesses competing with larger brands. Migrated a dated React app to a modern stack, replaced outdated libraries, rebuilt UI and lifted performance — with Stripe payments wired through.',
    tech: ['React', 'Chakra UI', 'Stripe', 'Jest'],
    layout: 'compact',
    order: 5,
  },
  {
    _id: 'proj-7',
    title: 'B2B Shop & Portals',
    meta: 'Digital Unicorn · 12/2025 – 01/2026',
    description:
      'Service management across the whole web hosting lifecycle: domain registration and renewals via TPP/Xano, hosting plans on Stripe subscriptions, maintenance plans with time tracking and hourly billing, Xero invoicing and ClickUp-powered ticketing.',
    tech: ['Webflow', 'Wized', 'Xano', 'Stripe'],
    layout: 'compact',
    order: 6,
  },
]

export const fallbackExperience: Experience[] = [
  {
    _id: 'exp-1',
    role: 'Fullstack Software Engineer · Digital Unicorn',
    period: '10/2025 – Present',
    current: true,
    description:
      'Fullstack JavaScript across Sell it today, MyTry, B2B Shop & Portals and an internal HR management portal. Next.js and Nest.js microservices with Kafka and Redis; Nuxt 3 and Node.js on the HR side, where admins manage employee records, projects, time-off schedules, overtime and holidays while employees file their own leave and OT requests.',
    accent: 'blue',
    order: 0,
  },
  {
    _id: 'exp-2',
    role: 'Software Engineer · SmartDev, Da Nang Branch',
    period: '03/2022 – 09/2025',
    current: false,
    description:
      'Three and a half years on outsourced product teams in the UK and Malaysia — Magic Memories, CTOS Applications and Selazar. Micro-frontend architecture, multi-tenant systems, payment integrations, unit testing and long-run maintenance of live platforms.',
    accent: 'magenta',
    order: 1,
  },
  {
    _id: 'exp-3',
    role: 'Software Engineer · FPT Software, Da Nang Branch',
    period: '08/2021 – 02/2022',
    current: false,
    description:
      'Frontend developer on an HSBC Bank internal admin portal in Hong Kong (React, TypeScript, Java) — UI components, unit tests and system optimisation in a team of 20.',
    accent: 'cyan',
    order: 2,
  },
  {
    _id: 'exp-4',
    role: 'Software Engineer · Orient Software, Da Nang Branch',
    period: '05/2019 – 07/2021',
    current: false,
    description:
      'Frontend on Maketplacer (Australia), an eCommerce platform where retailers open shops and synchronise product data, invoices and orders from Magento, Salesforce, BigCommerce and WooCommerce. Ruby on Rails, React, PostgreSQL, Docker.',
    accent: 'amber',
    order: 3,
  },
  {
    _id: 'exp-5',
    role: 'Freelance Frontend Developer',
    period: '03/2021 – 02/2022',
    current: false,
    description:
      "Beli Fiat — a crypto app for buying USDT, with MetaMask wallet integration (React, TypeScript, Ant Design). A Vue/Quasar product-authenticity app handling camera capture and QR codes. Roofer Intel — Python, Selenium and ChromeDriver automation covering the company's full feature suite.",
    accent: 'violet',
    order: 4,
  },
  {
    _id: 'exp-6',
    role: 'BSc, Faculty of Information Technology',
    period: 'Graduated 2020',
    current: false,
    description: 'Da Nang University of Science and Technology.',
    accent: 'blue',
    order: 5,
  },
]

export const fallbackTestimonials: Testimonial[] = [
  {
    _id: 'test-1',
    quote:
      'He took a decoupling plan nobody wanted to own and turned it into a micro-frontend system the whole ecosystem now builds on — while still clearing BAU and security tickets every sprint.',
    author: 'Technical Lead',
    context: 'Credit reporting platform, Malaysia',
    initials: 'TL',
    accent: 'blue',
    order: 0,
  },
  {
    _id: 'test-2',
    quote:
      'Our marketing team can finally build pages without a developer. Wiring Builder.io into the Next.js component library was the change that unblocked an entire department.',
    author: 'Product Owner',
    context: 'Photo experience platform, UK',
    initials: 'PO',
    accent: 'magenta',
    order: 1,
  },
  {
    _id: 'test-3',
    quote:
      'The accessibility work on the Motability journey went well past the checklist. He tested with real assistive tooling and rewrote flows that technically passed but were still unusable.',
    author: 'QA Manager',
    context: 'Automotive digital platform, UK',
    initials: 'QA',
    accent: 'cyan',
    order: 2,
  },
]

export const fallbackPricing: PricingTier[] = [
  {
    _id: 'tier-1',
    title: 'Focused Sprint',
    tagline: 'A bounded problem with a deadline.',
    price: '$32',
    unit: '/ hour',
    features: [
      'Feature build or bug-fix sprint',
      'Performance & Lighthouse audit',
      'Code review & written recommendations',
      'Minimum 20 hours',
    ],
    ctaLabel: 'Start a sprint',
    highlighted: false,
    accent: 'cyan',
    order: 0,
  },
  {
    _id: 'tier-2',
    title: 'Embedded Engineer',
    tagline: 'I join your team and own a slice of the product.',
    price: '$4,200',
    unit: '/ month',
    features: [
      'Full-time, 160 hours a month',
      'Fullstack: Next.js frontend + Nest.js services',
      '4h overlap with EU or APAC hours',
      'Sprint ceremonies, code review, unit tests',
      'Docker-based release support',
    ],
    ctaLabel: 'Book an intro call',
    highlighted: true,
    badge: 'MOST REQUESTED',
    accent: 'magenta',
    order: 1,
  },
  {
    _id: 'tier-3',
    title: 'Platform Build',
    tagline: 'Zero to production, fixed scope.',
    price: 'From $12k',
    unit: '/ project',
    features: [
      'Multi-tenant SaaS architecture',
      'Stripe billing & subscriptions',
      'Admin dashboards & analytics',
      'CI/CD, Docker, handover documentation',
      '30 days post-launch support',
    ],
    ctaLabel: 'Scope a build',
    highlighted: false,
    accent: 'amber',
    order: 2,
  },
]
