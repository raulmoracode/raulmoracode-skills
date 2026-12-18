# Delivery path checklist

Checklist for auditing the path from a clean checkout to production under
`platform-engineer`. Read this when onboarding, pipeline, tooling or environment
friction is the task. The test is whether a newcomer on a clean machine reaches the
same verified result as the pipeline without tribal knowledge.

## Prerequisites and bootstrap

- [ ] Supported OS/architecture and required tools listed with versions and how they
      are installed (pinned version manager/tool file or container image).
- [ ] A single documented bootstrap command exists and is idempotent (safe to run twice).
- [ ] No step depends on a global install, personal shell config, pre-existing cache or
      a maintainer's machine state.
- [ ] Environment variables and secrets documented by name (`.env.example`), with
      local defaults; secrets never committed.
- [ ] Database/service dependencies have a local or containerized start path or a
      clearly stated external prerequisite.

## Build, test and run locally

- [ ] Install uses lockfile / pinned resolution; subsequent installs deterministic.
- [ ] One command builds the artifact; build output matches CI toolchain and flags.
- [ ] Fast check command exists and is documented; same commands work in CI.
- [ ] Tests run locally without production/shared resources; test data/fixtures created
      or seeded reproducibly.
- [ ] Ports, migrations, and seed steps are scripted and documented; reset path exists
      and is safe.
- [ ] Common failures have clear error messages and next steps (missing env var names
      the variable, missing tool names the version manager command).

## Pipeline parity

- [ ] CI runs the same commands/versions as the documented local path (or differences
      are explicit and justified).
- [ ] Pipeline permissions, caches and artifacts follow `ci-cd` checklist.
- [ ] Pipeline timeouts and concurrency settings do not leave stuck runs.
- [ ] Required checks reflect real gates; branch protection matches.

## Deploy, promote, rollback

- [ ] Artifact built once and promoted by digest; environment-specific config injected
      at deploy.
- [ ] Deploy path is automated, authorized and idempotent; manual steps are documented
      exceptions with a plan to automate.
- [ ] Rollback to previous artifact/digest is documented and has been exercised.
- [ ] Database migrations deploy in safe order and are not assumed reversible by old
      code.
- [ ] Post-deploy verification checks version/digest deployed and a smoke path.

## Onboarding and operability

- [ ] A clean container/VM run following only the repo docs succeeds; record time to
      first success and every undocumented step discovered.
- [ ] Shared tooling/scripts have `--help` or clear usage and location where developers
      look for tasks.
- [ ] Platform metrics exist: pipeline duration, queue time, failure rate per job,
      cache hit rate, flaky test count (owned with `observability`).
- [ ] Environment differences are comparable (`compare-environments`), and known drift
      is recorded rather than hidden.
- [ ] Shared tool changes ship replacement first, keep old path during migration window,
      announce where users look, and have a fallback.

## Report

List each friction point found, the file/command it affects, whether it was fixed or
handed to `ci-cd`/`configuration-management`/`security-first`, and what remains manual.
Do not invent a platform layer where a simpler script/config change fixes the step.
