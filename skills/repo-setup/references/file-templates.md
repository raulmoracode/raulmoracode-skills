# File templates

Minimal skeletons for the ten standard repository files. Read this when creating a
missing file; fill every placeholder from detection or confirmed owner input. Never
invent a holder, command, handle, contact, license or version. Any value that cannot be
sourced stays visibly marked `TODO(owner)` or is removed.

## README.md

````markdown
# <Project name>

<One paragraph: what the project is and who uses it.>

## Quick start

```sh
<install command that exists in the manifest>
<run/test command that exists in the manifest>
```

## Documentation

- `AGENTS.md` — build, test and contributor workflow
- `CONTRIBUTING.md` — how to propose changes
- `ARCHITECTURE.md` — system boundaries and data flow
- `SECURITY.md` — vulnerability disclosure route
````

## AGENTS.md

```markdown
# AGENTS.md

<One sentence describing the repository and its stack, detected from manifests.>

## Commands

- Install: `<detected command>`
- Test: `<detected command>`
- Lint/typecheck: `<detected command>`
- Build: `<detected command>`

## Conventions

- <Detected convention or link to file that owns it.>

## Boundaries

- Do not edit: <generated/vendor directories if any>
- Before changing <sensitive area>, read `<file>.md`.
```

## CONTRIBUTING.md

```markdown
# Contributing

## Development setup

<Detected setup commands.>

## Changes and review

- Branch naming and commit/PR rules: see the repository's documented workflow
  (`<policy file>`), or state the actual observed convention.
- Run `<detected check command>` before opening a pull request.

## Reporting issues

Use the repository issue templates at `.github/ISSUE_TEMPLATE/` when present.
```

## ARCHITECTURE.md

```markdown
# Architecture

## Components

| Component | Responsibility | Owns |
| --- | --- | --- |
| `<detected directory/module>` | <responsibility from code/README> | <data or interface> |

## Data flow

<Short description of the main request or job path, with entry points.>

## Boundaries and constraints

- <Detected constraint, dependency rule or external integration.>
```

## CODE_OF_CONDUCT.md

Use the contributor covenant text only if the owner chose it; otherwise mark as pending.
Fill the contact from a confirmed address or `TODO(owner)`:

```markdown
# Code of Conduct

## Our pledge

<Use the chosen covenant text verbatim, or state the owner's rule.>

## Reporting

Contact: <confirmed contact or TODO(owner)>.
```

## SECURITY.md

```markdown
# Security Policy

## Reporting a vulnerability

Report privately to <confirmed security contact or TODO(owner)>. Do not open a public
issue containing exploit details.

## Supported versions

| Version | Supported |
| --- | --- |
| <detected version or TODO(owner)> | <yes/no> |
```

## CHANGELOG.md

```markdown
# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]
```

Leave released versions, dates and entries to `release-engineering`.

## LICENSE

Do not generate license text by inference. Ask the owner to choose the license and
holder, then copy the canonical text for that license with the detected year and holder.
If the license is unknown, leave the file absent and mark the decision pending.

## .editorconfig

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = <detected: space or tab>
indent_size = <detected>
trim_trailing_whitespace = true
```

Add per-language sections only where the repository's own files already follow them.

## CODEOWNERS

```text
# Owners confirmed by the repository owner; handles must exist.
<path pattern> <@handle-or-team>
```

If no handle can be confirmed from repository metadata or the owner, leave a
`TODO(owner)` note in the report and do not create fabricated handles.

## Fill rules

- Every command must appear in a manifest, Makefile, task file, CI workflow or README
  that was actually read.
- Every version, license, holder, contact and handle is detected or owner-confirmed.
- A section with no source is removed or marked pending, never padded with "N/A".
- Re-check the generated files after writing; do not overwrite files this skill did not
  create.
