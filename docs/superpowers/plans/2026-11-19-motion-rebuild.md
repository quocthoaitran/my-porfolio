# Motion Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the portfolio's motion so every section has one signature effect on top of one shared base language (Skiper-style editorial motion + Magic UI product motion), without losing performance or reduced-motion support.

**Architecture:** A client `SiteMotion` shell (Lenis smooth scroll, intro preloader, context cursor) mounts inside the existing `MotionProvider` and opts out on `/studio`. Magic UI components are installed into `components/ui/` via the shadcn CLI and restyled to the site tokens; Skiper-style pieces are written in-house next to the existing primitives in `components/motion.tsx` / `components/scroll-motion.tsx`. Pure logic (parsers, maths, gating) lives in `lib/motion/*.ts` with Vitest unit tests; visual behaviour is verified in the running app.

**Tech Stack:** Next.js 16 App Router, React 19 (`ViewTransition`), Motion 13 (`motion/react`), Tailwind v4, Lenis (`lenis/react`), Magic UI (shadcn registry `@magicui/*`), cobe, canvas-confetti, Vitest + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-19-motion-rebuild-design.md`

## Global Constraints

- Read the relevant guide in `node_modules/next/dist/docs/` before writing Next-specific code (AGENTS.md).
- Package manager: **npm** (the installed `node_modules` is npm's; leave `pnpm-lock.yaml` alone). Magic UI installs: `npx shadcn@latest add @magicui/<name>`.
- Animate transform, opacity, filter and clip-path only.
- Every scroll-linked, looping or style-bound effect renders static when `useReducedMotion()` is true (`MotionConfig reducedMotion` does not reach `style`-bound values).
- Loops and canvas/WebGL pause off-screen. Fine-pointer-only effects (cursor, spotlight, magnetic) are off on touch (`(pointer: fine)`).
- No Magic UI default colours ship: use the site tokens (`--ember`, `--strong`, `--text`, `--muted`, `--line`, `--glass*`, Geist / Geist Mono).
- `/studio` gets no Lenis, cursor, preloader or transitions.
- Done gate for the whole plan: `npm run typecheck`, `npm test`, `npm run build` pass; Lighthouse mobile performance ≥ baseline − 5; no new CLS; no console errors; light + dark + mobile + reduced motion checked.
- Each task ends with a commit (conventional prefix `feat:` / `chore:` / `docs:`, ending with the `Co-Authored-By` line from the session's attribution rules).

## Review Focus

1. **Anchor links under Lenis** (`#work`, `#contact`, `/#stack` from legal pages): must land below the fixed navbar, smoothly, and still work with reduced motion (native jump). Test in Task 2.
2. **Stat values that aren't plain numbers** (`"6+ yrs"`, `"30 devs"`, `"1M+"`, `"n/a"`): ticker must keep prefix/suffix and fall back to static text when no number. Test in Task 7.
3. **Preloader on repeat visits / back navigation / reduced motion**: shows once per session, never under reduced motion, and the hero is never left hidden if JS is slow or the preloader errors. Test in Task 4.
4. **Touch devices at desktop widths** (iPad landscape, touch laptops): no custom cursor, no hover-only affordance, card stack and carousel still usable. Test in Tasks 3, 9, 12.
5. **CMS data at the edges**: 0 or 1 testimonials, 0 featured projects, empty `headlineAccentAlternates`, a project without `url`: no crash, sensible static fallback. Tests in Tasks 7, 9, 12.

---

### Task 1: Tooling — Vitest, shadcn config, baseline Lighthouse

**Files:**
- Create: `vitest.config.ts`, `components.json`, `lib/utils.ts`, `lib/utils.test.ts`, `docs/superpowers/plans/2026-11-19-motion-baseline.md`
- Modify: `package.json` (scripts + deps)

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string` in `lib/utils.ts`; `npm test` runs Vitest; shadcn installs into `components/ui/` with alias `@/components/ui`, utils alias `@/lib/utils`.

- [ ] **Step 1: Record the baseline before any change.** `npm run build && npm start`, then `npx -y lighthouse@12 http://localhost:3000 --form-factor=mobile --only-categories=performance --output=json --output-path=/tmp/lh-base.json --chrome-flags="--headless"` three times. Write the median performance score, LCP, CLS, TBT into `docs/superpowers/plans/2026-11-19-motion-baseline.md`.
- [ ] **Step 2: Install test deps.** `npm i -D vitest jsdom @vitejs/plugin-react` and add `"test": "vitest run"` to scripts. `vitest.config.ts`: environment `jsdom`, alias `@` → project root, include `**/*.test.ts?(x)`, exclude `node_modules`, `.next`.
- [ ] **Step 3: Write failing test** `lib/utils.test.ts`: `expect(cn('px-2', 'px-4')).toBe('px-4')`; `expect(cn('a', false && 'b', 'c')).toBe('a c')`.
- [ ] **Step 4: Run** `npm test` → FAIL (module not found).
- [ ] **Step 5: Init shadcn for Tailwind v4.** `npx shadcn@latest init` (style new-york, base color zinc, CSS file `app/globals.css`, CSS variables yes, no `src/`). Then check the diff of `app/globals.css`: **revert any token/base-layer changes shadcn writes** — keep only what it strictly needs (it may add `@import "tw-animate-css"`; keep that if added). Ensure `lib/utils.ts` exports `cn` (clsx + tailwind-merge).
- [ ] **Step 6: Run** `npm test` → PASS; `npm run typecheck` → PASS; `npm run build` → PASS.
- [ ] **Step 7: Commit** `chore: add vitest, shadcn config and motion baseline`.

### Task 2: SiteMotion shell + Lenis smooth scroll

**Files:**
- Create: `lib/motion/site.ts`, `lib/motion/site.test.ts`, `components/site-motion.tsx`
- Modify: `components/motion-provider.tsx`, `package.json`

**Interfaces:**
- Produces:
  - `isSiteRoute(pathname: string): boolean` — false for `/studio` and `/studio/*`.
  - `NAV_OFFSET = 88` (px, navbar height + gap) exported from `lib/motion/site.ts`.
  - `SiteMotion({ children }: { children: ReactNode })` client component: wraps children in `ReactLenis root` (options `{ lerp: 0.1, smoothWheel: true, anchors: { offset: -NAV_OFFSET } }`) when `isSiteRoute(usePathname())` and not reduced motion; otherwise renders children as-is. Later tasks mount `<Preloader />` and `<ContextCursor />` inside it.
- Consumes: existing `MotionProvider`.

- [ ] **Step 1: Failing tests** `lib/motion/site.test.ts`: `isSiteRoute('/')` true, `isSiteRoute('/privacy')` true, `isSiteRoute('/studio')` false, `isSiteRoute('/studio/desk/x')` false, `isSiteRoute('/studios')` true.
- [ ] **Step 2: Run** `npm test` → FAIL.
- [ ] **Step 3: Implement** `isSiteRoute`, `NAV_OFFSET`; `npm i lenis`; implement `SiteMotion` with `lenis/react`. Import `lenis/dist/lenis.css` once in `site-motion.tsx`. Mount `<SiteMotion>` inside `MotionProvider` around `{children}`, and skip `Ambient`/`GlassSpecular`/`ScrollProgress` on studio routes too.
- [ ] **Step 4: Anchor offset.** Remove any CSS `scroll-padding-top`/`scroll-behavior: smooth` in `globals.css` that would double-handle anchors (keep `scroll-padding-top: 88px` for the reduced-motion/native path if present, else add it under `@media (prefers-reduced-motion: reduce)`).
- [ ] **Step 5: Run** `npm test` → PASS. Verify in `npm run dev`: wheel scroll is smoothed; clicking "View selected work" lands with the Work header visible below the navbar; `/#stack` from `/privacy` lands correctly; with DevTools "prefers-reduced-motion: reduce" scroll is native; `/studio` scroll is native; existing scroll-linked effects (hero exit, rail, slab) still track.
- [ ] **Step 6: Commit** `feat: add Lenis smooth scroll site shell`.

### Task 3: Blur Fade default reveal + context cursor

**Files:**
- Create: `lib/motion/cursor.ts`, `lib/motion/cursor.test.ts`, `components/context-cursor.tsx`
- Modify: `components/motion.tsx`, `components/site-motion.tsx`, `app/globals.css`

**Interfaces:**
- Produces:
  - `blurFade: Variants` in `motion.tsx` — `hidden: { opacity: 0, y: 12, filter: 'blur(8px)' }`, `show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }`. `Reveal` uses the same values inline; `StaggerItem` uses `blurFade`. `fadeUp` and `EASE_OUT` are deleted (grep for imports first). `Reveal`/`Stagger`/`StaggerItem` signatures unchanged.
  - `type CursorLabel = 'View' | 'Drag' | 'Copy'`; `cursorLabelFor(target: Element | null): CursorLabel | null` — reads the nearest `[data-cursor]` ancestor; returns null for unknown values or when the nearest interactive text field (`input, textarea, [contenteditable]`) is closer.
  - Hover targets opt in with `data-cursor="View|Drag|Copy"` (used by Tasks 9, 12, 13).
  - `ContextCursor()` client component: renders nothing unless `(pointer: fine)` and not reduced motion. Dot 8px + ring 36px on springs (dot `{ stiffness: 1000, damping: 50 }`, ring `{ stiffness: 300, damping: 30 }`); with a label the ring grows to 72px, fills ember, shows the label in Geist Mono 11px uppercase. One `pointermove` listener on `window`, motion values only (no React state per move); label changes via `pointerover`. Hidden when the pointer leaves the window. Adds `html.has-cursor` class; CSS `html.has-cursor a, html.has-cursor button { cursor: none }` keeps native cursor everywhere else. Magic UI Smooth Cursor may be installed for reference, but the shipped component is this one.

- [ ] **Step 1: Failing tests** `lib/motion/cursor.test.ts` (jsdom): build `<div data-cursor="View"><span id=a></span></div>` → `cursorLabelFor(a) === 'View'`; `data-cursor="Nope"` → null; `<div data-cursor="Copy"><input id=b></div>` → `cursorLabelFor(b) === null`; `cursorLabelFor(null) === null`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** helper, `ContextCursor`, mount in `SiteMotion`; switch reveal variants to blur fade.
- [ ] **Step 4: Run** `npm test` → PASS; dev check: reveals blur in everywhere; cursor follows smoothly on desktop; no cursor in DevTools touch emulation; no cursor under reduced motion; text inputs (Studio not mounted) show native caret.
- [ ] **Step 5: Commit** `feat: blur-fade reveals and context cursor`.

### Task 4: Intro preloader

**Files:**
- Create: `lib/motion/intro.ts`, `lib/motion/intro.test.ts`, `components/preloader.tsx`
- Modify: `components/site-motion.tsx`, `components/hero.tsx`, `components/motion.tsx`

**Interfaces:**
- Produces (`lib/motion/intro.ts`):
  - `GREETINGS = ['Hello', 'Xin chào', 'Bonjour', 'Hola', 'こんにちは'] as const`; `GREETING_MS = 220`; `WIPE_MS = 600` (total ≤ 1.6s).
  - `shouldShowPreloader(opts: { reduced: boolean; seen: boolean; pathname: string }): boolean` — true only when `!reduced && !seen && pathname === '/'`.
  - `SEEN_KEY = 'intro-seen'`.
  - Intro store: `markIntroDone(): void`, `isIntroDone(): boolean`, `subscribeIntro(cb: () => void): () => void`; and hook `useIntroDone(): boolean` (useSyncExternalStore; server snapshot `true`). Starts `true` when the preloader won't show.
- `Preloader()` client component: fixed full-screen `--strong` panel, greetings in `--bg` colour, cycles then wipes up (`clipPath inset(0 0 0 0)` → `inset(0 0 100% 0)`), sets `sessionStorage[SEEN_KEY]='1'` (try/catch), calls `markIntroDone()`, unmounts. Safety timeout: `markIntroDone()` after 2500ms regardless. `aria-hidden`, no focus trap, page scroll locked via `lenis.stop()/start()` while visible.
- `Stagger immediate` gains prop `waitForIntro?: boolean`: animates to `show` only when `useIntroDone()` is true. Hero passes `waitForIntro`. Hero content is SSR-rendered and stays visible to no-JS (existing `<noscript>` rule).

- [ ] **Step 1: Failing tests** `lib/motion/intro.test.ts`: `shouldShowPreloader({reduced:false, seen:false, pathname:'/'})` true; reduced → false; seen → false; `'/privacy'` → false. Store: `isIntroDone()` false after `resetIntroForTest(false)`; subscriber called once on `markIntroDone()`; second `markIntroDone()` does not re-notify. (Export `resetIntroForTest(done: boolean)` for tests only.)
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** store and `Preloader`; mount in `SiteMotion`, decided in a client effect via `shouldShowPreloader` (sessionStorage read in try/catch), so SSR markup never contains the panel. To avoid a hero flash before the panel mounts, extend the inline `themeInitScript`: when `location.pathname === '/'`, no `intro-seen` in sessionStorage, and reduced motion is off, add `html.intro-pending`. CSS `html.intro-pending body::before` paints a full-screen `--strong` cover; the React panel removes the class when it mounts.
- [ ] **Step 4: Run** `npm test` → PASS. Dev check: first visit shows greetings then wipe, hero staggers in as the wipe ends; reload in same tab → no preloader; new tab → preloader; reduced motion → none; `/privacy` → none; throttle CPU 6× → still ≤ ~1.6s and never stuck (kill the JS chunk in DevTools request blocking → cover disappears via the 2500ms CSS animation fallback: add `animation: intro-cover-out 0s 2.5s forwards` to the `::before`).
- [ ] **Step 5: Commit** `feat: intro greeting preloader`.

### Task 5: Text-roll links + dynamic-island navbar

**Files:**
- Create: `components/roll-text.tsx`
- Modify: `components/navbar.tsx`

**Interfaces:**
- Produces: `RollText({ children, className }: { children: string; className?: string })` — server-safe CSS-only effect: two stacked copies inside an `overflow-hidden` inline-block line; on `group-hover`/`focus-visible` of the nearest `.group` ancestor the first copy goes `translateY(-100%)` and the second comes up from `100%`, per-character stagger 12ms via `style={{ transitionDelay }}`, 450ms expo-out. Second copy `aria-hidden`. Reduced motion: no transform (CSS media query).
- Navbar: replace the CSS max-width/padding transition with Motion `layout` on the bar container (`transition={{ layout: LIQUID }}`); `scrolled` state logic unchanged (24px). Mobile menu: container keeps `layout`, menu content enters with `AnimatePresence` as today, so the pill visibly grows downward. Desktop links: `RollText` inside each link (link gets `group`); active liquid pill (`layoutId="nav-pill"`) kept.

- [ ] **Step 1: Implement** `RollText`; apply in navbar desktop links; convert bar to layout animation. Use `layout="size"`-safe structure: put `layout` on the container and `layout="position"` on the nav row so text isn't scaled/distorted (check: no squished text mid-morph).
- [ ] **Step 2: Verify** `npm run typecheck`; dev: scroll past 24px → bar springs into pill without text distortion; scroll back → flush; mobile menu open/close grows/shrinks pill; hover link → letters roll; keyboard focus shows the roll too; reduced motion → no roll, morph instant.
- [ ] **Step 3: Commit** `feat: dynamic-island navbar and text-roll links`.

### Task 6: Circle theme switch

**Files:**
- Create: `lib/motion/theme.ts`, `lib/motion/theme.test.ts`
- Modify: `components/theme-toggle.tsx`, `app/globals.css`

**Interfaces:**
- Produces: `revealRadius(x: number, y: number, width: number, height: number): number` — distance from (x, y) to the farthest viewport corner.
- `ThemeToggle` `toggle()` wraps the existing DOM update in `document.startViewTransition` when available and not reduced motion, then animates `document.documentElement` `clipPath: circle(0px at x y)` → `circle(R at x y)` over 500ms `cubic-bezier(0.16,1,0.3,1)` on `::view-transition-new(root)` (`element.animate(..., { pseudoElement: '::view-transition-new(root)' })`). CSS: `::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }`. Fallback: instant swap (today's behaviour). Must not conflict with Task 13's route transitions: scope the root rules under `html.theme-transition` class added only during the theme switch.

- [ ] **Step 1: Failing tests**: `revealRadius(0,0,300,400) === 500`; `revealRadius(150,200,300,400) === 250`; `revealRadius(300,0,300,400) === 500`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS; dev: toggle in Chrome shows circle from the button in both directions; Safari/Firefox without support → instant; reduced motion → instant; `localStorage` and theme-color meta still update.
- [ ] **Step 5: Commit** `feat: circular view-transition theme switch`.

### Task 7: Hero — text animate, word rotate, number ticker, border beam, shimmer

**Files:**
- Create: `lib/motion/stat.ts`, `lib/motion/stat.test.ts`, `components/hero-headline.tsx`, `components/stat-ticker.tsx`
- Install: `npx shadcn@latest add @magicui/text-animate @magicui/word-rotate @magicui/number-ticker @magicui/border-beam`
- Modify: `components/hero.tsx`, `lib/types.ts`, `lib/fallback-content.ts`, `sanity/schemas/site-settings.ts`, `sanity/queries.ts`, `app/globals.css`, the installed `components/ui/*` files (restyle)

**Interfaces:**
- Produces:
  - `parseStat(value: string): { prefix: string; number: number; decimals: number; suffix: string } | null` — first numeric run (with optional decimal) is the number.
  - `SiteSettings.headlineAccentAlternates?: string[]` (Sanity: array of strings, group `hero`, title "Headline — rotating alternates"; GROQ query adds the field).
  - `HeroHeadline({ lead, accent, alternates, tail }: { lead: string; accent: string; alternates?: string[]; tail: string })` client: `lead` and `tail` via Text Animate (`by="character"`, `animation="blurInUp"`, starts when `useIntroDone()`); accent via Word Rotate cycling `[accent, ...alternates]` every 2.6s, ember colour; no alternates → static accent. `<h1>` keeps the full text for SEO/screen readers (`aria-label` = lead + accent + tail; animated spans `aria-hidden`).
  - `StatTicker({ value }: { value: string })`: `parseStat` → Number Ticker for the number with static prefix/suffix; `null` → plain text. Ticks once when in view.
- Portrait: wrap `.portrait-frame` contents in a clip reveal (`clipPath inset(100% 0 0 0 round 2rem)` → `inset(0 ... )`, 1.1s expo-out, after intro) and add `<BorderBeam>` (ember → transparent, `size 120`, `duration 8`) inside the frame.
- Primary button shimmer: CSS only — `.btn-primary::after` diagonal highlight sweeping across every 3.5s (`@keyframes btn-shimmer`), off under reduced motion; liquid fill and magnetic pull kept.

- [ ] **Step 1: Failing tests** `lib/motion/stat.test.ts`: `'6+ yrs'` → `{prefix:'', number:6, decimals:0, suffix:'+ yrs'}`; `'14+'` → `{number:14, suffix:'+'}`; `'30 devs'` → `{number:30, suffix:' devs'}`; `'1M+'` → `{number:1, suffix:'M+'}`; `'$2.5k'` → `{prefix:'$', number:2.5, decimals:1, suffix:'k'}`; `'n/a'` → null; `''` → null.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** `parseStat`; install the four Magic UI components; restyle (strip default colours, use tokens); build `HeroHeadline`, `StatTicker`; wire hero; add schema/type/query/fallback field (fallback alternates: `['booking SaaS', 'credit platforms', 'micro-frontends']`).
- [ ] **Step 4: Run** `npm test` → PASS; `npm run typecheck`, `npm run build` → PASS. Dev: headline blurs in by character after the preloader; accent rotates without layout shift (reserve width with the longest alternate, or `min-w` in ch); stats tick; beam travels around portrait; shimmer sweeps; with `headlineAccentAlternates` empty the accent is static; reduced motion → everything static and readable. Check CLS in DevTools Performance panel = 0 for the hero.
- [ ] **Step 5: Commit** `feat: animated hero headline, stat tickers and portrait beam`.

### Task 8: Scroll-velocity marquee

**Files:**
- Install: `npx shadcn@latest add @magicui/scroll-based-velocity`
- Modify: `components/stack-marquee.tsx`, `app/globals.css` (remove `--animate-marquee*`, `@keyframes marquee`, `.marquee-track` hover rule once unused)

**Interfaces:**
- `StackMarquee({ stack })` signature unchanged. Two rows on the Magic UI velocity component: base velocity 3 and −3 (opposite directions), speed multiplied by scroll velocity, direction flips with scroll direction. Keep `.marquee-mask` edge fade and the item markup (text + diamond separator). Reduced motion: static wrapped list (`flex-wrap`, no animation). The second copy stays `aria-hidden`; the section heading stays.

- [ ] **Step 1: Implement**; confirm the installed component reads scroll via Motion `useScroll`/`useVelocity` (works with Lenis because Lenis drives native scroll).
- [ ] **Step 2: Verify** typecheck/build; dev: rows drift, speed up on fast scroll, reverse on scroll up; no horizontal page scroll at 375px; reduced motion → static list; off-screen → no rAF work (check Performance panel: component should use `useAnimationFrame`; wrap in `useInView` gate if it doesn't).
- [ ] **Step 3: Commit** `feat: scroll-velocity stack marquee`.

### Task 9: Work — sticky card stack + Safari mock

**Files:**
- Create: `lib/motion/stack.ts`, `lib/motion/stack.test.ts`, `components/project-stack.tsx`
- Install: `npx shadcn@latest add @magicui/safari`
- Modify: `components/work.tsx`, `components/project-media.tsx`

**Interfaces:**
- Produces:
  - `stackTargetScale(index: number, total: number, step = 0.04): number` = `1 - (total - 1 - index) * step`, floored at `0.8`.
  - `ProjectStack({ children }: { children: ReactNode[] })` and `StackCard({ index, total, progress, children })` client: desktop (`min-width: 1024px`) only — each card `sticky top-[calc(88px+index*24px)]`, `useScroll({ target: containerRef, offset: ['start start', 'end end'] })`, card scale `useTransform(progress, [index/total, 1], [1, stackTargetScale(index,total)])` and brightness dim to 0.85 via `filter`. Mobile / reduced motion: plain vertical list, each card wrapped in `Reveal`.
  - Each feature card = existing two-column article layout inside a `panel` card container (keep alternating `reversed`).
  - `ProjectMedia` renders inside Magic UI `Safari` (restyled to glass tokens, address bar shows `new URL(project.url).host` or the project title when no url), keeps the parallax layer and fallback skeleton; outer element gets `data-cursor="View"` only when `project.url` exists.
- `FrameReveal` is no longer used by Work (keep the export if other code uses it; otherwise delete).

- [ ] **Step 1: Failing tests**: `stackTargetScale(2,3) === 1`; `stackTargetScale(0,3) ≈ 0.92`; `stackTargetScale(0,10) === 0.8` (floor); `stackTargetScale(0,1) === 1`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement**; install Safari; wire Work. Zero features → existing empty-state copy unchanged.
- [ ] **Step 4: Run** `npm test` → PASS; build; dev: on desktop cards pin and stack, lower cards scale/dim as the next slides over; the last card releases cleanly into "Also shipped"; mobile list; iPad landscape (touch, 1024px+) stacking still scrolls fine; "View" cursor on media with url; reduced motion → plain list.
- [ ] **Step 5: Commit** `feat: sticky project card stack with browser mockups`.

### Task 10: Capabilities — Magic Card bento + architecture beam

**Files:**
- Create: `components/architecture-beam.tsx`
- Install: `npx shadcn@latest add @magicui/magic-card @magicui/animated-beam`
- Modify: `components/capabilities.tsx`, `components/capability-widgets.tsx` (only if the card wrapper needs it)

**Interfaces:**
- Each capability tile = `MagicCard` (gradient colour `var(--ember-soft)`, `gradientFrom` ember, `gradientTo` transparent, `gradientSize 260`) wrapping the existing `panel` content; grid spans unchanged (lead `md:col-span-7 md:row-span-2`, others `md:col-span-5`). Spotlight off on touch.
- `ArchitectureBeam()` client: full-width tile (`md:col-span-12`) after the three. Nodes (circle chips with Phosphor icons or text labels in Geist Mono): `Next.js` (client) → `Nest.js API` → `Kafka` → (`PostgreSQL`, `Redis`); `Stripe` ↔ `Nest.js API`. Beams use `AnimatedBeam` with `gradientStartColor="var(--ember)"`, `gradientStopColor` transparent-ember, curvature on the fan-out to Postgres/Redis, Stripe beam `reverse`. Caption: mono meta "Typical request path". Loops only while in view (`useInView` → render beams only when in view); reduced motion → static lines. Mobile: nodes stack vertically (beams recompute from refs on resize — the component does this).

- [ ] **Step 1: Implement** and restyle installed components.
- [ ] **Step 2: Verify** typecheck/build; dev: spotlight follows pointer on each tile; widgets still tick; beam diagram animates in view and stops out of view (Performance panel); 375px layout readable; reduced motion static; dark + light correct colours.
- [ ] **Step 3: Commit** `feat: magic-card capabilities and architecture beam diagram`.

### Task 11: Experience — scroll word reveal + globe

**Files:**
- Create: `lib/motion/geo.ts`, `lib/motion/geo.test.ts`, `components/scroll-words.tsx`, `components/client-globe.tsx`
- Install: `npx shadcn@latest add @magicui/globe` (adds `cobe`)
- Modify: `components/experience.tsx`

**Interfaces:**
- Produces:
  - `CLIENT_LOCATIONS: { name: string; lat: number; lng: number; home?: true }[]` = Da Nang `16.0544, 108.2022` (home), London `51.5072, -0.1276`, Paris `48.8566, 2.3522`, Kuala Lumpur `3.139, 101.6869`, Melbourne `-37.8136, 144.9631`, Hong Kong `22.3193, 114.1694`.
  - `toCobeMarkers(locs): { location: [number, number]; size: number }[]` — home size `0.1`, others `0.05`.
  - `wordOpacity(progress: number, index: number, count: number): number` — word i lights over the window `[i/count, (i+1)/count]`, clamped to `[0.2, 1]`.
  - `ScrollWords({ text, className }: { text: string; className?: string })` client: splits words, `useScroll({ target, offset: ['start 85%', 'end 45%'] })`, each word's opacity from `wordOpacity`. Reduced motion → plain text at full opacity. Full text remains in DOM as real text (screen readers read it normally).
  - `ClientGlobe()` client, loaded with `next/dynamic(..., { ssr: false })` and mounted only after `useInView(ref, { margin: '200px' })`; Magic UI Globe configured with `toCobeMarkers(CLIENT_LOCATIONS)`, `baseColor`/`markerColor`/`glowColor` from tokens per theme (re-init on theme change), `dark` per theme; arcs only if the installed cobe exposes arcs; pauses rendering when out of view. Fixed aspect-square box so no CLS. Below it a mono caption listing the regions ("UK · France · Malaysia · Australia · Hong Kong").
- Experience: intro paragraph → `ScrollWords`; globe under the "Now" panel in the sticky column (`md:` only, max-w-sm); on mobile render it smaller after the timeline, or skip if Lighthouse budget fails (decide in Task 14).

- [ ] **Step 1: Failing tests**: `toCobeMarkers(CLIENT_LOCATIONS)` length 6, first `{location:[16.0544,108.2022], size:0.1}`; `wordOpacity(0, 0, 4) === 0.2`; `wordOpacity(0.25, 0, 4) === 1`; `wordOpacity(0.125, 0, 4) ≈ 0.6`; `wordOpacity(1, 3, 4) === 1`; `wordOpacity(0.5, 3, 4) === 0.2`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS; build; dev: paragraph lights word by word while scrolling; globe loads only near view (Network panel: cobe chunk appears late), rotates, theme switch recolours it, stops off-screen; no CLS.
- [ ] **Step 5: Commit** `feat: scroll word reveal and client globe in experience`.

### Task 12: Testimonials — draggable perspective carousel

**Files:**
- Create: `lib/motion/carousel.ts`, `lib/motion/carousel.test.ts`, `components/testimonial-carousel.tsx`
- Modify: `components/testimonials.tsx`

**Interfaces:**
- Produces:
  - `snapIndex(offsetX: number, velocityX: number, cardWidth: number, count: number): number` — nearest index to `-offsetX / cardWidth`, nudged one step when `|velocityX| > 500` in the fling direction, clamped to `[0, count-1]`.
  - `cardTilt(distance: number): { rotateY: number; scale: number; opacity: number }` where `distance` = card index minus current (fractional ok): `rotateY = clamp(-distance*25, -50, 50)`, `scale = 1 - min(|distance|,2)*0.08`, `opacity = 1 - min(|distance|,2)*0.3`.
  - `TestimonialCarousel({ items }: { items: Testimonial[] })` client: track `motion.div drag="x"` with `dragConstraints`, `onDragEnd` → `snapIndex` → animate x with `SNAPPY`; each card style derived from a motion value of x via `cardTilt` (`perspective: 1200px` on the track parent). Prev/next buttons (Phosphor carets, `aria-label`), arrow keys on the focused region (`role="region" aria-roledescription="carousel" aria-label="Testimonials"`), each card `aria-roledescription="slide"` + `aria-label="n of N"`. `data-cursor="Drag"` on the track. Reduced motion: no tilt, snap instantly.
- `Testimonials`: header unchanged; `items.length >= 2` → carousel; `1` → today's lead figure only; `0` → `null` (as today). `Monogram` moves to the carousel file or is exported. The footnote paragraph stays.

- [ ] **Step 1: Failing tests**: `snapIndex(-0, 0, 400, 3) === 0`; `snapIndex(-620, 0, 400, 3) === 2`; `snapIndex(-450, 0, 400, 3) === 1`; `snapIndex(-450, -800, 400, 3) === 2`; `snapIndex(-5000, 0, 400, 3) === 2`; `snapIndex(100, 900, 400, 3) === 0`. `cardTilt(0)` → `{rotateY:0, scale:1, opacity:1}`; `cardTilt(1).rotateY === -25`; `cardTilt(5)` → `{rotateY:-50, scale:0.84, opacity:0.4}`.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS; dev: drag with mouse and touch emulation, fling snaps, buttons and arrow keys work, cards tilt in 3D, "Drag" cursor; with 1 testimonial shows single figure; keyboard-only user can read all three.
- [ ] **Step 5: Commit** `feat: draggable perspective testimonial carousel`.

### Task 13: Final CTA, footer, page transition

**Files:**
- Install: `npx shadcn@latest add @magicui/interactive-grid-pattern @magicui/confetti @magicui/hyper-text` (adds `canvas-confetti`)
- Modify: `components/final-cta.tsx`, `components/copy-email.tsx`, `components/footer.tsx`, `components/legal-page.tsx`, `app/page.tsx`, `app/(legal)/privacy/page.tsx`, `app/(legal)/terms/page.tsx`, `app/globals.css`

**Interfaces:**
- Final CTA: headline wrapped in a client `ScrollScaleText` (new export in `scroll-motion.tsx`: `useScroll({ target, offset: ['start end', 'start 30%'] })`, `scale 0.85 → 1`, `letterSpacing` not animated — use `x` drift `-4% → 0` instead; reduced motion static). `InteractiveGridPattern` absolutely positioned inside the slab behind content (`-z-10`, white squares at 4% opacity, hover ember at 20%), squares sized 48px; pointer only.
- `CopyEmail`: on successful copy, fire `confetti` from the button's centre (`origin` from `getBoundingClientRect`), `particleCount 40`, `spread 60`, `colors ['#e0592a','#ec6a3c','#ffffff']`, `disableForReducedMotion: true`. Button gets `data-cursor="Copy"`. Big `mailto:` button unchanged.
- Footer: link labels use `HyperText` scramble on hover (portfolio + more columns; service list is plain text, leave static); keep `RollText` off the footer to avoid two effects per link. Internal links (`/privacy`, `/terms`, `/#…`) switch from `<a>` to `next/link`.
- Page transition: wrap `<main>` content of `app/page.tsx` and `LegalPage` in React `<ViewTransition enter="page-in" exit="page-out" default="none">` (import from `react`; read `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md` first). CSS: `::view-transition-new(.page-in)` animates `clip-path: inset(100% 0 0 0)` → `inset(0)` 600ms expo-out; `::view-transition-old(.page-out)` fades/drifts up 300ms. `LegalPage` "Back to portfolio" becomes `next/link`. Reduced motion: `@media (prefers-reduced-motion: reduce) { ::view-transition-group(*) { animation: none } }`. Must not break Task 6 (its root rules are scoped to `html.theme-transition`).

- [ ] **Step 1: Implement** the three parts.
- [ ] **Step 2: Verify** typecheck/build; dev: CTA headline scales in with scroll; grid squares light under pointer inside the dark slab only; copy → confetti + "Copied" + screen-reader live text; footer links scramble on hover and navigate; home → /privacy → back animates with the wipe in Chrome, instant in unsupported browsers; theme switch still circles; reduced motion → no wipe, no confetti, no scramble.
- [ ] **Step 3: Commit** `feat: CTA grid and scroll text, confetti copy, footer scramble, page transitions`.

### Task 14: Cleanup, docs, performance gate

**Files:**
- Modify: `design.md`, `components/motion.tsx`, `components/scroll-motion.tsx`, `components/motion-provider.tsx`, `app/globals.css`, `docs/superpowers/plans/2026-11-19-motion-baseline.md`

**Interfaces:** none new.

- [ ] **Step 1: Dead code.** `grep -rn` each export of `motion.tsx`, `scroll-motion.tsx`, `magnetic.tsx`, `hero-stage.tsx`, `hero-scene.tsx` and each keyframe in `globals.css`; delete unused ones. Decide (builder's call) whether ambient pools/specular clash visually with Magic Card/grid; retire if so.
- [ ] **Step 2: design.md.** Replace principle 6 ("Motion is physical and quiet") and the "Motion budget" table with the new system: shared base table (smooth scroll, preloader, cursor, blur fade, text roll, theme circle, page transition) and per-section table (effect, file, key values), plus the reduced-motion / touch / off-screen rules and the `data-cursor` convention.
- [ ] **Step 3: Performance gate.** `npm run build && npm start`, Lighthouse mobile ×3 as in Task 1. Median score must be ≥ baseline − 5, CLS ≤ 0.1, LCP ≤ 2.5s. If it fails, in this order: shorten preloader to 3 greetings / ≤ 0.9s; skip globe on mobile; lazy-load carousel and beam via `next/dynamic`; drop the preloader. Re-measure after each. Record final numbers next to the baseline.
- [ ] **Step 4: Full sweep** in the browser at 375px, 768px, 1024px touch, 1440px; light and dark; reduced motion on; keyboard-only through nav, carousel, CTA. Console must be clean. `/studio` loads with native scroll and no cursor.
- [ ] **Step 5: Final checks** `npm run typecheck && npm test && npm run build` → all pass.
- [ ] **Step 6: Commit** `docs: document new motion system; chore: remove dead motion code`.
