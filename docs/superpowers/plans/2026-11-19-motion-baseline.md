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
| Trial: preloader cut to 3 greetings / 0.9s | 92 / 92 / 92 | 92 | 3333 | 0 | 8 | hero intro `<p>` | ~1830 |
| Trial: preloader removed | 92 / 92 / 92 | 92 | 3325 | 0 | 6 | hero intro `<p>` | ~965 |
| Trial: 3 greetings + hero intro `<p>` never faded | 92 / 92 / 92 | 92 | 3307 | 0 | 14 | hero intro `<p>` | ~110 |
| **Final:** 5 greetings / 1.6s, opaque hero intro, beam lazy-loaded near the viewport, carousel in its own chunk | 92 / 92 / 91 | **92** | **3294** | **0** | **10** | hero intro `<p>` | **~105** |
| **Final review fix wave:** cursor z-index, no-JS blur, word reveal, tailwind-merge removed from client JS | 92 / 92 / 92 | **92** | **3222** | **0** | n/a | n/a | n/a |

Gate:

- Performance >= 90 (baseline - 5): **PASS** (92).
- CLS <= 0.1 and no new CLS: **PASS** (0).
- LCP <= 2.5s: **FAIL (pre-existing: baseline 3008ms; cause: startup JS).** Lantern's simulated LCP follows
  the script requested at load (248 KB transfer now, 201 KB at baseline), not the motion gating: removing
  the preloader entirely left it at 3325ms. Escalated to the owner by the controller.

Notes:

- Neither preloader trial moved LCP, so the spec's preloader (five greetings, 1.59s) is kept.
- The globe is `hidden md:block` and mounts only near the viewport, so cobe never loads below 768px.
- The beam diagram loads through `next/dynamic` (`ssr: false`) once its tile is within 200px of the
  viewport, inside a fixed-height box, so it is not in the Lighthouse load at all. The carousel stays
  server-rendered (its quotes are content) but has its own chunk.
- Keeping the hero intro paragraph opaque during its entrance (blur and rise only) is what moved real
  LCP: Chrome ignores paints at opacity 0, so the old fade held LCP back until the stagger reached it.
  Observed LCP fell from ~1.0-1.8s to ~0.1s; the simulated figure does not model this.
