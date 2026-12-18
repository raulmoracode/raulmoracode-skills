# ADR template

Fill-in template, directory layout, index format and worked example for
`architecture-decision-records`. Read this when drafting or writing an ADR, when
initializing `docs/adr/` with the user's consent, or when updating an index after a
supersession.

## Directory layout

```text
docs/
└── adr/
    ├── README.md              # Index table, newest decisions linked
    ├── template.md            # Optional blank template for manual use
    ├── 0001-use-postgres.md
    ├── 0002-event-driven-orders.md
    └── 0003-rest-over-graphql.md
```

Create the directory, index and optional template only after explicit consent.

## ADR template

```markdown
# ADR-NNNN: Short decision title

**Date:** YYYY-MM-DD
**Status:** proposed | accepted | deprecated | superseded by ADR-NNNN

## Context

Two to five sentences: the situation, constraints, forces and what motivated a
decision. Link related issues or prior ADRs when known.

## Decision

One to three sentences in present tense stating what is chosen.

## Alternatives considered

### Alternative 1: Name

- **Pros:** what it offered.
- **Cons:** what it cost.
- **Why not:** the specific reason it was rejected.

### Alternative 2: Name

- **Pros:** what it offered.
- **Cons:** what it cost.
- **Why not:** the specific reason it was rejected.

## Consequences

### Positive

- What becomes easier or better enabled.

### Negative

- What becomes harder, slower or more expensive.

## Risks

- Concrete risk and its mitigation or review trigger.
```

## Index format

```markdown
# Architecture Decision Records

| ADR | Title | Status | Date |
| --- | --- | --- | --- |
| [0001](0001-use-postgres.md) | Use PostgreSQL as primary datastore | accepted | 2026-01-15 |
| [0002](0002-event-driven-orders.md) | Publish order events through a broker | proposed | 2026-01-20 |
| [0003](0003-rest-over-graphql.md) | Expose orders as a REST resource | accepted | 2026-02-01 |
```

Use relative links in the same directory. Keep one row per ADR; update status and date
when a record is superseded or deprecated.

## Status lifecycle

```text
proposed -> accepted -> deprecated
                     \-> superseded by ADR-NNNN
```

- `proposed`: under discussion, not yet binding.
- `accepted`: in effect and binding until replaced.
- `deprecated`: no longer relevant, for example because the feature was removed.
- `superseded by ADR-NNNN`: replaced by a newer record; link the replacement.

When superseding, write the new ADR as a separate file and edit only the old record's
status line; leave its context and decision intact. Never reuse an ADR number.

## Worked example

```markdown
# ADR-0002: Publish order events through a broker

**Date:** 2026-01-20
**Status:** accepted

## Context

Order creation must notify billing, inventory and notifications. Two of the three
consumers already retry on their own and tolerate delayed delivery, and the team
does not want order creation to depend on their availability. Events are currently
written to an outbox table and polled by one worker.

## Decision

Order events are published to the message broker from a transactional outbox worker;
callers read only the HTTP response and the order status endpoint.

## Alternatives considered

### Alternative 1: Synchronous HTTP fan-out

- **Pros:** no broker infrastructure; results are immediate.
- **Cons:** order creation latency and availability depend on every consumer.
- **Why not:** two consumers are frequently unavailable during deploys.

### Alternative 2: Continue outbox polling by each consumer

- **Pros:** no new infrastructure.
- **Cons:** every consumer duplicates polling, ordering and retry logic.
- **Why not:** the duplication already caused missed notification events.

## Consequences

### Positive

- Order creation succeeds even when a downstream consumer is down.
- Retry, ordering and dead-letter handling live in one place.

### Negative

- Delivery is eventually consistent and consumers must be idempotent.
- The broker becomes an operational dependency with its own monitoring.

## Risks

- Poison messages block a partition; mitigation is a dead-letter topic and replay
  runbook reviewed before launch.
```

## Checklist before writing

- [ ] The decision is durable, consequential and had real alternatives.
- [ ] Existing ADRs and the `docs/adr/README.md` index were read.
- [ ] The next sequential four-digit number was chosen without reusing a retired one.
- [ ] Explicit user consent was given for creating `docs/adr/` and the ADR file.
- [ ] Context is two to five sentences; decision is present tense and concise.
- [ ] At least one alternative has pros, cons and the reason it was rejected.
- [ ] Negative consequences and risks are stated rather than hidden.
- [ ] The index row was added and any superseded status was updated.
