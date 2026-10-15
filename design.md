# Zinc + Ember — Design System

> Cool zinc neutrals, one desaturated ember accent, Geist type, and a liquid-glass material over slow ambient light. An engineer's portfolio that reads like a well-made tool, not a template.

**Themes:** light (reference) and dark, class-based (`.dark` on `<html>`), persisted under `aurora-theme`.

## Principles

1. **One accent.** Ember marks actions, the active state and small markers (eyebrow squares, period dots). Never a gradient on type, never a glow on an element. Its only ambient use is the background light pools (≤ 16% alpha, see Liquid glass).
2. **One neutral ramp.** Zinc only. No warm grays, no pure black (`#000`), no pure-white text on white.
3. **Asymmetry over centering.** Sections open left-heavy (title 7/12, context 5/12). Grids use uneven spans (7/5, bento with a tall lead tile). No three-equal-card rows.
4. **Mono for metadata.** Dates, counts, labels, tech lists and figures are Geist Mono. Prose and headings are Geist.
5. **Glass is a material, not a filter.** Every glass surface shares the same layers (fill, blur, edge, ring) so the page reads as one substance. Glass sits over the ambient light, never over photos.
6. **Motion is physical and quiet.** Springs (`stiffness 100, damping 20`) on interactive elements; expo-out (`0.16, 1, 0.3, 1`) for reveals. Every loop pauses off-screen and stops under `prefers-reduced-motion`.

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
| Navbar              | `navbar.tsx`                 | Flush at the top; after 24px it gathers into a narrower floating glass pill. Active link is a glass droplet (`layoutId`, `LIQUID` spring); staggered glass mobile menu |
| Section header      | `section-header.tsx`         | Index + eyebrow + title left, context right |
| Hero                | `hero.tsx`, `hero-stage.tsx` | Text 7/12, WebGL slab stack 5/12; stage is kept outside the Motion tree |
| Stack marquee       | `stack-marquee.tsx`          | Two CSS rows in opposite directions; hover pauses |
| Work                | `work.tsx`, `project-media.tsx` | Zig-zag features (7/5) in glass frames with a slow image zoom, then an "Also shipped" divided list |
| Capabilities        | `capabilities.tsx`           | Bento: tall lead tile + two tiles, each with a live widget |
| Capability widgets  | `capability-widgets.tsx`     | Tenant switcher (`layout` reorder), typewriter terminal, Web Vitals budget bars |
| Experience          | `experience.tsx`             | Sticky intro column beside a railed timeline; the rail fills with ember on scroll |
| Testimonials        | `testimonials.tsx`           | Large lead quote 7/12, two smaller quotes stacked 5/12 |
| Contact             | `final-cta.tsx`              | Inverted slab with drifting light pools and glass tiles; magnetic email button, copy-to-clipboard with copied/error states, live Da Nang clock |
| Magnetic link       | `magnetic.tsx`               | Pointer pull via motion values only, no React state. Spring `150 / 15 / mass .1`, hover 1.02, press 0.96 |
| Ambient + specular  | `motion-provider.tsx`        | Fixed light pools and one delegated pointer listener for panel highlights |

## Icons

Phosphor (`@phosphor-icons/react/ssr`) at the regular weight everywhere. No emoji anywhere in markup or copy.

## Motion budget

| Interaction         | Spec |
| ------------------- | ---- |
| Scroll reveal       | opacity 0 → 1, y 20 → 0, 700ms expo-out, once |
| Title mask          | words rise from behind their baseline, y 110% → 0, 900ms expo-out, 40ms stagger, once (`MaskText`) |
| Frame reveal        | clip-path inset 6%/18% → 0 from the edge facing the copy, 1.1s expo-out, once (`FrameReveal`) |
| Hero exit           | scroll-linked, desktop only: text y 0 → -48 and fades by 480px; stage y 0 → 96, scale → .94, opacity → .35 by 640px |
| Media parallax      | scroll-linked: cover holds top-aligned until past mid-viewport, then drifts up 7% of its layer (layer overhangs 8% below) |
| Timeline rail       | scroll-linked: ember fill draws to a line at 60% of the viewport; dots fill on a `380 / 32` spring as it passes |
| Contact slab        | scroll-linked: scale .92 → 1, radius 72 → 40px as it enters |
| Stagger             | 90ms between children |
| Interactive springs | `stiffness 100, damping 20`; snappy UI (toggle) `380 / 32`; liquid glass moving between spots `320 / 22 / mass .9` |
| Button press        | CSS `translateY(1px) scale(.98)`; magnetic buttons spring to `scale(.96)` |
| Liquid fill         | `.btn-primary` hover: ember rises from below as a dome and levels flat, 600ms expo-out |
| Specular            | panel highlight follows the mouse (rAF, CSS vars), fades in 500ms; off for touch and reduced motion |
| Loops               | Marquee 48s / 56s linear; ambient drift 28s / 34s; widgets tick every 2.2-2.6s and only while in view |

Scroll-linked values live in `scroll-motion.tsx`. They are bound through `style`, which `MotionConfig reducedMotion` does not reach, so each component checks `useReducedMotion()` itself and renders static. Animate transform, opacity and clip-path only.
