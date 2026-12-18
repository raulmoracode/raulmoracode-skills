# Recovery recipes

Command recipes for recovering work after a destructive Git operation or an interrupted
history rewrite. Read this when the repository state is already damaged. Always
inspect with read-only commands before running a recovery command; preserve the state
you find.

## First move: inspect before touching

```sh
git status --short --branch
git reflog --date=iso -20
git stash list
git branch -a -vv
git worktree list
```

`reflog` records where `HEAD` and branches pointed recently; it is the primary recovery
source. Do not run `git gc`, `prune` or another destructive command while recovering.

## Recover a lost commit or reset

```sh
# Find the pre-reset position
git reflog -10
# Create a branch at the old commit instead of moving HEAD blindly
git switch -c recovered/<slug> <sha>
# Inspect before merging or cherry-picking
git log --oneline --decorate <sha> -5
git diff <sha> HEAD --stat
```

- `git reset --hard` moved the branch: create a recovery branch at the old SHA from
  `git reflog`, then compare and reset/cherry-pick deliberately.
- Uncommitted tracked changes destroyed by `reset --hard` or `checkout -- <path>` are
  not in the reflog; check editor local history, stash, or IDE backups and say plainly
  when they cannot be recovered.
- Untracked files removed by `git clean -fd` are normally unrecoverable. Check OS
  snapshots/backups before declaring loss.

## Recover a deleted branch

```sh
# The branch tip is usually in the reflog of HEAD or the branch
git reflog --all | grep <branch-name> | head
# Or find dangling commits if it was never checked out
git fsck --no-reflogs --lost-found | head
git switch -c <branch-name> <sha>
```

Stop and verify the recovered commit's tree (`git show --stat <sha>`) before trusting it.

## Recover a stash

```sh
git stash list
git stash show -p stash@{0}
git stash apply stash@{0}   # keeps stash in list
git stash pop stash@{0}     # removes it after successful apply
```

If `pop` had conflicts, resolve them and do not drop the stash until the tree is clean
and the change is verified. A stash dropped accidentally may appear in
`git fsck --unreachable` as a dangling commit; recover it by creating a branch at that
SHA.

## Abort or recover from an incomplete operation

```sh
git status                      # shows operation in progress
git rebase --abort
git merge --abort
git cherry-pick --abort
git revert --abort              # if supported and in progress
git am --abort
git rebase --skip               # only when the current patch is known to be applied
git rebase --continue           # after resolving conflicts and staging files
```

After aborting, re-read `git status --short --branch` and `git log --oneline -5` to
confirm the repository returned to the expected tip. If a `--continue` leaves a mess,
abort to the pre-operation state and use `git reflog` / `ORIG_HEAD`.

## Recover from a bad rebase

```sh
# The pre-rebase tip is in ORIG_HEAD and reflog
git show --stat ORIG_HEAD
git switch -c recovery/<slug> ORIG_HEAD
# Compare with the rewritten branch
git log --oneline --left-right <recovery-branch>...<current-branch>
```

Do not force-push the rewritten branch until you verify no commits were lost and any
remote that already has the old history is accounted for.

## Recover a force-pushed remote branch

- Ask whether anyone else has the old tip locally (`git reflog` in their clone, or a
  fork/PR ref).
- Check the remote provider's activity or PR refs if available.
- Never assume the local reflog contains remote-only commits; state honestly when the
  old tip is unrecoverable.

## Detached HEAD recovery

```sh
git status
# If you made commits in detached state, point a branch at them
git switch -c rescue/<slug>
# If you only want the previous branch
git switch -
```

## Recovery checklist

- [ ] Read `status`, `reflog`, `stash list` and branch list before acting.
- [ ] Created named recovery branches rather than relying on anonymous SHAs.
- [ ] Verified the recovered tree or diff before merging or pushing.
- [ ] Confirmed the recovered state with `git status` and `git log`.
- [ ] Did not run destructive cleanup (`gc`, `prune`) during recovery.
- [ ] Reported exactly what was recovered, what could not be, and why.
