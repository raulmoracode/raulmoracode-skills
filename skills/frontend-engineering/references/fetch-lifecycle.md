# Fetch lifecycle

Checklist and pattern guide for client-side data fetching in application code. Read
this under `frontend-engineering` when adding or debugging requests triggered by user
actions, route loads or background refresh.

## Lifecycle stages

1. **Trigger** — mount, route change, event, polling or retry. Know which one caused the
   request and whether duplicate triggers are possible.
2. **Request initiation** — build URL/headers/body; include auth; attach
   `AbortController` signal where available; record loading state.
3. **In-flight** — show pending state without blocking unrelated UI; prevent duplicate
   submissions (`disabled`/in-flight key); support cancellation on unmount/navigation.
4. **Response handling** — check status; parse expected content type; validate shape
   at boundary; treat non-2xx as error with structured body when available.
5. **State commit** — set data/error/loading atomically; ignore stale/aborted responses;
   update cache/store and derived UI consistently.
6. **Cleanup** — abort/ignore late responses on unmount; clear timers/subscriptions;
   do not set state after the component is gone.
7. **Retry/refresh** — bounded retry with backoff only for idempotent/reads; no
   automatic retry for non-idempotent writes without idempotency key; surface retry
   action.

## Race and stale-response guard

```ts
// Sketch: ignore stale responses when inputs change or component unmounts
const controller = new AbortController();
let active = true;
async function load(query: string, signal: AbortSignal) {
  const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal });
  if (!res.ok) throw new ApiError(res.status, await safeReadError(res));
  const data = await res.json();
  if (!active) return;              // component unmounted
  setResult(data);
}
// on query change: controller.abort(); create new controller for the new request
```

Guard by request identity or sequence number, not by arrival order. Cancel or ignore
the old request when the input/route changes. For POST/PUT writes, also guard against
double-submit at the UI and rely on server idempotency for network retries.

## Errors and retries

- Distinguish network failure, timeout, 4xx validation/auth, 429 rate limit, 5xx
  server error. Map each to user message and retry policy.
- Retry reads/timeouts with exponential backoff + jitter; respect `Retry-After`.
- Do not retry validation/auth errors; refresh auth once on 401 if a refresh flow exists,
  then fail to login.
- Preserve user input on error; never clear a form because a request failed.
- Error shape: show actionable message, keep details in console/telemetry (no stack to
  user), associate field errors with inputs and announce.

## Cache, optimistic updates, invalidation

- Define cache key from query+params+auth scope; do not show user A's cached data to
  user B.
- After a mutation, invalidate or update affected queries; do not rely on manual refresh.
- Optimistic updates need rollback on failure and a way to reconcile with server
  response; avoid optimistic success on operations that can be rejected.
- Stale-while-revalidate: label stale UI when refresh fails instead of pretending it is
  live.
- Avoid state updates on every keystroke without debounce/cancellation; race condition
  appears as out-of-order results.

## Tests and verification

- [ ] Loading, success, empty, error, retry and cancel transitions tested.
- [ ] Slow first response then faster second response leaves latest input's data shown.
- [ ] Double submit prevented; failed mutation rolls back UI or shows error.
- [ ] Request includes auth header/cookies as expected; 401 refresh path tested.
- [ ] No memory leak/unhandled promise on unmount; abort signal tested where supported.
- [ ] Error body handling: non-JSON error, empty body, 429 with Retry-After.
