# Diff inspection commands

Commands for reading the real diff before reviewing. Read this when starting a
`review-your-work` pass. Use the repository's actual base branch; for a stacked PR, use
its sibling base. Record which base and commit range you inspected.

## Establish the comparison range

```sh
git status --short --branch
git branch --show-current
git rev-parse --abbrev-ref HEAD
git log --oneline --decorate -10
git merge-base HEAD <base-branch>        # or origin/<base-branch>
```

- Working-tree edits (uncommitted): `git diff` and `git diff --cached`.
- Committed branch changes: `git log --oneline <base>..HEAD` and
  `git diff <base>...HEAD`.
- If the repository has no origin or base is unknown, compare against the parent of
  the first branch commit or the merge-base with the default branch. State the base.
- Force a merge-base three-dot diff for the intended change; two-dot includes unrelated
  base movement that may be out of scope (note it instead of reviewing it as yours).

## Snapshot of the change

```sh
git diff --stat <base>...HEAD
git diff --name-status <base>...HEAD
git log --format='%h %s' <base>..HEAD
git diff --numstat <base>...HEAD
```

Check for unexpected files, large binaries, generated files edited by hand, lockfile
changes without manifest change, formatting-only churn, secrets/env files.

## Reading the diff

```sh
git diff --find-renames --find-copies <base>...HEAD
git diff --color-moved=plain <base>...HEAD     # detect moved code noise
git diff --word-diff=porcelain <file>          # prose/docs changes
git diff --stat --cached                        # staged only
git show <commit>                               # inspect a commit's message + patch
```

For large diffs, read by directory or by logical concern passed to the command; do not
review from the summary alone. Open full files around changed hunks when context is
missing.

## Searching the changed code

```sh
git diff <base>...HEAD | rg -n '^\+.*(TODO|FIXME|console\.log|debugger|password|secret|token)'
rg -n 'changedSymbol' --glob '!node_modules' --glob '!dist'
git grep -n 'oldSymbol' <base>   # compare references before/after
```

Use targeted searches for removed validation, swallowed errors, new dependencies,
commented-out code, hardcoded URLs/keys and error-message changes. Do not paste secret
matches into reports; cite file:line only.

## Test and verification evidence

```sh
git diff <base>...HEAD -- tests/ '*.test.*' '*.spec.*'
git log --oneline <base>..HEAD -- tests/
```

Check that tests were added or updated for changed behavior, regression test fails
before/after if relevant, and no test is skipped or weakened to pass.

## Review notes template

```text
Base: <ref or sha> — range <base>...<head>
Commits reviewed: <n>
Files changed: <n> (reviewed in full? yes/no)
Scope: matches task | contains unrelated changes: <list>
Findings:
- [severity] path:line — <defect, impact, fix>
Verified absent: secrets, debug artifacts, unintended generated files
Checks seen: <commands/results or "not run">
Limitations: <what was not inspected>
```
