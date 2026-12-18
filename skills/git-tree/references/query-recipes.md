# Git tree query recipes

Read-only commands for building the branch landscape in `git-tree`. Read this when you
need local and remote branches grouped by naming prefix, with age, upstream status or
commit info. Never use these to infer merge status beyond what `git`/`gh` reports.

## Inventory branches

```sh
# Local branches with upstream, ahead/behind, last commit
git for-each-ref --format='%(refname:short)|%(upstream:short)|%(upstream:track)|%(committerdate:iso8601)|%(objectname:short)|%(subject)' refs/heads/

# Remote-tracking branches
git for-each-ref --format='%(refname:short)|%(committerdate:iso8601)|%(objectname:short)|%(subject)' refs/remotes/

# Refresh remote refs first (read-only, updates remote-tracking refs)
git fetch --all --prune

# Branches merged into main / not merged
git branch --merged main
git branch --no-merged main
```

## Group by naming prefix

Prefixes follow the branch naming table: `feat/`, `fix/`, `hotfix/`, `bugfix/`,
`chore/`, `refactor/`, `docs/`, `test/`, `style/`, `perf/`, `build/`, `ci/`, `revert/`,
`release/`, `spike/`, `experiment/`. Branch names may include issue numbers:
`feat/123-add-auth`.

```sh
git for-each-ref --format='%(refname:short)' refs/heads/ refs/remotes/origin/ \
  | sed 's|^origin/||' | sort -u > /tmp/branches.txt
awk -F/ '{print $1}' /tmp/branches.txt | sort | uniq -c | sort -rn
```

Unrecognized prefixes or names without `/` are listed under `other/` rather than
guessed. Remote HEAD symbolic refs (e.g. `origin/HEAD -> origin/main`) should be
excluded or labelled separately so they don't show as branches.

## Branch detail table

```sh
git for-each-ref --sort=-committerdate \
  --format='%(refname:short) | %(objectname:short) | %(committerdate:short) | %(authorname) | %(subject)' \
  refs/heads/<prefix>/
```

For a stacked branch, the nearest upstream or base branch (`main`) and divergence:

```sh
git rev-list --left-right --count main...<branch>
git log --oneline main..<branch>
```

## Remote-only and PR association

```sh
gh pr list --state open --json number,title,headRefName,baseRefName,author,updatedAt
gh pr list --state all --head <branch> --json number,state,baseRefName
```

Pair open PRs with their branches when available. Remote branches without a local
checkout can still be inspected with `git log origin/<branch>` after fetch. Do not
delete branches or prune refs as part of building the tree; that is `git-branch`/`git-safe`.

## Output shape

Group by prefix in a tree; grouping is alphabetical naming, never commit ancestry:

```text
Branches (local + origin)
├── feat/ (3)
│   ├── feat/123-add-auth  a1b2c3d  2026-12-10  alice  "feat: add auth flow"
│   └── feat/124-export-csv  9d8e7f6  2026-12-11  bob  "feat: export csv"
├── fix/ (2)
│   └── fix/119-race-timeout  c4d5e6f  2026-12-09  ...
├── docs/ (1)
│   └── docs/70-lookup-planning  1a2b3c4  ...
└── other/ (1)
    └── legacy-hotfix  0f1e2d3  ...
```

Include the commands used and any branches that could not be fetched/inspected (auth,
missing remote) in the report.
