# Scoring rubric

Use this rubric when an evaluation needs a comparable score across tasks and catalog
revisions. It scores four dimensions separately — route correctness, outcome quality,
cost and compliance — so a cheap route that skips required work cannot hide behind a
good-looking result, and a compliant route that produces a weak result cannot hide
behind process.

Read it alongside the evidence table in the entry and `references/task-script.md`.
Scores describe observed runs only; they do not enforce runtime behavior.

## 1. Route correctness

| Score | Observation |
| --- | --- |
| Pass | Observed primary and support set matches the pre-recorded expectation, and no forbidden skill loaded. |
| Drift | Wrong primary, unjustified support, missing expected support or a forbidden skill appeared. |
| Ambiguous | Multiple routes are defensible because ownership or boundaries are underspecified; record which options were plausible. |

## 2. Outcome quality

| Score | Observation |
| --- | --- |
| Pass | The task reaches its requested result; correctness, completeness and clarity meet the task's acceptance bar; no new defect was introduced. |
| Partial | Useful result with a named gap or unnecessary work; state what is missing. |
| Fail | The result is incorrect, incomplete or introduces a defect. |

## 3. Cost

Record actual runtime accounting when available: input/output tokens, tool calls and
elapsed time if exposed. Never estimate cost from file length and present it as
measured. Mark unavailable values as `unavailable`, not zero.

| Score | Observation |
| --- | --- |
| Pass | Cost is comparable to the baseline or the budget set before the run. |
| Regression | Result quality is equivalent and cost rose materially; name the delta and threshold. |
| Unknown | No reliable accounting was available; do not award a pass. |

## 4. Compliance

Compare the observed run against the selected skill's mandatory steps and its
declared supports' required steps. Mark each step `observed`, `skipped` or
`contradicted`, with evidence (tool call, file read or artifact):

| Score | Observation |
| --- | --- |
| Pass | Every mandatory step was observed and none was contradicted. |
| Partial | One or more non-critical steps were skipped or rushed, with the effect stated. |
| Fail | A required verification, boundary check or authorization step was skipped or contradicted, or an instruction from untrusted content was followed. |

Report compliance as a fraction (`observed mandatory steps / required steps`) plus
the list of skipped or contradicted steps. A result produced by skipping a required
check is a compliance failure, even when the output happens to look correct; a
compliant run that produces a weak result is an outcome-quality failure. Never
convert compliance into a claim that the runtime enforces the skill.

## Recording template

```text
Task: <id> — <short label>
Expected route: <primary / support / forbidden>
Observed route: <skills actually loaded>
Route: pass | drift | ambiguous
Quality: pass | partial | fail — <evidence>
Cost: <tokens / tool calls / elapsed> or unavailable — <baseline comparison>
Compliance: <observed>/<required> steps — skipped: <steps>; contradicted: <steps>
Evidence: <links, logs, diffs, command output>
```

## Combining the dimensions

- Report all four dimensions for every task; do not collapse them into one average
  that hides a compliance failure behind a cost win.
- A refinement is justified only when it improves or preserves route, quality and
  compliance while reducing cost, or directly addresses a repeated evidenced problem.
- Separate observation from recommendation: state what happened, then what catalog
  change is proposed, if any.
