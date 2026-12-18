# Trace record

Fill-in output shape for `trace-the-call`. Read this when the deliverable is an ordered
execution trace and the evidence behind each link. Keep the record evidence-led; mark
what was observed at runtime versus inferred from code.

```markdown
# Trace: <symptom or flow name>

**Entry point:** <route/command/handler/job/test> (`path:line`)
**Symptom / observed output:** <concrete wrong value, status, log line>
**Environment / revision:** <sha, config/flags relevant>
**Trace status:** complete to symptom | stops at <point> because <reason>

## Ordered chain

| # | Step (call / dispatch) | File:line | Input → output / transformation | Evidence (runtime-confirmed / inferred) |
| --- | --- | --- | --- | --- |
| 1 | <handler> | ... | <request body → validated dto> | confirmed (log/breakpoint/test) |
| 2 | <middleware> | ... | ... | inferred from code |
| 3 | <queue publish> | ... | <message payload> | confirmed |

## Boundaries crossed

| Boundary | From → to | Preserved | Lost / transformed | Failure behavior |
| --- | --- | --- | --- | --- |
| HTTP | browser → API | headers/body | auth cookie scope | 4xx/5xx mapping |
| Serialization | object → JSON | fields | undefined dropped, dates ISO | invalid parse |
| Queue | API → worker | message id | request context | retry/DLQ |

## Side effects (in execution order)

| Effect | Target | When relative to return | Evidence |
| --- | --- | --- | --- |
| Row insert | `orders` | before response | confirmed |
| Event emit | topic | after commit | inferred |

## Where the behavior is explained

<The branch/condition/transformation that produces the symptom, or where tracing
stopped and why.>

## Open links / next probe

- <unconfirmed hop> — probe: <log/breakpoint/trace>
```

## Recording rules

- **Confirm vs infer:** a runtime observation is a log line, breakpoint, test, trace
  span or recorded intermediate value. Reading code that should call next is inferred;
  label it.
- **Order:** list execution order, including async continuations/retries/deferred work;
  do not reorder to match stack frames or import graph.
- **Errors:** include error paths/cancellation/retries; do not trace only success.
- **Missing evidence:** absence of a log line is not proof a hop did not run; say
  "not observed" and add the probe needed.
- **Boundaries:** at each cross-process/network/queue/storage boundary state what is
  preserved/lost and what happens on far-side failure.
- **Handoff:** localizable defect goes to `debug-properly` with this trace; not this
  utility deciding root cause.
