# Trade-off matrix

Lookup template for comparing architecture options. Read this while using
`software-architect` to evaluate designs. The matrix makes costs explicit so a
recommendation can name the winner and the trade-off behind it.

## Option matrix

| Criterion (weight) | Option A: <name> | Option B: <name> | Do nothing / do less |
| --- | --- | --- | --- |
| Meets correctness/data-durability requirements | | | |
| Operational burden (deploy, monitor, on-call) | | | |
| Latency / throughput at expected scale | | | |
| Team fit and existing skills/stack | | | |
| Migration/implementation cost now | | | |
| Cost of change if requirements shift | | | |
| Security/trust-boundary surface | | | |
| Dependency/ecosystem risk | | | |
| Reversibility (how hard to undo) | | | |

For each cell: short evidence or assumption, not adjectives. Mark `unknown` where
unknown; state what would settle it.

## Forces table

| Force | Value | Source |
| --- | --- | --- |
| Correctness must-hold | hard must | requirement/issue |
| Scale today / within 12 months | | measured or estimate (label) |
| Availability / failure domain | | requirement |
| Data sensitivity | | data classification |
| Team/release cadence | | repo/team context |
| Budget / deadline | | user constraint |

If a requirement is not written or stated by the user, mark it as an assumption; do
not use imaginary future scale to justify complexity.

## Scoring quick guide

Avoid false precision: use a 3-point qualitative scale per criterion and explain
decisive differences.

- `+` clearly good / meets requirement.
- `0` neutral, acceptable with mitigation, or unknown with low impact.
- `−` risk/cost that needs explicit acceptance.

A recommendation names the deciding criterion and the most significant downside the
winner accepts. "No option wins" (do less / postpone) is a valid result.

## Complexity price list

When comparing options, price these explicitly:

- **New runtime/service/queue/datastore**: operational surface, deployment unit,
  monitoring, backup/restore, failure modes.
- **New abstraction/interface**: future readability, indirection cost, tests needed.
- **Caching/batching/async**: invalidation, consistency, retry/duplication logic.
- **Denormalization/duplication**: update paths, drift risk, reconciliation.
- **New dependency**: license, security, upgrade cadence, supply chain.
- **Migration**: dual writes/reads, rollout window, rollback constraints, backfill.

## Decision record fields

Final recommendation should state:

```text
Recommended: <option>
Deciding forces: <criterion 1, criterion 2>
Key trade-off accepted: <downside and mitigation>
Rejected because: <main option rejected and reason>
Would change if: <trigger/evidence that reverses this decision>
Reversible how: <effort/rollback constraints>
Record as ADR? <yes -> architecture-decision-records, with user consent>
```

## Anti-patterns

- Matrix without weights or evidence; every option scores "medium".
- Recommending a design for traffic that has not been shown to exist.
- Omitting do-nothing/do-less as an option.
- Treating reversibility as equal across options; note migration lock-in.
- Choosing a database/broker to solve a problem that measurement hasn't shown.
