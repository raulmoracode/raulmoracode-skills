# CLI commands

Exact command reference for retrieving current web-platform guidance under
`modern-web-guidance`. The wrapper uses a pinned package version (`1.0.4`), disables
telemetry, and runs from the local index bundled in the package after install.

## Requirements

- Node.js 22 or newer for the CLI.
- First run needs network access to install the pinned package (`npx` cache); later
  runs work from the bundled local index.
- If the tool cannot run (no Node 22, no `npx`, network blocked, sandbox restriction),
  report that retrieval was not performed and continue without inventing guide content.

## Search by capability

```sh
npx -y modern-web-guidance@1.0.4 search "light dismiss dialog" --telemetry=false
npx -y modern-web-guidance@1.0.4 search "validate input after interaction" --telemetry=false
```

- Query is 2–5 words describing the user-visible capability, one capability per query.
- Avoid framework/product/file names in the query.
- With pnpm installed, prefer `pnpx modern-web-guidance@1.0.4 <cmd> ...` without `-y`
  where available; on Windows use `npx.cmd`.
- Record the returned guide id/candidates; do not invent an id if no match.

## Retrieve the guide

```sh
npx -y modern-web-guidance@1.0.4 retrieve "<guide-id>" --telemetry=false
```

- Ask for the specific guide returned by search; when a discipline guide applies, fetch
  it the same way.
- Read the fallback section when the feature is not Baseline Widely available; apply it
  unless the project declares a browser support policy that overrides (owned by
  `browser-engineering`).
- Cite the guide id where the change is reviewed; do not copy guide text into the
  repository as a second source that can drift.

## Convenience wrapper (if project defines one)

If the project already wraps the CLI (for example a task script), call the project's
wrapper and check that it keeps the same pinned version and `--telemetry=false`. Do not
switch to `@latest`.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| `npx` not found / Node too old | Report tool unavailable; use existing project patterns and state that guidance was not retrieved |
| Network blocked during install | Report; retry later when network allowed; do not assert guidance from memory |
| Empty search results | Rephrase once with concrete element/API name; treat still-empty as no guidance found, not proof platform lacks a pattern |
| Multiple candidate guides | Retrieve the matching specific guide; if ambiguous, say which was chosen and why |
| Version pin requested to change | Treat as a catalog/skill change requiring version bump and validation |
