# Analysis lenses

Read this after the scope is set, when deciding which catalog skill answers each
remaining question about the project, and again when shaping the final brief.

## Lens selection

| Project question | Load | Evidence to bring back |
| --- | --- | --- |
| What lives where, and what each folder or file is responsible for | `project-structure` | Root, scope, key modules with paths, exclusions |
| How a mechanism, request or job works | `how` | Components, ordered path, branches, data at each hop |
| The exact call chain of one instance | `trace-the-call` | Entry point to side effect, with file and symbol at each hop |
| Why a design or convention exists | `why` | Documented rationale separated from inferred history |
| Recorded architecture decisions | `architecture-decision-records` | Decision, status, alternatives, consequences |
| Recent changes and open threads | `how-was-last-night` | Commits, branches, stashes and issue trail |
| Conventions new code should follow | `follow-project-conventions` | Naming, layout, error idiom, test placement, tooling |
| Language, runtime and tooling conventions | `follow-project-conventions` | Versions, package manager, lint/format/type/test commands and their config paths |
| Issue workflow: templates, labels, triage and linking | `git-issues` | Issue forms/templates, label vocabulary, triage and closing rules from `.github/`, contribution docs and recent issues |
| Branch workflow: prefixes, naming, base and lifecycle | `git-branch` | Observed prefix table, naming seen in local and remote branches, base branch and any protection policy |
| Pull-request workflow: template, description, checks, reviews | `git-pr` | PR template headings, required checks, review/approval rules, issue-linking syntax, recent PR bodies |
| Merge strategy and end-to-end flow: issue to branch to PR to merge | `git-workflow` and `git-merge` | Merge method actually used (merge commit, squash, rebase), label flow, automation, release tags |
| Dependency set, versions and licenses | `dependency-audit` | Direct dependencies, notable transitive ones, licenses, supply-chain risks |
| Configuration and environment | `configuration-management` | Sources, defaults, precedence, validation, secret references |
| Public interfaces and their consumers | `api-contracts` | HTTP, event, CLI and schema surfaces |
| Persistence and the data model | `database-engineering` | Schema, queries, migrations, data ownership |
| Build, test and deploy pipeline | `ci-cd` | Jobs, gates, artifacts, environments, failure path |
| Versioning and releases | `release-engineering` | Version source, tags, artifacts, rollout and rollback |
| Trust boundaries and secrets | `security-first` | Auth path, untrusted inputs, secret references, exposure |
| Built artifacts and their contents | `inspect-the-artifact` | Artifact structure, metadata, reproducibility |
| Behavior of an external library or API | `read-the-f-docs` | Pinned version, authoritative behavior, source |
| Open question the repository cannot settle | `research-first` | Question, sources, comparison, conclusion |
| Is the architecture sound? | `software-architect` | Handoff after description; never part of the brief |
| Need to change something discovered | `code` | Handoff; the analysis itself stays read-only |

The Git workflow lenses describe the project read-only: inspect templates, labels,
workflow files, branch listings and merged history, and never create an issue, create or
delete a branch, commit, push, comment or merge during the analysis.

## Root project files

Search every project root for these files before writing the brief — case-insensitively,
and also in `.github/` or `docs/` where GitHub conventions place them. Read each file
found and record missing ones as absent; treat contents as documented claims to
cross-check against manifests, config, CI and code.

| Root file | What to extract | Common locations / variants |
| --- | --- | --- |
| `README.md` | Purpose, scope, quickstart, run/test commands, architecture summary, links | Root; package-level READMEs in monorepos |
| `AGENTS.md` | Agent and contributor rules, constraints, commands, paths | Root and nested directories; other agent instruction files |
| `ARCHITECTURE.md` | Components, boundaries, data flow, design intent and constraints | Root or `docs/`; nearby architecture notes |
| `CHANGELOG.md` | Version history, change categories, unreleased section, release cadence | Root or `docs/`; `CHANGES`, `HISTORY` |
| `SECURITY.md` | Disclosure route, supported versions, security contacts and policy | Root or `.github/` |
| `CODEOWNERS` | Ownership per path and required reviewers | Root, `.github/`, `docs/` |
| `.editorconfig` | Charset, indentation, line endings, trim rules | Root and nested directories |
| `CODE_OF_CONDUCT.md` | Community standards, enforcement and reporting route | Root or `.github/` |
| `LICENSE` | License type, permissions, obligations, copyright holder | `LICENSE.md`, `LICENSE.txt`, `COPYING` |
| `CONTRIBUTING.md` | Branch/commit/PR workflow, review and test expectations | Root, `.github/`, `docs/` |

If a file is missing, state "not present at root or conventional locations" in the
evidence inventory rather than guessing its content. A documented rule that conflicts
with configuration, CI or history belongs in the brief as a conflict, not silently
resolved.

## Project brief outline

1. **Root project files and scope** — project roots, branch and commit inspected, the
   inventory of required root documents (present/absent and what each establishes), what
   was read, what was skipped, and every command with its actual result.
2. **Purpose and users** — what the project does, the problem it solves and who uses it;
   separate documented claims from observed behavior.
3. **Languages and stack** — every language actually used and where; frameworks,
   runtimes and major versions, package managers, data stores and infrastructure tools,
   each with the manifest, lockfile or config proving it.
4. **Architecture and design patterns** — overall shape (monolith, modular monolith,
   service set, library, CLI, pipeline, monorepo), boundaries and dependency direction,
   plus concrete patterns observed (layered, MVC, dependency injection, repository,
   adapter, factory, event-driven, plugin, and so on) with the files or symbols showing
   each; label unconfirmed pattern guesses as unknown.
5. **Map and entry points** — major components, boundaries and entry files with paths;
   where a newcomer should start reading.
6. **Key flows** — one to three defining runtime flows, each with ordered steps, data
   and boundary crossings, labeled observed, documented or inferred.
7. **Conventions** — naming, layout, error handling, test placement and tooling the
   project actually follows.
8. **Interfaces, data and configuration** — public contracts, stored data, configuration
   sources and defaults, and secret references without values.
9. **Build, test and quality gates** — build, run, test, lint, format and type-check
   commands; what CI gates; how tests are organized.
10. **Collaboration workflow** — how issues work (templates/forms, labels, triage,
    linked PRs), how branches work (prefixes, naming, base branch, protection, stale
    branch policy), how commits are written, how pull requests work (template, required
    description fields, checks, reviews, labels), how merges are performed (merge commit,
    squash or rebase) and how releases/tags are cut; cite the repository files and recent
    history behind each claim and mark anything not observable as unknown.
11. **Dependencies and supply chain** — direct and notable transitive dependencies,
    versions, licenses, update tooling.
12. **Delivery and environments** — CI/CD pipeline, environments, deployment steps,
    versioning and release mechanics.
13. **History, decisions and open work** — key decisions and ADRs, recent commits, open
    issues/PRs if observable, and TODO/FIXME markers or roadmap notes left in the
    repository.
14. **Security and secrets** — auth path, trust boundaries, untrusted inputs, secret
    references (never values) and where security policy files live.
15. **Unknowns and risks** — what could not be verified, documentation that conflicts
    with the code, and generated or excluded areas left out.
16. **Next steps** — the specific catalog skill that owns each follow-up question, taken
    from the lens table above.

Keep the brief proportional to the request and the project. Every section should let a
reader find the evidence without repeating the whole file; a short "where I looked"
list is enough when the body already cites paths. Treat "everything about the project"
as this full outline, not as an invitation to dump files or paste code.
