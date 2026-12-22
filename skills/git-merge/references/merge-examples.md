# Merge examples and report template

Read this when producing the merge report or checking how worked examples apply the
rules and gates in `references/merge-standard.md`.

## Report template

```markdown
## Merge report

- PR: #<number> <title> — <url>
- Repository: <owner/repo>
- Base ← head: <base> ← <head-branch>
- Authorization: <what was asked and by whom, if known>
- Profile: catalog | repository | mixed (explain)
- Head SHA: <pinned-sha> (authorized at <authorized-sha>; reviewed at <reviewed-sha> where required)
- Method: merge commit | squash | rebase | merge queue | auto-merge
- Method source: <policy path and sentence, or "catalog default">
- Conflicts resolved: none | <base> integrated into <head> as <resolution-sha>, checks re-run: <result>
- Hard gates: <each gate and its observed value>
- Catalog gates: <title, body, Closes, labels — or "not applicable">
- Merge result: <state>, merge commit or landed commit <sha>, <timestamp>
- Commit message: <verified subject and body, or the discrepancy>
- Issues: #<n> <closed | still open> ...
- Checks on the merge commit: <observed status>
- Deploy triggers: <observed workflow runs | none observed>
- Branch: <remote present | removed by repository auto-delete>; local branch untouched
- Local repository: not fetched, not switched, not updated
- Deviations: none | <the five-field record>
- Not done: approval, label changes, branch deletion, local sync, deployment success
```

The report never contains a merge commit, issue state or workflow result that was not
read from a command. If a value could not be read, the field says so.

## Worked examples

### Normal merge commit

PR #412, `feat: add user authentication`, is open against `main` from
`feat/412-user-authentication`. The repository allows all three methods but documents
none, so the catalog default applies: merge commit. Preflight shows a clean merge state,
the required checks passing, one approval on head `<head-sha>`, and the user's request
names #412 at that SHA. The title and body are written to a temporary body file, and the
merge runs with `--merge --match-head-commit <head-sha>`. The command returns success;
`gh pr view` then reports `MERGED` with merge commit `<merge-sha>`. The commit subject is
the PR title, the body carries summary, testing, risk and `Closes #412`, and the second
parent is `<head-sha>`. Issue #412 is `CLOSED`. A workflow run appears on the merge SHA
in `queued` state and is reported as queued, not as a deployment. Auto-delete is off, so
the remote branch remains; the local branch was never touched. The report records no
deviations.

### Documented squash override

`CONTRIBUTING.md` says "Squash and merge only", and the repository settings allow only
squash. The default merge commit is unavailable, so squash is the documented policy, not
an improvisation. The PR title and body are already in final form because they become
the squash commit's subject and body. The merge runs with `--squash --match-head-commit
<sha> --subject "<PR title>" --body-file <body>`. Post-merge verification reads the
squash commit's message and confirms the issue closed. The report names the policy
source and states that the branch's individual commits were not preserved.

### Missing labels stop

A catalog-profile PR carries `type:fix` while its branch is `feat/...` and its title is
`feat: ...`; the diff adds a migration but there is no `needs-migration` mark. Preflight
fails the label gate before any merge command runs. The report names the mismatched type
and the missing mark, and routes the fix to `git-workflow`. This skill does not apply
the label, does not edit the title and does not merge. The PR stays open.

### Head SHA changed stop

The user authorized the merge at `<sha-a>` and the approving review is also on
`<sha-a>`. A new commit `<sha-b>` arrives before the merge. The current `headRefOid` is
`<sha-b>`, so the authorized SHA, the reviewed SHA and the current head no longer
agree. The skill stops without running the merge. Passing `--match-head-commit <sha-a>`
would only make the command refuse; the correct action is a new review and a new
authorization for `<sha-b>`. The report says exactly which SHA was approved and which
one is now at the head.

### Conflicting PR resolved by git-merge

PR #418, `feat: add billing export`, is open against `main` from
`feat/418-billing-export`, and the user asks to merge #418. Preflight reads
`mergeable: CONFLICTING` and `mergeStateStatus: DIRTY` because `main` changed the same
export serializer after the branch was cut. The skill does not stop and does not ask the
user to resolve the conflict. In a temporary worktree it fetches `main` and the PR head,
merges `main` into `feat/418-billing-export`, reads both serializer changes and the PR
and issue records, combines the new export option with the new validation, removes every
conflict marker, and runs the serializer tests. It commits
`feat: resolve conflicts with main` and pushes with a normal `git push`. Preflight runs
again on the new head `<resolution-sha>`: required checks pass, the required approval is
present on `<resolution-sha>`, mergeability is `MERGEABLE`, and the head pin records
`<resolution-sha>`. The merge runs with `--match-head-commit <resolution-sha>`; the
report records both the original authorized SHA and the resolution commit. If the
repository requires a fresh approval on the new head and it has not arrived yet, the
skill stops and reports that #418 awaits review; it never asks the user to resolve the
conflict and never merges an unreviewed head.

### Batch merge

The user names #10, #11 and #12. #10 is preflighted and merged, then verified. #11 is
preflighted again from scratch: its base now contains #10, its checks may be pending and
its branch may conflict with the landed change. If it conflicts, the skill resolves the
conflict itself by integrating the updated base into #11's head branch with a normal
commit and push, then re-runs preflight on the new head. If checks are pending, wait; if
a required gate still fails, stop and report #11 and leave #12 untouched. Once #11 merges
and is verified, #12 is preflighted the same way, resolving any conflict #12 has with the
landed #10 and #11. The report has one section per PR, and each section carries its own
pinned SHA, any resolution commit, method, gates and merge result. One successful merge
never authorizes skipping the next PR's preflight.
