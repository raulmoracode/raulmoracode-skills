# Breaking-change catalog

Lookup catalog of differences that commonly break existing consumers, by surface. Read
this while classifying observed differences in `backward-compatibility`. Classification
always rests on what the baseline and candidate actually did under the recorded corpus;
this list is a prompt for what to test, not evidence by itself.

Columns: **Difference** — what changed; **Typical effect** — how consumers feel it;
**Check** — the comparison that proves whether it happened.

## HTTP / RPC API

| Difference | Typical effect | Check |
| --- | --- | --- |
| Removed field, endpoint or method | Callers fail or get null | Compare schema and exercised responses |
| Renamed field or route | Clients cannot find data | Diff contract and corpus outputs |
| Tightened validation | Inputs that used to pass now 400/422 | Replay boundary and previously valid corpus |
| Required field added | Callers omitting it fail | Old request corpus against new producer |
| Changed default value | Callers relying on omitted parameter change behavior | Compare outputs for omitted-field cases |
| Changed status/error code | Retry/error handling branches break | Compare status and error body for each error path |
| Error payload shape changed | Parsers fail or lose field detail | Compare error envelopes and codes |
| Stricter unknown-field policy | Clients sending extra fields rejected | Send old payload with extra fields |
| Changed sort/order/tie-breaker | Pagination duplicates or skips | Compare first/last pages and equal-key results |
| Changed pagination shape/limits | Client loops break or truncation | Compare empty/full/maximum pages |
| Removed/changed endpoint auth scope | Callers get 401/403 | Replay with old token/permission set |
| Changed rate limit or throttling | Retry storms or dropped work | Compare 429 headers and thresholds |
| Changed timestamp format/timezone | Date parsing or grouping wrong | Compare same instant across versions |
| Precision/rounding change | Money/quantity values differ | Boundary decimal corpus |
| Header added/removed/renamed | Caching, CORS or auth breaks | Compare response headers in contract |

## Events and queues

| Difference | Typical effect | Check |
| --- | --- | --- |
| Event renamed or topic changed | Consumers stop receiving | Publish old trigger, inspect emitted event name |
| Removed/renamed field | Downstream processing drops data | Compare event payloads for same trigger |
| New required field | Consumers reject or fail validation | Publish from candidate, parse with old schema |
| Type or enum change | Deserialization fails or branch misses | Compare payload types across valid inputs |
| Changed partition key | Ordering/dedup changes | Compare key for same logical entity |
| Changed delivery/ordering guarantee | Duplicate or out-of-order processing | Compare documented and observed ordering |
| Changed poison/retry/DLQ behavior | Messages lost or looped | Trigger failure and inspect retry/DLQ path |
| Schema id/version omitted or changed | Consumers cannot parse | Inspect envelope for old and new producers |

## CLI

| Difference | Typical effect | Check |
| --- | --- | --- |
| Renamed/removed flag or command | Scripts fail with unknown option | Run old command lines against candidate |
| Changed exit code | CI interprets failure as success or vice versa | Compare exit codes for success/error paths |
| Changed stdout/stderr split | Parsers break | Compare streams separately for same command |
| Changed default output format | Scripts parsing text fail | Compare machine output and non-TTY behavior |
| Removed `--json` field or changed key | Integration scripts break | Parse schema of machine output |
| Tightened argument validation | Previously accepted invocations fail | Replay old argument corpus |
| Changed env var precedence/default | Deployment behavior drifts | Compare with same env sets including unset vs empty |

## Configuration and environment

| Difference | Typical effect | Check |
| --- | --- | --- |
| Renamed/removed config key or env var | Startup fails or default silently used | Run with old config and candidate |
| Changed default value | Behavior changes when key omitted | Compare omitted/empty/explicit cases |
| Changed precedence between file/env/flag | Effective value differs | Matrix of sources for same key |
| Missing value now fatal vs defaulted | Startup fails or wrong behavior | Run with service config including unset/empty |
| Type coercion changed (string→number/bool) | Strict parsers reject or semantics shift | Compare boundary values and invalid types |
| Comment/format support changed | Previously valid files fail to load | Parse old config corpus |

## Schema, data formats and persistence

| Difference | Typical effect | Check |
| --- | --- | --- |
| Column/field added required or non-null | Old writers fail or default wrong | Feed old-format records to candidate |
| Column/field removed/renamed | Old or new code cannot read | Round-trip old/new records both directions |
| Type or precision changed | Truncation, rounding or parse failure | Boundary data corpus including unicode/null |
| Record/file format version or header changed | Old readers fail or misread | Read old files with new code and new with old where rollback matters |
| Nullability/default/validation tightened | Existing rows or inputs rejected | Feed existing data through new validation/migration |
| Ordering/encoding/normalization changed | Equality, joins or dedup change | Compare normalized outputs for tricky unicode/case/timezone |
| Forward write without backward read | Rollback becomes unsafe | Write with candidate, read with baseline; report if impossible |

## Behavior and semantics

| Difference | Typical effect | Check |
| --- | --- | --- |
| Idempotency removed or changed | Retries duplicate effects | Replay same idempotency key/request |
| Retry/timeout/backoff policy changed | Duplicate work or premature failures | Compare retry count and timing bounds |
| Deduplication/window changed | Duplicate processing or lost updates | Replay duplicates within and outside window |
| Case/timezone/locale sensitivity changed | Same input behaves differently by locale | Corpus across locales/timezones |
| Ordering guarantee removed | Consumers relying on order break | Compare emitted order and tie cases |
| Partial-failure behavior changed | Client treats partial as success or vice versa | Inject dependency failure on each path |
| Concurrency/race behavior changed | Interleavings now fail | Deterministic concurrent scenario replay |

## How to use this catalog

1. Use the checks column to extend the comparison corpus; include both success and
   rejection paths.
2. Classify only differences that were observed. A theoretical difference that the
   candidate did not exhibit is an open question, not a confirmed break.
3. Mark additive changes as safe only for the consumer class you verified (strict vs
   tolerant); state assumptions about unknown consumers explicitly.
4. Hand confirmed breaks to `contract-and-migration`; this catalog does not choose the
   migration strategy.
