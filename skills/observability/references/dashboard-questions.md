# Dashboard questions

Operator questions to organize a monitoring dashboard around. Read this under
`observability` when building or reviewing a Grafana/SigNoz-style board. A dashboard is
for answering "what do I do now?", not for showing every metric that exists.
(Adapted from ECC's dashboard-builder practice.)

## Four questions every board should answer

1. **Is it healthy?** Overall availability/status for the service or feature; at-a-glance
   error rate and SLO status.
2. **Where is the bottleneck?** Latency breakdown, saturation resources, queue depth,
   dependency health.
3. **What changed?** Deploy/version annotations, config/flag changes, traffic shifts.
4. **What action should someone take?** Pointers to runbook, affected tenants/regions,
   rollback/verify step.

## Board structure

1. **Overview** — health status, SLO/success rate, error rate, p95/p99 latency, traffic
   volume, active alerts. One screen readable during an incident.
2. **Performance** — endpoint/job latency percentiles, downstream dependency latency
   and errors, queue lag/backlog.
3. **Resources** — CPU, memory, GC, connections/pool saturation, disk/network, cache
   hit rate; thresholds tied to measured capacity.
4. **Service-specific** — domain metrics with real operator meaning (e.g., checkout
   failures by stage, order backlog age, payment provider errors).
5. **Changes** — deployments, version, feature flags, config changes as annotations.

## Example panel sets

- **API service:** request rate by route/status class, p50/p95/p99 latency, 5xx rate,
  upstream dependency error/latency, active connections, memory/CPU, saturation.
- **Queue worker:** queue depth and oldest message age, processing rate, failure/retry/
  DLQ counts, per-worker concurrency, latency per job type.
- **Database client view:** query latency percentiles, slow query count, connection pool
  usage, transaction rollback/deadlock counts (engine internals are database tooling's
  responsibility).
- **Web frontend/RUM:** Core Web Vitals p75 by page/device, JS error rate, route load
  timing, deploy marker annotations.

## Panel quality rules

- Every panel has a title, unit, sensible time range and thresholds meaningful to an
  operator (green/amber/red tied to SLO or capacity).
- One question per section; do not mix health, throughput and resources without structure.
- Variables for common filters: environment, service, region, endpoint.
- Show distributions/percentiles, not only averages; label units and aggregation window.
- Remove vanity panels: metrics that no decision or incident response uses.
- Annotations for deploys and config changes; link panels to runbooks.
- Default time range and refresh sensible for incident response (e.g., last 1h/6h,
  refresh 30-60s); avoid auto-refresh storms.

## Review checklist

- [ ] Starter from operator questions, not the metric list.
- [ ] Overview answers healthy / bottleneck / change / action on one screen.
- [ ] Variables and units set; thresholds tied to measured limits or SLOs.
- [ ] Deploy/change annotations present.
- [ ] No vanity panels or unbounded label explosion.
- [ ] Valid query/JSON syntax tested in the actual platform version.
