# Release checklist

Operational checklist before, during and after a release. Read this under
`release-engineering` when cutting or verifying a version. Delete items only when the
project genuinely has no such surface; record skipped checks and why.

## Before building

- [ ] Release identity fixed: version number, target revision/tag, package/image names.
- [ ] Version derived from the diff/libre change surface (`references/semver-decisions.md`);
      breaking changes documented.
- [ ] Working tree is clean; building from the tagged revision, not a dirty checkout.
- [ ] Toolchain versions, dependency lockfile and build flags pinned and recorded.
- [ ] Changelog/release notes drafted in user-visible language, breaking changes with
      migration notes, known limitations listed.
- [ ] Required approvals/checks for the release revision exist.

## Build and inspect artifact

- [ ] Artifact built once from the recorded revision; checksums/digests recorded.
- [ ] Rebuild from the same inputs reproduces content (or level of reproducibility
      honestly stated).
- [ ] Artifact contents inspected: expected entry points, binaries, license/notice
      files, no test/dev fixtures, secrets, source maps or unwanted caches.
- [ ] Package metadata (version, description, repository, license) matches the release
      identity and the repository.
- [ ] Install/execute smoke test in a clean environment from the artifact (not source
      tree).

## Stage and verify candidate

- [ ] Candidate/pre-release channel (if used) gets the same bytes; install/smoke check
      runs against candidate before stable promotion.
- [ ] No rebuild during promotion; artifact digest identical candidate → stable.
- [ ] Migration/rollout plan: order relative to code deploy, compatible schema changes,
      backfill timing (`contract-and-migration`/`database-engineering` as needed).
- [ ] Rollback path named: target version, where its artifact remains available, who
      executes, how success is verified; exercised where cheap.
- [ ] Rollout gates and monitoring window defined (what evidence widens/stops deploy).

## Publish and promote

- [ ] Publish/tag/promote actions authorized and recorded.
- [ ] Published versions are immutable; if wrong, ship new version rather than
      overwrite/move tag; if withdrawn, leave a notice consumers can find.
- [ ] Tags/releases point at the exact shipped revision and match package metadata.
- [ ] Announcement/release notes point at the actual published version.

## After release

- [ ] Install from published source (public registry/URL) in a clean environment;
      confirm reported version.
- [ ] Confirm previous version remains installable for rollback window.
- [ ] Check package metadata/docs/install instructions reference the new version.
- [ ] Watch rollout health/error metrics and rollback trigger during window.
- [ ] Record release: version, revision, digests, changelog, approvals, rollout status,
      verification results, known issues. Ensure a stranger can reconstruct it.

## Failure handling

- [ ] If publish/promote fails or is ambiguous, re-read registry/status before retrying
      or rebuilding; do not overwrite published bytes.
- [ ] If a bad version ships, state impact, stop rollout, execute rollback/forward-fix,
      publish corrected version and update notes.
