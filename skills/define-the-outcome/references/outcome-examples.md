# Outcome examples

Worked examples and rewrite patterns for `define-the-outcome`. Read this when a
request names an activity, when several interpretations are plausible, or when you
need a model for the outcome/failure/evidence handoff.

## Rewrites: activity to outcome

| Request | Weak outcome | Better outcome |
| --- | --- | --- |
| "Add password reset." | A reset endpoint exists. | A user who forgot their password receives a single-use reset link that expires after 15 minutes, can set a new password, and is signed out of other sessions. |
| "Make the export faster." | Export runs faster. | Exporting 50,000 rows finishes under 10 seconds at p95 without increasing memory above the current peak. |
| "Clean up the auth flow." | Code is cleaner. | Duplicate session checks live in one helper; every protected route returns 401 before touching the database; existing login behavior is unchanged. |
| "Add caching." | Redis cache is added. | Repeat reads of an unchanged record return within 20 ms and reflect a write within 5 seconds; misses still return correct data. |
| "Fix the flaky test." | Test is not flaky. | The test passes 50 consecutive runs on CI and still fails if the bug it covers is reintroduced. |
| "Support CSV upload." | CSV upload works. | A member uploads a CSV up to 5 MB; invalid rows are rejected with line numbers; valid rows are persisted once even if the request is retried. |
| "Improve accessibility." | Page is accessible. | Every dialog is reachable and operable by keyboard, returns focus to its trigger, and has an accessible name; automated audit has zero serious findings. |

## Failure sentences that earn their place

A failure sentence must name observable wrongness, not a vague absence.

- Weak: "It fails if reset is broken." Strong: "It fails if a reset token can be
  reused, if it works after expiry, or if the old password still authenticates."
- Weak: "It fails if performance is bad." Strong: "It fails if p95 export time for
  50,000 rows exceeds 10 seconds or peak memory grows above the baseline."
- Weak: "It fails if security is not handled." Strong: "It fails if an unauthenticated
  caller can read another member's record or if a rejected request still writes state."

Boundary failures are often the most valuable part of the definition: expired links,
duplicate submissions, partial failures, empty results, permission violations, and
rollback after an error.

## Complete handoff example

```text
Outcome: When a member opens an expired session, they can re-authenticate without
losing unsaved form input, so work is not retyped.
Failure: It fails if unsaved input is cleared on re-login, if the redirect loops,
or if a user with an invalid token reaches the original page.
Constraints: No new client storage keys; session cookies stay HttpOnly/Secure;
must work in the currently supported browsers; no change to authorization rules.
Evidence:
- Playwright test: fill form, expire session, re-authenticate, assert inputs intact.
- Request with invalid token returns 401 and does not load the protected page.
- Existing auth and form suites pass.
Unknowns: Whether draft persistence uses sessionStorage or server state; decide
before implementation without changing the user-visible outcome.
```

## Anti-patterns in outcomes

- **Mechanism as outcome** — "use Redis" or "add a hook" prescribes a solution; state
  the result the mechanism is meant to produce.
- **Unobservable success** — "clean", "robust", "scalable" without a check.
- **A single happy path only** — missing failure and boundary behavior lets a partial
  implementation look done.
- **Hidden scope** — "also clean up adjacent modules" inside an outcome that should
  name only what the user asked for.
- **Competing outcomes** — two unrelated user values in one statement usually means two
  tasks; split them.

## Checklist

- [ ] Sentence names actor/trigger, observable result and value.
- [ ] Failure sentence names at least one realistic wrong state.
- [ ] Constraints come from the request or repository, not preference.
- [ ] Evidence is actionable with a test, command or inspection.
- [ ] Unknowns are listed only where they would change the outcome.
