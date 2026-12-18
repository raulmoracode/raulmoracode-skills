# Scope creep catalog

Patterns that widen a diff beyond the request, with how they look in a review and how
to handle them. Read this when editing existing code, when a "small" fix keeps
expanding, or when deciding whether an adjacent improvement belongs in the change.

## Catalog

| Creep pattern | Example in the diff | Why it spreads | Usually belongs in |
| --- | --- | --- | --- |
| Drive-by formatting | Whole file reflowed while fixing one line | Formatter run on save/config drift | Separate style commit or follow-up |
| Rename sweep | Renaming a helper used by 40 callers while adding a parameter | "New name is clearer" | Follow-up refactor; keep local new names for new code |
| Dependency upgrade | Lockfile/version bumps riding with a feature | Tool complained or security update noticed | Separate PR unless required by the feature |
| Opportunistic refactor | Extracting a service/class/interface mid-bugfix | Code felt messy while reading | Follow-up, noted in report; keep fix minimal |
| Adjacent bugfix | Fixing a second bug found nearby | "Was in the same file" | Separate issue/PR, or confirm with user |
| Broad error-handling redesign | Replacing all catch blocks while adding one guard | Seen pattern and improved it everywhere | Keep added paths consistent; limit scope |
| Docs rewrite | Updating unrelated README sections, fixing typos across files | Reading docs during change | Only docs made false by this change; report other drift |
| Test suite reorganization | Moving/reformatting test files while adding tests | "While here" | Only new/changed tests; avoid moving helpers unless needed |
| Config or CI tweaks | Adjusting unrelated workflow steps | Debugging needed a local change | Separate change unless required to make checks pass |
| Generated files hand-edited | Editing lockfile/generated client directly | Tool output mismatch | Regenerate via tool; include only if source changed |
| Feature flag/optional param added "just in case" | New option with no caller needing it | Anticipating future use | Add when a real caller requires it |
| Comment cleanup outside touched lines | Deleting stale comments in other functions | Saw they were wrong | Fix comments invalidated by this change; report others |

## Distinguish from required work

In scope when the change forces it:

- **Signature/type changes**: update every caller affected by your new signature.
- **Broken tests/docs**: fixing tests/docs that assert the old behavior you changed.
- **Build/lockfile**: dependency bump only when the feature requires the new version.
- **Formatting on lines you changed** if the repo formatter runs on touched lines
  (follow repo policy, don't reformat untouched files).

## Handling an adjacent finding

1. Name it precisely: file:line, issue and impact.
2. Do not fix it in the current diff unless it is required for correctness or the user
   includes it.
3. Report it in the final response as out-of-scope finding (for security issues, follow
   `security-first` reporting; never publish exploit detail).
4. If the user asks to include it, treat it as a scope change: update issue/PR scope,
   commit separately if possible.

## Review checklist

- [ ] Every changed file traces to the stated task or a necessary consequence.
- [ ] `git diff --stat` shows no unrelated formatting-only files.
- [ ] No manifest/lockfile changes unless required by the task.
- [ ] New helpers/options/interfaces have a real caller.
- [ ] Unrelated findings are listed in the report, not bundled.
- [ ] If scope changed at user request, record that in the PR/issue.
