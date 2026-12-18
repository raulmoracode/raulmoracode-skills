# Semver decisions

Decision guide for choosing major/minor/patch under Semantic Versioning, and for
pre-release/deprecation sequencing. Read this under `release-engineering` when deriving
a version from the change surface. Follow the project's documented scheme if it differs;
document the reasoning when ambiguous.

## Core rules

- **MAJOR** — incompatible change to the public contract: removed/renamed public API,
  changed wire/persisted format that existing consumers cannot read/write, removed
  supported runtime/platform, changed error/exit semantics callers depend on, stricter
  validation rejecting previously valid input.
- **MINOR** — backward-compatible new capability: new endpoint/flag/field/command,
  additive optional parameter with compatible default, new supported runtime, new
  feature. Also deprecation (warn) while keeping old behavior.
- **PATCH** — backward-compatible corrections: bug fixes, docs/metadata, performance
  improvements with no behavior contract change, security fixes that don't alter normal
  interface for unaffected callers.

## Decision tree

1. Does the change remove, rename, tighten or change the default/meaning of anything a
   consumer currently relies on? → **MAJOR**.
2. Does it add something new without changing existing behavior for consumers who do
   not opt in? → **MINOR** (or MAJOR if it changes required behavior/validation).
3. Does it only fix incorrect behavior or improve internals while preserving documented
   contract? → **PATCH**.
4. Ambiguous between levels: choose the higher level and record why in changelog/PR.
   Breaking changes are never hidden in a patch.

## Scope of "public contract"

Public API contracts include: HTTP endpoints and fields, events/messages, CLI commands
and flags/exit codes, config keys and defaults, environment variables, file/persisted
formats, exported library symbols/types, protocols and plugin interfaces. Internal
code with no deployed/exported consumers follows the project's release discipline but
need not bump the public major for invisible refactors.

## Pre-release and build metadata

Precedence: `1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-beta.1 < 1.0.0-rc.1 < 1.0.0`.
- Pre-releases of a future major (`2.0.0-rc.1`) signal breaking changes clearly.
- Do not move pre-release tags after publishing; publish a new pre-release identifier.
- Build metadata (`+build.123`) does not affect precedence; avoid relying on it for
  ordering.

## Deprecation and migration sequence

1. **Minor** release: introduce replacement, keep old path working, mark deprecated in
   docs/changelog/runtime warnings where applicable, state removal target.
2. **Major** release: remove deprecated path; document migration and changed behavior
   prominently in changelog with `BREAKING` section and upgrade steps.
3. Security fixes: patch current supported lines; if incompatible fix requires major,
   coordinate advisory and migration notes.

## Common mistakes

| Change | Wrong | Right |
| --- | --- | --- |
| New optional response field | Major (not all consumers ignore) unless strict schema documented; note compatibility | Minor (check tolerant consumers; if strict contract, coordinate) |
| Tighten validation to reject previously accepted input | Patch | Major (or stage warnings first in minor) |
| Change default timeout/limit | Patch | Major (silent behavior change for callers relying on default) |
| New required request parameter | Minor | Major |
| Fix a bug that callers worked around | Patch if documented behavior unchanged; document if behavior changes for workaround users | Usually Patch; if contract changed, major |
| Remove deprecated API | Minor | Major |
| Add new enum value to output | Minor if consumers must ignore unknown; if they fail on unknown, treat as contract change | Major/minor per documented compatibility promise |

Record the classification and evidence in the release note/PR so future maintainers can
see why the version was chosen.
