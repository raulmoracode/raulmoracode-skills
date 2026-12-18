# Profiling tools

Select the correct tool for the runtime and the question, and interpret its output
without over-reading it. Read this under `performance-engineering` when moving from a
slow number to locating where the cost lives. Use tools already installed or pinned by
the project; report if a required profiler is unavailable rather than installing an
unpinned binary on a production host.

## Choose by question and runtime

| Question | Useful tools / APIs | Notes |
| --- | --- | --- |
| Where is CPU time spent? | Linux `perf record`/`perf report`; macOS Instruments; pprof (Go); async-profiler/JFR (Java); py-spy / cProfile (Python); Node `--cpu-prof`/Inspector; Chrome DevTools Performance | Sampling profilers have low overhead; understand inclusive vs self time |
| Where is memory allocated / retained? | heaptrack, valgrind massif (slow), Go pprof heap, JFR allocation, Node heap snapshot, Python tracemalloc, browser memory panel | Allocation profile ≠ retained heap; take snapshots at steady state |
| Why are threads blocked/waiting? | `perf sched`, off-CPU profiling, JFR events, async-profiler wall/lock modes, `py-spy dump`, Go mutex/block profiles, `strace` for syscalls | Wall-clock flame graph captures blocking, not just on-CPU |
| Why is the event loop stalled? | Node `--trace-event-categories`, clinic.js if available, browser Performance timeline | Look for long synchronous handlers and GC pauses |
| Network / serialization overhead | `strace -c`, `tcpdump` (authorized), OpenTelemetry/tracing spans, proxy timings | Separate wire time from application time |
| Query/database cost | Engine EXPLAIN/ANALYZE, slow query log, `database-engineering` tools | Profile app and DB to know which side owns latency |
| Lock contention | JFR/mutex profiles, `perf lock`, Go block/mutex profiles, contention counters | Confirm with measured wait time |
| GC / JIT pauses | Runtime GC logs (`-Xlog:gc*`, `GODEBUG=gctrace=1`, Node `--trace-gc`), JFR, ETW | Pauses in the tail matter more than average collection time |
| Load / throughput behavior | `wrk`/`hey`/`k6`, `locust`, `vegeta`, `ab` (if present) | Record concurrency, connection reuse, and server saturation |
| Microbenchmarks | `hyperfine`, `criterion` (Rust), `pytest-benchmark`, `benchstat` (Go) | Avoid measuring code optimized away or too short for timer resolution |

Browser-specific profiling and field metrics are owned by `web-performance` and
`browser-engineering`; server-side tools above still apply to backend paths.

## Reading a flame graph / profile

- **Width = share of samples** (or wall time in off-CPU/frame graph), not call depth.
- Identify the widest tower at the top of the stack; an interesting deep frame may be
  narrow and irrelevant.
- Distinguish self time (top frame) from inclusive time (whole subtree).
- Look for repeated patterns: one helper called in a loop, serialization, logging
  formatting, regex, allocations, lock waits.
- Sampling bias: profiler overhead, missing symbols, inlined frames, JIT deoptimization.
  Match build flags/symbols to production when possible.

## Safe profiling in shared or production environments

- Prefer staging/replica or a canary with traffic control; do not attach heavy tracers
  to production without authorization and a stop plan.
- Sampling profilers at low frequency may be acceptable; avoid valgrind-style or
  allocation-tracking overhead on live traffic.
- Do not capture request bodies, tokens or PII in profiles/heap dumps; heap dumps and
  core files must stay private and deleted after analysis.
- Verify the profiler's effect on latency/throughput or stop if the measurement changes
  the system.

## Interpreting and handing off

Record tool + version, sampling frequency/mode, runtime/build flags, and the top
symptom. State one dominant cost with evidence (flame graph percentage, heap delta,
lock wait trace). Hand a separated hypothesis to `database-engineering`,
`low-level-engineering` or `web-performance` when the evidence points across that
boundary; this skill stays on locating the cost and verifying the fix.
