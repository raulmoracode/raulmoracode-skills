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

## Project brief outline

1. **Scope and evidence base** — project roots, branch and commit inspected, what was
   read, what was skipped, and every command with its actual result.
2. **Purpose and stack** — what the project does and for whom, with languages,
   frameworks and runtimes taken from manifests rather than guessed.
3. **Map and entry points** — major components, boundaries and entry files with paths;
   where a newcomer should start reading.
4. **Key flows** — one to three defining runtime flows, each with ordered steps, data
   and boundary crossings, labeled observed, documented or inferred.
5. **Conventions** — naming, layout, error handling, test placement and tooling the
   project actually follows.
6. **Interfaces, data and configuration** — public contracts, stored data, configuration
   sources and defaults, and secret references without values.
7. **Delivery and history** — build, test and deploy commands; versioning and release
   mechanism; key decisions and recent work.
8. **Unknowns and risks** — what could not be verified, documentation that conflicts
   with the code, and generated or excluded areas left out.
9. **Next steps** — the specific catalog skill that owns each follow-up question, taken
   from the lens table above.

Keep the brief proportional to the request and the project. Every section should let a
reader find the evidence without repeating the whole file; a short "where I looked"
list is enough when the body already cites paths.
