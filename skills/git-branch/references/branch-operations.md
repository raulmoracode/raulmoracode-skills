# Branch operations reference

Command reference for `git-branch`. Read this when you need exact commands for base
discovery, creating, switching, verifying, moving or cleaning up branches. Every
mutating command needs the state check first; if the tree is dirty, settle it with
`git-safe` before switching.

## Discover the repository workflow

```sh
gh repo view --json defaultBranchRef --jq '.defaultBranchRef.name'
git remote -v
git branch -a -vv
git log --oneline --decorate -10
git status --short --branch
```

Read `CONTRIBUTING.md`, `AGENTS.md`, PR templates and recent merged PRs for a written
branching policy before using defaults. If policy differs from the catalog prefix table,
follow written policy and say so.

## Start a branch from an updated base

```sh
git fetch origin
git switch <main>
git pull --ff-only
git switch -c <branch-name> <main>    # standalone: <prefix>/<slug>
# Full flow: <prefix>/<number>-<slug>
```

Stacked branch that depends on an unmerged sibling:

```sh
git switch -c <branch-name> <sibling-branch>
# PR base is the sibling; retarget to main once sibling merges.
```

Check the name before creating:

```sh
git branch --list <name>
git ls-remote --heads origin <name>
git check-ref-format --branch <name>
```

## Move or rename (before push vs after push)

- Before push and no PR exists: `git branch -m <old> <new>`.
- After push or a PR exists: treat rename as a new branch + PR update; do not delete
  remote branches without authorization. Record old prefix and reason in the PR body
  if the type changed post-push.
- Update a stale branch: rebase or merge per repository policy, never force-push a
  shared branch without explicit authorization (`git-safe`).

## Worktrees for isolation

```sh
git worktree add ../<repo>-<task> <branch>
git worktree list
git worktree remove ../<repo>-<task>
git worktree prune
```

Use when two long-lived tasks must not share a checkout or a review must not touch the
current tree. Uncommitted work inside a worktree is still uncommitted work.

## Cleanup

- `git branch -d <name>` deletes only merged branches; use it first.
- `git branch -D <name>` destroys unmerged commits: verify with `git log <main>..<name>`
  and require explicit authorization; recovery via `git-safe` reflog only while objects
  remain.
- Remote branch deletion requires explicit authorization and is not done by `git-merge`.
- Prune stale remote-tracking refs: `git fetch --prune`.

## Pre-switch checklist

- [ ] `git status --short --branch` clean or dirty work intentionally preserved.
- [ ] Base branch identified from remote default or documented policy.
- [ ] Base fetched and fast-forwarded (or sibling dependency stated).
- [ ] Name matches required prefix/format and is free locally and remotely.
- [ ] No unrelated commits are being carried to the new branch.
