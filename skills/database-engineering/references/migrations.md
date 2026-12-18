# Database migrations

Lookup patterns for writing or reviewing schema and data migrations. Read this when
the change alters tables, columns, indexes, constraints or existing rows. The entry's
process still decides scope and verification; this file supplies the checklist, SQL
shapes and failure modes.

## Safety checklist

Before applying any migration:

- [ ] The change is a migration file, never manual SQL already applied elsewhere.
- [ ] The migration has a forward path; if a down step exists, it was tested on a
      production-like copy, or the migration is explicitly marked forward-only.
- [ ] Applied migrations are treated as immutable; corrections ship as a new migration.
- [ ] Schema changes (DDL) and data changes (DML) are separate migrations or clearly
      staged.
- [ ] Lock mode and hold time were reviewed for the affected table size; metadata-only
      operations are preferred, and `lock_timeout` bounds lock acquisition waits.
- [ ] New columns on populated tables are nullable or carry a default compatible with
      the constraint; a `NOT NULL` column is added in stages.
- [ ] Indexes on existing large tables are created concurrently where the engine
      supports it, outside a transaction block if required by the engine.
- [ ] Backfills run in bounded batches with checkpoints, progress output and stop
      conditions, not one transaction over every row.
- [ ] The change was tested against production-like data volume and shape, not an empty
      development database.
- [ ] A rollback or forward-fix path is documented and, where cheap, exercised.
- [ ] Application code is deployed in the compatible order: expand before code uses
      the new shape, contract only after old readers and writers stop.

## Forward-only and immutable rules

- **Migrations already applied to a shared environment are immutable.** Edit only
  migrations that have never run outside local development. Editing an applied
  migration creates schema drift between environments that recorded different
  checksums or histories.
- **Rollback in production is usually a new forward migration.** A destructive down
  migration cannot restore data that was dropped or rewritten. Plan the compensating
  migration, or restore from backup with a tested runbook.
- **Never mix DDL and a long DML backfill in one transaction** when the table is
  large; the schema lock is held for the whole scan.
- **Keep the migration tool's history table authoritative.** Use the project's own
  migration CLI and commands; check its `--help` rather than assuming a subcommand.
  Never mark a failed migration as applied by editing the history table by hand.

## Inline SQL patterns

### Add a column safely

```sql
-- Metadata-only on PostgreSQL 11+ with a non-volatile default; still takes an
-- ACCESS EXCLUSIVE lock while the ALTER runs, so bound the wait.
SET lock_timeout = '2s';
ALTER TABLE users ADD COLUMN seat_count INTEGER NOT NULL DEFAULT 1;
```

```sql
-- BAD on a populated table: existing rows would violate NOT NULL unless a
-- default is supplied or the column is added nullable first.
ALTER TABLE users ADD COLUMN role TEXT NOT NULL;

-- GOOD: add nullable, backfill in batches, then set NOT NULL separately.
ALTER TABLE users ADD COLUMN role TEXT;
-- ... batched backfill and validation ...
ALTER TABLE users ALTER COLUMN role SET NOT NULL;
```

Nullability and defaults: check the engine version. A volatile default can force a
table rewrite; a non-volatile default may avoid it but does not avoid the lock.
`CREATE INDEX` without `CONCURRENTLY` blocks writes on large tables; use the
concurrent form outside a transaction where required:

```sql
SET statement_timeout = '0';
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_users_email
  ON users (lower(email));
```

A failed `CREATE INDEX CONCURRENTLY` leaves an invalid index behind; drop it before
retrying and verify the index is valid afterward.

### Expand-contract for a column rename

```sql
-- 1. EXPAND: add the new column, nullable.
ALTER TABLE users ADD COLUMN display_name TEXT;

-- 2. Deploy application: read the old column, write both atomically.
--    Cover every writer, including jobs, imports and admin scripts.

-- 3. BACKFILL in bounded primary-key ranges; one transaction per range.
BEGIN;
SET LOCAL lock_timeout = '2s';
UPDATE users
SET display_name = username
WHERE id > 0 AND id <= 10000
  AND display_name IS DISTINCT FROM username;
COMMIT;

-- 4. VALIDATE parity before switching reads.
SELECT count(*) AS mismatches
FROM users
WHERE display_name IS DISTINCT FROM username;

-- 5. Deploy application: read the new column, still write both during the
--    rollback window.

-- 6. CONTRACT after the window and after old writers are drained:
--    stop backfill workers, move constraints/indexes, deploy code using only
--    the new column, then drop the old column in a separate migration.
ALTER TABLE users DROP COLUMN username;
```

`IS DISTINCT FROM` handles NULL pairs and repairs stale non-NULL values. Copy the
row's current value in the same `UPDATE`; do not write a stale value read earlier by
the application.

### Batched backfill with progress

```sql
-- One committed batch per range; advance bounds from the actual key space
-- (including zero or negative ids when present). Checkpoint only after commit.
BEGIN;
SET LOCAL lock_timeout = '2s';
UPDATE users
SET normalized_email = lower(email)
WHERE id IN (
  SELECT id
  FROM users
  WHERE normalized_email IS NULL
  ORDER BY id
  LIMIT 5000
  FOR UPDATE SKIP LOCKED
);
COMMIT;
```

- Loop externally or with a procedure that commits each batch; never run an
  unbounded `UPDATE users SET ...` in one transaction.
- Record the last completed boundary so a failed run resumes instead of restarting.
- Run a reconciliation query that would fail loudly if rows were missed.

### Remove a column safely

1. Deploy application code that no longer reads or writes the column.
2. Drain background jobs, views and other readers that still reference it.
3. Ship the `DROP COLUMN` in a separate later migration after the code change
   has been live for the rollback window.

If a Django-style separate-state move is needed, remove the field from the migration
state first and drop it in a later migration. Never drop before code is deployed.

## Common failure modes

| Failure | Symptom | Fix |
| --- | --- | --- |
| One transaction rewrites a hot table | Lock queues back up behind the migration | Batch by key ranges, add `lock_timeout` |
| Non-concurrent index on a busy table | Writes block for minutes | `CREATE INDEX CONCURRENTLY` and verify validity |
| Editing an applied migration | Environments drift or checksum fails | New migration forward; never rewrite history |
| `NOT NULL` added with no default to a populated table | Migration fails on existing rows | Add nullable, backfill, validate, then set `NOT NULL` |
| Dropping a column before code stops using it | Application errors after deploy | Expand-contract: remove code first, drop later |
| Testing only on an empty database | Lock and duration surprises in production | Test against production-like volume and shape |
| Down migration expected to restore data | Dropped rows are unrecoverable | Forward-fix migration or verified restore runbook |
