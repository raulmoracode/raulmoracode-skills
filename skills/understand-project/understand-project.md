---
name: understand-project
description: "Analyzes an entire project or repository from evidence and produces one grounded understanding brief: purpose, stack, entry points, layout, runtime flows, conventions, interfaces, configuration, history and unknowns. Use when asked to understand, explain or onboard to a whole project or codebase ('understand this project', 'how does this repo work?', 'give me an overview', 'explain this codebase'), or before substantial work that needs a whole-project mental model. Coordinates the catalog's specialist skills for each part instead of duplicating them: layout, mechanism, rationale, conventions, dependencies, configuration, contracts, data, delivery and security."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0-3
max-depth: 1
supports: [`understand-before-acting`, `project-structure`, `how`]
```

Operational metadata only; related skills are conceptual unless listed here.

# Understand project

A confident overview that is wrong is worse than no overview, because people act on it.
Understanding a project is integration work: the facts live across manifests, entry
points, tests, configuration, delivery files and history, and one question such as "what
does this project do?" needs several of those answers together.

**Core rule:** understand the project from evidence and synthesize one brief; route each
sub-question to the catalog skill that owns it instead of re-deriving that skill's rules,
and label anything you could not verify.

## When to use

Use when:

- The user asks to understand, analyze, explain or onboard to a whole project or
  repository: "understand this project", "what is this repo?", "give me the big picture",
  "explain this codebase".
- Substantial work or a design review starts without a whole-project mental model.
- You need a reusable project brief to orient a teammate or agent, or to decide which
  specialist skills the next step needs.

Do not use to:

- Produce only a directory tree or onboarding map → `project-structure`.
- Explain one mechanism, module or concrete execution path in depth → `how` or
  `trace-the-call`.
- Inspect repository state right before an immediate edit → `understand-before-acting`.
- Reconstruct rationale, history or recorded decisions → `why`,
  `architecture-decision-records` or `how-was-last-night`.
- Judge whether the architecture is sound → `software-architect`.
- Change, fix, install or migrate anything → `code` or `debug-properly`.

## Process

### 1. Fix the scope and the questions

Find the real project root from the nearest manifest, workspace or solution file,
`.git`, or project instructions; name every root when the repository is a monorepo.
Restate what the analysis must settle: a full onboarding brief, a survey of one
subsystem, or the minimum context for an upcoming task. Default to a repository overview
when the request is broad and say what you chose. Budget the reads: never read every
file, and skip generated, vendored, build and cache directories.

### 2. Establish ground truth first

Load `understand-before-acting` to read the project's own instructions, its current
state, and the manifests and configuration that define it, including any uncommitted
work. Treat README and documentation claims as documented until code, manifests or CI
confirm them. Record which files you actually inspected.

### 3. Map the parts

Load `project-structure` when the user asks for the layout or when a compact component
map is needed to organize the brief; request the scope and depth you need rather than an
exhaustive dump. Identify entry points, major modules, boundaries and each part's
responsibility, with file paths. Do not describe a path whose purpose you did not
establish.

### 4. Explain the defining flows

Load `how` to explain the primary runtime mechanisms: how an instance enters the
system, which components it crosses, what state is read and written, and which
boundaries it exits. Use `trace-the-call` when one concrete request or job path must be
followed to settle the explanation. Keep the set of traced flows small — the few paths
that define what the product does.

### 5. Apply the catalog lenses

Read `references/analysis-lenses.md` and load the skill named for each remaining
question instead of improvising. That covers conventions, history, decisions,
dependencies, configuration, public contracts, persistence, delivery, releases, trust
boundaries, built artifacts, external documentation and open research questions. Each
lens must return evidence tied to this repository, not general practice; record which
skill contributed what.

### 6. Check how the project runs

Collect the build, test and run commands from manifests, task runners and CI
configuration. Run only read-only or diagnostic commands the project expects; do not
install dependencies, mutate files, migrate data or start stateful services unless the
user asks. Mark every command as run with its result, documented but not run, or
unavailable, and say why.

### 7. Write the brief

Follow the project brief outline in `references/analysis-lenses.md`: scope and evidence
base; purpose and stack; map and entry points; key flows; conventions; interfaces, data
and configuration; delivery and history; unknowns and risks; next steps. Attach a file
path or command result to every claim, mark observed versus documented versus inferred,
and list what was left out. Analysis is read-only: write the brief to a file only when
the user asks. Point follow-up work at the specific catalog skill that owns it.

## Interaction with other skills

- `project-structure` — owns the annotated directory-tree deliverable; this skill uses a
  compact map as one input to whole-project understanding.
- `how` — owns deep explanation of a mechanism or flow; this skill pulls the defining
  flows into a project-level brief.
- `understand-before-acting` — owns context gathering before a pending change; this
  skill owns orientation when no change is pending and produces the brief.
- `trace-the-call` — follows one concrete execution path when a deeper trace is needed.
- `why` — recovers rationale and history for surprising parts of the project.
- `how-was-last-night` — reconstructs recent work and open threads from the repository.
- `architecture-decision-records` — owns reading or recording architecture decisions;
  this skill cites existing records as evidence.
- `follow-project-conventions` — owns detailed convention discovery for writing new
  code; this skill summarizes conventions the project already demonstrates.
- `dependency-audit` — reviews dependency versions, licenses, vulnerabilities and
  provenance; this skill only names the dependency landscape.
- `configuration-management` — owns configuration sources, defaults, precedence and
  secret references.
- `api-contracts` — owns design and verification of HTTP, event, schema, CLI and service
  contracts; this skill inventories the existing surfaces.
- `database-engineering` — owns schema, query, migration, transaction and integrity
  analysis.
- `ci-cd` — owns the delivery pipeline's design, gates and failure behavior.
- `release-engineering` — owns versioning, release artifacts, tags, rollout and
  rollback.
- `security-first` — owns threat modeling and trust-boundary depth; this skill locates
  the boundaries and hands the assessment to it.
- `software-architect` — evaluates whether the architecture is sound; this skill
  describes it without grading it.
- `read-the-f-docs` — owns authoritative, version-specific behavior of external
  libraries and tools.
- `research-first` — answers open questions that local evidence cannot settle.
- `inspect-the-artifact` — inspects built packages, images and artifacts; this skill
  works from the source tree.
- `code` — implements changes; this skill never edits the project.
- `debug-properly` — diagnoses defects; this skill explains how the system works, not
  why an instance failed.
- `raulmoracode-mode` — routes whole-project understanding requests here.

## Anti-patterns

- Summarizing from directory and file names without reading manifests, entry points or
  code.
- Concatenating several skill outputs without reconciling conflicts or stating what
  remains unknown.
- Producing a full annotated tree or a long mechanism trace when the user asked for
  project understanding.
- Loading every catalog skill at once instead of the few lenses the questions need.
- Presenting README claims as verified behavior.
- Reading secret values, or treating vendored and generated directories as architecture.
- Modifying, installing or migrating anything during a read-only analysis.
- Grading the design or proposing a redesign instead of describing what exists.
- Claiming a command works when it was only found in a manifest or CI file.

## Definition of done

The analyzed root and scope are named; the brief covers purpose, stack, entry points,
primary flows, conventions, interfaces, data, configuration, delivery, history and
unknowns; every claim carries a file path or command result and is labeled observed,
documented or inferred; the relevant catalog owners supplied the sub-analyses; commands
are reported as run or not run; no project file was modified; and the next steps name
the specific catalog skills that own them.
