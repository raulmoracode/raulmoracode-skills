# Show-your-work update examples

Examples of decisions, assumptions, failures and changed plans made visible while
working, without narrating every tool call. Read this when you are about to make a
non-obvious choice, rely on an assumption, or hit a failed check that changes the plan.

## When to post an update

- A decision changes the shape of the work (approach, scope, migration path, risk).
- You rely on an assumption the user could correct cheaply.
- A check fails or cannot run and affects what you can claim.
- You deviate from the request or from an earlier stated plan.
- You discover a constraint that makes the original plan invalid.

Do not post an update for routine progress ("now reading file X", "running tests")
unless the user asked for a running commentary.

## Good update examples

**Assumption that affects correctness**

> I'm assuming the CSV upload endpoint should reject duplicate emails row-by-row
> rather than failing the whole file, based on `imports/README.md` which says partial
> imports are valid. If the whole file must be atomic, say so; it changes the
> transaction boundary.

**Plan change after discovery**

> The plan said to add the column nullable and backfill in one migration. The
> `orders` table has ~40M rows and the migration tool runs each file in a single
> transaction, so I'm splitting DDL and backfill into two migrations with batched
> updates, per `database-engineering/references/migrations.md`. This adds one step but
> avoids a long lock.

**Failed check**

> `npm test` failed in `tests/checkout.test.ts` on the clean tree (before my edit):
> 2 failures in `calculateTax`. I'm treating those as pre-existing and will report my
> own test results separately. The build and lint checks pass.

**Unverified step**

> I couldn't run the browser end-to-end test because Playwright browsers are not
> installed in this environment. Unit and integration suites pass; the keyboard flow
> is unverified until `npx playwright install` is available.

**Scope deviation**

> While fixing the login bug I found the same missing guard in the signup handler.
> Fixing it there too would widen the diff beyond the issue; I'm leaving it and
> noting it as a follow-up. Say the word if you want it in this change.

**Decision with trade-off**

> For the config reload, I chose file-watch over polling because the project already
> depends on `chokidar` and the platform supports native events. The trade-off is
> behavior on network filesystems; if deployments run on NFS, polling is safer. I'll
> note that limitation in the PR.

## Format that stays ready

```text
Decision: <what changed / chosen>
Why: <evidence or constraint>
Trade-off / cost: <what it gives up>
Needs from you: <specific answer or "none">
```

Keep updates to a few lines. Put full evidence in the final report or PR body; the
update just prevents expensive misunderstanding.
