---
name: git-branch
description: "Manages Git branches: creates, switches, renames, rebases and deletes them, following the repository's workflow for the base branch. Every branch it creates is named from a mandatory prefix table — feat/, fix/, hotfix/, bugfix/, chore/, refactor/, docs/, test/, style/, perf/, build/, ci/, revert/, release/, spike/, experiment/ — followed by a short, descriptive name in a fixed, checkable format: `<prefix>/<slug>` standalone, `<prefix>/<number>-<slug>` inside the full flow. Use when asked to create or move work onto a branch, to isolate a change, to start from an up-to-date base, or to clean branches up. For the complete code-change flow use `git-workflow`. Keeps one logical change per branch and avoids creating branches the task or repository does not require."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0-1
max-depth: 1
supports: [`git-safe`]
```

Operational metadata only; related skills are conceptual unless listed here.

# Git branch

Branches are cheap to create and expensive to explain away. Most repositories want a
few well-named branches and a readable history; none of them want a pile of one-commit
branches nobody can classify or clean up.

**Core rule:** create a branch only when the task requires isolation or the
repository's workflow requires it. Every extra branch is permanent bookkeeping.

## When to use

- The user asked for a branch, or the change must be isolated from the current one.
- A `git-workflow` run reaches the branch stage: the issue number is mandatory in the
  name, `<prefix>/<number>-<slug>`.
- The repository's policy requires working on a branch: the default branch is protected,
  CI runs per PR, CONTRIBUTING says so.
- Work must be moved, split, or rebased onto a different line of development.

Do not use to: reset, clean or recover → `git-safe`. Open the PR → `git-pr`. Merge a
remote PR → `git-merge`. Inspect the repository before changing it →
`understand-before-acting`.

## Process

### 1. Discover the base and the workflow first

The repository answers the parts it owns. Read it instead of guessing:

- `CONTRIBUTING.md`, `AGENTS.md`, `README.md`, `.github/` — a stated branching policy, a
  PR template, or a merge strategy that implies one.
- `gh repo view --json defaultBranchRef` — the actual default branch, which is not always
  `main` and not always what the README says.
- `gh pr list --state all --limit 30` — what kinds of branches actually get merged here.

Naming is not discovered: every branch this skill creates takes its prefix from the table
in step 4. If a repository's written policy explicitly requires a different naming scheme,
follow that policy and say so; otherwise the table is mandatory.

When the base is invisible and being wrong is costly, ask: a wrong base branch is a
rewrite.

### 2. Decide whether a branch is warranted

Create one when: the change is not going straight to the default branch, several changes
are in flight at once, the work is risky enough to deserve its own review surface, or
policy demands it.

Stay where you are when: the user asked for a commit here, you are on a branch someone
gave you and the work belongs on it, or a branch for this task already exists. Feeling
tidier is not a reason.

### 3. Start from an updated `main`

Every branch starts from an updated `main` — the repository's actual default branch,
verified in step 1 — never from a stale copy: a branch cut from a stale base produces a
PR full of unrelated reverts.

The one exception is genuinely dependent work: a branch that only makes sense on top of
another branch that is not in `main` yet — stacked changes, a follow-up. Base it on the
sibling and say so, and prefer waiting for the dependency to land when the choice is
close.

- Default: `git fetch origin`, then `git switch <main>` and `git pull --ff-only`.
  `--ff-only` refuses to create a merge commit nobody asked for. Then create the branch
  from it: `git switch -c <name> <main>`, or `git switch -c <name>` when you are already
  on it.
- Dependent branch: create it from the sibling, `git switch -c <name> <sibling>`. Its
  pull request targets the sibling until that merges and it is retargeted to `main` —
  `git-pr` owns that update.
- If the tree is dirty, settle it with `git-safe` first: commit, stash with a message,
  or stop and report. Do not branch from a tree carrying work you have not accounted for.

### 4. Name it from the mandatory prefix table

Every branch this skill creates must start with exactly one prefix from this table,
chosen by what the branch contains, followed by a short, descriptive name:

| Prefix | Purpose | Example |
| --- | --- | --- |
| `feat/` | New feature | `feat/user-authentication` |
| `fix/` | Bug fix | `fix/login-error` |
| `hotfix/` | Urgent production fix | `hotfix/payment-crash` |
| `bugfix/` | Bug correction | `bugfix/invalid-email` |
| `chore/` | Maintenance tasks | `chore/update-dependencies` |
| `refactor/` | Code restructuring without changing behavior | `refactor/user-service` |
| `docs/` | Documentation changes | `docs/update-readme` |
| `test/` | Adding or modifying tests | `test/user-service` |
| `style/` | Code formatting and styling changes | `style/format-code` |
| `perf/` | Performance improvements | `perf/optimize-queries` |
| `build/` | Build system or dependency changes | `build/upgrade-vite` |
| `ci/` | CI/CD configuration changes | `ci/update-github-actions` |
| `revert/` | Reverting previous changes | `revert/add-user-auth` |
| `release/` | Preparing a new release | `release/1.2.0` |
| `spike/` | Research or feasibility investigation | `spike/new-search-engine` |
| `experiment/` | Experimenting with a new approach | `experiment/new-cache-strategy` |

The table shows the standalone form; inside `git-workflow` the issue number follows the
prefix, for example `feat/123-user-authentication`, `fix/45-login-error` and
`docs/7-update-readme`.

The format is fixed and checkable — a name either matches the format for its context or
it is wrong:

```text
standalone: ^(feat|fix|hotfix|bugfix|chore|refactor|docs|test|style|perf|build|ci|revert|release|spike|experiment)/[a-z0-9]+(-[a-z0-9]+)*$
full flow:  ^(feat|fix|hotfix|bugfix|chore|refactor|docs|test|style|perf|build|ci|revert|release|spike|experiment)/[0-9]+-[a-z0-9]+(-[a-z0-9]+)*$
```

The one exception is a release version, which keeps its dots and takes the issue number
the same way:

```text
^release/([0-9]+-)?[0-9]+\.[0-9]+\.[0-9]+$
```

`release/1.2.0` is the standalone form and `release/123-1.2.0` is the full-flow form. The
general slug patterns do not allow dots; release is the explicit exception. The context
decides which pattern applies: a name is standalone only when no issue exists. A
standalone description must not begin with a number-only segment; that shape is reserved
for the issue number in the full flow.

When the work starts from an issue, the issue title gives the prefix and the slug, and the
number is inserted after the prefix: `feat: User auth` + #123 → `feat/123-user-auth`. If
the full flow cannot create the issue — no permissions, issues disabled — stop and report;
never fall back silently to a branch without a number.

Rules that never bend:

- Exactly one prefix and one slash: nothing before it, never a second prefix stacked
  (`feat/fix/...` is not a name), and the description is mandatory.
- Characters: lowercase `a-z`, digits and hyphens only — no uppercase, underscores,
  spaces, accents or emojis, and no double or edge hyphens (`feat/user--auth` is out).
  Release versions keep their dots; nothing else does.
- Length: keep the whole name at 50 characters or fewer, including the issue number in
  the full flow, with the description in two to four words. A longer name is usually the
  pull request's job, or two branches wearing one name.
- Names that mean nothing are banned: `wip`, `misc`, `changes`, `updates`, `fixes`,
  `stuff`, `tmp`, `final`, `new`, `-v2`-style suffixes, dates, personal names. If the
  name would fit almost any branch, it is not descriptive.
- The description names the outcome, not the activity — `fix/empty-env-lookup`, not
  `fix/editing-files` — and one logical change per branch: if the name needs an "and",
  it is two branches.
- Stacked work keeps this same format; the dependency lives in the pull request base,
  never in the name (no `fix/x-on-top-of-y`).
- When two prefixes both seem to fit, pick the one that is true: `hotfix/` only for an
  urgent production fix, `spike/` only when the deliverable is the answer rather than the
  change.

Before creating the branch, verify the name: it must be free locally and remotely
(`git branch --list <name>`, `git ls-remote --heads origin <name>`) and a valid ref
(`git check-ref-format --branch <name>`). A name a merged branch already used stays
spent; pick a different meaningful name, never a `-2` suffix.

### 5. Keep it isolated

- Do not merge the default branch into a feature branch mid-work unless the repository
  says to; prefer rebasing before the PR opens.
- Do not add unrelated fixes, formatting sweeps or dependency bumps — `minimal-changes`
  owns that boundary.
- Watch `git log --oneline <base>..HEAD`: that is the list you are actually proposing.

## Check status before you switch

Run `git status --short --branch` before any checkout. A dirty tree either blocks the
switch or carries the changes onto the new branch, where they mix into a change set you
never intended. Settle it with `git-safe` first, or say explicitly what will happen to
those changes if you switch anyway.

## Use a worktree when isolation is genuinely needed

For two long-lived tasks that would otherwise share a checkout, a review that must not
touch your working tree, or a repro that needs to stay runnable:

- `git worktree add ../repo-review <branch>` gives a second checkout beside the
  repository with its own index, leaving the original's uncommitted work untouched.
- Remove it when finished: `git worktree remove ../repo-review`, plus
  `git worktree prune` for stale entries. Never delete the directory by hand; the
  metadata will disagree and later commands will refuse.
- A worktree is not a backup. Uncommitted work inside it is still uncommitted work.

`references/branch-operations.md` gives command recipes for base discovery, creating, renaming, worktrees and cleanup.

## Interaction with other skills

- `git-workflow` — owns the full flow and supplies the issue number; this skill owns branch
  lifecycle. A branch created inside that flow carries the number in its name.
- `git-safe` — owns repository safety and history recovery; every dirty-tree and rewrite
  step here defers to it. This skill owns branch lifecycle; git-safe owns what the
  repository state may be destroyed by.
- `git-pr` — owns opening and updating the pull request once the branch is ready.
- `git-merge` — merges remote PRs but never deletes branches; branch deletion and cleanup
  remain here, with destructive deletion done through `git-safe`.
- `git-issues` — owns the ticket itself and the prefix on its title; a branch born from
  one keeps it. In the full flow the number is mandatory and comes from `git-workflow`;
  outside it, putting an issue number in a branch name is convention, not a reason to
  create an issue.
- `follow-project-conventions` — owns discovering repository conventions at large; here
  it is applied to the base branch and the workflow, not to naming — the prefix table
  fixes that.
- `minimal-changes` — owns diff scope; this skill owns the isolation boundary.
- `git-tree` — renders the branch landscape this skill navigates: prefix grouping is
  organizational, never commit ancestry; use it to see the whole picture before choosing
  a base or cleaning up.

## Anti-patterns

- Creating a branch because it feels safer, then abandoning it half-finished.
- Inventing a prefix outside the table, or stacking two, instead of the one that matches
  the change.
- Creating a branch in the full flow without the issue number.
- Falling back silently to the standalone format when the issue cannot be created.
- Settling for `wip`, `misc` or `changes` as the description; a name that fits any branch
  describes none.
- Branching off another branch when the work does not depend on it; updated `main` is the
  default base.
- Branching from a stale base and opening a PR full of noise.
- Folding a drive-by fix into a feature branch.
- Piling unrelated experiments onto one branch until it has no describable purpose.
- Deleting a branch with `-D` because `-d` refused; `-d` was right.
- Switching with a dirty tree and not noticing what traveled along.
- Reformatting the whole repository on a feature branch "while I was in there".

## Definition of done

The branch name matches the format for its context — standalone `<prefix>/<slug>`, or
`<prefix>/<number>-<slug>` in the full flow, with the release pattern as the only
exception. The report states which format was used, the name includes the issue number
when the full flow requires it, was checked against the 50-character limit, and was
verified free before creation; it starts from an updated `main` — the repository's
verified default branch — or from the sibling branch it genuinely depends on, with the
dependency stated; there are no unaccounted working-tree changes; and
`git log <base>..HEAD` contains exactly the commits this change is meant to contain.
