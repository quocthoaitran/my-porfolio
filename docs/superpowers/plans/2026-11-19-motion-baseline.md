# Motion rebuild: Lighthouse baseline

Captured before any change on branch `feat/motion-rebuild`.

- Build: `npm run build -- --webpack` (Turbopack native bindings are unavailable on this machine, so plain `next build` fails; webpack is used for the build only)
- Server: `npx next start -p 3100`
- Command: `npx -y lighthouse@12 http://localhost:3100 --form-factor=mobile --only-categories=performance --chrome-flags="--headless"`, 3 runs

| Run | Perf | LCP (ms) | CLS | TBT (ms) |
| --- | --- | --- | --- | --- |
| 1 (cold) | 67 | 3031 | 0.0000 | 1866 |
| 2 | 95 | 3008 | 0.0000 | 12 |
| 3 | 95 | 3003 | 0.0000 | 9 |

## Median

- Performance: **95**
- LCP: **3008 ms**
- CLS: **0**
- TBT: **12 ms**

Run 1 is a cold-start outlier (TBT 1866 ms). Done-gate floor: performance >= 90 (baseline - 5), CLS stays 0.

## Final measurements (Task 14)

Same command and server (`npx next start -p 3100`). This machine now builds with plain `npm run build`
(Turbopack). "Observed LCP" is Lighthouse's unthrottled trace; the scored LCP is its simulated
(Lantern, 4x CPU / slow 4G) estimate, which counts every script requested before the LCP paint.

| Step | Runs (perf) | Median perf | Median LCP (ms) | CLS | Median TBT (ms) | LCP element | Observed LCP (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Baseline (before the rebuild) | 67 / 95 / 95 | 95 | 3008 | 0 | 12 | hero intro `<p>` | ~1040 |
| Rebuild as built (5 greetings, 1.6s preloader) | 87 / 91 / 91 | 91 | 3363 | 0 | 10 | rotating hero accent | 208-2845 |
| Fallback 1: preloader cut to 3 greetings / 0.9s | 92 / 92 / 92 | 92 | 3333 | 0 | 8 | hero intro `<p>` | ~1830 |
| Experiment: preloader removed (not shipped) | 92 / 92 / 92 | 92 | 3325 | 0 | 6 | hero intro `<p>` | ~965 |
| **Final:** fallback 1 + hero intro `<p>` never faded | 92 / 92 / 92 | **92** | **3307** | **0** | **14** | hero intro `<p>` | **~110** |

Gate: performance 92 >= 90 (baseline - 5) passes; CLS 0 passes. Simulated LCP 3.3s is over the 2.5s
"good" line, as the baseline (3.0s) already was.

- Fallback 2 (skip the globe on mobile) was already in place: the globe is `hidden md:block` and only
  mounts in view, so cobe never loads below 768px.
- Removing the preloader (fallback 4) was measured and changed nothing (3325 vs 3333 ms), so it was not
  applied. Fallback 3 (lazy carousel and beam) was not applied: the simulated LCP tracks the total
  script requested at load (Lantern counts every early script; 246 KB transfer now vs 201 KB at
  baseline), and those two pieces are a small part of one ~92 KB section chunk, while the testimonial
  quotes need server rendering.
- The change that moved LCP was keeping the hero intro paragraph opaque during its entrance (blur and
  rise only): Chrome ignores paints at opacity 0, so the old fade held LCP back until the stagger
  reached it. Observed LCP fell from ~1.0-1.8 s to ~0.11 s; the simulated figure does not model this.
