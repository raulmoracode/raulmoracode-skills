# Token budget playbook

Concrete habits for spending tokens, tool calls and wall-clock time deliberately.
Read this when a task is getting expensive, when exploring without a stopping rule, or
when repeated reads and broad searches are crowding out useful work.

## Cost drivers to watch

| Driver | Symptom | Cheaper move |
| --- | --- | --- |
| Re-reading the same file | Reading a large file in slices multiple times | Read once in full or use targeted `rg`/`sed` ranges and remember line numbers |
| Broad enumeration | Listing hundreds of files or every line of long output | Narrow by path glob, search pattern, depth or `head` |
| Loading related skills | Several skills loaded "just in case" | One primary owner; add a support only for a stated risk |
| Re-running full suites | Running full tests after doc edits | Run the narrowest relevant check first |
| Repeating context | Restating what the user said or what prior tool output showed | Reference artifacts/files; summarize only decisions and evidence |
| Tool-call round trips | One small command per call when independent | Batch independent reads/greps in one call |
| Huge outputs | Logs, diffs or generated files flooding context | Filter, limit lines, use `--jq`/`rg -n`, save big artifacts and quote excerpts |
| Unbounded search | Grepping the whole monorepo for a generic word | Search exact symbols, add path filters, exclude generated dirs |

## Budget checkpoints

Before a long exploration, state the question and the cheapest artifact that answers
it. Stop when:

- You can name the files to change and the checks to run.
- The next read would not change your next action.
- A search returns the same result as a previous search with different wording.
- A third attempt at the same fix has failed; switch to diagnosis or ask for missing
  context rather than trying more variations.

## Worked habits

- **Batch reads/searches:** run independent `rg`, `git status`, `sed` and file reads in
  one turn; don't wait sequentially when results are independent.
- **Read once, extract facts:** capture exact paths, line numbers and values from one
  full read; avoid re-opening the same file for every edit.
- **Search narrowly first:** `rg "ExactSymbol" path/` before `rg "something"` across
  the root; exclude `node_modules`, `dist`, `_site`, build caches.
- **Prefer artifacts over transcript:** save diff/plan/notes to a temp file or use the
  repository's own tooling; quote only what the next decision needs.
- **Skip ceremony on small tasks:** a typo fix does not need a plan, a decomposition
  or multiple skills.
- **Delegate only when parallel:** independent large modules can be delegated; small
  edits are faster done directly (coordination cost exceeds work).
- **Cache conclusions:** after establishing a fact (for example, the default branch or
  test command), record it in working notes instead of re-deriving it repeatedly.

## When to cut the task

If the requested exploration or refactor grows beyond what an answer needs:

- Restate the single outcome the user asked for.
- Drop optional scope or list it as a follow-up.
- Narrow the search space with a concrete question.
- Choose the smaller solution: one file instead of a refactor, one query instead of a
  migration, one config value instead of a feature.

## Reporting

In the final report, state what was executed and what evidence supports it. Do not
pad with repeated narration of tool calls; the user needs the result, checks and risks.
