# Modeling patterns

Lookup material for `tla-plus` when choosing what to model and how to read the result.
Use these patterns as starting shapes, not as verified specifications; every model
needs its own assumptions, bounds and properties.

## 1. Mutual exclusion

Question: can two processes be in the critical section at the same time?

- Variables: each process's program counter or state, flags, and a turn/shared lock.
- `Init`: every process is outside the critical section and the lock state is valid.
- `Next`: every allowed step of every process, including retries and stuttering.
- Safety invariant: at most one process has `state = "critical"`.
- Liveness: a requesting process eventually enters, under an explicit fairness
  assumption.
- Check: remove fairness or a step to see which interleaving breaks liveness or
  safety; compare the bound on process count against the claim being made.

## 2. Bounded producer-consumer

Question: does the queue stay within its capacity without losing or duplicating items?

- Variables: a bounded sequence or queue, producer/consumer positions, item identities.
- Transitions: enqueue when the queue is not full, dequeue when it is not empty;
  crashed or retrying producers need their own states.
- Safety invariants: capacity bound, no duplicate item, no item delivered twice, items
  preserved.
- Liveness: a produced item is eventually consumed, under fairness on consumer steps.
- Check: small capacities and item counts often expose lost-wakeup and overflow
  mistakes; widen only when the small model passes.

## 3. Request-response with retries

Question: when a reply is lost or a request is retried, does the protocol keep the
contract's ordering, idempotency and duplicate-suppression promises?

- Model the client, server, channel and deduplication state separately.
- Include loss, duplication, delay or reordering as explicit nondeterministic steps
  when the contract must tolerate them.
- Properties: at-most-once effect, eventual response under bounded retries or fairness,
  and agreement between caller-visible state and server state.
- Keep the contract's observable promises here; the payload shape belongs to
  `api-contracts`.

## 4. Replicated state or leader protocol

Question: do replicas agree on the committed sequence under the stated failure model?

- Variables: replica logs or state, term/view number, leader identity, messages in
  flight.
- Transitions: client request, leader propose, follower accept, timeout and election,
  reply or commit.
- Safety invariants: committed entries agree across replicas; a stale leader cannot
  commit; terms never decrease.
- Liveness: a new leader is eventually elected and progress resumes, under explicit
  failure and fairness assumptions.
- Beware of modeling a protocol whose failure assumptions you have not written down:
  a guard omission often looks like a protocol bug.

## 5. State machine with concurrent events

Question: can two events drive the system into an illegal state or lose an update?

- Start from the state machine, not from the implementation method names.
- Each event is a transition with a guard and an effect; shared state and per-actor
  state stay distinct.
- Check invariants such as legal-state predicates, referential consistency and
  monotonic counters.
- Add a liveness property only when the requirement says something must eventually
  happen; safety alone does not express progress.

## Reading a counterexample

1. Read the trace as a sequence of states; identify the first state where the property
   fails.
2. Identify which transition produced it and which actor executed it.
3. Classify the cause: design defect, missing environment assumption, overly weak
   property, model bound or a modeling mistake that permits an impossible step.
4. Reproduce with the smallest bounds that still show the failure; then rerun the fixed
   model and widen it deliberately.
5. Report the trace summary, the cause and the limits of the fix.

## Small-model checklist

- Are constants and bounds explicitly recorded?
- Does every variable change (or stutter explicitly) on every step?
- Are environment failures or nondeterministic choices that the design must tolerate
  included?
- Is fairness stated only where a liveness property needs it?
- Could the property pass trivially because of an over-constrained `Next` or tiny bounds?
- What remains outside the model: code, real timing, probability, unbounded values?
