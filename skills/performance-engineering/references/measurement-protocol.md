# Measurement protocol

Repeatable protocol for collecting performance evidence under `performance-engineering`.
Read this when designing a baseline, benchmarking a change or reporting a speed
improvement. The value of a number is its method and conditions; a bare timing cannot
be compared or defended.

## 1. Define the quantity and the decision

- Operation/path measured (endpoint, function, job, query, render).
- User-visible metric and unit: p50/p95/p99 latency, throughput at concurrency N,
  allocations per request, peak RSS, CPU seconds, cost per 1k ops.
- Acceptance threshold or decision the measurement unblocks.
- Stop condition: what result would reject the optimization?

## 2. Fix the environment and workload

Record:

- **Revision and build:** commit SHA, build mode (release/profile/debug off), flags,
  compiler/runtime versions.
- **Hardware/runtime:** CPU model/cores, memory, OS/kernel, container limits, network
  conditions, JIT/warmup state.
- **Workload:** dataset size/shape, input distribution, concurrency, cache state (cold
  vs warm), think time, error rate, duration. Workload must resemble production; if
  synthetic, state how it differs.
- **Fixtures:** immutable snapshot or deterministic generator with seed; no shared
  mutable database across measured variants.

Avoid measuring on a laptop with background load over a network you do not control if
the result matters; if unavoidable, report conditions and run variance checks.

## 3. Baseline and sample

1. Run a warmup pass to reach steady state (JIT, caches, connections), report how many.
2. Run N repetitions (at least 5-10 for benchmarks; more for noisy environments).
3. Record every run, not only the best; report median and tail percentiles with
   spread/IQR. Exclude runs only for a documented environmental reason (and say so).
4. Keep a control: a second run of the baseline later in the session to detect drift.
5. If comparing variants, interleave or randomize runs to avoid time-order bias.

## 4. Before/after comparison

- Change one variable per variant; hold workload, environment, revision base and warmup
  identical.
- Verify the change actually took effect (artifact/profile contains it); a build that
  silently didn't recompile explains "no change".
- Compare distributions, not just means; p95/p99 regressions can hide in a lower mean.
- Check resources not targeted: memory, CPU, startup time, error rate, other endpoints.
- Decide against a pre-declared minimum effect size. If delta is inside noise, do not
  keep the change.

## 5. Reporting template

```text
Metric: <name> (<unit>, percentile/aggregation)
Workload: <description, input size, concurrency, cache state>
Environment: <commit, build mode, runtime, hardware, container limits>
Runs: <n> warmup=<w>; baseline distribution: <median, p95, min-max>
Change: <what changed, single variable>
After distribution (same conditions): <median, p95, min-max>
Delta: <absolute and relative, with uncertainty/spread>
Side effects checked: <memory, other endpoints, error rate>
Guard: <benchmark/alert/budget added or why not>
Limits: <what remains unproven / not production-representative>
```

## Pitfalls

- Comparing runs on different revisions, machines, input sizes or cache states.
- Quoting the fastest run or a single mean of two noisy runs.
- Warmup omitted for JIT/interpreter/service cold start (or included when measuring cold
  start, without saying).
- Optimizing a step removed later, or measuring an optimization with a profiler attached
  that changes timing.
- Benchmark harness measuring less work than production (tiny payloads, in-memory I/O).
- Statistical significance mistaken for user significance; state effect size in user
  terms.
