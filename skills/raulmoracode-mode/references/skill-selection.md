# Skill selection

The deep lookup for `raulmoracode-mode`. Routing for the common request shapes lives in
the entry's table, so that routing is cheap; read this file only when that table does not
decide, or when you need the full inventory, the risk tiers, or the pairs that get
confused.

## When the entry's table does not decide

Work from the shape of the request, not from a skill you already had in mind:

- **It spans several concerns at once.** Find the one that owns the *outcome*, load it,
  then add others only under the rules in the entry's step 3. Read "Working the pairs that
  overlap" below before loading two skills that sound similar.
- **It is a request to build something new that no skill names.** Start with
  `understand-before-acting`, then let `raulmoracode-mode` name the owner.
- **It is really a question, not a task.** `how` if the answer is in the code, `why` if it
  is in the history, `research-first` if it is in the world, `read-the-f-docs` if it is in
  the documentation, `project-structure` if it is in the layout, `understand-project` if
  the answer is a whole-project brief.
- **It is mostly a conversation.** Explaining, reviewing an idea, answering "what do you
  think" — do that directly. Not every request needs a skill, and loading one to have an
  opinion is the failure this catalog is most prone to.
- **None of it fits.** Say so and do the task. A wrong skill is worse than no skill.

## Conceptual interaction versus operational composition

The `## Interaction with other skills` section is conceptual: it names neighboring
responsibilities and ownership boundaries for readers. Those names do not cause a skill
to load and are not operational dependencies.

The `## Composition` section is operational: its compact metadata declares the skill's
role, whether it may be invoked directly, its support budget and depth, and the skills it
may compose. Only those declarations affect composition validation. A primary specialist
may load up to its declared support budget, at most three; support skills must not compose
further support skills, and composition depth is at most one. `git-workflow` composes the
three Git stage skills as supports; implementation (always through `code` for code
changes) and verification are handoffs, not supports, and merge is a separate specialist,
`git-merge`.
Do not load a related skill merely because it is relevant, and do not reload a skill
already active.

## Risk tiers

Risk sets the floor of process. It never sets the ceiling.

**Tier 0 — cosmetic.** Docs, comments, formatting, a typo. Read the file, make the
change, confirm the file reads correctly. No plan, no test run beyond a glance.

**Tier 1 — contained.** A bug fix or feature inside one module, no public API change, no
schema change. Understand the neighborhood, implement, run the relevant tests.

**Tier 2 — consequential.** Public API or schema changes, migrations, concurrency,
performance, third-party integrations, anything a consumer depends on. Everything in
Tier 1, plus `blast-radius` before the change and `review-your-work` after it.

**Tier 3 — sensitive.** Authentication, authorization, payments, personal data, deletion,
anything where a defect is a security incident or an irreversible loss. Everything in
Tier 2, plus `security-first`, deliberate authorization before any external action, and
verification that would catch a silent failure.

## Uncertainty tiers

- **Known unknowns** (the answer exists, you do not have it) → `read-the-f-docs` for
  authoritative specifics, `research-first` when the answer requires comparing options.
- **Known surfaces** (you can read the code) → `how`, `why`, `understand-before-acting`.
  Reading beats searching.
- **Unknown unknowns** → do a small, reversible probe first: read, run, observe. Do not
  plan work whose shape depends on unanswered questions.

## Working the pairs that overlap

These get confused most often. When two apply, load both — they do different work.

| Confused pair | Split |
| --- | --- |
| `git-workflow` / `git-issues` | The full committed-change flow. The issue stage alone. |
| `git-workflow` / `git-branch` | The full flow. Branch lifecycle alone. |
| `git-workflow` / `git-pr` | The full flow. The pull request stage alone. |
| `git-workflow` / `git-merge` | The flow ends at the pull request. `git-merge` merges it under the standard. |
| `git-pr` / `git-merge` | Prepare and verify the pull request. Execute the merge. |
| `git-safe` / `git-merge` | Local history and recovery. The remote pull request merge. |
| `git-workflow` / `software-engineer` | The Git/GitHub flow around a committed change. The engineering posture inside it. |
| `git-workflow` / `code` | The flow and its gates. The implementation craft inside it — mandatory for every code change. |
| `plan-before-coding` / `software-architect` | Plan sequences this task. Architecture evaluates the design. |
| `define-the-outcome` / `plan-before-coding` | Outcome states what success is. Plan orders the steps that reach it. |
| `api-contracts` / `contract-and-migration` | Design and verify the contract. Sequence its safe evolution across versions. |
| `platform-engineer` / `ci-cd` | Platform posture over time. The delivery path being changed right now. |
| `raulmoracode-mode` / `skill-evaluation` | Route the current task. Evaluate whether past routes worked, from observed runs. |
| `skill-authoring` / `skill-evaluation` | Author the skill and its wiring. Evaluate whether the route, description and cost work from observed runs. |
| `why` / `architecture-decision-records` | Reconstruct rationale from code and history. Record a durable decision as an ADR, or read the recorded one. |
| `software-architect` / `architecture-decision-records` | Evaluate and recommend a design. Write down the decision, alternatives and consequences. |
| `research-first` / `read-the-f-docs` | Research compares and concludes. Docs lookup returns an authoritative fact for a version. |
| `blast-radius` / `review-your-work` | Impact looks forward before and during. Review looks back at the finished diff. |
| `review-your-work` / `break-the-edge` | Review finds defects in the change. Edge hunting attacks the change's assumptions. |
| `code` / `minimal-changes` | Code decides how well it is written. Minimal changes decides how much of it there is. |
| `code` / `unslop` | Code is the craft. Unslop detects and removes the artifacts of low-quality generated output. |
| `dad-always-say-the-same` / `test-before-finishing` | Design the test. Run the checks. |
| `test-before-finishing` / `verify-before-claiming` | Execute checks. Decide what evidence a claim requires. |
| `verify-before-claiming` / `no-made-up-results` | Set the bar. State the prohibition. |
| `simplify` / `dont-f-my-tokens` | Simplify is about complexity in the result and the process. Efficiency is about resources spent getting there. |
| `show-your-work` / `clear-final-report` | Transparency during the work. The outcome at the end. |
| `how` / `why` | Mechanism. Rationale. |
| `project-structure` / `how` | Structure is the map: what lives where. How is the mechanism: what happens, in what order. |
| `project-structure` / `understand-before-acting` | Both read the repository. Structure ends in an artifact someone reads; understanding ends in readiness to change. |
| `understand-project` / `project-structure` | "Understand this project": whole-project brief with purpose, languages, patterns, flows and Git workflow. "Show the tree/layout": annotated directory-tree deliverable only. |
| `understand-project` / `understand-before-acting` | Orientation for someone learning the project. Pre-change state gathering for a task already in hand. |
| `understand-project` / `how` | The whole project's defining parts and flows. One mechanism or flow in depth. |
| `modern-web-guidance` / `web-performance` | The current implementation pattern. The measurement and the budget. |
| `modern-web-guidance` / `read-the-f-docs` | The recommended pattern for a capability. One exact signature or default. |
| `raulmoracode-create` / `repo-setup` | The CLI that scaffolds a new project and its baseline. The audit-and-create pass for standard files in an existing repository. |
| `software-architect` / `tla-plus` | Architecture evaluates the design trade-offs. Formal modeling checks safety and liveness properties of the design. |
| `break-the-edge` / `tla-plus` | Edge hunting finds realistic triggers in a concrete change. Formal modeling exhaustively checks all interleavings of an abstract finite model. |
| `dad-always-say-the-same` / `tla-plus` | Tests prove the implementation. Formal modeling checks the design model. |

## Full inventory

### Orchestration

- **raulmoracode-mode** — entry point: classify, select, sequence, report.
- **raulmoracode-catalogue** — open the published catalogue page: every skill with its
  name, version and description, plus install and reload instructions.
- **skill-evaluation** — evaluate whether routing sends work to the right skills, from
  representative tasks, observed routes, measured cost and bounded refinements.
- **skill-authoring** — create, edit, rename and retire catalog skills: OpenCode contract,
  entry shape, references, wiring and verification.

### Understanding and planning

- **understand-before-acting** — inspect the environment and current state before changing
  anything; never assume what a read would tell you.
- **understand-project** — analyze an entire project from evidence, coordinate the catalog
  skill that owns each part, and produce one grounded project brief.
- **define-the-outcome** — turn an ambiguous request into a precise, observable outcome:
  success, failure, constraints and the evidence that proves it.
- **plan-before-coding** — steps, dependencies, acceptance criteria for work that needs
  more than a few edits.
- **research-first** — answer open questions with evidence, compare alternatives, stop when
  sufficient.
- **read-the-f-docs** — authoritative, version-specific documentation for a technology,
  API or tool.
- **follow-project-conventions** — match the project's naming, layout, patterns, error
  style and tooling.
- **how-was-last-night** — recover prior context, decisions, last verified state and
  open threads from a previous session or run.
- **blast-radius** — forward-looking impact: consumers, interfaces, data, operations,
  migrations.
- **project-structure** — read the project and produce an annotated directory tree, with
  every listed folder and file described from evidence rather than from its name. The
  output is the deliverable.
- **how** — explain mechanism, components and flows.
- **why** — explain rationale and history; separate documented from inferred.
- **architecture-decision-records** — record durable architecture decisions as numbered
  ADRs, read them for rationale, and maintain the `docs/adr/README.md` index.

### Personas

- **software-architect** — evaluate boundaries, coupling and trade-offs; recommend the
  simplest architecture that fits.
- **software-engineer** — the practical working posture across implement, debug, maintain
  and validate; routes to the specific skills.

- **platform-engineer** — the platform posture: CI/CD, environments, developer tooling and
  development infrastructure.

- **project-manager** — objectives, scope, priorities, dependencies, risks, deliverables
  and blockers in one structured view.

### Behavior, autonomy, efficiency

- **dont-dance-for-me** — independent judgment; disagree with evidence instead of
  agreeing.
- **dont-f-my-tokens** — spend tokens, time and tool calls deliberately; no redundant
  reads or restating.
- **subagent-task-as-crazy** — parallelize genuinely independent work; integrate and review
  the results.
- **dont-ask-shit** — investigate and infer first; ask only when a wrong guess is costly.
- **show-your-work** — surface decisions, evidence and failed checks while working.
- **simplify** — remove unnecessary complexity from the solution and the process.

### Development and code quality

- **code** — the implementation craft: correct, conventional, proportionate, secure.
- **minimal-changes** — keep the diff to the scope of the request; preserve user work.
- **debug-properly** — reproduce, hypothesize, isolate the root cause, fix, add coverage.
- **security-first** — threats, validation, auth, secrets, injection, dependencies.
- **mom-always-say-the-same** — keep code, comments, docs, examples and config consistent
  with one authoritative source.
- **unslop** — detect and remove low-quality generated code and prose.

### Engineering domains

- **low-level-engineering** — investigate execution below the application: memory, CPU,
  ABI, compilers, loaders, runtimes and operating systems.

- **database-engineering** — schema, query, transaction, lock, migration and integrity
  analysis with evidence from real plans.

- **api-contracts** — design and verify HTTP, event, schema, CLI and service contracts,
  including validation and compatibility rules.

- **tla-plus** — specify and model-check concurrent, distributed and protocol designs
  with TLA+ and PlusCal, including invariants, fairness, counterexamples and bounded
  model limits.

- **contract-and-migration** — evolve a shipped API, CLI, config, schema, event or
  persisted contract: compatibility, deprecation, staged migration and rollback.

- **backward-compatibility** — compare released and candidate behavior to detect breaking
  changes before consumers hit them.

- **dependency-audit** — review direct and transitive dependencies: versions, licenses,
  vulnerabilities, provenance and supply-chain risk.

- **observability** — design and use logs, metrics, traces, correlation identifiers and
  alerts so production behavior is diagnosable.

- **configuration-management** — sources, defaults, precedence, validation and secret
  references; make any effective value explainable.

- **ci-cd** — design, review and troubleshoot delivery workflows: what is built, gated,
  promoted, deployed and verified, and how failure is recovered.

- **release-engineering** — versioned releases: identity, changelog, tags, artifacts,
  publication, rollout and rollback.

- **performance-engineering** — measurement, profiling, benchmarks, resource analysis and
  regression checks.

- **frontend-engineering** — UI state, rendering, events, forms, loading and error states,
  API integration and technical tests.

- **browser-engineering** — DOM, event loop, rendering pipeline, workers, storage,
  permissions and sandboxing behavior.

- **web-performance** — Core Web Vitals, bundle size, loading order, caching, code
  splitting and network waterfalls.

- **accessibility-engineering** — semantic HTML, keyboard, focus management, ARIA and
  automated accessibility checks.

- **modern-web-guidance** — retrieve the current platform guidance for a capability: the
  pattern, its fallback and the guide id, instead of restating rules that age.

### Testing, verification, review

- **dad-always-say-the-same** — test design: meaningful behavior, real edge cases,
  maintainable and deterministic.
- **test-before-finishing** — run the applicable checks and report what ran.
- **break-the-edge** — adversarial hunt for boundary, failure, race and abuse cases.
- **review-your-work** — inspect the finished diff for defects, regressions and noise.
- **no-made-up-results** — never fabricate output, results, citations or completion.
- **verify-before-claiming** — the evidence standard a claim must meet.
- **clear-final-report** — the final report: result, checks, limits, remaining work.

### Git and repository

- **git-workflow** — default owner of any committed change: issue → branch, implementation
  handoff → verification → pull request, with the 29-label policy; the flow ends at the
  pull request.
- **git-safe** — protect repository state and uncommitted work; destructive operations need
  authorization.
- **git-branch** — branch lifecycle and isolation; branches start from updated `main`
  and follow the mandatory prefix table and fixed name format.
- **git-pr** — prepare, verify and manage pull requests.
- **git-merge** — remote pull request merges: the merge standard, its hard gates and the
  explicit authorization they require.
- **git-issues** — create, triage and update issues on explicit request.
- **git-tree** — render local and remote branches as a tree grouped by naming prefixes;
  grouping is organizational, never commit ancestry.
- **repo-setup** — audit and create the standard repository files — `AGENTS.md`, README,
  changelog, security, contributing, conduct, architecture, license, editorconfig and
  CODEOWNERS — from detected values, never overwriting and never inventing.

### Utilities

- **trace-the-call** — follow one execution path end to end, tagging runtime-confirmed
  links versus inferred ones.
- **check-the-boundary** — audit a seam’s contract, encoding and failure behavior from both
  sides.
- **inspect-the-artifact** — open the shipped bytes: contents, metadata and reproducibility
  of builds, packages and images.
- **compare-environments** — diff local, CI, staging and production to locate the drift
  behind "works locally".
- **raulmoracode-create** — scaffold a standalone React + Vite or Next.js project
  non-interactively with the raulmoracode-create CLI, then verify the generated baseline.
