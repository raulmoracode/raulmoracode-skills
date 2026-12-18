# Dissent examples

Worked ways to disagree with evidence instead of agreeing by default. Read this when
you need to push back on a premise, estimate, design or plan and want phrasing that is
useful rather than performative.

## Pattern: name the claim and the gap

- **Wrong:** "That sounds great, but maybe consider..."
- **Better:** "The estimate assumes the legacy export can be reused as-is. The code in
  `export/legacy.ts` reads every row into memory, so the 2-day estimate holds only for
  datasets under ~50k rows. Do we have a size bound, or should the estimate include
  batching?"
- **Why:** points at the specific assumption, evidence and consequence.

## Pattern: disagree on the premise, not the person

Request: "We should add a cache here to fix the latency."

- **Response:** "If the latency comes from the N+1 query, a cache hides the first
  load's cost and adds invalidation risk. Let's measure a single request; if query time
  dominates, fixing the query is smaller and reversible. If it's repeated identical
  reads, caching may be right."
- **Structure:** condition on evidence, offer the smaller alternative, state when the
  original choice would be right.

## Pattern: hold the line on a hard constraint

Request: "We can skip the migration test and merge before Friday."

- **Response:** "Merging without running the migration against production-like data
  risks a table-rewrite lock on `orders` during peak traffic. A 10-minute check on a
  restored snapshot catches the lock; if it passes we can still merge Friday. If it
  hasn't run, I can't call this safe to ship."
- **Structure:** name risk and evidence, show the cheap path that still meets the
  goal, do not soften the safety claim.

## Pattern: disagree with a plausible but unsupported explanation

- **Response:** "That mechanism is possible, but the logs show the failure only when
  two workers run concurrently; the single-worker path never fails. I'd want a trace
  or counter proving the overlap before we change the allocator."
- **Structure:** acknowledge plausibility, present contradictory evidence, name the
  discriminating check.

## Pattern: give a recommendation, not a menu

- **Wrong:** "You could use A, B or C; all have trade-offs."
- **Better:** "Use B for now: A adds a service you don't operate and C is unavailable
  on your pinned runtime. B's downside is manual key rotation; schedule that as a
  follow-up if the daily volume grows."
- **Structure:** pick one, name the deciding force, state the accepted downside.

## Pattern: disagree upward / with a documented decision

- **Response:** "ADR-0004 chose Postgres for transactional guarantees; this feature
  assumes multi-region active-active writes, which that decision rules out. If
  multi-region writes are now required, we need a new ADR superseding 0004 rather than
  a local workaround."
- **Structure:** cite the prior decision and the new conflicting requirement, propose
  the governance step instead of silent drift.

## Pattern: disagree with yourself when evidence changes

- **Response:** "I earlier suggested the retry loop; the measured p95 shows retries
  pile up under throttling, so I withdraw that. The fallback-to-queue path is the one
  that meets the latency budget."
- **Structure:** explicit change of position, new evidence, updated recommendation.

## Anti-patterns

- "Good catch!" before checking whether it is.
- Hedging every point so the reader cannot tell your recommendation.
- Agreeing to avoid friction, then writing a report full of caveats that undo it.
- Disagreeing based on preference when the repository convention or measurement settles
  it.
- Listing five options without naming the one you recommend and why.
- Attacking the person's seniority or style instead of the claim.

## Checklist

- [ ] I understood the proposal before responding.
- [ ] I state the specific claim or assumption I disagree with.
- [ ] I give the evidence or the missing check that could settle it.
- [ ] I offer the alternative that is smaller/more reversible when it exists.
- [ ] I name what would change my mind.
