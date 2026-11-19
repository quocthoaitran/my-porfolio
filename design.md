# Zinc + Ember — Design System

> Cool zinc neutrals, one desaturated ember accent, Geist type, and a liquid-glass material over slow ambient light. An engineer's portfolio that reads like a well-made tool, not a template.

**Themes:** light (reference) and dark, class-based (`.dark` on `<html>`), persisted under `aurora-theme`.

## Principles

1. **One accent.** Ember marks actions, the active state and small markers (eyebrow squares, period dots). Never a gradient on type, never a glow on an element. Its only ambient use is the background light pools (≤ 16% alpha, see Liquid glass).
2. **One neutral ramp.** Zinc only. No warm grays, no pure black (`#000`), no pure-white text on white.
3. **Asymmetry over centering.** Sections open left-heavy (title 7/12, context 5/12). Grids use uneven spans (7/5, bento with a tall lead tile). No three-equal-card rows.
4. **Mono for metadata.** Dates, counts, labels, tech lists and figures are Geist Mono. Prose and headings are Geist.
5. **Glass is a material, not a filter.** Every glass surface shares the same layers (fill, blur, edge, ring) so the page reads as one substance. Glass sits over the ambient light, never over photos.
6. **Motion is the pitch, in one language.** Every section has one signature effect, all built on a shared base (smooth scroll, blur fade, expo-out `0.16, 1, 0.3, 1`, a small set of springs), so the site shows range but reads as one product. Motion never costs layout (transform, opacity, filter and clip-path only), never runs off-screen, and always has a static form under `prefers-reduced-motion`. See Motion system.

## Tokens — Color

Defined in `app/globals.css` as CSS variables; switch under `.dark`.

| Token           | Light     | Dark                     | Role                                     |
| --------------- | --------- | ------------------------ | ---------------------------------------- |
| `--bg`          | `#fafafa` | `#09090b`                | Page canvas                              |
| `--surface`     | `#ffffff` | `#111113`                | Panels, raised tiles                     |
| `--sunken`      | `#f4f4f5` | `#18181b`                | Wells inside panels, banded sections     |
| `--line`        | `#e4e4e7` | `rgba(255,255,255,.08)`  | Hairlines, borders                       |
| `--line-strong` | `#d4d4d8` | `rgba(255,255,255,.16)`  | Outline buttons, rails, separators       |
| `--strong`      | `#09090b` | `#fafafa`                | Headings, primary button fill            |
| `--text`        | `#18181b` | `#e4e4e7`                | Default text                             |
| `--muted`       | `#52525b` | `#a1a1aa`                | Body paragraphs                          |
| `--faint`       | `#71717a` | `#8b8b94`                | Metadata, captions                       |
| `--ember`       | `#e0592a` | `#ec6a3c`                | The accent (~74% saturation)             |
| `--ember-soft`  | 10% ember | 12% ember                | Accent tint for chips and selection      |

Tailwind exposes `ember` / `ember-press` as theme colors; everything else is read with `bg-(--token)` / `text-(--token)`.

The contact slab is the one inverted surface: `#18181b` in light mode, `#111113` with a hairline in dark.

## Tokens — Type

| Role            | Family     | Size                              | Weight | Tracking |
| --------------- | ---------- | --------------------------------- | ------ | -------- |
| Hero H1         | Geist      | `text-4xl` → `md:text-6xl`        | 600    | tighter, leading none |
| Section title   | Geist      | `.title` — clamp(2rem, 4.4vw, 3.25rem) | 600 | -0.04em |
| Card / item H3  | Geist      | `text-xl`–`text-4xl`              | 600    | tight    |
| Body            | Geist      | 15–18px, `leading-relaxed`, max ~60ch | 400 | normal |
| Eyebrow         | Geist Mono | 12px uppercase + ember square     | 500    | 0.02em   |
| Meta            | Geist Mono | 12px                              | 400    | 0.01em   |

## Shape & depth

- Radii: panels, image frames and the contact slab `2.5rem`; image inside a frame `2rem`; wells and the stats strip `1.75rem`; buttons, chips and pills fully round.
- Shadows are tinted to zinc and wide, carried by `--glass-shadow`.
- Film grain is one fixed, non-interactive `body::after` layer at 3.5% (5% dark).

## Liquid glass

A web approximation of Apple's Liquid Glass (Apple ships no web CSS for it). Influenced by floria-landing-page.vercel.app.

| Layer    | How                                                                 |
| -------- | ------------------------------------------------------------------- |
| Fill     | `--glass` tint under a 135° `--glass-sheen` gradient                 |
| Blur     | `backdrop-filter: blur(20px) saturate(180%)` (12px pills, 8px chips) |
| Edge     | `--glass-edge`: bright 1px top inset, dim 1px bottom inset           |
| Ring     | `::after` inset 1px `--glass-ring`, keeps the outline on busy backs  |
| Light    | `.panel::before` radial `--specular` at `--mx/--my`, set by `GlassSpecular` on pointer move |

Classes: `.glass` (base), `.glass-strong` (denser, for nav and menus), `.panel` (glass + 2.5rem + specular), `.glass-pill`, `.chip`, `.icon-btn`, `.btn-glass`, `.btn-glass-dark` (on the contact slab), `.well` (recessed pool), `.media-ring` (inset ring on images).

Ambient light: `.ambient` is fixed behind the page with two radial pools (`--orb-a` ember, `--orb-b` zinc) drifting on 28s / 34s transform-only loops. The contact slab carries its own pair.

Fallbacks: `prefers-reduced-transparency` and browsers without `backdrop-filter` get solid `--surface` fills; the ambient layer is hidden under reduced transparency.

## Layout

- Container: `.shell` — max 1320px, 16px gutter on mobile, 32px from `md`.
- Section rhythm: `.section` — `clamp(5rem, 10vw, 9rem)` block padding.
- Every multi-column layout collapses to one column below `md`.
- Hero uses `min-h-dvh`, never `h-screen`.

## Components

| Component           | File                         | Notes |
| ------------------- | ---------------------------- | ----- |
| Navbar              | `navbar.tsx`                 | Dynamic-island pill: flush at the top, after 24px it gathers into a narrower floating glass pill through a Motion layout animation; the mobile menu grows the same pill downward. Active link is a glass droplet (`layoutId`, `LIQUID` spring); links roll their text on hover |
| Section header      | `section-header.tsx`         | Index + eyebrow + title left, context right |
| Hero                | `hero.tsx`, `hero-headline.tsx`, `stat-ticker.tsx` | Text 7/12, portrait frame 5/12 (the WebGL slab stack in `hero-stage.tsx` stands in when there is no portrait). Per-character headline, rotating accent, counting stats |
| Stack marquee       | `stack-marquee.tsx`          | Two rows on Scroll Based Velocity, drifting in opposite directions; a static wrapped list under reduced motion |
| Work                | `work.tsx`, `project-stack.tsx`, `project-media.tsx` | Featured projects (7/5) as a sticky card stack on desktop, a plain list below `lg`; media in a Safari mockup showing the project's host; then an "Also shipped" divided list |
| Capabilities        | `capabilities.tsx`, `architecture-beam.tsx`, `architecture-diagram.tsx` | Bento of Magic Cards: tall lead tile + two tiles, each with a live widget, then a full-width Animated Beam request-path diagram |
| Capability widgets  | `capability-widgets.tsx`     | Tenant switcher (`layout` reorder), typewriter terminal, Web Vitals budget bars |
| Experience          | `experience.tsx`, `scroll-words.tsx`, `client-globe.tsx` | Sticky intro column (current role panel, client globe from `md`) beside a railed timeline; the rail fills with ember on scroll |
| Testimonials        | `testimonials.tsx`, `testimonial-carousel.tsx` | Draggable perspective carousel with arrow buttons and arrow keys; a single testimonial renders as one static quote |
| Contact             | `final-cta.tsx`, `copy-email.tsx` | Inverted slab over an interactive grid, with drifting light pools and glass tiles; magnetic email button, copy-to-clipboard with an ember confetti burst and copied/error states, live Da Nang clock |
| Footer              | `footer.tsx`                 | Link labels scramble on hover (Hyper Text); nav links roll |
| Magnetic link       | `magnetic.tsx`               | Pointer pull via motion values only, no React state. Spring `150 / 15 / mass .1`, hover 1.02, press 0.96 |
| Ambient + specular  | `motion-provider.tsx`        | Fixed light pools and one delegated pointer listener for panel highlights (off on Magic Card tiles, whose spotlight is the light there) |
| Motion shell        | `motion-provider.tsx`, `site-motion.tsx` | `MotionConfig reducedMotion="user"`, scroll progress bar, Lenis, context cursor and preloader; site routes only, never `/studio` |

## Icons

Phosphor (`@phosphor-icons/react/ssr`) at the regular weight everywhere. No emoji anywhere in markup or copy.

## Motion system

Motion (`motion/react`) for everything animated, Lenis for smooth scroll, a few Magic UI components
(`components/ui/`, restyled to the tokens above, trimmed to what the site uses). No GSAP. Shared
primitives live in `components/motion.tsx` (entrances, springs) and `components/scroll-motion.tsx`
(scroll-linked values); pure timing and geometry helpers live in `lib/motion/` with unit tests.

Curves and springs used everywhere:

| Name     | Value | Used for |
| -------- | ----- | -------- |
| Expo-out | `cubic-bezier(0.16, 1, 0.3, 1)` | Every entrance, the theme circle, page wipe, text roll |
| `SPRING` | stiffness 100, damping 20 | Interactive elements (widgets) |
| `SNAPPY` | 380 / 32 | Toggles, carousel snap, copy button |
| `LIQUID` | 320 / 22, mass .9 | Glass moving between positions: navbar morph, active-link droplet |

### Shared base

| Piece | File | Behaviour and key values |
| --- | --- | --- |
| Smooth scroll | `site-motion.tsx` | Lenis on site routes, `lerp 0.1`. Anchor links scroll through Lenis and land `NAV_OFFSET` (88px) below the top; arriving from another route (`/privacy` -> `/#stack`) is re-placed once with the same offset |
| Scroll progress | `motion-provider.tsx` | 2px ember bar, `scaleX` from page scroll on a 120 / 20 spring |
| Preloader | `preloader.tsx`, `lib/motion/intro.ts` | "Hello", "Xin chào", "Bonjour", "Hola", "こんにちは" every 220ms over a full-screen `--strong` panel; half a beat into the last greeting the panel wipes up by `clip-path` in 600ms (`0.76, 0, 0.24, 1`): 1.59s in all. Home page, once per session (`sessionStorage`), never under reduced motion. An inline script paints a CSS cover before hydration and gives up at 2.5s; a 2.5s safety timer always releases the hero. The hero stagger and headline wait for it (`useIntroDone`) |
| Blur fade | `motion.tsx` (`Reveal`, `Stagger`, `StaggerItem`) | opacity 0 -> 1, y 12 -> 0, blur 8px -> 0, 600ms expo-out, once, 90ms stagger. The filter is dropped when done (a lingering filter would make the element a backdrop root and flatten glass inside it). The hero intro paragraph uses the `opaque` variant (blur and rise, no fade) because it is the mobile LCP element |
| Title mask | `motion.tsx` (`MaskText`) | Section titles: words rise from behind their baseline, y 110% -> 0, 900ms expo-out, 40ms stagger, once |
| Context cursor | `context-cursor.tsx` | Fine pointer only. Ember dot (spring 1000 / 50) and a trailing ring (300 / 30). The ring is laid out at 72px and scaled to .5 at rest; over a `data-cursor` target it springs to scale 1 and cross-fades from a `--strong` outline to an ember fill with the label. Transform and opacity only. Native cursor stays on text and inputs |
| Text roll | `roll-text.tsx` | Nav and footer links: two stacked copies, letters roll up 100% on hover or focus, 450ms expo-out, 12ms per letter. CSS only |
| Theme switch | `theme-toggle.tsx` | View Transitions API: the new theme expands as a circle from the click (or the button centre for keyboard), 500ms expo-out. Instant swap without the API or under reduced motion |
| Page transition | `app/page.tsx`, `legal-page.tsx`, `globals.css` | React `<ViewTransition>` between the portfolio and the legal pages: the new page wipes up by `clip-path` in 600ms expo-out while the old one lifts 32px and fades in 300ms |

### Per section

| Section | Effect | File | Key values |
| --- | --- | --- | --- |
| Navbar | Dynamic-island morph | `navbar.tsx` | Flush bar -> glass pill after 24px of scroll as one Motion layout animation (`LIQUID`); the mobile menu grows the same pill downward |
| Hero | Per-character headline | `hero-headline.tsx`, `ui/text-animate.tsx` | Characters blur in and rise 20px, 600ms expo-out, 18ms apart, after the intro |
| Hero | Rotating accent | `ui/word-rotate.tsx` | `headlineAccentAlternates` cycle every 2.6s; the box reserves the longest word so nothing after it moves (on narrow screens a one-line word centres in the reserved two-line box). Empty list = static accent |
| Hero | Stat tickers | `stat-ticker.tsx`, `ui/number-ticker.tsx` | Count up from 0 on a 100 / 60 spring, 0.4s after the stats panel shows; prefix/suffix text ("+ yrs") stays static; non-numbers render as written |
| Hero | Portrait | `hero.tsx`, `ui/border-beam.tsx` | `clip-path` reveal 1.1s on load; an ember Border Beam (120px, 8s) circles the frame |
| Hero | Primary button | `globals.css` (`.btn-primary`) | Liquid ember fill rises on hover (600ms); a shimmer crosses it every 3.5s; magnetic pull (`magnetic.tsx`, 150 / 15 / mass .1) |
| Hero | Scroll exit | `scroll-motion.tsx` (`HeroExit`) | Desktop only: text y -> -48 and fades by 480px; portrait y -> 96, scale .94, opacity .35 by 640px |
| Stack marquee | Scroll velocity rows | `stack-marquee.tsx`, `ui/scroll-based-velocity.tsx` | Drift at 3% of a row's width per second, up to 6x with scroll speed; scrolling up flips both directions |
| Work | Sticky card stack | `project-stack.tsx`, `lib/motion/stack.ts` | From `lg`: each card pins 88px + 24px per card; as the next slides over, the ones beneath scale down 0.04 per card above (min .8) and dim to brightness .85. A card taller than the viewport pins higher so its end stays readable. Below `lg` a plain list with blur fades |
| Work | Browser mockup + parallax | `project-media.tsx`, `ui/safari.tsx` | Safari frame showing the project host; the screenshot drifts up 7% of its layer as it scrolls out; "View" cursor |
| Capabilities | Magic Card bento | `capabilities.tsx`, `ui/magic-card.tsx` | Pointer spotlight (260px) on the border and surface of each glass tile, mouse and pen only; widgets tick every 2.4-2.6s while in view |
| Capabilities | Request-path beam | `architecture-beam.tsx`, `architecture-diagram.tsx`, `ui/animated-beam.tsx` | Next.js -> Nest.js API -> Kafka -> PostgreSQL / Redis, Stripe into the API; ember pulses travel each path every 2.6s, staggered 0-1.3s, only while in view. The diagram is a `next/dynamic` (`ssr: false`) chunk loaded once the tile is within 200px of the viewport, into a fixed-height box (no layout shift) |
| Experience | Word-by-word intro | `scroll-words.tsx` | Each word's opacity goes .2 -> 1 across its slice of the scroll from "start 85%" to "end 45%" |
| Experience | Client globe | `client-globe.tsx`, `ui/globe.tsx` | cobe globe, from `md` only, mounted within 200px of the viewport and unmounted when it leaves; markers for the client regions, Da Nang larger (installed cobe has no arcs) |
| Experience | Timeline rail | `scroll-motion.tsx` (`TimelineRail`, `RailDot`) | Ember fill draws to a line at 60% of the viewport; dots fill on a `SNAPPY` spring as it passes |
| Testimonials | Perspective carousel | `testimonial-carousel.tsx` (own chunk via `testimonial-carousel-lazy.tsx`, still server-rendered), `lib/motion/carousel.ts` | Drag with snap (a fling over 500px/s moves one more card), arrow buttons and arrow keys; cards rotate 25° per slot from centre (max 50°), scale -.08 and opacity -.3 per slot; `SNAPPY`; "Drag" cursor |
| Final CTA | Scroll-scaled headline | `scroll-motion.tsx` (`ScrollScaleText`, `SlabEnter`) | Headline scale .85 -> 1 and x -4% -> 0 as the section enters; slab scale .92 -> 1, radius 72 -> 40px |
| Final CTA | Interactive grid | `ui/interactive-grid-pattern.tsx` | 48px squares light under the pointer and fade over 1s, trail of 24 |
| Final CTA | Copy confetti | `copy-email.tsx`, `ui/confetti.tsx` | 40 ember particles from the Copy button on success; canvas-confetti loads on first copy; "Copy" cursor on that button only |
| Footer | Scramble | `footer.tsx`, `ui/hyper-text.tsx` | Link labels scramble and resolve over 600ms on hover |
| Loops | Ambient | `motion-provider.tsx`, `globals.css` | Light pools drift 28s / 34s (transform only); the availability dot breathes 2.4s |

### Rules

- **Animate transform, opacity, filter and clip-path only.** Nothing that triggers layout per frame
  (the cursor ring scales a fixed box; the card stack measures `offsetHeight`, which ignores transforms).
- **Reduced motion.** Read it with `usePrefersReducedMotion()` from `lib/motion/reduced.ts`, never
  Motion's `useReducedMotion`: Motion's hook reads the real media query during hydration, so values
  bound through `style` differ from the server HTML and React never patches them. Ours reports `false`
  while hydrating, then the real value. `MotionConfig reducedMotion="user"` covers variant animations
  but not `style`-bound values, so every scroll-linked, looping or style-bound component checks the
  hook and pins its values static. Under reduced motion: no Lenis smoothing, preloader, cursor, loops
  or page/theme transitions; entrances resolve instantly; the marquee becomes a wrapped list.
- **Never branch the element tree** on reduced motion or a media query. The server cannot know either,
  so a different tree would mismatch on hydration. Change values (variants, transitions, style
  values), or hide with CSS (`motion-reduce:hidden`, `lg:motion-safe:sticky`) instead.
- **Touch.** Fine-pointer effects (context cursor, magnetic pull, Magic Card spotlight, panel
  specular, interactive grid) check `(pointer: fine)` or the pointer type and stay off on touch. No
  affordance is hover-only; the carousel drags by touch and has buttons.
- **Heavy pieces load late.** The globe and the beam diagram are `next/dynamic` chunks mounted only near
  the viewport; the carousel is split into its own chunk but server-rendered, since its quotes are content.
- **Off-screen.** Loops and canvas/WebGL pause or unmount out of view (`useInView` or
  `IntersectionObserver`): widgets, beam, border beam, marquee rows, rotating accent, globe.
- **`data-cursor`.** Mark a hover target for the context cursor with `data-cursor="View" | "Drag" |
  "Copy"` (the only labels `lib/motion/cursor.ts` accepts). Media opens a project ("View"), the
  carousel track drags ("Drag"), the small copy button copies the email ("Copy"). A text field inside a
  target keeps the native caret.
- **Scope.** All of it runs on site routes only (`isSiteRoute`); `/studio` gets native scroll and none
  of the shell.
- **Budget.** Mobile Lighthouse performance stays within 5 points of the pre-rebuild baseline and CLS
  stays 0; measurements are in `docs/superpowers/plans/2026-11-19-motion-baseline.md`.
