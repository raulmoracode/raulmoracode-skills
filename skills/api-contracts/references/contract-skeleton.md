# Contract skeleton

Fill-in skeleton for one authoritative contract artifact. Read this when writing a new
endpoint, event, command or schema contract. Replace placeholders with the actual shape;
delete sections that do not apply rather than writing "N/A". Keep the contract in one
file (or generated from one source) and reference it from tests.

## Identity

- **Surface:** HTTP endpoint | event topic | CLI command | RPC method | configuration
- **Name/path/topic:** `...`
- **Version / schema id:** `...`
- **Producer owner:** `<team/path>`
- **Consumer owners:** `<list or "unknown">`
- **Transport and sync/async:** `...`

## Request / input

```json
{
  "field": {
    "type": "string",
    "required": true,
    "format": "...",
    "constraints": "max length, range, enum values",
    "default": null,
    "example": "..."
  }
}
```

State for every field: required/optional/reserved, null versus missing meaning, units
in the name, enum extension policy, unknown-field handling. For CLI: flags, arguments,
environment variables, precedence and defaults. For events: partition key, headers,
envelope fields and schema id.

## Response / output

```json
{
  "data": {},
  "error": {
    "code": "...",
    "message": "...",
    "details": []
  }
}
```

List success status codes, error codes mapped to status/exit codes, headers that are
part of the contract (pagination, rate limit, cache control, Location, ETag), ordering
and pagination shape (field name, cursor semantics, default/max limit).

## Validation and errors

| Condition | Status/exit | Error code | Details shape | Retryable |
| --- | --- | --- | --- | --- |
| malformed input | 400 | `invalid_request` | `{field}` | no |
| semantic validation | 422 | `validation_error` | `{field, message}` | no |
| unauthenticated | 401 | `unauthorized` | — | no |
| forbidden | 403 | `forbidden` | — | no |
| not found | 404 | `not_found` | — | no |
| conflict | 409 | `conflict` | `{resource}` | no |
| rate limited | 429 | `rate_limited` | `{retry_after}` | yes with backoff |
| unexpected | 500 | `internal_error` | — | maybe |

State where validation runs (edge, domain) and whether unknown fields are rejected or
ignored. Do not put internal details in error bodies.

## Semantics and compatibility

- **Idempotency:** which operations accept an idempotency key, window and stored result.
- **Concurrency:** ETag/version fields and conflict behavior.
- **Ordering:** guaranteed ordering for lists/events; tie-breakers.
- **Delivery:** at-most/at-least-once, duplicate handling, replay guidance.
- **Time and encoding:** timezone/format, unicode normalization, precision/rounding.
- **Compatibility promise:** what consumers may rely on at this version; additive
  fields; deprecation process (link to `contract-and-migration`).

## Examples and contract tests

Include at least one valid request/response and one error example that are also used as
fixtures in tests. The tests must exercise the running producer, not a mock:

```text
Contract test: <path to test>
Covers: success shape, required fields, unknown field policy, each error row above,
headers (Location, pagination, rate limit) and validation rejection paths.
Command to run: <project test command> — <observed result>
```

## Verification checklist

- [ ] Identity, version and owners are named.
- [ ] Every request/response field has type, optionality, null semantics and units.
- [ ] Error table maps every failure class consistently and matches the error envelope.
- [ ] Pagination, ordering, idempotency and concurrency rules are explicit where relevant.
- [ ] One authoritative artifact exists; no second hand-maintained copy.
- [ ] Documentation examples are fixtures used by contract tests.
- [ ] Contract tests ran against the real producer and their result is recorded.
