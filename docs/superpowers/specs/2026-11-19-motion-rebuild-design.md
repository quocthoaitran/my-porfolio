# Motion rebuild: design

Date: 2026-11-19
Status: approved by owner ("implement it", 2026-11-19)

## Intent

The portfolio's motion is itself the pitch. A recruiter or client who scrolls the site should come away
thinking "this person can build any web app, with modern animation". Today the site follows a
"physical and quiet" motion rule (design.md, Motion budget). The owner has declared that rule
deprecated: the rebuild may change any component.

References the owner pointed at:

- **skiper-ui.com**: editorial, scroll-driven motion (card stacks on scroll, preloaders, rolling text,
  clip-path image reveals, dynamic-island nav, draggable perspective carousels, cursor effects). Mostly
  paywalled, so nothing is copied; patterns are rebuilt in-house.
- **magicui.design**: SaaS/product motion (Animated Beam, Number Ticker, Terminal, Globe, Bento Grid,
  Magic Card, Border Beam, Blur Fade, Text Animate, Word Rotate, Hyper Text, Scroll Based Velocity,
  Animated Theme Toggler, Confetti). MIT licensed (verified in the repo's LICENSE.md), installed via the
  shadcn CLI.

## Goals

- Every section has one signature effect, and the whole site shares one base motion language, so it
  shows range but still reads as one product.
- Show fullstack depth, not only frontend polish: the Animated Beam architecture diagram and the globe of
  client regions are the two pieces that say "I build real systems for real clients".
- Stay fast: performance is part of the pitch. Lighthouse performance on mobile must not drop more than
  5 points from today's baseline, and LCP/CLS stay in Google's "good" range.

## Non-goals

- No change to content, copy, CMS data shape (except the one optional field below) or page structure
  beyond what an effect needs.
- No new pages. The legal pages get the page transition only.
- The Sanity Studio route (`/studio`) gets none of this.

## Anti-goals (failure even if it works)

- Feels like a component demo reel: effects that fight each other or have no relation to the content.
- Janky scroll, layout shift, or a preloader that makes the site feel slow.
- Broken on phones, or broken for people with reduced motion enabled.
- Visually off-brand: Magic UI components left in their default look instead of the site's tokens
  (zinc neutrals, ember accent, glass panels, Geist / Geist Mono).

## Constraints

- Stack: Next.js 16 (App Router; read `node_modules/next/dist/docs/` before writing code, per AGENTS.md),
  React 19, Motion 13 (`motion/react`), Tailwind v4, TypeScript. styled-components is present for Sanity
  only.
- Animate transform, opacity, filter and clip-path only. Nothing that triggers layout per frame.
- Every scroll-linked or looping effect has a static rendering under `prefers-reduced-motion`. Note:
  values bound through `style` are not reached by `MotionConfig reducedMotion`, so those components
  check `useReducedMotion()` themselves (existing pattern in `scroll-motion.tsx`).
- Loops and canvas/WebGL effects pause when off-screen.
- Fine-pointer-only effects (custom cursor, magnetic, spotlight) are disabled on touch.
- Heavy pieces (globe, beam diagram, carousel) are code-split and loaded when near the viewport.
- The repo is public; code quality is visible to recruiters.

## Approaches considered

1. **A different showpiece in every section.** Maximum range; risks the demo-reel feel and heavy mobile
   cost.
2. **One cinematic language.** Smooth scroll, pinned/scrubbed sections, horizontal pinned Work. Most
   cohesive, shows less range.
3. **Hybrid: shared base language + one signature effect per section.** Shows range, reads as one
   product. **Chosen** by the owner.

Sourcing for the Magic UI pieces:

- **A. Install via shadcn CLI, then restyle to the site's tokens.** Fast, proven code. **Chosen** by the
  owner.
- B. Hand-build all of them on `components/motion.tsx`. Slower; every line is your own.

Skiper-style pieces are built in-house either way.

Library: stay on Motion, add Lenis for smooth scroll. No GSAP (Motion covers pinning and scrub; a second
animation library adds weight for no gain). This is the assistant's call, not something the owner chose.

## The design

### Shared base (whole site)

| Piece | Behaviour | Source |
| --- | --- | --- |
| Smooth scroll | Lenis on the site layout (not `/studio`). In-page anchor links (`#work` etc.) scroll through Lenis with the navbar offset. Off under reduced motion (native scroll). | Lenis |
| Scroll progress | Keep the existing ember top bar in `motion-provider.tsx`; drive it from Lenis' scroll so it stays in sync. | existing |
| Default reveal | Blur Fade (blur + opacity + small y) replaces the current `fadeUp` in `Reveal` / `Stagger`, so every existing usage upgrades at once. | Magic UI, or rewrite `Reveal` to match |
| Intro preloader | Greetings cycle ("Hello", "Xin chào", "Bonjour", "Hola" …) over a full-screen panel, then the panel wipes up to reveal the hero, whose stagger starts as the wipe ends. Total ≤ 1.6s. Once per browser session (sessionStorage). Skipped under reduced motion. Not skipped for Lighthouse or other bots (that would game the metric). The SSR hero renders at full opacity underneath the panel, so LCP is the hero, not the greeting; the hero stagger replays when the wipe ends. If the Lighthouse budget fails, first cut it to 3 greetings / ≤ 0.9s, then drop it. *(Assistant's call after review.)* | Skiper-style, in-house |
| Context cursor | Desktop / fine pointer only. Small dot + trailing ring on springs. Grows and shows a label on hover targets marked with a data attribute: "View" on project media, "Drag" on the carousel, "Copy" on the email. Native cursor stays on inputs and text fields. | Magic UI Smooth Cursor as base, extended |
| Text-roll links | Nav and footer links: the label rolls up and a copy rolls in from below on hover. | Skiper-style, in-house |
| Theme switch | The toggle switches themes with a circle expanding from the button (View Transitions API); instant swap where unsupported. | Magic UI Animated Theme Toggler, adapted to the existing `theme-toggle.tsx` and its init script |
| Page transition | Navigating to and from the legal pages: a stair/panel wipe. | Skiper-style, in-house |

### Per section

- **Navbar** (`navbar.tsx`): a dynamic-island pill. Keeps today's states: flush full-width bar at the
  top, gathers into the floating glass pill after 24px of scroll. The change is how it moves: the morph
  between the two is a Motion layout animation (width, radius, padding spring together like an island)
  instead of the CSS max-width transition, and opening the mobile menu grows the same pill downward with
  a layout animation. Section links stay visible at `lg` and up in both states, never hover-only.
  Text-roll links inside. *(Assistant's call after review.)*
- **Hero** (`hero.tsx`):
  - Headline animates in by character with blur-in-up (Magic UI Text Animate).
  - The accent word cycles through alternates (Magic UI Word Rotate). Alternates come from a new
    optional `headlineAccentAlternates: string[]` on site settings (Sanity schema + `lib/types.ts` +
    `lib/fallback-content.ts`). Empty or missing means no rotation, the accent stays static.
  - Stats count up when they enter view (Magic UI Number Ticker). Non-numeric parts of a stat value
    (e.g. "6+", "1M+") stay as static prefix/suffix around the ticking number.
  - Portrait frame: clip-path reveal on load, plus a Border Beam travelling around the frame.
  - Primary button: shimmer on hover (Magic UI Shimmer Button or Interactive Hover Button, restyled to
    `.btn-primary`), keeping the existing magnetic pull.
  - The existing scroll-linked hero exit stays.
- **Stack marquee** (`stack-marquee.tsx`): rebuilt on Magic UI Scroll Based Velocity. Base drift, speeds
  up with scroll velocity and flips direction with scroll direction.
- **Work** (`work.tsx`, `project-media.tsx`):
  - Featured projects become a sticky card stack: each project card pins, and the next scrolls up over
    it while the one beneath scales down slightly and dims. Desktop only; on mobile the cards stay as a
    normal list with Blur Fade reveals.
  - Project media sits inside a Magic UI Safari browser mockup, showing the project URL in the bar.
  - "View" cursor over the media.
  - "Also shipped" list keeps Blur Fade reveals.
- **Capabilities** (`capabilities.tsx`, `capability-widgets.tsx`):
  - Layout becomes a Bento Grid. Each tile is a Magic Card (pointer-following spotlight on the border
    and surface, restyled to ember on glass).
  - Keep the three existing widgets (tenant switcher, migration terminal, vitals budget).
  - Add one new full-width tile under the three capabilities: an Animated Beam architecture diagram.
    Nodes: Next.js client → Nest.js API → Kafka → PostgreSQL and Redis, with Stripe as an external node.
    Beams pulse along the paths in a loop while in view. The only text is a mono caption ("Typical
    request path") and the node labels, so the "Three things" title still reads right and no new copy
    is needed. *(Assistant's call after review.)*
- **Experience** (`experience.tsx`):
  - The intro paragraph lights up word by word as it scrolls through the viewport (Magic UI Text Reveal).
  - The timeline rail stays.
  - Add a globe (Magic UI Globe, `cobe`) in the sticky left column under the "current role" panel, with
    arcs from Da Nang to the UK, France, Malaysia, Australia and Hong Kong (the regions on the résumé).
    Lazy-loaded; paused off-screen; on mobile it renders smaller or is replaced by a static image if it
    costs too much (builder measures).
- **Testimonials** (`testimonials.tsx`): a draggable perspective carousel. Cards rotate in 3D as they
  move away from centre; drag with momentum and snap; arrow-key and button navigation for keyboard
  users; "Drag" cursor.
- **Final CTA** (`final-cta.tsx`): oversized headline that scales and tracks with scroll as the section
  enters, over a Magic UI Interactive Grid Pattern background. Copying the email (`copy-email.tsx`)
  fires a small ember confetti burst (Magic UI Confetti) next to the "Copied" state. The "Copy" cursor
  label goes on that small Copy button only; the big email button stays a `mailto:` link.
  *(Assistant's call after review.)*
- **Footer** (`footer.tsx`): link labels scramble on hover (Magic UI Hyper Text); text-roll on nav
  links.

### Removed or replaced

- `fadeUp` / `EASE_OUT` reveal (replaced by Blur Fade).
- The current CSS marquee (replaced by Scroll Based Velocity).
- The design.md Motion budget table and the "physical and quiet" principle: rewritten to describe the
  new system (deliverable of this work).

The existing hero WebGL stage, magnetic links, liquid fill on `.btn-primary`, glass specular and ambient
light pools stay unless they clash visually with a new piece; the builder may retire them if so.

### Install footprint (approach A)

`components.json` (shadcn config for Tailwind v4, components into `components/ui/`), `lib/utils.ts`
with `cn`, and dependencies `clsx`, `tailwind-merge`, `lenis`, `cobe`, `canvas-confetti`, plus whatever
the chosen Magic UI components pull in. Every installed component is restyled to the site's tokens; no
Magic UI default colours ship.

## Done means

- Every item above is in, on desktop and mobile, in light and dark themes.
- Reduced-motion: the site is fully usable and static (no smooth scroll, no preloader, no loops).
- Lighthouse mobile performance within 5 points of the pre-change baseline (measure the baseline first);
  no new CLS; no console errors; `next build` passes.
- design.md updated to the new motion system.
- `/studio` unaffected.

## Left to the builder

- Exact timings, springs and easings, as long as they feel consistent across the site.
- Component file layout, and whether a Magic UI piece is used as installed or rewritten to match.
- Which Shimmer / Interactive Hover button variant fits best.
- Mobile degradation details for each effect, within the constraints above.
- Whether to retire the hero WebGL stage, specular or ambient pools if they clash.
- Globe arcs: Magic UI's Globe (cobe) draws markers; draw arcs only if the installed cobe supports them,
  otherwise markers with Da Nang highlighted.
- Page transition mechanism: React `<ViewTransition>` (works in the App Router with no config, see
  `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`), with legal-page links moved to
  `next/link`.
