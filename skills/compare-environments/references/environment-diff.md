# Environment diff

Structured diff template for `compare-environments`. Read this when two environments
behave differently, and fill the same fields by running the same commands in each.
Report differences, not secret values.

```markdown
# Environment comparison

**Environments compared:** <name A> vs <name B>
**Observed difference:** <failing command/output vs passing>
**Revision under test:** <sha/version on both sides>
**Localized variable:** <single difference that reproduces symptom, or "not yet localized">

## Capture commands (run identically on each side)

- OS/arch/kernel: `uname -a`
- Runtime/toolchain: `<runtime> --version`, `<compiler> --version`, package manager version
- Dependencies: lockfile/`npm ls`/`pip freeze`/install snapshot, container image digest
- Config: env var names/presence (redact values), config resolution order and selected
  source
- Permissions/limits: user, capabilities, cgroup/ulimit, filesystem mount mode/reachability
- Starting state: schema version, seed/row counts, cache/queue state, migration status
```

## Diff table

| Dimension | Environment A | Environment B | Matches failing side? | Evidence |
| --- | --- | --- | --- | --- |
| OS/kernel/arch | | | yes/no/unknown | `uname -a` |
| Runtime/toolchain versions | | | | `--version` |
| Dependency resolution | | | | lockfile/install output |
| Container base image / digest | | | | image inspect |
| Env vars: names → set/unset | | | | presence only; values redacted |
| Config file source/precedence | | | | which source chosen |
| Secret presence (not value) | | | | set/unset |
| Locale/timezone/path casing | | | | locale/env |
| Network reachability / DNS / proxy | | | | probe/`getent`/curl status |
| User/permissions/capabilities | | | | `id`, capability list |
| Resource limits (CPU/mem/fd) | | | | cgroup/ulimit |
| DB schema/data snapshot | | | | migration version, row counts |
| Caches/mounted volumes/temp state | | | | paths, sizes, cleared? |

Mark unknown where a value could not be read; do not fill from documentation.

## Reduction record

- Variables that were tested by changing one at a time: <variable → observed result>.
- Smallest difference reproducing the symptom: <variable + evidence>.
- Emulation caveats (if remote behavior emulated locally): <what emulation does not
  reproduce>.
- Remaining unchecked dimensions: <list>.

## Handoff

- If the difference is application code triggered by environment: reproduce locally
  under matching variable → `debug-properly`.
- If configuration source/default/precedence: → `configuration-management`.
- If tooling/runner/platform drift: → `platform-engineer`.
- If production signal needs to distinguish env vs code: → `observability`.

Never print secret values; report only presence, source and whether redaction/rotation
is needed.
