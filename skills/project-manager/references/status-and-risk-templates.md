# Status and risk templates

Fill-in templates for the work register, scope ledger, status answer and risk/blocker
records used by `project-manager`. Keep them short and limited to the facts the current
workstream needs; do not invent estimates, dates or trackers the user did not ask for.

## Work register

```text
Workstream: <objective in one sentence>
Outcome reference: <define-the-outcome summary or link>

| Item | State | Scope | Depends on | Blocker | Closing check / evidence |
| --- | --- | --- | --- | --- | --- |
| <deliverable> | proposed / in progress / blocked / done / dropped | committed / parked | <item or external> | <who/what needed or —> | <command/artifact that proves done> |

States are exclusive. "Done" requires the closing check/evidence; code existing
without verification is "in progress".
```

## Scope ledger

```text
Committed (required by this request):
- <item> — required because <request/acceptance criterion>

Parked (noticed, not required):
- <item> — suggested follow-up; not started

Changes today:
- Added: <item> — reason: <new requirement/decision>
- Removed/parked: <item> — reason: <scope decision>
```

## Status report

```text
Status — <workstream> (as of <date/time or event>)

Done and verified:
- <deliverable> — <evidence: check/commit/artifact>

In progress:
- <item> — <what remains>; closing check <...>

Blocked:
- <item> — blocked on <specific dependency/person/decision>; next step to unblock

Parked / dropped:
- <item> — reason

Next action:
1. <single most useful next action or decision needed from the user>
```

Rules: use verified status only; name the blocker explicitly; do not convert blocked
work into "in progress"; include at most the next action, not a wish list.

## Risk record

```text
Risk: <plausible event in concrete terms>
Impact: <what it would break or delay>
Likelihood/evidence: <why plausible; signal or precedent>
Trigger to watch: <checkpoint/metric/event>
Mitigation / contingency: <what we do now / if it happens>
Owner: <who watches or decides>
```

Examples:
- Risk: "The external payment sandbox rejects test cards after 22:00 UTC maintenance."
  Trigger: first integration test run; mitigation: run before window, fallback mock
  with contract parity.
- Risk: "The migration alters a column read by an old worker during deploy." Trigger:
  deploy order check; mitigation: expand-only migration and dual-read window.

## Dependency / blocker record

```text
Dependency: <needed input/artifact/decision>
Provided by: <person/team/system>
Needed by: <item/milestone>
Status: pending / received / failed
What can proceed meanwhile: <independent item(s)>
How it is cleared: <action/owner>
```

If no independent work remains, report the workstream blocked; do not manufacture
progress. Escalate a blocker the user can clear as soon as it is known.

## Closing checklist

- [ ] Every item has a terminal state: done with evidence, dropped with reason, or
      handed off with owner and next step.
- [ ] Scope ledger explains anything added or removed since the request.
- [ ] No estimates, dates or tracker artifacts were invented beyond what the user or
      repo defines.
