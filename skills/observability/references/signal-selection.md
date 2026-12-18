# Signal selection

Choose the diagnostic signal that answers the question, before building pipelines or
dashboards. Read this under `observability` when deciding what to log, measure or trace.
The question determines the signal; a dashboard full of metrics that answer no question
is cost without diagnosis.

## Question-to-signal matrix

| Question | Primary signal | Supporting signal | Avoid relying on |
| --- | --- | --- | --- |
| Is the service healthy for users? | SLI metrics (success rate, latency percentiles) | SLO burn alert, synthetic check | Host CPU alone |
| What changed? | Deploy/change events with version SHA | Config/feature-flag change events | Guess from logs |
| Where is the latency? | Traces with span durations | Service latency histograms | Mean-only latency |
| Why did this request fail? | Structured logs with correlation/request id | Trace error span events | Unstructured free-text grep |
| Is capacity saturated? | Saturation gauges (CPU, memory, pool, queue depth) | Latency + queueing metrics | Disk free only |
| Is the failure widespread or localized? | Breakdown dimensions (region, version, tenant, endpoint) | Log counts by dimension | Global totals |
| Is a dependency unhealthy? | Dependency call metrics (error rate, latency) | Timeouts/retries counters | Host-level checks |
| Is data corrupt/wrong? | Business invariants metrics/checks | Sampling audit jobs | Only HTTP status |
| Are retries masking a problem? | Retry counts by reason | Latency tails and upstream errors | Success rate alone |

## Logs, metrics, traces

- **Metrics** for aggregated trends, alerts and SLOs: counters, histograms (p50/p95/p99),
  bounded label sets. Never put user ids, emails, request ids or unbounded values in
  metric labels.
- **Traces** for request flow and latency attribution across services: propagate
  trace/span ids, name spans by operation, attach status and key attributes. Sample
  deliberately; keep errors and slow traces sampled more heavily.
- **Logs** for discrete events and root-cause detail: structured JSON/key-values,
  consistent fields (timestamp, level, service, version, trace_id, request_id, actor
  where safe, error_code), severity reflects actionability. No secrets or personal
  data; redact at the logger boundary.
- **Events/audit** for change and security-relevant actions: actor, target, action,
  outcome, origin; retention per compliance needs.

## SLIs and thresholds

Choose SLIs from the user's perspective: availability (successful requests / total),
latency (share of requests under threshold), correctness/quality where measurable. Set
alerts around symptoms users feel (SLO burn rate) before causes (CPU, queue length).
Every alert should have an owner, a threshold tied to an SLO or known failure mode, a
runbook/action, and a suppression or dedupe rule.

## Cardinality and cost control

- Bound label/attribute values; enumerate allowed dimensions or sample high-cardinality
  ones.
- Do not create one metric per user/order/request id.
- Keep retention by signal: high-resolution metrics shorter, logs per policy, audit
  logs longer.
- Sampling rules preserve rare errors; if sampling drops data, state it on dashboards
  and in alerts.

## Signal review checklist

- [ ] Every alert/dashboard panel names the question it answers and the owner.
- [ ] Symptom alerts exist before cause alerts; SLOs tie to user experience.
- [ ] Logs are structured, correlated across services and redact sensitive fields.
- [ ] Traces cover the critical path and propagate ids across boundaries.
- [ ] Label cardinality is bounded; no PII in metrics.
- [ ] Failure injection or absence of signal observed for critical paths.
- [ ] Retention and cost are stated, sampled data is labelled.
