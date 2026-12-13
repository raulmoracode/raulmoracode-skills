# File contracts

The content each standard repository file must carry, the inputs it needs, and the check
that proves it. `repo-setup` reads this before writing any file; the entry owns the
process and the boundaries, this file owns the detail.

A contract is a floor. The repository's own conventions override the wording here, and an
existing file is never rewritten to match this page.

## `README.md`

- **Purpose**: the first answer to "what is this and how do I run it".
- **Minimum content**: what the project is in one paragraph, how to install or build it,
  how to run it, how to test it, where the deeper docs live.
- **Required inputs**: project name, purpose, stack, real build/run/test commands.
- **Acceptance check**: a reader who has never seen the repository can run it by following
  the page, and every command in it exists.

## `CONTRIBUTING.md`

- **Purpose**: how a change gets from an idea to a merged pull request.
- **Minimum content**: where to discuss a change, the branch and commit conventions in
  use, how to run the checks before proposing, the review expectation, the label or
  template policy if one exists.
- **Required inputs**: the repository's actual branch policy, check commands, review rule.
- **Acceptance check**: the naming and commands match the repository's own workflow, and
  no rule is invented that CI does not enforce.

## `ARCHITECTURE.md`

- **Purpose**: the boundaries a change must respect and the reasons they exist.
- **Minimum content**: the main components, the direction dependencies run, where state
  lives, the seams that are expensive to move, and the decisions that are not obvious
  from the tree.
- **Required inputs**: the real layout, the real dependency direction, decisions someone
  made deliberately.
- **Acceptance check**: every boundary named exists in the code, and no component appears
  that the repository does not have.

## `CODE_OF_CONDUCT.md`

- **Purpose**: the behavior expected in the project's spaces and how a problem is raised.
- **Minimum content**: the adopted standard by name and version, the scope, the reporting
  route, the enforcement expectation.
- **Required inputs**: the reporting contact and who handles reports.
- **Acceptance check**: the contact is real and reachable, and the adopted standard is
  named with its version.

## `SECURITY.md`

- **Purpose**: how to report a vulnerability privately, and what is supported.
- **Minimum content**: the private reporting route, what to include, the supported
  versions or branches, the expected response, a request not to open a public issue.
- **Required inputs**: the disclosure route, the support window.
- **Acceptance check**: the route exists and is private; no public-issue path is offered
  for a vulnerability.

## `CHANGELOG.md`

- **Purpose**: what changed between versions, in a form a consumer can read.
- **Minimum content**: the Keep a Changelog skeleton with an `Unreleased` section and the
  categories the project uses; released sections only for versions that shipped.
- **Required inputs**: the format the project follows; the current version if one exists.
- **Acceptance check**: no version, date or entry is present that did not actually ship;
  new entries are added by `release-engineering`, not by this skill.

## `LICENSE`

- **Purpose**: the terms under which the code may be used.
- **Minimum content**: the canonical text of the chosen license, with the copyright line
  the owner supplied.
- **Required inputs**: the license choice and the copyright holder, both confirmed by the
  owner; the year from the repository's first commit when the holder confirms it.
- **Acceptance check**: the text is the canonical text of the named license, unmodified,
  and the holder matches what the owner confirmed.

## `.editorconfig`

- **Purpose**: the whitespace and encoding conventions the existing code already follows.
- **Minimum content**: charset, end-of-line, final newline, indent style and size, and
  per-file-type overrides only where the repository already differs.
- **Required inputs**: a sample of existing files, or an existing formatter configuration.
- **Acceptance check**: applying the file to the current tree produces no reformatting.

## `CODEOWNERS`

- **Purpose**: who reviews what.
- **Minimum content**: the ownership rule per path, ordered from specific to general, with
  the handles the owner confirmed.
- **Required inputs**: confirmed handles, and the paths that need separate owners.
- **Acceptance check**: the file is in a location GitHub reads (`.github/`, root or
  `docs/`), every handle exists, and no path is owned by a placeholder left unmarked.

## `AGENTS.md`

- **Purpose**: what an agent must know before changing the repository.
- **Minimum content**: what the repository is, the build and test commands, the constraints
  that are easy to violate, and where the rules live — pointing at the files above and at
  the owning documentation instead of copying it.
- **Required inputs**: verified commands, the real constraints, the paths that matter.
- **Acceptance check**: every command runs, no rule is restated from another owner, and
  the file stays short enough to read in one pass.

## When an input is missing

Leave the value marked `TODO(owner)` with the reason, keep the rest of the file, and list
the marker in the report. A file with one explicit gap is usable; a file with an invented
contact, license or command is a trap that reads as settled.
