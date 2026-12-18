---
name: repo-setup
description: "Scaffolds the standard repository files a project is missing — AGENTS.md, README, CHANGELOG, SECURITY, CONTRIBUTING, CODE_OF_CONDUCT, ARCHITECTURE, LICENSE, .editorconfig and CODEOWNERS — after detecting the stack, the remote, the owner and the existing documentation, and reports instead of overwriting anything that already exists. Use when a repository has no contributor guide or security policy, when an agent needs AGENTS.md to know how the project is built and tested, when a project is being prepared for outside contributors or publication, or when an audit must name which standard files are absent or stale."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0-2
max-depth: 1
supports: [`mom-always-say-the-same`, `security-first`]
```

Operational metadata only; related skills are conceptual unless listed here.

# Repository Setup

A repository explains itself through ten files: how it is built, how it is tested, who
owns what, what happens when something is wrong and what a contributor may assume. When
they are absent, every contributor and every agent reconstructs that answer from the code,
and when they are generated carelessly they carry commands that do not exist, handles
that belong to nobody and a license nobody chose.

This skill audits those files, creates the missing ones from what the repository actually
contains, and writes nothing it cannot source.

**Core rule:** detect first, create only what is missing, never overwrite a file it did
not create, and never invent a value to fill a template.

## When to use

Use when:

- A repository is missing its contributor, security, architecture or ownership files.
- An agent working in the repository has no `AGENTS.md` describing build, test and
  boundaries.
- A project is being prepared for outside contributors, publication or a release gate
  that checks for these files.
- An audit is asked for: which standard files are absent, and which ones are stale.

Do not use to:

- Repair documentation that exists but contradicts the code → `mom-always-say-the-same`.
- Write issue forms, a pull request template or labels → `git-issues` and `git-workflow`.
- Decide a license for the owner → that is a question for the owner, not a template.
- Design the repository's architecture → `software-architect`.
- Create the release's changelog entries → `release-engineering`.

## Process

### 1. Audit before writing

List the ten files with one of three states: present and current, present and stale, or
absent. Report the list before any write; a scaffold that rewrites a deliberate choice is
worse than one that leaves a gap.

### 2. Detect what the repository already knows

Read the remote, the manifests, the CI workflows, the git identity, the existing
documentation and a sample of the source before composing anything. The detection rules,
and what to do when a rule finds nothing, are in `references/detection.md`.

### 3. Propose the set and the order

Present the files to create and the value behind each one — the owner, the license, the
commands, the contact. One question at a time, and only where detection cannot answer:
the license and the copyright holder are decisions, not inferences.

### 4. Create in dependency order

Read `references/file-contracts.md` for the content each file must carry and the check
that proves it. Use `references/file-templates.md` for minimal fill-in skeletons and
placeholder conventions for each of the ten files; every placeholder must be filled from
detection or confirmed owner input. Write `README.md`, `CONTRIBUTING.md`,
`ARCHITECTURE.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, `LICENSE`,
`.editorconfig` and `CODEOWNERS` first, in that order of dependency rather than
importance.

### 5. Write `AGENTS.md` last

`AGENTS.md` points at the files above, so it is written once they exist. It states what
the repository is, how to build and test it, what must not be touched and where the rules
live. It does not restate process that another owner defines; it names it.

### 6. Verify each file against the repository

Every command in the generated files must resolve to a real script or target. Check the
paths, the owner handles, the license text and the contact route. A value that could not
be verified is marked as pending, not guessed.

## The ten files

| File | Content owner | What it must not claim |
| --- | --- | --- |
| `AGENTS.md` | this skill | commands the repository cannot run |
| `README.md` | `mom-always-say-the-same` | purpose, stack or commands nobody verified |
| `CONTRIBUTING.md` | `git-workflow` | branch, commit or review rules the repository does not use |
| `ARCHITECTURE.md` | `software-architect` | boundaries nobody decided |
| `CODE_OF_CONDUCT.md` | this skill | an enforcement contact that does not exist |
| `SECURITY.md` | `security-first` | a disclosure route or supported version that is not real |
| `CHANGELOG.md` | `release-engineering` | released versions or dates that never shipped |
| `LICENSE` | this skill | a license or holder chosen by inference |
| `.editorconfig` | this skill | a style the code does not already follow |
| `CODEOWNERS` | `git-workflow` | handles nobody confirmed |

## What this skill never invents

- A command: no `npm test`, `make check` or script name that does not exist in the
  manifest, the Makefile or the CI workflow.
- An identity: no copyright holder, GitHub handle, email address or security contact.
  Detection reads them from the repository or marks them `TODO(owner)`.
- A license: the text is canonical, but the choice and the holder come from the owner.
- A policy: no support window, response time or code of conduct enforcement team that
  nobody committed to.
- A version: no released version, tag or date that the repository does not have.

## Out of scope

`.github/ISSUE_TEMPLATE`, the pull request template, labels, CI configuration and release
automation. They belong to `git-issues`, `git-pr`, `git-workflow`, `ci-cd` and
`release-engineering`, and generating them here would duplicate owners that already exist.

## Interaction with other skills

- `mom-always-say-the-same` — keeps the generated files consistent with the code once
  they exist; this skill only creates what is missing.
- `security-first` — owns the disclosure policy and the vulnerability route inside
  `SECURITY.md`; this skill supplies the file and the detected contact.
- `release-engineering` — owns changelog entries and released versions; this skill
  supplies an empty `CHANGELOG.md` skeleton.
- `software-architect` and `project-structure` — supply the boundaries and the layout that
  `ARCHITECTURE.md` records.
- `git-workflow` — owns the committed-change flow and the branch conventions that
  `CONTRIBUTING.md` names; this skill does not commit anything by itself.
- `git-issues` and `git-pr` — own the templates and forms this skill deliberately leaves
  alone.
- `git-branch` — owns branch naming; `CONTRIBUTING.md` points at the policy, it does not
  restate the table.

## Anti-patterns

- Generating all ten files in one pass without reading the repository first.
- Overwriting an existing `AGENTS.md`, `LICENSE` or `CODEOWNERS` because the template
  looked tidier.
- Writing `npm test` into `AGENTS.md` when no test script exists.
- Filling `CODEOWNERS` with the committer's guessed handle.
- Choosing a license on the owner's behalf, or dating a copyright line by inference.
- Restating the catalog's process rules inside `AGENTS.md` instead of naming them.
- Creating `CLAUDE.md`, `GEMINI.md` or `copilot-instructions.md` copies beside
  `AGENTS.md`.
- Treating an audit as a mandate to write.

## Definition of done

All ten files were audited and each carries one state; every created file cites values
that were detected or confirmed by the owner, and every command in it resolves to a real
script or target; `AGENTS.md` was written last and names the other files instead of
restating them; no existing file was overwritten; the files this skill does not own were
left to their owners; and the report lists what was created, what was skipped as present,
and every value still marked pending.
