# Investigation scopes

Use this table to decide how much to read before changing something. Read it when the
task is unfamiliar or when you are tempted to keep reading past the point that would
change your next action. Understanding scales with the change's blast radius and
ambiguity.

## Scope matrix

| Task kind | Read before acting | Stop when | Do not need |
| --- | --- | --- | --- |
| One-line fix in a file you know | The function, its direct callers, current diff | You can explain the change and why it is safe | Whole repository, unrelated modules |
| Small change in a known module | Module source, its tests, local conventions | Tests exist or the verification path is clear | Full architecture, all consumers |
| Unfamiliar module | Module, its direct callers and callees, tests, module README/AGENTS instructions | You can name files to change and checks to run | Every sibling service |
| New feature in existing system | Relevant subsystem, closest analog, wiring/config, tests, docs that describe behavior | You know the analog, entry point, constraints and verification | Entire codebase, all history |
| Cross-cutting or public API change | All in-repo callers, configuration, tests, docs, consumers | You have a consumer list and compatibility plan | Unrelated services with no shared surface |
| Data/schema/migration | Schema/migrations, current data shape, deployment order, rollback path | Data constraints, lock risk and recovery are understood | Application UI unless it consumes the data |
| Security-sensitive change | Trust boundaries, auth/authorization paths, input validation, secrets handling, logs | Exposure ranked and controls located | General style guide review |
| Build/CI/infrastructure | Capture and config files, workflows, env/secrets names, deploy path | You can reproduce checks and know what gates merges | Business logic internals |
| Documentation-only | The section(s) changed, linked facts/sources, existing style | Claims are verified against code or sources | Implementation details unrelated to claims |

## Minimum context checklist

Even for small changes, confirm:

- [ ] Repository instructions read (`AGENTS.md`, `CONTRIBUTING.md`, README, local
      conventions).
- [ ] Working tree state (`git status --short --branch`) and in-flight changes in the
      files you will touch.
- [ ] Closest analog or existing pattern for what you are about to write.
- [ ] Exact check commands that validate this area, and their current status.
- [ ] Public surfaces and configuration keys the change can affect.

## Signals to widen the scope

Stop and investigate deeper when:

- The symbol you are changing is imported by more files than expected.
- The request names something by role and you cannot locate it in one search.
- A "small" change touches a shared helper, schema, config default or auth path.
- Tests fail on the clean tree; establish what was already broken before editing.
- You find generated files, multiple entry points, or more than one package/workspace
  root.
- The project's own instructions contradict what the code does; resolve or report.

Signals to stop reading:

- You can name the files to change, the pattern to mirror, the checks to run and the
  rollback/ownership constraints.
- Further reading would only satisfy curiosity, not change the edit or verification.

## Recording what you found

When handing off to implementation or a plan, summarize in a few lines: root/project
identity, relevant files, closest analog, check commands and any unresolved unknowns.
That summary is the bridge to `plan-before-coding` and prevents re-reading the same
context later.
