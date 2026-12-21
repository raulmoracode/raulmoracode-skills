---
name: raulmoracode-mode
description: "Entry point and orchestrator for non-trivial work. Use at the start of a request, when several skills seem to apply, when you are unsure which skill fits, or when a task looks larger than it is: cuts unearned scope and steps out of the task first, identifies the single skill most expert in it and loads that one, adds a second skill only when the risk forces verification, then reports what actually ran. Deliberately cheap: routing is decidable from this skill alone, so it spends as few tokens, loads and tool calls as the task allows."
---

# raulmoracode-mode

## Composition

```yaml
role: orchestrator
direct-invocation: yes
support-limit: 0-2
max-depth: 1
supports: []
```

Composition is deliberate and shallow. Select one primary specialist first, then load zero
to two support skills only when a stated risk, uncertainty or verification need justifies
them. Support skills do not select or load other skills, and no skill is loaded merely
because it is related. Do not reload a skill already in context. Keep the active set
small enough that the task's useful work, not orchestration, gets the token budget.

The entry point for non-trivial work. It cuts the task down to what it actually needs,
hands it to the one skill that owns it, and gets out of the way.

**Core rule:** cut the task down first, then hand it to the single skill most expert in
it. More skills and more loaded files is the failure mode, not the safeguard — a small
task buried under ceremony, or a risky task rushed through unverified.

## What this skill is not

It does not contain the instructions of the skills it selects. Planning rules live in
`plan-before-coding`, architecture trade-offs in `software-architect`, tests in
`dad-always-say-the-same`. If you find yourself implementing a concern here, that concern
belongs to a skill — load it instead.

## Process

### 1. Cut the task down before routing it

Cheaper than any skill choice is a smaller task. Strip it first:

- Is every part of the request necessary, or is some of it optional?
- Is there a smaller version that fully satisfies the outcome? One function instead of a
  refactor, one file instead of a module, a config value instead of a feature.
- Which step in the imagined plan produces no artifact and settles no question?

Most tasks shrink here, and the rest of this skill gets shorter with them. On a one-line
fix this step is one sentence and you move on.

When a task is genuinely over-scoped — a sweeping refactor where one function would do, a
ten-step plan for a two-file change, an abstraction with one caller — load `simplify` for
the full treatment. Do not load it by reflex: it is a lens applied continuously, not a
phase to run on every request, and loading a skill has a cost.

Then restate the outcome in one sentence: what will be true when this is done. Distinguish
the *outcome* from the *activity* requested. "Make the export faster" is an outcome;
"rewrite the exporter" is a guess at the solution that may not be the bottleneck. Note
the constraints the user stated and the ones they implied.

### 2. Hand it to the one owner

Find the single skill most expert in this task and load that one. Most requests are owned
by exactly one skill; the table below decides them from this file alone, so routing does
not cost an extra read.

| The request is | The owner |
| --- | --- |
| Any change that will be committed (feat, fix, docs, refactor, test, release, etc.) | `git-workflow` |
| Understand, analyze or explain an entire project or repository ("understand this project", "entiende este proyecto") | `understand-project` |
| Show only the directory tree or layout / explain one mechanism / explain rationale | `project-structure` / `how` / `why` |
| Fix a bug or crash | `debug-properly` |
| Add or change behavior | `code` |
| Refactor or clean up bloat | `unslop` |
| Vague activity with no testable outcome | `define-the-outcome` |
| A vs B design decision | `software-architect` |
| Write or model-check a TLA+ or PlusCal design, invariants, safety or liveness | `tla-plus` |
| What a change affects | `blast-radius` |
| Review a diff / hunt edge cases | `review-your-work` / `break-the-edge` |
| Write or design tests | `dad-always-say-the-same` |
| Run tests, build or verify | `test-before-finishing` |
| Auth, secrets, untrusted input | `security-first` |
| Which library or option to choose | `research-first` |
| Exact API, flag, default or version | `read-the-f-docs` |
| Open a PR / create an issue / start a branch | `git-pr` / `git-issues` / `git-branch` |
| Merge a named PR | `git-merge` |
| Reset, rebase, undo or dirty tree | `git-safe` |
| Branch landscape | `git-tree` |
| Resume a previous session | `how-was-last-night` |
| Wrong docs or README update | `mom-always-say-the-same` |
| Production-only failure below app code / missing production signals | `low-level-engineering` / `observability` |
| Slow query / schema, index, transaction or migration | `database-engineering` |
| Design or verify an API, event or CLI contract | `api-contracts` |
| Rename, deprecate or evolve a shipped contract | `contract-and-migration` |
| Will this break existing users? | `backward-compatibility` |
| Dependency versions, licenses, provenance | `dependency-audit` |
| Works in one environment / locally but not in CI | `configuration-management` / `compare-environments` |
| Cut a release | `release-engineering` |
| Make it faster | `performance-engineering` |
| Fix frontend / browser-only / page slow / accessibility | `frontend-engineering` / `browser-engineering` / `web-performance` / `accessibility-engineering` |
| Set up or fix a CI/CD pipeline | `ci-cd` |
| Platform posture: environments, developer tooling, delivery infrastructure | `platform-engineer` |
| Organize work, scope, risks or blockers | `project-manager` |
| Follow an execution path | `trace-the-call` |
| Where a boundary breaks between services | `check-the-boundary` |
| What is inside a package or artifact | `inspect-the-artifact` |
| Current web-platform pattern, API or Baseline | `modern-web-guidance` |
| Author or change a catalog skill / evaluate a route | `skill-authoring` / `skill-evaluation` |
| Record or read an architectural decision (ADR) | `architecture-decision-records` |
| Show the catalogue | `raulmoracode-catalogue` |
| Scaffold missing repo files / create a new project | `repo-setup` / `raulmoracode-create` |
| Routine engineering with no single named concern | `software-engineer` |

The first row takes precedence for any change that will be committed. The rows for `code`,
`debug-properly`, `unslop` and `software-engineer` are stage owners, not alternate entry
points for a committed change; `git-workflow` wraps them, and the stage skill does the work
inside the flow. The `git-issues`, `git-branch`, `git-pr` and `git-merge` rows are for
explicit single-stage asks; a merge is not a committed-change request and must not be
routed to `git-workflow`. Every other row applies only when the user asks for that stage
alone or the work is read-only.

**Mandatory `code` rule:** any task that creates or modifies executable code — a feature,
a bug fix, a refactor, a script, a test or configuration that changes behavior — must
load `code` and meet its Definition of done. This is mandatory and no stage skill
replaces it: `git-workflow` hands implementation to `code`, and `debug-properly`
diagnoses the cause before `code` applies the fix. A code change without `code` loaded is
an incomplete route.

Read `references/routing-examples.md` for ambiguous mixed requests and worked routes.
Read `references/skill-selection.md` only when the table above does not decide: it holds
the full inventory, the risk tiers, the uncertainty tiers, and the pairs that get
confused with each other. It is a lookup, not a required part of routing.

### 3. Add a second skill only when the task forces it

One owner is the default. A second skill earns its place only when one of these is true:

- **Risk forces verification** — anything above low risk earns `test-before-finishing`,
  and anything that changes behavior earns `review-your-work`.
- **Untrusted input, authentication, secrets or a new dependency is involved** —
  `security-first`.
- **The change is public, or hard to reverse** — `blast-radius`.
- **You have not read the code you are about to change** — `understand-before-acting`.
- **The decision depends on facts you do not have** — `research-first`.
- **The work has more than a few steps, or a hidden dependency** — `plan-before-coding`.
- **Parts are genuinely independent** — `subagent-task-as-crazy`.

Name what you are deliberately skipping, so over-application is a visible choice rather
than an accident. Load a skill when it applies — naming one in prose does nothing.

### 4. Scale the process to the size

- **Small and clear** (a typo, a one-line fix, a known command): do it and check the
  result. No plan, no todo list, no skills beyond the owner.
- **Medium** (a few files, one subsystem): three bullets of plan at most, then implement.
- **Large or risky** (many files, migrations, public API, security): write the plan with
  acceptance criteria, consider delegating the independent parts, verify properly.

Effort should match the risk. Most tasks are small; do not inflate them.

The full flow is a deliberate exception to "small task, no ceremony": the process shrinks
with risk, the flow does not. Even a typo that will be committed goes through issue →
branch → pull request. Only an explicit single-stage ask (issue only, branch only, PR
only) or read-only work skips stages.

### 5. Execute in dependency order

Understand before changing, plan before coding, implement, then verify. When parts are
genuinely independent, `subagent-task-as-crazy` applies; when they touch the same files or
share an unresolved decision, do them yourself.

Tell the user about decisions that change the shape of the work (`show-your-work`), not
about every step.

### 6. Verify, then report

Evidence standard: `verify-before-claiming`. Running the checks:
`test-before-finishing`. Fabrication is never acceptable: `no-made-up-results`. The report
is `clear-final-report` — two lines for a two-line change.

## Interaction with other skills

This skill selects; it does not contain the rules of what it selects. The authoritative
owners of each concern are:

- `understand-before-acting` — inspecting the environment before anything changes.
- `project-structure` — mapping what lives where, when a repository is to be explained
  rather than changed.
- `understand-project` — first owner for whole-project comprehension requests ("understand
  this project") and the project brief when no single specialist concern is named.
- `plan-before-coding` — sequencing a multi-step task and defining acceptance criteria.
- `simplify` — removing unnecessary complexity from the task and the solution. Applied
  continuously; loaded only when a task is genuinely over-scoped.
- `software-architect` — whether the design itself is right. `software-engineer` — the
  day-to-day working posture when no single concern is named.
- `code` — mandatory implementation owner for every code change; its Definition of done
  is the compliance gate. `minimal-changes` — how much of it there is.
- `debug-properly` — a defect whose cause is not yet known.
- `security-first` — untrusted input, auth, secrets, dependencies.
- `dad-always-say-the-same` — designing tests. `test-before-finishing` — running them.
- `review-your-work` — inspecting the finished diff. `break-the-edge` — attacking its
  assumptions.
- `git-workflow` — default owner of any change that will be committed: issue → branch →
  implementation handoff → verification → pull request, with the 29-label policy. The
  flow ends at the pull request; merges go to `git-merge`.
- `git-issues`, `git-branch`, `git-pr` — the stages `git-workflow` composes, each within
  its own scope and authorization rules. `git-safe` — repairing repository state when
  something has gone wrong.
- `git-merge` — owner of remote pull request merges and the merge standard. A handoff from
  `git-pr` or `git-workflow` once a pull request is ready, not a support of either.
- `modern-web-guidance` — current web-platform patterns, retrieved at the point of use
  rather than restated in the skill that asks for them.
- `skill-authoring` — owns creating, editing, renaming and retiring skills in this
  catalog: the OpenCode contract, entry shape, references, wiring and verification.
- `architecture-decision-records` — records durable architecture decisions as ADRs and
  reads them for rationale; evaluating a design stays with `software-architect`.
- `tla-plus` — formal modeling and model checking of concurrent, distributed and
  protocol designs; complements `software-architect`'s design evaluation and
  `break-the-edge`'s edge hunting.

Standing rules that apply to orchestrated work without loading another skill:

- Preserve the user's uncommitted work. See `git-safe` before anything destructive.
- Never push, merge, publish, comment or close anything without explicit authorization.
  Authorization for a merge names the pull request.
- Report only what was executed. A check that could not run is reported as not run.
- Prefer the project's existing approach over a better-sounding one from outside it.

## Anti-patterns

- Cutting the task down and then loading five skills anyway.
- Loading `simplify` on a task that is already one line.
- Reading the routing reference to decide a case the table above already answers.
- Activating every skill whose description loosely matches the prompt.
- Writing or changing code without loading `code` or enforcing its Definition of done.
- Producing a ten-step plan for a one-line fix.
- Treating the orchestrator as a substitute for the skill it selects.
- Delegating work that is faster to do directly.
- Skipping verification because the change "looks obviously correct".
- Announcing the process instead of doing the work.
- Skipping the full flow because the change is small.

## Definition of done

The task was cut down before it was routed; one owner was chosen and loaded; any second
skill was justified by risk rather than habit; the process matched the size of the work;
a committed change went through `git-workflow` without collapsing its stages; every code
change loaded `code` and satisfies its Definition of done; the applicable checks actually
ran; and the report states what happened, including what was not verified.
