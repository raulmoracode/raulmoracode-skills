# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- `raulmoracode-catalogue` (`1.0.1`): the catalog is now served from
  `https://skills.raulmoracode.com/`. The site build publishes the GitHub Pages custom
  domain via `CNAME` (`_site/CNAME`), and current URL references in `.opencode/opencode.json`,
  `README.md`, `AGENTS.md`, `scripts/build-catalogue.mjs` and the skill were updated. No
  inventory change; `catalog-version.json` stays `2.2.0`.
- `code` (`1.2.0`) and `subagent-task-as-crazy` (`1.1.0`): large implementations must
  load `subagent-task-as-crazy`, record a lane matrix and delegate independent lanes, or
  record why the work is a single sequential lane.
- `understand-project` (`1.2.0`), `project-structure` (`1.2.0`) and `raulmoracode-mode`
  (`1.11.0`): disambiguated whole-project understanding from directory-tree generation so
  "understand this project" routes to `understand-project`. Both descriptions now state
  the boundary explicitly (including the Spanish trigger), the
  `understand-project` routing row was moved ahead of the tree row, the
  `project-structure` trigger wording was narrowed, and the pair boundary in
  `references/skill-selection.md` was strengthened. No inventory change;
  `catalog-version.json` stays `2.2.0`.
- `understand-project` (`1.3.0`): requires searching and reading the root project files
  (`README.md`, `AGENTS.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, `SECURITY.md`,
  `CODEOWNERS`, `.editorconfig`, `CODE_OF_CONDUCT.md`, `LICENSE`, `CONTRIBUTING.md`) and
  recording absent ones; `references/analysis-lenses.md` adds the per-file extraction
  table and the brief opens with that evidence inventory. No inventory change;
  `catalog-version.json` stays `2.2.0`.
- `git-merge` (`1.1.0`): resolves blocking PR conflicts itself instead of stopping and
  handing them back to the user; when a named PR conflicts with its base or a later PR
  conflicts after an earlier batch merge, the skill integrates the updated base into the
  PR head with a normal commit and push in an isolated workspace, re-runs the full
  preflight on the new head, and never force-pushes or bypasses checks and reviews. No
  inventory change; `catalog-version.json` stays `2.2.0`.
- `git-workflow` (`1.3.0`): requires one focused logical change per PR and splits mixed
  work into separate full flows before opening a PR; when an oversized PR already exists
  and its changes are covered by replacement PRs, it closes the superseded PR and its
  original issue and deletes its remote and local branches only after explicit user
  authorization, verifying and reporting each action. `references/labels.md` updated to
  match. No inventory change; `catalog-version.json` stays `2.2.0`.

## [2.2.0] - 2026-12-21

### Added

- Added `understand-project` (`1.1.0`) specialist skill for whole-project analysis: scopes
  the repository, composes `understand-before-acting`, `project-structure` and `how`,
  routes remaining sub-questions to catalog owners through
  `references/analysis-lenses.md`, and produces one evidence-backed project brief without
  modifying the project. The brief covers languages and stack, architecture and design
  patterns, flows, conventions, interfaces, data, configuration, build/test gates,
  issue/branch/pull-request/merge workflow, dependencies, delivery, history, open work
  and unknowns.
- Added release tag `v2.2.0` for the catalog release.

### Changed

- Bumped catalog version to `2.2.0` for the new skill inventory and wired
  `understand-project` into `README.md`, `raulmoracode-mode` (`1.10.0`),
  `references/skill-selection.md`, `references/routing-examples.md` and neighboring
  interaction sections: `project-structure` (`1.1.0`), `how` (`1.1.0`) and
  `understand-before-acting` (`1.1.0`).

## [2.1.0] - 2026-12-20

### Fixed

- Updated the missing-release-tag test in `tests/catalog-scripts.test.mjs` to derive the expected version from `catalog-version.json` instead of hardcoding `2.0.0`, so catalog version bumps do not break the suite.
- Restored the `platform-engineer` routing row in `raulmoracode-mode` (`1.7.0`): the
  identity cleanup dropped it along with the four persona rows, leaving the catalog's
  platform posture without a direct trigger despite still being listed in README and
  `references/skill-selection.md`.

### Changed

- `raulmoracode-mode` (`1.8.0`): the `code` skill is mandatory for every code change and its Definition of done is the compliance gate; `references/skill-selection.md` and `references/routing-examples.md` updated to match.
- `git-workflow` (`1.2.0`): added a scope check that splits mixed-scope work into smaller PRs, each with its own full `git-workflow` run; implementation is always handed to `code`.
- `git-pr` (`1.1.0`), `debug-properly` (`1.1.0`), `code` (`1.1.0`) and `software-engineer` (`1.2.0`): aligned to return mixed-scope PRs to `git-workflow` and route every code change through `code`.
- Extended `scripts/validate.mjs` to reject orphan files under `skills/` that are not listed in `index.json`, validate `README.md` skill rows, versions, `+N ref` markers and skill count, and require a `CHANGELOG.md` section for the current catalog version.
- Extended `scripts/check-version-bump.mjs` to require a `catalog-version.json` bump when the skill inventory in `index.json` changes.
- Hardened CI and tooling: pinned GitHub Actions to full commit SHAs, added the script test run and release-tag check to both workflows, added `.dockerignore`, and added `scripts/check-release-tag.mjs` verifying that tag `v<catalog-version>` exists, matches `catalog-version.json` and is an ancestor of `HEAD`.
- Updated `README.md` and `AGENTS.md` to document the README, changelog, catalog-version and release-tag invariants; `skill-authoring` (`1.0.1`) documents the new checks and release tag policy in its entry and `references/skill-template.md`.
- Bumped catalog version to `2.1.0` for the new skill inventory and wired `tla-plus` into `README.md`, `raulmoracode-mode` (`1.9.0`), `references/skill-selection.md` and the neighboring skills: `software-architect` (`1.1.0`), `break-the-edge` (`1.1.0`), `api-contracts` (`1.1.0`), `database-engineering` (`1.1.0`), `debug-properly` (`1.2.0`) and `dad-always-say-the-same` (`1.1.0`).

### Added

- Added `tla-plus` (`1.0.0`) specialist skill for formal modeling and model checking of concurrent, distributed and protocol designs with TLA+ and PlusCal, plus `references/tla-toolchain.md` and `references/modeling-patterns.md`.
- Added release tag `v2.1.0` for the catalog release.
- Added `tests/catalog-scripts.test.mjs` (Node built-in test runner) covering validation failures for orphan files, README drift and missing changelog sections; version-bump and catalog-version inventory rules; release tag checks; and site/catalogue generation with HTML escaping.
- Added release tag `v2.0.0` and the `[2.0.0]` changelog release section for the published catalog version.

## [2.0.0] - 2026-12-18

### Changed

- Added lookup references for git-adjacent, domain and utility skills with no
  inventory change; `catalog-version.json` stays at `2.0.0`. `observability`'s
  dashboard-questions reference is adapted from ECC (MIT):
  - `ci-cd` (`1.0.5`) adds `references/pipeline-checklist.md` and
    `references/provider-mapping.md`.
  - `observability` (`1.0.2`) adds `references/signal-selection.md` and
    `references/dashboard-questions.md`.
  - `configuration-management` (`1.0.3`) adds `references/config-contract.md`.
  - `release-engineering` (`1.0.6`) adds `references/release-checklist.md` and
    `references/semver-decisions.md`.
  - `performance-engineering` (`1.0.4`) adds `references/measurement-protocol.md` and
    `references/profiling-tools.md`.
  - `frontend-engineering` (`1.1.1`) adds `references/ui-state-matrix.md` and
    `references/fetch-lifecycle.md`.
  - `browser-engineering` (`1.1.1`) adds `references/platform-cheatsheet.md`;
    `modern-web-guidance` (`1.0.1`) adds `references/cli-commands.md`.
  - `platform-engineer` (`1.0.2`) adds `references/delivery-path-checklist.md`;
    `project-manager` (`1.0.1`) adds `references/status-and-risk-templates.md`.
  - `low-level-engineering` (`1.0.3`) adds `references/tooling-map.md` and
    `references/memory-and-abi-checklist.md`.
  - `database-engineering` (`1.0.4`) adds `references/query-review.md`;
    `dependency-audit` (`1.0.2`) adds `references/license-and-provenance.md`.
  - `trace-the-call` (`1.0.1`) adds `references/trace-record.md`;
    `check-the-boundary` (`1.0.1`) adds `references/seam-checklist.md`;
    `compare-environments` (`1.0.1`) adds `references/environment-diff.md`.
- Added lookup references for planning, behavior and testing skills with no inventory
  change; `catalog-version.json` stays at `2.0.0`:
  - `define-the-outcome` (`1.0.2`) adds `references/outcome-examples.md`;
    `plan-before-coding` (`1.0.3`) adds `references/plan-template.md`;
    `research-first` (`1.0.4`) adds `references/research-report-template.md`;
    `read-the-f-docs` (`1.0.3`) adds `references/source-map.md`.
  - `how` (`1.0.4`) adds `references/explanation-template.md`; `why` (`1.0.4`) adds
    `references/rationale-answer-template.md`; `understand-before-acting` (`1.0.4`) adds
    `references/investigation-scopes.md`; `how-was-last-night` (`1.0.4`) adds
    `references/resume-brief.md`; `software-architect` (`1.0.4`) adds
    `references/tradeoff-matrix.md`.
  - `dont-dance-for-me` (`1.0.3`) adds `references/dissent-examples.md`;
    `dont-f-my-tokens` (`1.0.4`) adds `references/budget-playbook.md`;
    `dont-ask-shit` (`1.0.3`) adds `references/question-triage.md`;
    `show-your-work` (`1.0.3`) adds `references/update-examples.md`; `simplify`
    (`1.0.3`) adds `references/simplification-patterns.md`.
  - `review-your-work` (`1.0.3`) adds `references/diff-commands.md`;
    `minimal-changes` (`1.0.3`) adds `references/scope-creep-catalog.md`;
    `no-made-up-results` (`1.0.2`) adds `references/honest-language.md`;
    `git-branch` (`1.0.8`) adds `references/branch-operations.md`; `git-pr` (`1.0.7`)
    adds `references/checks-and-reviews.md`; `git-tree` (`1.0.2`) adds
    `references/query-recipes.md`.
  - Expanded existing references: `follow-project-conventions` (`1.0.4`) adds analog
    search recipes; `project-structure` (`1.0.3`) adds monorepo/workspace and
    generated-directory examples; `blast-radius` (`1.0.4`) adds the reversibility ×
    detectability matrix; `unslop` (`1.0.2`) adds false positives and delete-versus-keep
    guidance; `break-the-edge` (`1.0.2`) adds finding ranking and examples.
- Added high-value lookup references (P1) with no inventory change;
  `catalog-version.json` stays at `2.0.0`. Adapted from ECC (MIT) for
  `code/references/error-handling.md` and `api-contracts/references/conventions.md`,
  rewritten in the catalog's voice:
  - `code` (`1.0.3`) adds `references/error-handling.md` (typed errors, boundaries,
    retries/backoff, circuit breakers, logging and checklist).
  - `debug-properly` (`1.0.6`) adds `references/debug-playbook.md` (reproduction
    evidence, bisection, failure-class probes, flaky-test triage).
  - `git-safe` (`1.1.1`) adds `references/recovery-recipes.md` (reflog, reset/commit/
    branch/stash recovery, aborting interrupted operations, detached HEAD).
  - `repo-setup` (`1.0.1`) adds `references/file-templates.md` (minimal skeletons for
    the ten standard files with placeholder rules).
  - `inspect-the-artifact` (`1.0.1`) adds `references/inspection-commands.md` (digests,
    archive/wheel/image inspection, SBOM/provenance, binaries, reproducibility).
  - `accessibility-engineering` (`1.1.1`) adds `references/pattern-checklist.md` and
    `references/testing-matrix.md`.
  - `web-performance` (`1.0.2`) adds `references/cwv-playbook.md`.
  - `api-contracts` (`1.0.3`) adds `references/conventions.md` and
    `references/contract-skeleton.md`.
  - `backward-compatibility` (`1.0.1`) adds `references/breaking-change-catalog.md` and
    `references/comparison-harness.md`.
  - `mom-always-say-the-same` (`1.0.3`) moves the sweep table to
    `references/drift-surfaces.md` and expands it with hidden drift locations and
    authority mapping.
  - `git-merge` (`1.0.3`) moves the report template and worked examples to
    `references/merge-examples.md`, keeping rules and gates in
    `references/merge-standard.md`.
  - `raulmoracode-mode` (`1.6.0`) compresses the routing table and adds
    `references/routing-examples.md` for ambiguous mixed requests.
  - `git-workflow` (`1.1.3`) adds `references/change-risk-rubric.md`.

### Changed

- **Breaking:** cleaned up catalog skill identities. Removed the four persona wrapper
  skills — `performance-engineer`, `database-engineer`, `release-engineer` and
  `low-level-engineer` — and absorbed their unique judgment into the owning domain skills:
  `performance-engineering` (`1.0.3`) prices a change against its baseline instead of
  approving a plausible explanation; `database-engineering` (`1.0.2`) treats stored data
  as the durable artifact and reasons in row counts, lock modes and transaction
  lifetimes; `release-engineering` (`1.0.5`) treats a published version as a promise
  with one accountable owner; `low-level-engineering` (`1.0.2`) refuses a plausible
  story without low-level evidence. `software-engineer` (`1.1.0`) drops its duplicated
  routing table and points at `raulmoracode-mode`, keeping its posture and judgment.
- **Breaking:** renamed `safe-git` to `git-safe` (`1.1.0`) across the catalog. Updated
  every mention in the surviving skills, `README.md`, `skill-selection.md`, the three
  references (`how-was-last-night`, `git-merge`, `skill-evaluation`) and the
  `Composition` supports of `git-branch` and `release-engineering`. Bumped every skill
  whose file changed (`blast-radius`, `dont-ask-shit`, `dont-f-my-tokens`, `git-branch`,
  `git-issues`, `git-merge`, `git-pr`, `git-tree`, `git-workflow`,
  `how-was-last-night`, `minimal-changes`, `project-structure`,
  `release-engineering`, `review-your-work`, `show-your-work`, `simplify`,
  `skill-evaluation`, `understand-before-acting`, `raulmoracode-mode` `1.5.0`).
  Corrected `references/skill-selection.md` so new work routes through
  `raulmoracode-mode`. `catalog-version.json` moves to `2.0.0` for the breaking identity
  change.

### Changed

- Adopted selected ECC practices (Adapted from ECC, MIT) in existing skills with no
  inventory change; `catalog-version.json` stays at `2.0.0`:
  - `database-engineering` (`1.0.3`) adds `references/migrations.md` with the migration
    safety checklist, forward-only immutable migrations, expand-contract rename steps,
    concurrent index and `lock_timeout` SQL, batched backfills and rollback rules.
  - `dependency-audit` (`1.0.1`) adds `references/mutable-references.md`: static
    npm/Python/Docker selector classification for repository-scoped configs, never
    executing the configured command.
  - `git-workflow` (`1.1.2`) adds `references/commit-messages.md` for measuring the
    repository's commit convention, splitting concerns, body guidance and breaking
    change markers.
  - `git-issues` (`1.0.8`) adds `references/triage-report.md` with untrusted-content
    rules routed to `security-first`, repository verification, duplicate/prior-fix
    checks, completeness/severity rubrics and report/reply templates.
  - `security-first` (`1.0.7`) extends `references/threat-checklist.md` with
    untrusted-content handling and session, upload and payment failure modes.
  - `subagent-task-as-crazy` (`1.0.3`) inlines the parallel/sequential/gated lane
    matrix, write-surface isolation and verification table, with
    `references/delegation-prompt-template.md`.
  - `test-before-finishing` (`1.0.3`) inline rules for the project's pinned toolchain
    (no floating fallback), stopping when tests target shared or production resources,
    and secret scans reporting `file:line` without the matching text.
  - `dad-always-say-the-same` (`1.0.3`) inlines the RED→GREEN→refactor cycle and the
    task→test→evidence mapping, without fixed coverage percentages or checkpoints.
  - `skill-evaluation` (`1.0.4`) adds the compliance dimension and
    `references/scoring-rubric.md`; `references/task-script.md` gains compliance
    scenarios.
  - Also credits earlier ECC-derived work in this release, including the ADR template
    added to `architecture-decision-records` (`1.0.0`).

### Added

- Added `architecture-decision-records` (`1.0.0`) as the owner of lightweight ADRs:
  numbered `docs/adr/NNNN-*.md` records with date, status, context, decision,
  alternatives, consequences and risks, plus the `docs/adr/README.md` index. It drafts
  before writing, requires explicit consent before creating files, and reads existing
  ADRs to answer rationale questions. Ships `references/adr-template.md` with the
  template, index format, lifecycle and a worked example.
  - `why` (`1.0.3`) reads ADRs for rationale through it and hands durable decisions to it
    for recording; `software-architect` (`1.0.3`) hands the chosen durable design to it
    for an ADR after evaluation.
  - `raulmoracode-mode` (`1.4.0`) routes ADR recording and lookup to it and lists it in
    the interaction section; `references/skill-selection.md` adds its inventory entry and
    the `why` / `architecture-decision-records` and `software-architect` /
    `architecture-decision-records` pairs; `README.md` lists it.
  - `catalog-version.json` moves to `1.5.0` for the inventory change.
- Added `skill-authoring` (`1.0.0`) as the owner of creating, editing, renaming and
  retiring catalog skills: the OpenCode v2 contract, frontmatter and description rules,
  Composition metadata, canonical sections, reference placement, wiring across
  `index.json`, `README.md`, routing and `CHANGELOG.md`, and the required verification
  commands. Ships `references/skill-template.md` with fill-in entry, reference, description
  and wiring checklists.
  - `raulmoracode-mode` (`1.3.0`) routes catalog authoring to it and lists it in the
    interaction section; `references/skill-selection.md` adds its inventory entry and the
    `skill-authoring` / `skill-evaluation` pair; `README.md` lists it and points its
    adding-or-updating section at the skill.
  - `catalog-version.json` moves to `1.4.0` for the inventory change.
- Added `raulmoracode-create` (`1.0.0`) as the skill for scaffolding standalone React +
  Vite and Next.js projects with the `@raulmoracode/create` CLI. It documents the
  non-interactive flags (`--yes`, `--no-open`, `--framework`, `--name`, `--github`,
  `--extras`, `--base-docs`, `--license`, `--holder`), prompt defaults, the generated
  baseline, extras cascade, license rules, optional GitHub push and opening behavior, with
  `references/cli.md` and `references/generated-project.md` for lookup.
  - The non-interactive flags ship with `@raulmoracode/create` 2.0.0; the skill states
    that requirement so consumers on older versions inspect `--help` first.
  - `raulmoracode-mode` (`1.2.1`) routes project creation with the CLI to it and lists it
    in `references/skill-selection.md`; `README.md` lists it.
  - `catalog-version.json` moves to `1.3.0` for the inventory change.
- Added `repo-setup` (`1.0.0`) as the owner of repository scaffolding: it audits the ten
  standard files, detects the stack, the owner, the commands and the existing
  documentation, and creates only what is missing. It never overwrites a file it did not
  create and never invents a command, a handle, a contact or a license.
  - `AGENTS.md` is written last, so every file it points at already exists, and every
    command in it must resolve to a real script or target.
  - `mom-always-say-the-same` (`1.0.2`), `release-engineering` (`1.0.4`) and
    `security-first` (`1.0.6`) point at it for a file that does not exist yet, and keep
    owning the content once it does.
  - `raulmoracode-mode` (`1.2.0`) routes repository scaffolding to it and adds it to
    `references/skill-selection.md`; `README.md` lists it.
  - `catalog-version.json` moves to `1.2.0` for the inventory change.
  - Deliberately out of scope: `.github/ISSUE_TEMPLATE`, the pull request template,
    labels and CI configuration.
- Added `modern-web-guidance` (`1.0.0`) as the single owner of current web-platform
  guidance retrieval: search by capability, retrieve the matching guide, apply its
  fallback and cite the guide by id. It wraps the upstream CLI pinned to `1.0.4` with
  telemetry disabled, and restates no rule of its own.
  - `frontend-engineering` (`1.1.0`) lists it as a support, raises its limit to `0-3`, and
    requires the current guidance before a platform pattern is written from memory.
  - `accessibility-engineering` (`1.1.0`) lists it as a support and separates the platform
    pattern it supplies from the verification this skill owns.
  - `browser-engineering` (`1.1.0`) gains the Baseline rule: Widely available behavior is
    the default, and a non-Baseline feature carries the guide's fallback unless the
    project declares its own browser support policy.
  - `web-performance` (`1.0.1`), `security-first` (`1.0.5`), `research-first` (`1.0.3`)
    and `read-the-f-docs` (`1.0.2`) point at it without restating it.
  - `raulmoracode-mode` (`1.1.0`) routes current-pattern work to it and adds it to
    `references/skill-selection.md`; `README.md` lists it and notes the CLI's network
    requirement on first use.
  - `catalog-version.json` moves to `1.1.0` for the inventory change.
  - Deliberately not included: the upstream 215-guide corpus, the `chrome-extensions`
    skill shipped in the same package, and `legacy-scan`.
- Added `git-merge` (`1.0.0`) as the single owner of remote pull request merges and the
  merge standard. The default is a merge commit whose subject is the pull request title
  and whose body is the pull request body; a written repository policy is the only
  documented override.
  - Hard gates: explicit authorization naming the pull request, an open and non-draft PR,
    the correct base, passing checks, the required reviews and the verified head SHA.
  - Catalog gates: the PR title and body follow the prefix and English rules, `Closes #N`
    is present, and the labels match the 29-label policy.
  - No branch deletion and no local branch synchronization after the merge; auto-merge is
    enabled only when the user explicitly asks for it.
- Added `git-workflow` (`1.0.1`) as the default owner of every change that will be
  committed: issue → branch → implementation handoff → verification gate → pull request,
  with explicit authorization, the 29-label policy and its color palette, `Closes #N` and
  no merge. Its label policy lives in `skills/git-workflow/references/labels.md`.

### Changed

- Inverted the label policy's precedence: the catalog schema now wins over the
  repository's instead of deferring to it. `labels.md` loses the "existing schema" branch
  and its equivalence table and gains Convergence — snapshot, mapping dry run, rewrite of
  the existing issues and pull requests through `PUT .../labels`, and only then retirement
  of the definitions, in that order.
  - `git-workflow` (`1.1.0`) applies `type:` labels instead of equivalents, removes
    non-catalog labels from the issue and pull request it works, creates every missing
    label of the 29 on first contact, and leaves definition changes to Convergence.
  - `git-issues` (`1.0.6`) no longer substitutes an equivalent that already exists; a
    missing catalog label is reported and its creation routed to `git-workflow`.
  - `git-merge` (`1.0.1`) stops accepting a repository's older vocabulary as an
    equivalent gate: an unconverged repository is a gap for `git-workflow` to close.
- `catalog-version.json` moves to `1.0.5` for the policy change.
- Merge is now a separate specialist handoff rather than a stage owned by another flow:
  - `git-workflow` (`1.0.2`) ends at the pull request and hands merges to `git-merge`.
  - `git-pr` (`1.0.5`) prepares and verifies the pull request; `git-merge` executes the
    merge.
  - `safe-git` (`1.0.3`), `git-branch` (`1.0.6`) and `git-issues` (`1.0.5`) name
    `git-merge` as the owner of merges without listing it as a support.
  - `release-engineering` (`1.0.3`) and `release-engineer` (`1.0.1`) separate PR
    preparation and review (`git-pr`) from merge execution (`git-merge`).
  - `raulmoracode-mode` (`1.0.32`) routes approved pull requests to `git-merge` and
    records that a merge is not a committed-change request; `references/skill-selection.md`
    adds the inventory line and overlap pairs, and `README.md` lists the new skill.
- `catalog-version.json` moves to `1.0.4` for the inventory change.
- Reworked `raulmoracode-mode` to cut the task down first and then hand it to a single
  owning skill, and made routing cheap enough to do from the entry alone.
  - The request-shape routing table moved out of `references/skill-selection.md` and into
    the entry, so routing no longer requires a second read. The reference keeps the full
    inventory, risk tiers, uncertainty tiers and overlap pairs, and gains a section for
    what the table cannot decide.
  - Simplification is applied inline as the first step rather than by loading `simplify`
    on every task. `simplify` states that it is "a lens, not a phase" and should not be
    invoked per task, and loading it unconditionally is measurably more expensive.
  - One owning skill is now the default; a second is added only when listed risk
    conditions force it, and the orchestrator must name what it skips.
  - Measured: routing a task now costs the entry alone, ~2,300 tokens, against ~3,870 for
    the previous entry-plus-reference path and ~5,570 for loading `simplify`
    unconditionally. `raulmoracode-mode` bumped to `1.0.2`.
- Integrated `project-structure` into the skill graph so it is not an orphan. Every link
  in that integration is reciprocal: the entry already named six siblings, and each now
  names it back.
  - `raulmoracode-mode` — added to the interaction list, plus a routing row ("show me
    the project structure" / "what does each folder do"), two entries in the overlap
    table (`project-structure` vs `how`, and vs `understand-before-acting`), and an
    inventory line in `references/skill-selection.md`.
  - `understand-before-acting` — names it as the skill that produces a written map when
    the task needs one, as distinct from holding context in your head.
  - `how` — the map of what lives where, against `how`'s what happens there; a layout
    question starts from the tree, a behavior question from a trace.
  - `software-architect` — consumes the tree as evidence about current boundaries, and
    must not treat it as a verdict on them.
  - `follow-project-conventions` — the tree is the input when the layout has to be
    described rather than changed.
  - `why` — a surprising name in the map is usually the `why` question worth asking.
  - `software-engineer` — its routing table gains an orientation row pointing at
    `understand-before-acting` and `project-structure`.
- Fixed a cohesion gap found while integrating: `software-engineer` was the one skill no
  other entry pointed at. `raulmoracode-mode` now names it alongside `software-architect`.
  Every skill in the catalog is now referenced by at least one sibling.
- Versions: the six skills above are bumped to `1.0.1`; `software-engineer` to `1.0.2`.
- Note on reciprocity: 53% of the catalog's cross-references were one-way when that
  integration landed, which is the established convention — a skill points at the owner
  of a concern without requiring the owner to point back. Reciprocity was added for
  `project-structure` because those pairs
  are the genuinely confusable ones, not to symmetrize the graph.
- Introduced the composition contract: every skill entry declares one layer-1 role,
  direct invocation, support budget, depth and explicit operational targets in a
  compact `## Composition` block, and `scripts/validate.mjs` now validates it
  strictly; the rollout updated and bumped the whole inventory.
- The version-bump guard now also runs on pushes to `main`, comparing against the
  pushed range's base, so a direct push that changes a skill without a version bump
  stops the republish instead of shipping silently.
- `git-branch` (`1.0.3`) now names every branch it creates from a mandatory prefix table
  (`feat/`, `fix/`, `hotfix/`, `bugfix/`, `chore/`, `refactor/`, `docs/`, `test/`,
  `style/`, `perf/`, `build/`, `ci/`, `revert/`, `release/`, `spike/`, `experiment/`),
  each with its purpose, followed by a short, descriptive name. Discovery now covers the
  base branch and the surrounding workflow; branch naming no longer copies whatever
  existing names happen to suggest.
- `git-branch` also defaults every branch to an updated `main`; depending on an unmerged
  sibling is reserved for genuinely dependent work, with the dependency stated and the
  pull request retargeted to `main` once the sibling merges.
- `git-branch` also pins the name format: a regex-checkable shape, lowercase letters,
  digits and hyphens only, a 50-character target, banned empty words, a free-name check
  before creating, and the same format for stacked branches.
- Cohesion pass for the `git-branch` rebuild: `git-pr` (`1.0.2`) now bases a stacked
  branch's pull request on its sibling and retargets it after that merges;
  `follow-project-conventions` (`1.0.3`) no longer counts branches among the naming
  conventions it matches; and `raulmoracode-mode` (`1.0.29`) updates its `git-branch`
  inventory entry to the new rules.
- `git-pr` (`1.0.3`) now repeats the branch's prefix in the pull request title —
  `feat/...` gets `feat: ...` — with the full table of prefixes and example titles in
  `references/pr-template.md`.
- `git-pr` also mandates English titles and bodies, and the body may reference other
  pull requests by number, from the Related work section.
- `git-issues` (`1.0.3`) now requires the workflow prefix on every issue title — from
  the same 16-prefix table branches and pull requests use — and states the chain:
  `feat: User auth` becomes branch `feat/user-auth`, which keeps the prefix into the
  pull request.
- `git-branch` (`1.0.4`) keeps the issue's prefix and derives the branch description
  from the issue title when the work starts from an issue.
- `raulmoracode-mode` (`1.0.30`) now routes the four skills that were absent from its
  table and inventory — `define-the-outcome`, `contract-and-migration`, `ci-cd` and
  `skill-evaluation` — with their confusing-neighbor splits added to
  `references/skill-selection.md`.
- `skill-evaluation` (`1.0.1`) gains the `## Anti-patterns` section the rest of the
  catalog already had.
- `git-issues` (`1.0.4`), `git-branch` (`1.0.5`) and `git-pr` (`1.0.4`) now scope
  themselves to their single stage and point the complete flow at `git-workflow`;
  `git-branch` names branches `<prefix>/<number>-<slug>` in the full flow and keeps
  `<prefix>/<slug>` standalone; `git-pr` documents the post-push type-change exception
  and uses `Closes`.
- `safe-git` (`1.0.2`) names `git-workflow` as the owner of the committed-change flow.
- `raulmoracode-mode` (`1.0.31`) routes any committed change to `git-workflow` first,
  keeps the stage skills for explicit single-stage asks, and records that the full flow
  is a deliberate exception to small-task minimalism.
- The composition cap for a specialist rises from two to three supports in
  `scripts/validate.mjs`; `catalog-version.json` moves to `1.0.3`.
- The PR template uses `Closes #N` instead of `Fixes #N`.

### Fixed

- Corrected defects found in an adversarial read of all 50 catalog files. Eight skills
  were changed after the initial import and are bumped to `1.0.1`: `clear-final-report`,
  `verify-before-claiming`, `how-was-last-night`, `git-issues`, `dont-dance-for-me`,
  `dont-f-my-tokens`, `software-engineer` and `subagent-task-as-crazy`.
  - `clear-final-report` — the "what not to include" list was duplicated in both the
    entry and `references/report-templates.md`; the entry now owns it and the
    reference points at it.
  - `verify-before-claiming` — `references/evidence-standards.md` redefined the five
    evidence rungs the entry already defines; it now applies them instead.
  - `how-was-last-night` — `references/recovery-commands.md` offered an unquoted
    `git log --format=%h %ad %s` that the shell would split into four arguments, and
    repeated `revert` twice in a `--grep` pattern.
  - `git-issues` — the `safe-git` cross-reference routed branch work to itself,
    contradicting both `safe-git` and `git-branch`.
  - `dont-dance-for-me` — an "anti-pattern" bullet told the reader to do the thing the
    section exists to forbid.
  - `dont-f-my-tokens` — stated the don't-re-read rule twice in adjacent bullets and
    misrouted working-tree inspection to `safe-git`.
  - `software-engineer` — repeated one sentence in its intro and interaction section.
  - `subagent-task-as-crazy` — described `explore` and `general` as "two modes"; they
    are built-in agents.
  - `security-first` — `references/threat-checklist.md` described the checklist as
    having twelve surfaces when it has thirteen. Fixed before the initial import, so
    no bump was required.

### Added

- `skill-evaluation` (`1.0.2`) ships `references/task-script.md`, a starter script of ten
  tasks — canonical, boundary, negative, risk and regression — for running the evaluation
  flow against the catalog.
- `catalog-version.json` (`1.0.1`) — a separately served semver identifier for the
  published catalog, preserving the strict OpenCode-compatible `index.json`
  shape while allowing consumers to record the catalog version they resolved.
- `project-structure` skill (`1.0.0`) — reads the project it is in and produces an
  annotated directory tree, with an inline `#` comment on every listed folder and file,
  drawn from evidence rather than from names. Read-only, excludes generated and vendored
  directories by default, controls depth on large repositories, and never prints secret
  values. Ships `references/tree-format.md` (root detection, read-only enumeration,
  exclusion policy, rendering and truncation) and `references/description-guidelines.md`
  (evidence sources per kind of element, phrasing calibration, and how to state an
  unknown purpose honestly).
- Imported 36 agent-behavior skills, organized in seven categories:
  - **Orchestration** — `raulmoracode-mode` (entry point, task classification, skill
    selection), with a `references/skill-selection.md` routing table.
  - **Understanding and planning** — `understand-before-acting`,
    `plan-before-coding`, `research-first`, `read-the-f-docs`,
    `follow-project-conventions`, `how-was-last-night`, `blast-radius`,
    `project-structure`, `how`, `why`.
  - **Personas** — `software-architect`, `software-engineer`.
  - **Behavior, autonomy and efficiency** — `dont-dance-for-me`, `dont-f-my-tokens`,
    `subagent-task-as-crazy`, `dont-ask-shit`, `show-your-work`, `simplify`.
  - **Development and code quality** — `code`, `minimal-changes`, `debug-properly`,
    `security-first`, `mom-always-say-the-same`, `unslop`.
  - **Testing, verification and review** — `dad-always-say-the-same`,
    `test-before-finishing`, `break-the-edge`, `review-your-work`,
    `no-made-up-results`, `verify-before-claiming`, `clear-final-report`.
  - **Git and repository** — `safe-git`, `git-branch`, `git-pr`, `git-issues`.
- The import shipped 17 `references/` files for lookup material
  (skill-selection, discovery questions, recovery commands, impact surfaces, tree
  format, description guidelines, architecture decision criteria, threat checklist,
  slop catalog, test quality, edge catalog, review passes, severity guide, evidence
  standards, report templates, PR template, issue templates).

- A local skills site service: `Dockerfile` validates and builds the catalog inside
  the image and serves `_site/` with Nginx on port 8080; `docker-compose.yml` runs the
  service locally, with the host port overridable via `SKILLS_SITE_PORT`.

- Four skills joined the catalog: `define-the-outcome` turns an ambiguous request
  into a precise, testable outcome before implementation; `contract-and-migration`
  guides safe evolution of API, CLI, configuration, schema and persisted contracts;
  `ci-cd` designs, reviews and troubleshoots provider-agnostic CI/CD workflows; and
  `skill-evaluation` evaluates catalog routing and composition with representative
  tasks and evidence.

- `git-tree` skill (`1.0.0`) — renders local and remote branches as a tree grouped by
  naming prefixes, distinct from commit ancestry.
- Wiring: `git-branch` (`1.0.2`) now names `git-tree` for the branch landscape, and
  `raulmoracode-mode` gains its routing row.

- `low-level-engineering` skill (`1.0.0`) — investigates execution below application
  code: memory, CPU, GPU, ABI, compilers, loaders and runtimes.
- Wiring: `debug-properly` (`1.0.2`) names it for causes below application code.

- `database-engineering` skill (`1.0.0`) — schema, query, transaction, lock and
  migration analysis against representative data.
- Wiring: `contract-and-migration` (`1.0.1`) and `blast-radius` (`1.0.2`) name it for
  the data-side surface.

- `api-contracts` skill (`1.0.0`) — designs and verifies HTTP, event, schema, CLI and
  service contracts with explicit validation rules.
- Wiring: `contract-and-migration` (`1.0.2`) names it for contract design before
  evolution.

- `backward-compatibility` skill (`1.0.0`) — pins a released baseline and classifies
  every observed behavioral difference.
- Wiring: `contract-and-migration` (`1.0.3`) and `api-contracts` (`1.0.1`) name it
  before evolution and before declaring a design stable.

- `dependency-audit` skill (`1.0.0`) — audits the resolved dependency tree across
  versions, licenses, advisories and provenance.
- Wiring: `security-first` (`1.0.2`) and `research-first` (`1.0.2`) name it for
  dependency risk.

- `observability` skill (`1.0.0`) — question-first diagnostic signals: structured
  events, correlation, alerts and verification.
- Wiring: `debug-properly` (`1.0.3`) names it for production diagnosis.

- `configuration-management` skill (`1.0.0`) — makes sources, key types, precedence,
  defaults and secret references explicit.
- Wiring: `security-first` (`1.0.3`) and `ci-cd` (`1.0.1`) name it for configuration
  handling.

- `release-engineering` skill (`1.0.0`) — release identity, reproducibility, staged
  publication and reconstructable release records.
- Wiring: `ci-cd` (`1.0.2`) names it for the release path.

- `performance-engineering` skill (`1.0.0`) — turns complaints into quantities and
  locates the dominant cost with falsifiable measurements.
- Wiring: `observability` (`1.0.1`) names it for measured bottlenecks.

- `frontend-engineering` skill (`1.0.0`) — application-side UI correctness without
  visual or aesthetic decisions.
- Wiring: `code` (`1.0.2`) names it for the frontend surface.

- `browser-engineering` skill (`1.0.0`) — browser runtime behavior confirmed with
  minimal experiments instead of folklore.
- Wiring: `debug-properly` (`1.0.4`) and `frontend-engineering` (`1.0.1`) name it for
  browser-specific behavior.

- `web-performance` skill (`1.0.0`) — field-data-first vitals work, waterfall reading
  and performance budgets.
- Wiring: `performance-engineering` (`1.0.1`), `frontend-engineering` (`1.0.2`) and
  `browser-engineering` (`1.0.1`) name it for web-specific measurement.

- `accessibility-engineering` skill (`1.0.0`) — accessibility-tree-first implementation
  with automation as a floor, not a verdict.
- Wiring: `frontend-engineering` (`1.0.3`), `dad-always-say-the-same` (`1.0.2`) and
  `test-before-finishing` (`1.0.2`) name it for accessible behavior.

- `low-level-engineer` skill (`1.0.0`) — the systems-level working posture;
  machine-level claims stay provisional until versions and measurements support them.
- Wiring: `low-level-engineering` (`1.0.1`) names it as the posture that applies it.

- `database-engineer` skill (`1.0.0`) — the database working posture: invariants before
  speed, locks and transaction lifetimes first.
- Wiring: `database-engineering` (`1.0.1`) names it as the posture that applies it.

- `performance-engineer` skill (`1.0.0`) — the performance working posture: quantities
  over adjectives, baselines before opinions.
- Wiring: `performance-engineering` (`1.0.2`) names it as the posture that applies it.

- `release-engineer` skill (`1.0.0`) — the release working posture: one owner per
  release and an evidence-based approval gate.
- Wiring: `release-engineering` (`1.0.1`) names it as the posture that applies it.

- `platform-engineer` skill (`1.0.0`) — the platform working posture: the delivery path,
  environments and tooling treated as a product.
- Wiring: `ci-cd` (`1.0.3`) and `configuration-management` (`1.0.1`) name it for
  platform work.

- `project-manager` skill (`1.0.0`) — keeps a workstream legible with a scope ledger,
  dependency register and honest status.
- Wiring: `define-the-outcome` (`1.0.1`) and `plan-before-coding` (`1.0.2`) name it for
  project-level structure; `software-engineer` (`1.0.4`) routes domain concerns to it
  and the domain personas.

- `trace-the-call` skill (`1.0.0`) — follows one execution path from an entry point,
  tagging confirmed links versus inferred ones.
- Wiring: `debug-properly` (`1.0.5`) and `how` (`1.0.3`) name it for concrete call
  paths.

- `check-the-boundary` skill (`1.0.0`) — audits a seam by writing the contract from each
  side and checking failure behavior through the real transport.
- Wiring: `api-contracts` (`1.0.2`), `security-first` (`1.0.4`) and
  `contract-and-migration` (`1.0.4`) name it for boundary failures.

- `inspect-the-artifact` skill (`1.0.0`) — opens the shipped artifact instead of
  trusting the build: digest, contents, metadata, reproducibility.
- Wiring: `release-engineering` (`1.0.2`) and `ci-cd` (`1.0.4`) name it for artifact
  inspection.

- `compare-environments` skill (`1.0.0`) — builds a dimension-by-dimension environment
  diff and reduces it until one variable explains the symptom.
- Wiring: `configuration-management` (`1.0.2`) and `platform-engineer` (`1.0.1`) name it
  for environment comparison.

- `raulmoracode-catalogue` skill (`1.0.0`) — opens the browsable catalogue page in the
  user's browser: every skill with its name, version and description, plus install and
  reload instructions.
  - `catalogue.html` is generated during the site build by `scripts/build-catalogue.mjs`
    (run from `build-site.mjs`) from `index.json` and the frontmatter descriptions, so
    the page cannot drift from the published catalog.
  - Wiring: `raulmoracode-mode` (`1.0.28`) gains the routing row and the inventory entry;
    `catalog-version.json` bumps to `1.0.2` for the inventory and published-layout change.

### Removed

- `frontend-design`, `code-review` and `create-component`. The catalog became a
  single, coherent system of 35 agent-behavior skills instead of a mix of domain
  tutorials and behavioral skills.
  - The `code-review` review passes and severity guide were absorbed into
    `review-your-work`.
  - The `create-component` convention-discovery discipline was absorbed into
    `code` and `follow-project-conventions`.
  - The `frontend-design` visual-direction guidance has no equivalent in the new
    inventory and was **not** carried over. Accessibility, state handling and
    convention rules that were general engineering guidance were folded into `code`.

### Changed

- `README.md`: catalog table and repository structure updated to the 35-skill
  inventory.

## [1.0.0] - 2026-10-15

### Added

- Initial catalog published at
  <https://raulmoracode.github.io/raulmoracode-skills/>.
- `frontend-design` skill (1.0.0) — high-quality frontend interface design and
  implementation guidance, with a per-screen review checklist reference.
- `code-review` skill (1.0.0) — language-agnostic code review focused on
  correctness, security, maintainability and architecture, with a severity
  guide reference.
- `create-component` skill (1.0.0) — convention-first component creation with
  a discovery-questions reference.
- Catalog tooling: `scripts/validate.mjs`, `scripts/build-site.mjs` and
  `scripts/check-version-bump.mjs` (all zero-dependency Node ESM).
- GitHub Actions workflows: Pages deployment on `main` and PR validation with
  a mandatory version-bump guard.

[Unreleased]: https://github.com/raulmoracode/raulmoracode-skills/compare/v2.1.0...HEAD
[2.1.0]: https://github.com/raulmoracode/raulmoracode-skills/releases/tag/v2.1.0
[2.0.0]: https://github.com/raulmoracode/raulmoracode-skills/releases/tag/v2.0.0
[1.0.0]: https://github.com/raulmoracode/raulmoracode-skills/releases/tag/v1.0.0
