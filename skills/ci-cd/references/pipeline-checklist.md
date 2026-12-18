# Pipeline checklist

Review checklist for a CI/CD pipeline change. Read this when adding or modifying a
workflow, when a pipeline is slow or flaky, or before relying on a green check as
proof. Adapt to the repository's provider; provider-specific names are in
`references/provider-mapping.md`.

## Triggers and scope

- [ ] Pipeline triggers on the branches/events that actually need gating (PRs to
      default branch, pushes to protected branches, tags/releases if applicable).
- [ ] Path filters or affected-project detection are correct; docs-only changes do not
      run the full expensive suite unless policy requires it, and runtime code paths are
      not accidentally excluded.
- [ ] Required checks are the real test/build jobs, not an empty aggregate or a job
      that can pass without running them.
- [ ] Scheduled jobs do not overlap or duplicate PR gating unintentionally.

## Jobs and dependency graph

- [ ] Jobs are grouped by responsibility: fast static checks (lint/type) → build → test
      → integration/e2e → security scan → deploy; slow/expensive work runs after cheap
      gates or in parallel where independent.
- [ ] Job dependencies express real needs; no job depends on an entire workflow when a
      single artifact/job is enough.
- [ ] Matrices are bounded (no accidental huge Cartesian product); failures in one
      matrix cell are visible and do not silently skip others.
- [ ] Timeouts exist on every job/step; long jobs cannot hang runners indefinitely.
- [ ] Concurrency group cancels superseded PR runs; deploys are serialized per
      environment.
- [ ] Reusable workflows/templates are pinned to a ref/version and not silently
      fetch-moving `@main` unless that is an explicit trust path.

## Permissions, secrets and supply chain

- [ ] Workflow/runner permissions are least privilege (read-only token by default;
      only jobs that need write or id-token get it).
- [ ] Secrets come from the secret store or OIDC federation; never echoed, printed in
      logs, or passed to pull_request from forks.
- [ ] Third-party actions/tools/images are pinned (commit SHA or digest / exact
      version) and reviewed; untrusted PRs cannot exfiltrate repository secrets.
- [ ] Dependency installs use lockfiles (`npm ci`, frozen lockfiles) and caches are
      keyed on lockfile hash with safe restore ordering.
- [ ] Build outputs/artifacts are uploaded with retention policy and not secrets.

## Tests and checks

- [ ] Unit/static checks are scoped to affected packages where supported and still
      cover shared libraries/consumers.
- [ ] Integration/e2e tests use isolated or dedicated fixtures, never production or
      shared staging data.
- [ ] Required checks report pass/fail/skipped accurately; skipped required tests fail
      the gate rather than silently pass.
- [ ] Flaky tests are quarantined with an owner/issue; retries do not mask persistent
      failures.
- [ ] Logs/diagnostics on failure include command, failing test names and useful
      context without secrets; artifacts (reports/screenshots) uploaded on failure.

## Environments, promotion and rollback

- [ ] Build once, promote the same artifact/digest across environments; do not rebuild
      differently per environment unless policy explicitly does.
- [ ] Environment protection/approval gates exist where required; promotion to
      production has explicit authorization.
- [ ] Configuration and secrets are injected per environment; no prod secrets in PR
      jobs.
- [ ] Rollback/redeploy path is documented and tested (previous artifact reachable).
- [ ] Database migrations run with a safe order (expand before contract) and are not
      rolled back by restoring an old app over new schema blindly.

## Post-deploy and debugging

- [ ] Post-deploy verification checks health, version/digest actually deployed, and key
      smoke path.
- [ ] Pipeline status/notifications go to a channel an operator reads; failing deploys
      alert.
- [ ] Pipeline run failure can be diagnosed from logs; steps echo the exact command
      and environment (redacted) needed to reproduce locally.

## Common failure modes

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Pipeline green but code broken | Required checks are weak or skipped; path filters exclude files | Require real jobs; check filters and skip behavior |
| Works locally, fails CI | Tool/runtime version drift, missing env var, case-sensitive paths | Pin toolchain, compare environments, fail fast on missing config |
| Flaky required check | Shared DB/network dependency, retry masking, timing | Isolate fixtures, fix race, proper timeout |
| Slow PR feedback | Full matrix on every change, no caching, sequential independent jobs | Narrow checks, cache lockfile, parallelize independent jobs |
| Secret leak risk | `pull_request_target` with secrets, over-broad tokens, unpinned actions | Restrict triggers/permissions, use OIDC, pin actions |
