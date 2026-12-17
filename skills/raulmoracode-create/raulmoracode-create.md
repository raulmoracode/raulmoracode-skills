---
name: raulmoracode-create
description: "Guides use of the raulmoracode-create CLI (`@raulmoracode/create`) to scaffold standalone React + Vite or Next.js projects non-interactively: `--yes` and per-prompt flags, defaults, the generated baseline, optional shadcn extras, selectable base docs and .editorconfig, license and holder rules, optional GitHub push, and editor/terminal openings. Use when creating a new React + Vite or Next.js project with raulmoracode-create, when an agent must run the scaffolder without interactive prompts, or when asking what the generated project contains."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0-0
max-depth: 1
supports: []
```

Operational metadata only; related skills are conceptual unless listed here.

# raulmoracode-create

`@raulmoracode/create` is a creation-only CLI that scaffolds a standalone React + Vite or
Next.js project. For agents, run it non-interactively with `--yes` and explicit flags
instead of driving Clack prompts.

**Core rule:** use `--yes` with explicit flags and `--no-open`; do not drive the
interactive prompts or assume the CLI will invent a missing required value.

The non-interactive flags in this skill ship with `@raulmoracode/create` 2.0.0. Check
`raulmoracode-create --version` first; on older versions inspect `--help` before relying
on a flag.

**IMPORTANT:** Read [`references/cli.md`](references/cli.md) for every flag, prompt default
and error rule, and [`references/generated-project.md`](references/generated-project.md)
for exactly what the generated project contains.

## When to use

Use when:

- Creating a new standalone React + Vite or Next.js project with the `raulmoracode-create` CLI.
- An agent must scaffold a project without interactive prompts.
- Checking the CLI's flags, defaults, prompt order, errors or generated baseline.
- Choosing optional shadcn extras, base files, a license/holder or an optional GitHub push.

Do not use to:

- Audit or create standard repository files in an existing repository → `repo-setup`.
- Describe an existing project's layout or behavior → `project-structure` or `how`.
- Design the application architecture being scaffolded → `software-architect`.
- Decide versions, tags or publication for the CLI itself → `release-engineering`.

## Quick start (non-interactive)

```bash
raulmoracode-create --yes \
  --framework vite \
  --name my-app \
  --license MIT \
  --holder "Jane Doe" \
  --no-open
```

- `--yes` never prompts. Defaults: framework `vite`, no GitHub URL, no extras, all base files, license `MIT`, no editor/terminal openings.
- `--yes` requires `--name <project>` and, unless `--license None` is used, `--holder <name>`.
- Supplying an individual flag skips only its prompt; the remaining values still prompt unless `--yes` is set.
- Invalid flags fail fast with an English error and exit code `1` before any file is written.

## Common agent invocations

```bash
# Next.js with the Raulmoracode registry (implies shadcn), local-only
raulmoracode-create --yes --framework next --name dashboard \
  --license Apache-2.0 --holder "Acme Inc" --extras registry --no-open

# Minimal docs: only CONTRIBUTING.md and .editorconfig; no license file
raulmoracode-create --yes --name scratch --license None \
  --base-docs contributing,editorconfig --no-open

# Interactive mode without opening windows
raulmoracode-create --no-open
```

## Flags at a glance

| Flag | Value |
|---|---|
| `--yes`, `-y` | Never prompt; use defaults for omitted values |
| `--no-open` | Skip both open confirmations and open nothing |
| `--framework <name>` | `vite` or `next` |
| `--name <project>` | Validated project directory name |
| `--github <url>` | Optional `https://github.com/<owner>/<repo>`; empty string means local-only |
| `--extras <list>` | Comma-separated `shadcn`, `registry`, `theme`, or `none` |
| `--base-docs <list>` | Comma-separated `codeOfConduct`, `contributing`, `security`, `architecture`, `editorconfig`, or `none` |
| `--license <name>` | `MIT`, `Apache-2.0`, `BSD-3-Clause`, `GPL-3.0`, `Proprietary`, `None` |
| `--holder <name>` | Required unless license is `None`; trimmed, non-blank |
| `--verbose` | Print output of every external command |
| `--help`, `-h` | Show English help |
| `--version`, `-V` | Show installed version |

## Process

### 1. Confirm the CLI and required values

Check `raulmoracode-create --version` and `raulmoracode-create --help`. Choose the
framework, project name, license and holder. Use `--license None` when no license file or
holder is wanted.

### 2. Pick the optional surfaces

Select extras only when requested; the cascade is theme → registry → shadcn. Select base
files explicitly with `--base-docs` when defaults are not wanted (all five are on by
default). Pass `--github` only with a validated repository URL.

### 3. Run non-interactively

Run with `--yes` and `--no-open`. Supplying a flag skips only that prompt; `--yes` skips
all remaining prompts using defaults. Failures return a non-zero exit code and an English
message before writing when flags are invalid.

### 4. Verify and report

After creation, verify the project from its directory:

```bash
cd my-app
pnpm check
pnpm typecheck
pnpm test
pnpm build
```

Report the framework, license, holder, extras, whether a GitHub push happened and the
actual check results. State any flag or behavior that could not run.

## References

- [`references/cli.md`](references/cli.md) — complete CLI flag, prompt, task, error and exit-code reference.
- [`references/generated-project.md`](references/generated-project.md) — generated files, fixed baseline, extras cascade, licenses, Git and opening behavior.

## Interaction with other skills

- `repo-setup` — audits and creates standard files in an existing repository; this skill
  creates a new project and its baseline from the CLI.
- `project-structure` — maps an existing repository; this skill only scaffolds a new one.
- `how` — explains existing behavior; this skill supplies the CLI invocation recipe.
- `software-architect` — evaluates the architecture of what to build; this skill runs the
  scaffolder and reports what it generated.
- `read-the-f-docs` — returns exact documentation for a tool; this skill carries the
  command, flag defaults and generated-project contract for this CLI.
- `git-workflow` — owns commits and pull requests in the current repository; the generated
  project's initial commit is part of the CLI run.
- `release-engineering` — owns versions, tags and publication of the CLI itself; this
  skill covers using the published CLI.

## Anti-patterns

- Driving the interactive prompts from an agent instead of using `--yes` and flags.
- Passing an invalid flag value and expecting the CLI to continue; it fails before writing.
- Assuming `--yes` opens editors or terminals; it does not, and `--no-open` skips them in interactive mode too.
- Expecting `--yes` to invent `--name` or `--holder`; it requires them (holder except `--license None`).
- Using the CLI to add standard files to an existing repository instead of `repo-setup`.
- Claiming the project was created without reading the exit code and summary.

## Definition of done

The CLI ran with explicit flags or `--yes` and all required values were supplied; the
summary confirmed the framework, license, holder, extras and GitHub state; the generated
project's checks ran and their real results were reported; any limitation was stated.
