# Debug playbook

Concrete probes and playbooks for the hypothesis loop in `debug-properly`. Read this
when a bug resists the obvious check, when the failure is intermittent, or when you need
the smallest experiment that discriminates between causes.

## Reproduce first: capture baseline evidence

Record a runnable reproduction before changing anything:

- Exact command and working directory, commit SHA and branch, environment variables
  (names and safe values only — redact secrets), runtime and dependency versions.
- Input fixture or request payload reduced to the smallest that still fails.
- Observed wrong output verbatim (status code, body, stack trace, exit code, timing).
- Expected output and why you expect it (contract, test, doc, prior behavior).

If the failure is timing-dependent, collect several runs and record the failure rate;
a 1-in-10 reproduction changes how you test any fix.

## Narrow the search space

- **Bisect commits**: `git bisect start <bad> <good>`, run the repro, mark `git bisect
  good` / `bad`; automate with `git bisect run <command>` when exit codes track the bug.
- **Bisect input**: shrink lists, payloads, feature flags and config values until the
  boundary between working and failing input is one field or one value.
- **Bisect layers**: disable middleware, swap the dependency for a stub, call the inner
  function directly, reproduce without the UI/queue/proxy.
- **Bisect path**: add temporary early returns or breakpoints; find the first point where
  observed state differs from expected state.

## Common failure classes and their probes

| Symptom | First probes | Watch for |
| --- | --- | --- |
| Wrong value / off-by-one | Print actual inputs and outputs at function boundaries; check boundary values 0, 1, empty, max, null, unicode. | Shared mutable objects, mutation after copy, coercion (`"0"` truthy), strict vs loose equality. |
| Intermittent / flaky | Run N times; log timestamps and ordering; check clocks, random seeds, timezone, network retries, concurrency. | Race conditions, shared state between tests, retry storms, non-deterministic iteration order. |
| Timezone / date bug | Print raw stored value, timezone/locale and formatted value at each boundary. | Storing local time, day boundaries, DST transitions, parsing without zone. |
| Works locally, fails in CI | Diff environment/config/runtime/tool versions; run the exact CI command locally in a clean env. | Different Node/Python version, missing env var, path case sensitivity, stale cache. |
| Error only in production | Read logs/traces for the failing request id; add a probe or counter if absent; compare deployed revision and data. | Data shape not present locally, feature flag, config drift, partial deploy. |
| Memory / CPU growth | Sample heap/CPU, compare before/after workload, look for unbounded caches, listeners not removed. | Retained closures, background loops, connection leaks, large allocations per request. |
| UI not updating | Inspect state before/after the event, render inputs and DOM; check async ordering and dependency arrays. | Stale closures, missing subscription cleanup, mutation without notification. |
| HTTP failure | Print method, URL, sanitized headers, status, response body and retries. | Auth expiry, CORS preflight, redirects dropping headers, retry duplication, wrong base URL. |

## Hypothesis discipline

Write each hypothesis as one line:

```text
H1: <observed failure> happens because <cause>, which predicts <test outcome>.
```

Change one variable per experiment and record the result (including "no change"). When
a probe adds logs or temporary code, label it and remove it before the final diff. If
three hypotheses in a row fail, return to evidence gathering rather than guessing more.

## When evidence points outside the code

- **Framework/library behavior** → confirm the documented semantics for the exact
  installed version (`read-the-f-docs`) before treating it as a bug.
- **Machine/runtime level**: memory corruption, misaligned access, compiler codegen,
  GC/JIT pauses, syscalls → hand the mechanism evidence to `low-level-engineering`.
- **Browser platform**: event loop ordering, rendering/paint, storage, worker messaging →
  use `browser-engineering` experiments.
- **Production only**: use `observability` signals (logs, metrics, traces, correlation
  ids) rather than deploying guesses.
- **External service**: isolate with a recorded pairing of the real response versus a
  local fixture; confirm whether the contract or your expectation is wrong.

## Fix and prove

1. Remove probe instrumentation from the diff.
2. Apply the smallest fix that changes the confirmed cause.
3. Re-run the original reproduction untouched.
4. Re-run checks that passed before the fix.
5. Add a regression test that fails on the unfixed code for the expected reason.
6. Report what was ruled out, the final hypothesis, the fix and what remains unverified.

## Flaky test triage checklist

- [ ] Reproduced the flake with a run count; recorded failure rate and seed if any.
- [ ] Run in isolation versus full suite; check shared state, ordering and leftover
      temp files or database rows.
- [ ] Check async waits: fixed sleeps, missing awaits, polling with too-short timeout.
- [ ] Check time/randomness/timezone/locale/network dependence.
- [ ] Quarantine only with an issue and an owner; never silently skip.
- [ ] Fix the cause, then run the suite repeatedly to confirm stability.
