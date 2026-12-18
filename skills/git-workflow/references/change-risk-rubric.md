# Change risk rubric

Reference rubric for classifying a committed change's risk level when using
`git-workflow`. Read this when deciding which `risk:` label applies to a pull request,
which verification steps are required, and whether the change needs explicit
authorization or a migration plan.

## Levels

| Level | Name | Typical surfaces | Required process by git-workflow | PR label |
| --- | --- | --- | --- | --- |
| 0 | Cosmetic | Typo, formatting, comment-only, docs with no behavior claim | Read file, confirm rendering/consistency | none |
| 1 | Contained | Bug fix or feature inside one module; no public API, schema, config default or dependency change | Understand neighborhood, implement, run relevant checks | none |
| 2 | Consequential | Public API or schema change, migration, concurrency, performance-sensitive path, third-party integration, config default, anything a consumer depends on | Tier 1 plus `blast-radius` before and `review-your-work` after; version bump; migration considerations | `risk:consequential` |
| 3 | Sensitive | Authentication, authorization, payments, personal/regulated data, deletion, irreversible operations, secrets | Tier 2 plus `security-first`, explicit authorization before external action, verification that catches silent failure | `risk:sensitive` (not both risk labels) |

When uncertain between two levels, choose the higher one and state why in the report.

## Classifying quickly

Ask in order; the highest yes decides the level:

1. **Irreversible or regulated?** Auth bypass, payment movement, data deletion,
   personal-health/financial data, exposed credentials → level 3.
2. **Can an existing consumer break or silently change behavior?** Public contract,
   persisted schema, config default, event payload, shared library, dependency major
   upgrade → at least level 2.
3. **Can the change fail silently at scale?** Concurrency, retries, queues, caches,
   performance-critical paths, data migrations → at least level 2.
4. **Does it only affect code behind one internal boundary?** → level 1.
5. **Does it change no behavior at all?** → level 0.

## Signals to upgrade

- Touches auth/permission checks, session/token handling, crypto, uploads, payout or
  pricing code → 3.
- Adds or alters database migrations, backfills, indexes on large tables, destructive
  cleanup → 2 (3 if personal data deletion or irreversible mass update).
- Changes a public API field, CLI flag, error code, config key/default, event payload
  or file format → 2.
- Adds or upgrades a dependency with runtime exposure → 2 (check provenance/license).
- Changes shared infrastructure, CI/CD deploy path, branch protection or release
  tooling → 2.
- Fixes a bug in released behavior → usually 1; if the fix changes documented contract
  or data → upgrade to 2.

## Parts of a change at different levels

One PR takes the highest level present in its diff. If a level-3 concern is bundled with
level-1 cleanup, split the diff rather than labelling the whole PR low. When the repo
uses the catalog label policy, apply only one risk label and only at levels 2/3.

## Evidence expected per level

- **Level 0:** file read; diff checked for unrelated edits.
- **Level 1:** relevant tests or build/lint results; changed behavior covered by test
  when practical.
- **Level 2:** baseline and impact summary from `blast-radius`; diff review from
  `review-your-work`; evidence for compatibility/migration; same-workload before/after
  when performance is the claim.
- **Level 3:** threat-model notes and checklist from `security-first`; explicit
  authorization record for external writes; tests covering failure/abuse paths and
  silent failure checks.

## Versioning impact

For catalog-maintained skills and packages: content/reference changes use patch, guide
or routing changes minor, breaking identity/API changes major. For repositories, follow
their documented SemVer policy; a breaking change to consumers usually warrants a major
version or a staged migration (`contract-and-migration`).
