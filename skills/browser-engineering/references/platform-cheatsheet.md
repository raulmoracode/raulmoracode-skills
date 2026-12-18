# Browser platform cheatsheet

Quick reference for browser runtime mechanics under `browser-engineering`. Use it to
form a falsifiable hypothesis and pick the smallest experiment. Behaviors are specified
by the web platform; verify specifics for target browsers with `modern-web-guidance`
or current docs where version support matters.

## Event loop and scheduling

| Mechanism | Order / behavior | Diagnostic use |
| --- | --- | --- |
| Task queues (macrotasks) | One task runs to completion; rendering can occur between tasks | Long task delays input/rendering |
| Microtasks (Promises, `queueMicrotask`, MutationObserver) | Drain completely after current task/before rendering; can starve rendering if recursive | Infinite microtask chains block paint |
| `setTimeout(fn, 0)` | Queued as a new task, clamped in some contexts (nested/background tabs) | Not a precise timer; use for yielding |
| `requestAnimationFrame` | Called before style/layout/paint for next frame | Batch visual updates; stop with `cancelAnimationFrame` |
| `requestIdleCallback` | Runs in idle periods; not guaranteed in all browsers/situations | Non-critical background work only |
| `MessageChannel` | Task-based yielding between heavy work | Scheduler-style yielding |

## Rendering pipeline

1. JavaScript (style/DOM mutation)
2. Style recalculation
3. Layout (reflow)
4. Paint
5. Composite (GPU layers)

- **Layout thrash:** alternating reads (`offsetHeight`, `getBoundingClientRect`) and
  writes (`style`, class changes) forces synchronous layout. Batch reads, then writes.
- **Paint/composite costs:** `transform` and `opacity` can animate on compositor;
  animating `top/left/width/height/box-shadow/filter` often triggers layout/paint.
- **Containing block / stacking:** `transform`, `filter`, `will-change`, `contain`
  affect compositing and containing blocks; test actual behavior, don't assume.
- **Large DOM / style cost:** inspect layer counts and recalculation time; `content-visibility`
  can skip offscreen work where supported.

## Observers and lifecycle

- `IntersectionObserver`: visibility relative to viewport/root; callbacks batch; good
  for lazy load/in-view analytics. Not exact scroll events.
- `ResizeObserver`: element size changes; fires after layout; avoid loops (`observe` →
  change size → callback). Observe and write in `rAF` if needed.
- `MutationObserver`: microtask delivery; batching changes; take records (`takeRecords`)
  when disconnecting/controlling timing.
- **Page lifecycle:** `visibilitychange`, `freeze`/`resume`, `pageshow`/`pagehide`,
  `beforeunload` limitations; back/forward cache (bfcache) may preserve JS state and
  skip `load`; clean up timers/listeners and handle `pageshow.persisted`.
- **Unload:** `unload`/`beforeunload` unreliable on mobile/modern browsers; prefer
  `pagehide`/`visibilitychange` and beacon/sendBeacon or fetch keepalive for telemetry.

## Storage and state

| API | Scope/persistence | Notes |
| --- | --- | --- |
| Cookies | Origin/path, sent on every matching request | `HttpOnly` blocks JS reading; `SameSite` affects cross-site sends; size ~4KB |
| `localStorage` | Origin, no expiry, sync API | Strings only; blocks main thread; quota varies (~5MB) |
| `sessionStorage` | Tab/session | Survives reload, not new tab |
| IndexedDB | Origin, async, larger quota | Transactions; quota eviction possible under pressure |
| Cache Storage (SW) | Origin, async | Pair with service worker; versioned cache names |
| `document.cookie` | Non-HttpOnly cookies | Avoid for auth tokens; XSS can read it |

Quota and eviction are browser- and user-setting-dependent; `navigator.storage.estimate()`
gives estimates, not guarantees.

## Workers and concurrency

- **Web Workers:** separate thread, no DOM access, communicate via `postMessage`
  (structured clone). Transferables move ownership; detached buffers become unusable in
  sender. Use `SharedArrayBuffer` requires cross-origin isolation (COOP/COEP) and
  `Atomics`.
- **Service Workers:** network proxy scope; lifecycle `install` → `activate` → `fetch`;
  update/claim behavior; do not assume activate on first load; test offline/cache
  versioning.
- **Cross-window:** `BroadcastChannel`, `localStorage` events; no shared memory between
  origins.

## Network, security, permissions

- CORS preflight for non-simple requests; credentials mode controls cookies; opaque
  responses for `no-cors`.
- SameSite cookies: `Lax` default in modern browsers, `Strict`, `None` requires
  `Secure`; cross-site subrequests may not send cookies.
- `fetch` rejects only on network failure; HTTP errors still resolve — check `res.ok`.
- Permissions (camera, geolocation, notifications, clipboard) often require secure
  context (HTTPS/localhost) and a user gesture; denied state persists in some cases.
- Storage partitioning/third-party cookie restrictions vary by browser/version; do not
  design cross-site tracking assumptions.

## Minimal experiments

Use a scratch page or existing app route to test one variable: record browser/version,
input timeline, console/performance timeline trace and observed result. For version or
feature support, check current platform guidance/source rather than relying on this
cheatsheet; hand design/implementation to `frontend-engineering` and accessibility to
`accessibility-engineering`.
