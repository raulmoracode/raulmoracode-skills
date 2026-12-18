# Implementation plan template

Fill-in plan for `plan-before-coding`. Read this when a task has multiple steps,
dependencies or uncertainty. Delete sections that do not apply; keep the plan short
enough that it stays current, and revise it when reality differs.

## Plan skeleton

```markdown
# Plan: <short outcome>

**Outcome:** One sentence: what is true when done.
**Failure looks like:** One sentence: the observable wrong state.
**Constraints:** API/schema compatibility, runtime, data, security, scope limits.
**Non-goals:** What this task deliberately does not do.

## Steps

| # | Step | Depends on | Files / surfaces | Done when | Verification |
| --- | --- | --- | --- | --- | --- |
| 1 | <action> | — | `path/` | <observable result> | <command/check> |
| 2 | <action> | 1 | `path/` | <observable result> | <command/check> |

## Order and dependencies

Why this order; what must not run in parallel; what can be parallelized.

## Risks and unknowns

| Risk / unknown | Impact if wrong | Probe or mitigation | Trigger to redesign |
| --- | --- | --- | --- |

## Verification strategy

- Checks that must pass before completion: <exact commands>
- New tests or manual checks required: <what proves the new behavior>
- Regression surfaces to watch: <surface and how to check>

## Rollback / recovery

How to back out or disable the change; whether data written makes code rollback unsafe.

## Out of scope

Adjacent work noticed during planning that does not belong in this change.
```

## Step quality test

A step is ready when you can answer all four:

1. **What changes?** Exact file, module, migration or artifact (or a discoverable path).
2. **What proves it?** A command, test or inspection that could fail.
3. **What does it depend on?** None or named prior step/output.
4. **Does the tree still work after it?** If a step must leave the system broken,
   split it around an additive seam or feature flag.

If a step says "handle X properly" without a file or check, it is a milestone, not a
step. Split it or turn it into an explicit open question.

## Ordering patterns

- **Additive before destructive:** add new column/function/flag → migrate consumers →
  remove old path.
- **Foundation first:** schema/types/interfaces before callers, but not before their
  contract is agreed.
- **Seams first:** extract/test around existing behavior before rewriting internals.
- **Risky unknown first:** run the cheapest discriminating probe before planning
  dependent steps in detail.
- **Parallel only on disjoint write surfaces:** see `subagent-task-as-crazy`.

## When to revisit

Update or stop the plan when:

- A step's verification fails for a reason not covered by the risk table.
- A dependency or hidden constraint surfaces that changes the design.
- Scope changes (new requirement or dropped requirement).
- The estimated step turns out to be three steps.

Record deviations in the final report instead of silently rewriting history.
