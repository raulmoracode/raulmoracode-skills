# Routing examples

Worked routing decisions for ambiguous requests that the compact table in
`raulmoracode-mode` cannot settle alone. Read this when two or more skills look
plausible, when a request mixes an activity with an outcome, or when evaluating whether
a route boundary is clear. Each example names the primary owner, justified supports and
the skills deliberately not loaded.

Remember the composition rules: one primary specialist, zero to two supports only when
a stated risk or verification need justifies them, and no skill loaded merely because
it is related. For a committed change the first row of the routing table always applies
(`git-workflow` wraps the implementation stage).

## Examples

| Request | Primary | Supports (why) | Not loaded (why) |
| --- | --- | --- | --- |
| "Fix the crash when the export path has spaces." | `debug-properly`, with `code` mandatory for the fix | `test-before-finishing` (verification gate) | `git-workflow` (read-only unless the user asks to commit) |
| "Open one PR with the dependency bump and the login fix." | `git-workflow`, splitting it into two focused flows with `code` mandatory for the fix | `git-pr` (each PR stage) | `dependency-audit` unless the bump's safety is in question |
| "Rework the onboarding flow so it feels better." | `define-the-outcome` | `frontend-engineering` only after success criteria exist | `code` (no implementation yet), `frontend-design` does not exist in this catalog |
| "We need the response shape of `/users` changed; clients are in production." | `contract-and-migration` | `api-contracts` (define new shape), `blast-radius` (consumer impact) | `code` until the migration plan exists |
| "CI fails on a missing env var but the command passes locally." | `compare-environments` | `ci-cd` if the pipeline stage itself is wrong | `code` (no code change identified) |
| "What do you think about our current architecture?" | no skill — answer directly | — | `software-architect` (a conversation is not a design review with a requirement), `review-your-work` (no diff) |
| "Is this dependency safe?" | `dependency-audit` | `security-first` if app-side exposure is unclear | `research-first` unless comparing replacement options |
| "Add password reset by email." | `code` (or `git-workflow` if it will be committed) | `security-first` (auth flow), `test-before-finishing` (checks) | `api-contracts` unless a new public contract is being designed |
| "Write an ADR for choosing Postgres over Mongo." | `architecture-decision-records` | `software-architect` if the decision has not actually been evaluated yet | `why` (recording forward, not investigating history) |
| "Why did we choose Postgres? Is there an ADR?" | `why` → check `docs/adr` using `architecture-decision-records` if ADRs exist | `architecture-decision-records` only to read/index records | `research-first` (history question, not external comparison) |
| "Our skill description overlaps another skill; should we merge them?" | `skill-authoring` for the edit | `skill-evaluation` for before/after route evidence | `raulmoracode-mode` (routing the current task is already done) |
| "PyPI says this package has a CVE; is it reachable?" | `dependency-audit` | `security-first` if exploited through app boundary | `debug-properly` (not a runtime defect yet) |
| "The migration works on my empty dev DB; can we ship it?" | `database-engineering` | `blast-radius` (production lock impact) | `contract-and-migration` unless app versions must overlap |
| "Rename a public config flag with a deprecation window." | `contract-and-migration` | `configuration-management` (sources/precedence), `git-workflow` if committed | `code` before the compatibility plan is set |
| "Speed up the checkout page; users report lag." | `performance-engineering` for the measurement; `web-performance` when the browser critical path is the suspect | `browser-engineering` only if the trace indicates platform behavior | `frontend-engineering` before the bottleneck is located |
| "The page loads slowly on mobile." | `web-performance` | `browser-engineering` if rendering/scheduling is the mechanism | `performance-engineering` unless backend or service cost is suspected |
| "Review this PR." | `review-your-work` | `break-the-edge` only if adversarial edge hunting adds value | `git-pr` (no PR action requested) |
| "Is the repository ready for contributors?" | `repo-setup` | — | `mom-always-say-the-same` unless existing docs contradict code |
| "Create an issue for this bug and start a branch." | `git-workflow` (full flow) | `git-issues` / `git-branch` are its stages | invoking `git-issues`/`git-branch` as separate primaries |
| "Merge PR #61 once checks pass." | `git-merge` | — | `git-pr` (PR already exists), `git-workflow` (merge is not part of the flow) |
| "Document how the system works." | `how` | `project-structure` if the map is missing | `mom-always-say-the-same` unless docs already claim something false |
| "Understand this project before we change anything." | `understand-project` | `understand-before-acting`, `project-structure`, `how` as its composition supports | `code` (no change requested), `software-architect` (no design judgment asked) |

## Decision rules distilled

1. **Outcome over activity**: if the request names an activity ("rework", "speed up")
   without a verifiable result, `define-the-outcome` precedes implementation skills.
2. **Read-only question vs change**: questions about mechanism go to `how`/`why`; once a
   change is requested and will be committed, `git-workflow` owns the flow.
3. **Retrospective vs forward-looking**: `why` investigates past rationale; `why` looks
   for ADRs via `architecture-decision-records`; recording a new decision goes to
   `architecture-decision-records` after `software-architect` evaluation.
4. **Risk earns supports, adjacency does not**: add `security-first`, `blast-radius`,
   `test-before-finishing` only for a stated risk or verification need.
5. **Catalog authoring vs evaluation**: changing skill files or wiring is
   `skill-authoring`; measuring routes, cost and compliance is `skill-evaluation`.
6. **Local vs remote Git**: local history safety/recovery is `git-safe`; remote PR merge
   is `git-merge`.
7. **When nothing fits**: say so and do the task directly; a wrong skill is worse than
   no skill.
8. **Code always loads `code`**: every task that writes or modifies code loads `code` and
   meets its Definition of done, whether `code` is the primary owner or the implementation
   handoff inside `git-workflow` or `debug-properly`.
