# Simplification patterns

Common opportunities to remove complexity from a solution and from the process used
to reach it. Read this when a change feels over-built, when an abstraction has one
caller, or when process steps produce no artifact. Code-level slop patterns and
delete-versus-keep rules live in `unslop/references/slop-catalog.md`; this file focuses
on design and process simplification.

## In code and design

| Pattern | Simplification | Check before |
| --- | --- | --- |
| Wrapper with a single caller that adds no decision | Inline it into the caller | The wrapper doesn't enforce invariants or boundary |
| Config option with one value ever used | Replace with constant / remove option | No deployment overrides it; search config/docs |
| Interface/abstract class with one implementation | Use concrete type; extract seam when second implementation arrives | Tests don't mock through it unnecessarily |
| Generic helper used with one type | Specialize until a real second type exists | No public contract requires generic form |
| Event bus/queue between two in-process functions | Direct call | No async/retry/isolation requirement |
| Cache before measuring hit rate | Remove cache; measure first | No identified repeated expensive reads |
| Feature flag with no owner/removal date | Remove flag and dead branch | Rollout complete; no live percentage needed |
| Custom state machine for 2 states | Boolean/enum plus guard | Not externally observable or complex transition matrix |
| Redundant DTO conversion layer | Pass existing domain type or validate once | Boundary needs validation or serialization isolation |
| Duplicate validation at several layers | Validate once at each trust boundary; internal code trusts its types | Boundary crossing is real; don't remove trust-boundary checks |

## In process

- **Cut optional steps:** If a step produces no artifact and settles no question, drop
  it. (One-line fix does not need a plan; known-cause bug does not need broad survey.)
- **One owner:** Skills, docs and rules each have one authority; remove duplicate
  copies instead of syncing them by hand.
- **Smallest investigation:** Read enough to act; stop when further reading won't
  change the edit or verification.
- **Smallest change:** Solve the stated requirement; note adjacent opportunities instead
  of bundling them.
- **Simplify the plan:** Three bullets for a medium task, not a ten-step checklist.
- **Reduce handoffs:** If the next step is known, do it rather than delegating to a
  process that restates it.

## Decision test for removing something

Before deleting or collapsing, confirm:

1. **Behavior preserved:** No caller or deployment depends on the removed variant.
2. **Boundary respected:** Validation at untrusted boundaries, authorization checks,
   error handling and required compatibility layers stay.
3. **Evidence available:** Tests/checks verify behavior after simplification; if tests
   don't exist, add the smallest check before/with removal.
4. **Reversibility:** Deleting public API or persisted-format handling is not "internal
   cleanup"; mark as breaking and use `contract-and-migration`.

## Anti-patterns

- Adding an abstraction "for future flexibility" with no second use case.
- Keeping dead configuration branches because someone might set them someday.
- Shrinking a diff by hiding logic in a helper with no clear ownership.
- Removing safety checks (validation at boundaries, auth) in the name of simplicity.
- Loading a skill or planning ceremony for a task that needs neither.
- Refactoring unrelated code while simplifying this change (`minimal-changes`).
