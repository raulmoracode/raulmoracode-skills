# Resume brief template

Fill-in report for resuming work from repository artifacts. Read this when using
`how-was-last-night` to reconstruct state. Keep it short: state first, evidence
second, next step last.

```markdown
# Resume brief

**Repository / branch / HEAD:** `<repo>` @ `<branch>` — `<sha short>`
**Working tree:** clean | dirty (<n> modified, <n> staged, <n> untracked)
**Last verified state:** `<sha>` — evidence: `<command/test result or artifact>`
**Confidence:** high | medium | low — why

## Where the work stands

- <Completed and committed item> — `<sha>`.
- <Completed but uncommitted change> — `<file>`; owner/why if known.
- <In-progress item> — files touched and state.

## Decisions found

| Decision | Source | Evidence |
| --- | --- | --- |
| <what was decided> | commit/ADR/plan/comment | `<sha>` or `path:line` |

## Open work and blockers

- **Unfinished:** <remaining task from plan/issue/TODO> — intended next check.
- **Blocked on:** <missing answer/credential/review/dependency> — who or what unblocks.
- **Open questions:** <question> — cheapest probe to answer.

## Discrepancies

- <Plan says X, code does Y> (`checkpoint evidence`).
- <Test skipped/TODO added recently> (`path:line`).

## Proposed next step

<One concrete action and why it is safe to start there.>
```

## Evidence rules

- Every line in the brief cites an artifact: commit SHA, file:line, test output,
  stash message, branch name, plan file. No artifact → not recovered.
- "Last verified": newest state with evidence that checks passed; a commit message
  claiming tests passed is a claim, label it so.
- Never run destructive Git commands to reconstruct state; read-only probes only
  (see `references/recovery-commands.md`).
- If working tree is dirty, do not clear it; report what is there and whether it is
  coherent with the branch.
- If history was squashed or shallow, state that decisions before the shallow boundary
  are unavailable.

## Minimum answer to "what were we doing?"

When the user only asks a short question, answer the short version first:

1. Last verified commit and whether the tree is dirty.
2. What the most recent commits/plan claim was in progress.
3. One line on what remains or is blocked.
4. The next step, only if it is unambiguous.
