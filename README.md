# Tran Quoc Thoai — Portfolio

Aurora UI portfolio site. **Next.js 16 (App Router, TypeScript) · Tailwind CSS v4 · Sanity headless CMS.**

Content lives in the CMS, but the site ships with the full résumé already seeded locally — it renders
correctly with **zero configuration** and switches to CMS data the moment credentials exist.

```bash
npm install
npm run dev        # http://localhost:3000
```

## Structure

```
app/
  layout.tsx                 metadata, OG tags, theme init script
  page.tsx                   home page composition (ISR, revalidate 60s)
  globals.css                Aurora design system: tokens, mesh gradients, animations
  (legal)/privacy|terms      legal pages
  studio/[[...tool]]         embedded Sanity Studio  → /studio
  api/revalidate             Sanity webhook → instant refresh
  sitemap.ts robots.ts       generated from CMS settings
components/                  one file per section, all server components except
                             navbar / theme-toggle / reveal (client)
lib/
  types.ts                   content model shared by CMS + fallback
  fallback-content.ts        résumé seed data (source of truth until CMS is filled)
  content.ts                 fetch layer: CMS first, seed as fallback, field-by-field merge
  accent.ts                  accent name → CSS variable mapping
sanity/
  schemas/                   siteSettings, project, capability, experience,
                             testimonial
  queries.ts client.ts image.ts env.ts
public/Tran-Quoc-Thoai-*.pdf résumé downloads (site links the Senior Frontend one)
```

## Connecting the CMS

1. Create a project at [sanity.io/manage](https://www.sanity.io/manage) (free tier is enough).
2. `cp .env.local.example .env.local` and fill in:

   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxxxxx
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_REVALIDATE_SECRET=<any long random string>
   ```

3. Add `http://localhost:3000` (and your production domain) to **API → CORS origins**, with credentials
   allowed.
4. Open `/studio`, sign in, and start creating documents.

Until step 4 produces documents, every section keeps rendering the résumé seed data. Content merges
**per field** — a half-filled `siteSettings` document never blanks the page.

### Instant updates

Point a Sanity webhook at `https://<domain>/api/revalidate` with the same secret. Each publish
revalidates the matching cache tag; otherwise ISR picks changes up within 60 seconds.

## Adding media

Every image is optional and has a designed placeholder, so the layout is already final:

| Where | CMS field | Placeholder until uploaded |
| --- | --- | --- |
| Hero visual | `siteSettings.avatar` | animated conic-gradient orb |
| Project covers | `project.cover` | screenshot in `public/projects/` via `project.coverUrl`, else an aurora gradient panel |
| Testimonial avatars | `testimonial.avatar` | gradient initials |
| Social preview | `siteSettings.ogImage` | omitted from OG tags |

Uploads go through Sanity's CDN and render via `next/image` (`cdn.sanity.io` is already allowlisted in
`next.config.ts`). No code changes needed.

## Design system

Defined once in `app/globals.css`:

- `--grad-a … --grad-e` — electric blue, magenta, cyan, amber, violet (complementary pairs: blue↔amber,
  violet↔amber)
- `--ink-a … --ink-e` — theme-aware darkened variants, used for icons and small text so cyan and amber
  stay readable on light backgrounds
- `--animation-duration: 11s` — every gradient loop (mesh field, gradient text, buttons, orbit rings)
- `--radius: 0.75rem`, `--color-saturation: 1.2`, blend mode `screen` in dark / `multiply` in light

Light and dark are both fully supported; the choice persists in `localStorage` and is applied by an inline
script before first paint. `prefers-reduced-motion` disables every loop.

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm start          # serve the build
npm run typecheck  # tsc --noEmit
```

## Dependencies & security

Next.js is pinned to a release outside every current advisory range — Vercel's deployment scanner blocks
older 15.x builds (critical RCE in the React flight protocol, middleware authorization bypass). Keep it
current; `npm audit` should always report zero findings for `next`.

The remaining `npm audit` entries all come from the Sanity **Studio toolchain** (`@sanity/cli`,
`@sanity/workbench-cli`, module-federation, `js-yaml`, `undici`). That code is build/CLI tooling and is not
part of the deployed request path, and `npm audit fix --force` would *downgrade* Sanity rather than fix it.
If they need to reach zero, move the Studio to its own repo (`npm create sanity@latest`), delete
`app/studio` plus `sanity.config.ts`, and drop `sanity`, `@sanity/vision` and `styled-components` from
dependencies — the site keeps reading content through `next-sanity` alone.

## Notes

- `index.html` is the original single-file static version, kept for reference. It is not served.
- Testimonial quotes are illustrative summaries, not attributed to named people. Replace them in the CMS
  with real quotes before publishing.

## Résumé

Two print-first sources (A4, selectable text, ATS-parseable), each rendering to a PDF in `public/`:

- `resume/resume-senior-frontend.html` → `Tran-Quoc-Thoai-Senior-Frontend-Engineer.pdf` (the one the site
  links; frontend-focused, keeps the fullstack background)
- `resume/resume.html` → `Tran-Quoc-Thoai-Fullstack-Engineer.pdf` (general fullstack version)

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer \
  --print-to-pdf="$PWD/public/Tran-Quoc-Thoai-Senior-Frontend-Engineer.pdf" \
  "file://$PWD/resume/resume-senior-frontend.html"
```

Keep `lib/fallback-content.ts` (role, intro, SEO, project and experience copy) in step with the résumé.

Edit the HTML, re-run the command, and the download updates. The original
`ThoaiTran.docx.pdf` is kept at the repo root as the pre-rewrite reference.
