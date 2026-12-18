# API design conventions

Reference conventions for HTTP and event contract design. They are defaults to adapt to
the project's established style, not rules to impose over an existing API without
direction. Read this when designing a new surface or checking consistency of an existing
one. Prefer the repository's conventions when they are deliberate and consistent.

## Resources and URLs

- Plural nouns in kebab-case for collections: `/api/v1/users`, `/api/v1/team-members`.
- No verbs in resource paths; actions that are not CRUD may be sub-resources or explicit
  action endpoints used sparingly (`POST /orders/{id}/cancel`).
- Nest only when the child is owned by the parent and IDs are not globally unique;
  avoid deep nesting beyond two levels.
- Query parameters for filtering, sorting, fields and pagination. Keep casing consistent
  (commonly camelCase or snake_case across all parameters).

## Methods and status codes

| Method | Use for | Idempotent | Success |
| --- | --- | --- | --- |
| GET | Read a resource or collection | Yes (safe) | 200 |
| POST | Create or trigger a non-idempotent action | No | 201 + `Location`, or 202 for async |
| PUT | Full replacement of a known resource | Yes | 200 or 204 |
| PATCH | Partial update | Not guaranteed unless designed | 200 |
| DELETE | Remove a resource | Yes | 204 or 200 with body |

Client errors: 400 malformed input, 401 missing/invalid authentication, 403 authenticated
but forbidden, 404 not found (also used to avoid enumeration where appropriate), 409
state/conflict, 422 semantically invalid input, 429 rate limited (include `Retry-After`).
Server errors: 500 unexpected, 502 upstream failure, 503 unavailable with `Retry-After`.
Do not return 200 for failures; do not return 500 for validation errors.

## Response and error envelopes

Success:

```json
{
  "data": { "id": "usr_123", "email": "a@example.com" },
  "meta": { "request_id": "req_abc" }
}
```

Collection:

```json
{
  "data": [{ "id": "usr_123" }],
  "pagination": { "next_cursor": "eyJpZCI6..." , "has_more": true }
}
```

Error (one envelope everywhere):

```json
{
  "error": {
    "code": "validation_error",
    "message": "Request validation failed",
    "details": [{ "field": "email", "message": "must be a valid email" }]
  }
}
```

- Stable machine-readable `code`; user-facing message that does not leak internals.
- Field-level details for validation; no stack traces, SQL, paths or internal hostnames.
- Request/correlation id echoed when the platform uses one.

## Pagination, filtering, sorting

- **Offset pagination** (`limit`/`offset`) is simple for small stable sets; clamp
  `limit` to a maximum and state the default.
- **Cursor pagination** (`limit`/`cursor`) for large or changing sets; keyset ordering
  must be deterministic (tie-break by id) so pages do not skip or duplicate rows.
- State total counts only if cheap and consistent; do not pretend eventual consistency
  gives an exact live count.
- Filtering: equality via repeated params or comma list; comparisons with explicit
  syntax; validate allowed fields and reject unknown filters rather than silently
  ignoring them.
- Sorting: prefix `-` for descending, allowlist sortable fields, define tie-breakers and
  default order.
- Sparse fieldsets: only if needed; allowlist fields and reject unknown names.

## Idempotency and concurrency

- Non-idempotent creates/actions accept an `Idempotency-Key` header; store the key with
  the response/result and return the original outcome on replay within a stated window.
- Updates that can conflict accept `If-Match`/ETag or a version field and return 409/412
  rather than silently overwriting.
- Long-running work returns 202 with a status resource or job id; cancellation and
  polling are part of the contract.

## Versioning and deprecation

Choose one versioning scheme for the surface and apply it consistently: URL path version
(`/api/v1/...`), media-type/header version, or an event envelope version. Keep
backward-compatible additions within a major version; breaking changes need a new major
or a staged evolution (`contract-and-migration`). Document deprecation dates, sunset
headers (`Deprecation`, `Sunset`) and migration notes. Events include a schema id/version
in the envelope; unknown fields are ignored unless explicitly rejected.

## Authentication, rate limits and headers

- Bearer tokens or API keys in `Authorization`; never in query strings where avoidable.
- Rate-limit responses include `Retry-After` and, where used, standard rate-limit headers.
- Consistent content type (`application/json; charset=utf-8`), `Cache-Control` on
  cacheable responses, CORS allowlist per origin rather than wildcard.
- Sensitive responses set `Cache-Control: no-store` where appropriate; downloads set
  `Content-Disposition` and safe content types.

## CLI and command surfaces

- Document exit codes: 0 success, non-zero failure classes; errors on stderr, machine
  output on stdout.
- Support `--json` or a stable machine-readable mode when scripts consume output;
  state field stability and suppress colors when not a TTY.
- Never prompt when a non-interactive flag is supplied; validate arguments and report
  which flag or value failed.

## Design checklist

- [ ] Resource names, method semantics and status codes are consistent.
- [ ] One error envelope; no internal details leaked.
- [ ] Pagination bounded, deterministic ordering defined, defaults stated.
- [ ] Idempotency and concurrency behavior specified for unsafe operations.
- [ ] Versioning scheme chosen; breaking changes planned through evolution.
- [ ] Authentication, authorization, rate limits and cache headers stated.
- [ ] Examples in documentation match the schema and are exercised by contract tests.
