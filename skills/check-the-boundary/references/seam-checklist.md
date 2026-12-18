# Seam checklist

Per-seam audit checklist for `check-the-boundary`. Read this when examining one seam
between modules, processes, workers, services, APIs or databases. Write the contract
from both sides and record findings with the side that should change.

## 1. Seam identity and ownership

- [ ] Seam named: <side A> ↔ <side B>, transport/protocol, sync/async, process boundary.
- [ ] Owners listed for shape, inbound validation, timeout budget, retry/idempotency,
      error taxonomy.
- [ ] Any obligation with zero or two owners noted as a finding.

## 2. Descriptions from both sides

| Aspect | Side A believes | Side B expects | Match? |
| --- | --- | --- | --- |
| Field names / casing / requiredness | | | |
| Types, null vs missing vs empty | | | |
| Units, precision, timezone/format | | | |
| Size limits / pagination / ordering | | | |
| Error codes / status mapping | | | |
| Idempotency / retry semantics | | | |
| Timeouts / cancellation | | | |
| Authorization / identity propagation | | | |

## 3. Encoding and transport fidelity

- [ ] Serialization round-trip checked through the real transport (not only in-process):
      numbers/precision, dates/timezones, unicode/encoding, null vs absent, defaults
      injected, enum unknown values, binary payloads.
- [ ] Compression/encryption/TLS boundaries preserve content; size limits enforced at
      actual boundary.
- [ ] Protocol features relied on are documented for deployed versions (HTTP status/
      headers, queue delivery/ack semantics).

## 4. Failure behavior

- [ ] Far side times out: caller behavior bounded; side effect unknown/duplicate risk
      documented (`idempotency key`/dedupe).
- [ ] Far side crashes mid-response: partial data handling defined; connection cleanup.
- [ ] Redelivery/out-of-order: consumer idempotent/dedupe key; ordering requirement
      explicit or not assumed.
- [ ] Malformed/unexpected payload: rejected at boundary with safe error, no crash.
- [ ] Retry storm/cascading failure: retry budget/backoff/circuit breaker at caller;
      no retry of non-idempotent writes without key.

## 5. Validation and security handoff

- [ ] Validation happens once at each trust boundary; internal side trusts its types
      rather than re-validating inconsistently or skipping boundary check.
- [ ] Authentication/authorization identity preserved across hops; secrets not logged
      or forwarded to untrusted side.
- [ ] Threat model for untrusted input/credentials delegated to `security-first`.

## 6. Findings record

```text
Seam: <A ↔ B>
Mismatch / missing obligation: <what>
Failure mode: <symptom under which trigger>
Evidence: <file:line, contract path, reproduction>
Side to change: <A/B/both> — owner: <team/module>
Severity: <user impact if seam fails>
Verified: <runtime-confirmed or unverified assumption>
```

End with what was checked through the real transport, what remains inferred, and the
owners to route findings to (`api-contracts`, `contract-and-migration`, `security-first`,
`database-engineering`, `backward-compatibility`).
