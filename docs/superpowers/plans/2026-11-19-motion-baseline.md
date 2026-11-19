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
