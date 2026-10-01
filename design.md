# Zinc + Ember — Design System

> Cool zinc neutrals, one desaturated ember accent, Geist type. An engineer's portfolio that reads like a well-made tool, not a template.

**Themes:** light (reference) and dark, class-based (`.dark` on `<html>`), persisted under `aurora-theme`.

## Principles

1. **One accent.** Ember marks actions, the active state and small markers (eyebrow squares, period dots). Never decoration, never a gradient, never a glow.
2. **One neutral ramp.** Zinc only. No warm grays, no pure black (`#000`), no pure-white text on white.
3. **Asymmetry over centering.** Sections open left-heavy (title 7/12, context 5/12). Grids use uneven spans (7/5, bento with a tall lead tile). No three-equal-card rows.
4. **Mono for metadata.** Dates, counts, labels, tech lists and figures are Geist Mono. Prose and headings are Geist.
5. **Motion is physical and quiet.** Springs (`stiffness 100, damping 20`) on interactive elements; expo-out (`0.16, 1, 0.3, 1`) for reveals. Every loop pauses off-screen and stops under `prefers-reduced-motion`.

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

- Radii: panels `2rem`, wells `1.25rem`, contact slab `2.5rem`, buttons and chips fully round.
- Shadows are tinted to zinc and wide (`0 24px 48px -28px`), used only on panels that sit above the canvas.
- The navbar is "liquid glass": `--glass` fill, 16px backdrop blur, 1px border and a 1px inset top highlight. It only becomes glass after 24px of scroll.
- Film grain is one fixed, non-interactive `body::after` layer at 3.5% (5% dark).

## Layout

- Container: `.shell` — max 1320px, 16px gutter on mobile, 32px from `md`.
- Section rhythm: `.section` — `clamp(5rem, 10vw, 9rem)` block padding.
- Every multi-column layout collapses to one column below `md`.
- Hero uses `min-h-dvh`, never `h-screen`.

## Components

| Component           | File                         | Notes |
| ------------------- | ---------------------------- | ----- |
| Navbar              | `navbar.tsx`                 | Glass bar; active-section pill shared via `layoutId`; staggered mobile menu |
| Section header      | `section-header.tsx`         | Index + eyebrow + title left, context right |
| Hero                | `hero.tsx`, `hero-stage.tsx` | Text 7/12, WebGL slab stack 5/12; stage is kept outside the Motion tree |
| Stack marquee       | `stack-marquee.tsx`          | Two CSS rows in opposite directions; hover pauses |
| Work                | `work.tsx`                   | Zig-zag features (7/5), then an "Also shipped" divided list |
| Capabilities        | `capabilities.tsx`           | Bento: tall lead tile + two tiles, each with a live widget |
| Capability widgets  | `capability-widgets.tsx`     | Tenant switcher (`layout` reorder), typewriter terminal, Web Vitals budget bars |
| Experience          | `experience.tsx`             | Sticky intro column beside a railed timeline |
| Testimonials        | `testimonials.tsx`           | Large lead quote 7/12, two smaller quotes stacked 5/12 |
| Contact             | `final-cta.tsx`              | Inverted slab; magnetic email button, copy-to-clipboard with copied/error states, live Da Nang clock |
| Magnetic link       | `magnetic.tsx`               | Pointer pull via motion values only — no React state |

## Icons

Phosphor (`@phosphor-icons/react/ssr`) at the regular weight everywhere. No emoji anywhere in markup or copy.

## Motion budget

| Interaction         | Spec |
| ------------------- | ---- |
| Scroll reveal       | opacity 0 → 1, y 20 → 0, 700ms expo-out, once |
| Stagger             | 90ms between children |
| Interactive springs | `stiffness 100, damping 20`; snappy UI (pill, toggle) `380 / 32` |
| Button press        | `translateY(1px) scale(.98)` |
| Loops               | Marquee 48s / 56s linear; widgets tick every 2.2–2.6s and only while in view |
