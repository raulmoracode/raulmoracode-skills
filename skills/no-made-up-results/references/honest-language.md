# Honest language

Phrases for reporting what actually happened, with evidence grade attached. Read this
when writing status, test results, verification claims, file descriptions or final
reports and you are tempted to round up certainty.

## Evidence ladder phrases

| Evidence rung | Say | Do not say |
| --- | --- | --- |
| Observed & checked (command run in this session) | "Ran `<command>`: 24 passed, 0 failed." | "Tests pass." (implies full suite) |
| Observed (read file/output) | "`path:line` shows `timeout=30`." | "The timeout is 30 seconds." (without source) |
| Inferred | "The failure is likely caused by X because Y; not yet reproduced." | "X causes the failure." |
| Assumed | "Assuming the staging DB matches production schema; not verified." | "The schema is the same." |
| Unknown | "I couldn't verify X; no access to the service/credentials." | Omitting the gap or guessing |

## Status words that need backing

- **Fixed** — the reproduction was re-run and passes, with regression test if
  applicable. Otherwise: "reran reproduction: now returns 200" or "fix implemented; not
  verified against production".
- **Tested** — name which checks ran. Otherwise: "typecheck passed; unit tests not run".
- **Verified** — state what was verified (endpoint, browser, file digest) and under
  which conditions.
- **Complete** — all acceptance criteria confirmed. Otherwise list the open criterion.
- **Compatible** — tested old/new against the recorded corpus; otherwise "not compared
  against previous behavior".
- **Reproducible** — rebuilt and compared; otherwise "reproducibility not tested".
- **Deleted / cleaned** — checked the file/process no longer exists; otherwise say what
  was done instead.
- **All pass** — full suite command result; name the result and scope.
- **Safe** — do not claim safe; state which risks were checked and which remain.

## Before/after phrasing

- "Changed X" (code facts) versus "Fixed Y" (requires verification).
- "Should work" is banned from a report; say "not verified" or run it.
- "No errors observed" — name what was run. Absence of error in a narrow check is not
  proof across the system.

## Reporting limitations without hiding

- "Tests passed; manual accessibility screen-reader check not run (no screen reader
  available)."
- "Migration validated on a 10k-row copy; production has ~4M rows, so lock duration is
  not verified."
- "The fix addresses the failing test; whether the same bug affects the batch importer
  was not investigated."

## Anti-patterns

- Hedging irrelevant details while hiding the one unverified assumption that matters.
- Claiming a check ran by reading the test file instead of executing it.
- Summarizing a failed command as "mostly working".
- Describing a mock or unit test as end-to-end verification.
- Reporting generated/assumed values as measured.
- Using "should", "probably", "seems" about facts you could have checked cheaply.
