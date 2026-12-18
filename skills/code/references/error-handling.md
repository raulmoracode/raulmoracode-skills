# Error handling patterns

Lookup patterns for writing and reviewing error handling. Read this when designing
error types, retry logic, failure boundaries or user-facing messages. Language and
framework idioms vary; keep the project's existing conventions first.

## Principles

1. **Fail fast and loudly at the boundary** where the failure is detectable; never
   swallow an exception silently.
2. **Error types over string matching** — callers branch on a stable code or type, not
   on message text.
3. **User messages differ from developer logs** — show actionable, generic text to
   users; log structured context server-side without secrets.
4. **Never swallow** — every catch either handles the failure, rethrows with context or
   logs and returns a failure result.
5. **Errors are part of the contract** — document every error code a caller may
   receive and map them consistently to status codes or exit codes.
6. **Retry only what is safe** — retry idempotent operations on transient failures with
   a bounded budget; never blindly retry validation or authorization failures.

## Boundaries

| Boundary | What to do | What not to do |
| --- | --- | --- |
| Input / HTTP handler | Validate schema/shape; map known errors to 4xx with a stable code; log unexpected errors and return a generic 5xx. | Leak stack traces, SQL errors, file paths or internal hostnames. |
| Service / domain | Throw typed domain errors or return a result type; preserve the original cause when wrapping. | Catch and return `null`/empty values to hide a failure. |
| Third-party call | Set timeouts; distinguish timeout, rate limit, auth failure and 4xx/5xx; retry only transient and idempotent cases. | Infinite retries, unbounded exponential backoff, retries without jitter. |
| Background job / queue | Make processing idempotent; send poison messages to a dead-letter path after bounded attempts; checkpoint progress. | Lose the failure silently or retry forever blocking the queue. |
| CLI | Exit non-zero on failure; message to stderr; machine-readable output on stdout; stable exit codes. | Print stack traces as the only error output or exit 0 on failure. |
| UI / app | Show a recoverable message, preserve user input, offer retry when safe; log the error reference. | Show raw exception messages or stack traces to end users. |

## Typed errors and results

Prefer an explicit error hierarchy with machine-readable codes, or a result type for
operations where failure is expected and common.

TypeScript sketch:

```ts
export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode = 500,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = this.constructor.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string, id: string) {
    super(`${resource} not found`, "NOT_FOUND", 404, { id });
  }
}
```

Result style for expected failures (parsing, provider errors):

```ts
type Result<T, E = AppError> =
  | { ok: true; value: T }
  | { ok: false; error: E };
```

Keep unknown errors unknown until the boundary: catch `unknown`, check `instanceof
AppError`, map validation errors, then log the rest and return a generic internal error.
Go: wrap with `fmt.Errorf("context: %w", err)` and compare with `errors.Is`/`errors.As`.
Python: define a small exception hierarchy, chain with `raise NewError(...) from err`,
and keep a global handler that logs and returns the standard error envelope.

## Retries, timeouts and circuit breakers

- **Retry only transient failures**: network timeouts, 429, 5xx where the operation is
  idempotent. Never retry authentication, validation, authorization or non-idempotent
  writes without an idempotency key.
- **Bound attempts** (for example three) and respect `Retry-After` where supplied.
- **Exponential backoff with jitter** to avoid synchronized retry storms.
- **Total timeout** across retries, shorter than the caller's timeout.
- **Circuit breaker** for an unhealthy dependency: open after consecutive failures,
  fail fast, half-open probe after a cool-down. Report the breaker state in logs/metrics
  without leaking payloads.
- **Cancellation** must propagate through retries and nested calls.
- **Queue/DLQ**: after the retry budget, park the message with its error context instead
  of looping forever.

## Logging and reporting errors

Log one structured event per unexpected failure with: stable error code, operation,
request/job identifier, correlation id, actor id when safe, dependency name, attempt
number and duration. Never log tokens, passwords, cookies, API keys, full request bodies
or personal data. Redact at the logging boundary rather than trusting every call site.
Give the user a short message — what happened, what to do next, whether retry is safe —
and never expose internal identifiers they cannot act on.

## Checklist

- [ ] Every `catch` handles, rethrows or returns a failure result; no empty catches.
- [ ] Errors crossing a boundary carry a stable code and are mapped consistently.
- [ ] Retries are idempotent, bounded, backoff-with-jitter and respect server hints.
- [ ] Timeouts exist on outbound calls and cover the whole retry sequence.
- [ ] Non-idempotent writes use idempotency keys before retrying.
- [ ] Unexpected errors are logged with context, without secrets or personal data.
- [ ] User-facing messages are generic and actionable; no stacks or internal paths.
- [ ] Background failures reach a dead-letter or alerting path, not a silent drop.
- [ ] Tests cover error paths as well as success paths.
