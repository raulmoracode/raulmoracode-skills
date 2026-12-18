# Core Web Vitals playbook

Diagnostic lookup for `web-performance`. Read this when a field vital is failing or a
page-load optimization needs a starting point. Measure the real production page; a
local build or a throttled lab score is a diagnostic, not the verdict.

## Metrics and what they answer

| Metric | Question | Good (p75 field) | Primary subparts |
| --- | --- | --- | --- |
| LCP | When does the main content appear? | ≤ 2.5 s | TTFB, resource load delay, resource load time, render delay |
| INP | How quickly does the page respond to input? | ≤ 200 ms | Input delay, processing time, presentation delay |
| CLS | Does content jump while loading? | ≤ 0.1 | Unexpected layout shifts without recent input |
| TTFB | How fast does the first byte arrive? | ≤ 0.8 s (common guide) | DNS, connection, server processing, redirects |

Use the 75th percentile of a real-user population (CrUX/RUM when present) and break it
down by device class and entry page. Lab tools help attribute a cause; they do not
replace field data.

## LCP diagnosis sequence

1. **Identify the LCP element** for the failing page and population (hero image, heading,
   video poster, large text block). The element can differ between mobile and desktop.
2. **Measure the four parts** in the browser Performance panel or trace:
   - **TTFB**: server or CDN time. Check redirects, cold starts, database work on the
     document route.
   - **Load delay**: gap between LCP element discovery and request start. Common causes:
     image discovered by JavaScript, font blocking text, lazy-loading the hero, CSS
     background image.
   - **Load time**: resource size, compression, image format/dimensions, CDN distance.
   - **Render delay**: main-thread long tasks, render-blocking CSS/JS, font swap time.
3. **Fix the largest part first.**
   - TTFB: cache HTML/CDN at edge, reduce redirects, stream or defer non-critical HTML.
   - Load delay: request the hero early, preload with `fetchpriority="high"`, avoid
     lazy-loading above-the-fold media, use responsive `srcset`/`sizes`.
   - Load time: compress images (AVIF/WebP), correct dimensions, CDN, Brotli.
   - Render delay: defer non-critical JS/CSS, break long tasks, preload fonts with
     `font-display` strategy and fallback metrics.
4. **Re-measure the same page and population**; confirm the LCP element did not change
   to a different, unintended element.

## INP diagnosis sequence

INP is high when the user waits across interaction delay, handler work and rendering.

1. **Find the slow interaction** in the field data or Performance panel interaction
   track. Note whether delay, handler time or presentation dominates.
2. **Input delay**: main thread busy with hydration, long tasks, analytics scripts or
   pending timers. Yield to the browser, defer non-urgent work, break long tasks.
3. **Processing time**: heavy event handlers, synchronous state updates, large
   re-renders, layout reads/writes in a loop. Split work, memoize where measured, move
   non-UI computation to a worker.
4. **Presentation delay**: large DOM updates, style recalculation, layout thrash.
   Batch DOM reads/writes, reduce tree size, use `content-visibility` where safe.
5. Re-run the interaction trace after each change; keep a guard on p75 INP or a
   field/lab threshold.

## CLS diagnosis sequence

1. Identify shifting elements from the Performance panel Layout Shift entries and field
   attribution.
2. Reserve layout space for images/video (`width`/`height`, `aspect-ratio`), ads/embeds
   and late banners.
3. Fix font swap shifts with size-adjust/ascent-override fallback metrics or a
   strategy matched to the font.
4. Avoid injecting content above existing content; animate with `transform`/`opacity`
   rather than properties that trigger layout.
5. Ignore shifts within 500ms of user input as CLS does; still fix visible jank.

## Waterfall and bundle checks

- Read the production waterfall: list render-blocking resources, serial chains, redirects,
  third-party scripts started early and large uncompressed assets.
- Compare compressed transfer size and decoded size; watch for source maps or dev code
  shipped to production.
- Inspect per-route chunks and shared chunks; make sure lazy chunks are not fetched on
  first paint.
- Check cache headers: hashed static assets should be immutable; HTML short-lived or
  revalidating. State how a new deploy reaches users holding old chunks.

## Budgets and recording

Set budgets per route and population, for example entry-route compressed JS size,
total transfer weight, request count, and p75 LCP/INP/CLS. Wire budgets into CI or
monitoring where possible; record the actual before and after numbers with the
measurement conditions (build, cache state, network profile, device).

```text
Route/population: <path> — <mobile/desktop profile>
Field p75 before: LCP <x>s, INP <y>ms, CLS <z> (source: <RUM/CrUX>)
Largest subpart: <TTFB/load delay/load time/render delay>
Change: <what was done>
Field/lab after (same conditions): <numbers>
Remaining gap: <not covered or unverified>
```

## Failure modes

- Chasing a Lighthouse score while field data points at another metric or page.
- Preloading everything, which dilutes priority for the real LCP resource.
- Lazy-loading the hero or a font needed for LCP.
- Reducing a monitored bundle by moving code into a chunk loaded on first paint.
- Caching HTML for a year and chasing invalidation bugs.
- Measuring on localhost or a fast office laptop and generalizing to mobile users.
- Claiming INP fixed from a lab trace without reproducing the field interaction pattern.
