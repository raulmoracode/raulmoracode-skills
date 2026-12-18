# Query review checklist

Structured checklist for reviewing a SQL query, ORM access pattern or plan under
`database-engineering`. Read this when a slow query, new data access path or suspected
N+1/scaling issue is in scope. Collect evidence from the engine; do not guess from ORM
code.

## Capture the evidence first

- [ ] Exact query text and parameters (redact secrets/PII), calling code path, frequency,
      rows returned vs scanned, latency percentile.
- [ ] Engine version and real execution plan with `ANALYZE`/actual rows/buffers
      (`EXPLAIN (ANALYZE, BUFFERS)` in PostgreSQL, `EXPLAIN ANALYZE` in MySQL 8,
      execution plans in SQL Server/Oracle).
- [ ] Table sizes, index definitions and last statistics refresh; schema DDL from
      migrations (not from ORM model).
- [ ] Isolation level, transaction context and locks held by the query; read vs write
      workload mix.

## Plan reading

- [ ] Sequential scans on large tables: expected (selectivity genuinely high, small
      table) or missing/unusable index? Check predicates/function wrapping/implicit cast
      preventing index use.
- [ ] Estimate vs actual row mismatch (stale/missing statistics, correlated columns,
      parameter sniffing). Explain the largest gaps, not just scan nodes.
- [ ] Nested loop with large outer rows → index on inner side or rewrite join; hash/merge
      spill to disk indicated by temp buffers/disk sort.
- [ ] Sort/aggregate without index support on hot path; unbounded sort memory.
- [ ] Repeated per-row calls/N+1 from ORM: batch/eager load, join fetch, or set-based
      query; verify call count reduced.
- [ ] Pagination: offset over large offsets → keyset pagination on indexed
      `(sort_col, id)`; stable tie-breaker; limit clamped.
- [ ] Functions/casts on indexed columns in WHERE/JOIN (`lower(email)`, `date(ts)`) →
      expression index or rewrite to sargable predicate.
- [ ] `SELECT *` and wide columns pushing huge payloads; return only needed columns and
      limit/stream large sets.

## Rewrite priorities

1. Fix correctness and determinism first (ordering, null handling, transaction scope).
2. Reduce rows/columns touched: sargable filters, keyset pagination, projections.
3. Match indexes to filters/sorts with the smallest useful index; check write-amplification
   cost of new indexes.
4. Only then consider materialized views/denormalization/caching with a refresh/owner
   strategy.

## Verification

- [ ] Plan re-captured after change with actual buffers/rows; compare before/after
      latencies under production-like data volume.
- [ ] Write path cost considered for any new index; concurrent index creation on live
      tables.
- [ ] Lock behavior in transaction reviewed (short transactions, no outbound calls,
      lock_timeout); long query doesn't hold critical locks.
- [ ] Regression test or query test with representative data; query plan assertion
      where stable.
- [ ] Database parameter tuning considered only after query/index fixes and measured
      contention; record settings changed and why.
