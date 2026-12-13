# Detection

How `repo-setup` learns what the repository already is, so that every generated value is
sourced rather than assumed. Read it before composing any file; the command each value
needs is listed with the value.

Detection is read-only. Nothing here writes, installs or reformats.

## The audit: three states per file

| State | Meaning | What happens |
| --- | --- | --- |
| Present and current | The file exists and agrees with the repository | Leave it, report it |
| Present and stale | The file exists but a command, path, version or contact no longer resolves | Report the drift, do not rewrite it |
| Absent | The file does not exist | Create it after the inputs are sourced |

An audit that finds drift is a result, not a failure. The owner decides whether to update;
rewriting a deliberate policy is outside this skill.

## Stack and commands

Read the manifests before describing how the project is built:

- `package.json` → `scripts` for build, test, lint, format; `engines`; the package manager
  from `packageManager` or the lockfile in the root.
- `pyproject.toml`, `requirements.txt`, `setup.cfg` → the test runner, the formatter and
  the linter the project actually configures.
- `go.mod`, `Cargo.toml`, `pom.xml`, `build.gradle`, `Gemfile`, `composer.json` → the
  build command and the test command of that ecosystem.
- `Makefile` or `justfile` → the targets a contributor is expected to run.
- `.github/workflows/*.yml` → the commands CI runs. This is the strongest evidence of
  what "the checks" means, because a failing command here blocks a merge.
- `Dockerfile`, `docker-compose.yml` → how the project is built and run in a container.

Prefer the command CI already runs over a command the ecosystem usually has. When a
manifest declares a script and CI runs a different one, report the disagreement instead of
choosing.

## Owner, year and copyright

- `git remote -v` → the hosting organization, which is a hint, not proof of ownership.
- `git config user.name`, `user.email`, `user.signingkey` → the local identity. It is
  evidence of who is working, not of who holds the copyright.
- `git log --reverse --format=%ad --date=short | head -1` → the first commit date, used for
  a copyright year only after the holder confirms it.
- An existing `LICENSE`, `pyproject.toml` authors field, `package.json` `author` or
  `Cargo.toml` `authors` → the declared holder, when one is present.

A license is a decision and a holder is a fact about a person or entity: neither is
inferred. Ask once, with the detected candidates offered as options.

## Documentation language and voice

Read the existing `README.md`, `CONTRIBUTING.md` and code comments to decide the language
and the register. Match them. A repository documented in Spanish gets Spanish files; a
repository with no documentation gets the language of its commit messages, and the report
states which one was chosen.

## Indentation and formatting

- An existing `.editorconfig`, `.prettierrc`, `ruff.toml`, `.clang-format` or `gofmt`
  setting → copy its values.
- Otherwise read two or three representative source files and record what they actually
  use: tabs or spaces, width, quote style, trailing newline.
- When the sample disagrees with itself, report the split and create nothing; a mixed
  style is a decision the owner has to make.

## Ownership handles

`CODEOWNERS` needs GitHub handles or teams that exist. Detect candidates from the remote
owner and from `git log --format=%ae` for the addresses that recur, then confirm them.

A handle is never derived from a display name or an email local part: `ana.garcia` is not
`@anagarcia`. Until confirmed, the entry is `TODO(owner)` and the report names it.

## Commands referenced in `AGENTS.md`

Each command must resolve before it is written:

- A manifest script runs as the package manager's script target.
- A Make target exists in the `Makefile` or `justfile`.
- A binary is declared in the manifest, the container image or the devcontainer.
- A CI step names a command that the repository can run locally, or the file says it runs
  in CI only.

A command that cannot be traced to one of those sources is omitted and listed as pending.

## When detection finds nothing

Say what is missing and create only the files whose inputs were sourced. An empty
repository with no manifest, no remote and no history can still receive a `README.md`
skeleton, a `LICENSE` the owner chooses and a `CODE_OF_CONDUCT.md` with a confirmed
contact; it cannot receive commands, paths or handles that do not exist yet.

Record the gaps in the report rather than filling them with plausible defaults.
