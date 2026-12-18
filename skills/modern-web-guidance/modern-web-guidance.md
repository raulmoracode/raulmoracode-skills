---
name: modern-web-guidance
description: "Retrieves current platform guidance before a web pattern is written from memory: dialogs and popovers, tables, dark mode, container queries, view transitions, scroll-driven animation, forms, validation, autofill, custom selects, Core Web Vitals (LCP, INP, CLS), image and script priority, passkeys, HTML sanitization, web components, dates and time zones, built-in AI and WebAssembly. Use when implementing or reviewing a web-platform pattern and the current recommended approach decides the markup or API, when a native element or API may replace a dependency, or when browser support decides whether a fallback is required."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0-0
max-depth: 1
supports: []
```

Operational metadata only; related skills are conceptual unless listed here.

# Modern Web Guidance

The web platform ships new capabilities faster than any model's training data and faster
than any catalog can copy them. A pattern written from memory is therefore a pattern
written against an unknown year: the native element that replaced the dependency, the
attribute that removed the wrapper, the API that is Baseline now and was experimental
when the memory was formed.

This skill retrieves the current guidance at the point of use. It owns the retrieval and
nothing else: the discipline that judges the result belongs to the skills named below.

**Core rule:** search the current guidance before writing a platform pattern from memory,
retrieve the guide that matches, and name the guide that shaped the change.

## When to use

Use when:

- A pattern is about to be written from memory: dialogs, popovers, tables, menus, custom
  selects, scroll effects, dark mode, container queries, view transitions.
- Forms need validation timing, autofill annotations, error announcement or a native
  control in place of a rebuilt one.
- A feature's browser support decides whether a fallback is mandatory.
- A native element or platform API may replace a dependency, a polyfill or a wrapper.
- Dates, time zones, text direction, sanitization or generated content need the current
  platform answer rather than a library chosen by habit.

Do not use to:

- Explain why the runtime behaved as observed → `browser-engineering`.
- Decide application state, events or form logic → `frontend-engineering`.
- Measure a page, set a budget or read field data → `web-performance`.
- Verify keyboard, focus or screen-reader behavior → `accessibility-engineering`.
- Judge a threat, a trust boundary or a secret → `security-first`.
- Look up an exact API signature, default or version for one tool → `read-the-f-docs`.

## Process

### 1. Search by capability, not by product

Describe the user-visible capability in two to five words and one capability per query:
`light dismiss dialog`, `responsive data table`, `validate input after interaction`.
Translate intent into the primitive when it is implied — "confirm before deleting" is a
`confirmation dialog` search — and keep framework names, product names and file names out
of the query.

### 2. Retrieve the matching guide

Retrieval returns a guide by id. Ask for the specific guide and, when it applies, the
broader discipline guide the same way — the discipline guide carries the rules that hold
across every pattern in its area.

An empty result or a set of unrelated descriptions means the query is wrong, not that the
platform has nothing to say: rephrase once with the concrete element name, then continue
without retrieving unrelated material.

### 3. Apply it without dropping the fallback

Guidance assumes Baseline Widely available behavior is safe. When the pattern is not
Baseline widely available, the guide's fallback is part of the change, not an optional
extra. A project that declares its own browser support policy overrides that default;
`browser-engineering` owns the policy, this skill supplies what the guide says about it.

### 4. Verify against the guide before concluding

Re-read the retrieved guide against the implementation: the element, the attributes, the
event, the focus behavior, the fallback. A pattern half-applied is worse than the old one,
because it looks modern and behaves neither way. State which guide was used, so a reviewer
can check the claim.

### 5. Cite, do not copy

Name the guide by id and let the reader retrieve it. Copying guide text into the
repository, a comment or another skill produces a second source that drifts the first time
the guidance changes.

## The tool and its limits

```sh
npx -y modern-web-guidance@1.0.4 search "<2-5 word capability>" --telemetry=false
npx -y modern-web-guidance@1.0.4 retrieve "<guide-id>" --telemetry=false
```

- **The version is pinned deliberately.** `@latest` turns a reproducible review into a
  moving target; raising the pin is a change to this skill, with its version bump.
- **Content version** of this pin: `2026_12_03-43a3eefc`. The command runs a local index
  bundled in the package, so retrieval needs no network after the first install.
- **Telemetry is off.** The tool reports anonymous usage to Google unless
  `--telemetry=false` is passed; this catalog does not opt in on the user's behalf.
- **Prefer `pnpx` without `-y` when pnpm is present; use `npx.cmd` on Windows.**
- **When the tool cannot run** — Node below 22, no `npx`, no network for the first
  install, a sandbox that blocks it — say so plainly and continue with the project's
  existing patterns and the reader's own knowledge. Never invent a guide id, never cite a
  guide that was not retrieved, and never present retrieved text as if it had been
  applied.

Exact pinned CLI commands, requirements and troubleshooting are in `references/cli-commands.md`.

## Interaction with other skills

- `frontend-engineering` — owns state, rendering, events and forms; this skill supplies
  the current platform pattern those behaviors are built with.
- `browser-engineering` — explains runtime mechanics and owns the project's browser
  support policy; this skill supplies the guide that says which fallback it implies.
- `web-performance` — measures Core Web Vitals and owns the budget; this skill supplies
  the implementation patterns for priority, loading and rendering work.
- `accessibility-engineering` — owns semantic verification, keyboard operation and
  recorded checks; this skill supplies the platform pattern, not the verdict.
- `security-first` — owns the threat model; this skill supplies current guidance on
  sanitization, Trusted Types and passkeys.
- `research-first` — weighs competing sources and decides; this skill is the authoritative
  source for current web-platform guidance when the question is what the platform
  recommends.
- `read-the-f-docs` — returns one exact signature, default or version; this skill returns
  the pattern that uses them.

## Anti-patterns

- Writing the pattern first and searching only to justify it afterwards.
- Inventing a guide id, or citing one that retrieval never returned.
- Presenting remembered guidance as current because the topic feels familiar.
- Copying a guide into the repository or another skill, creating a second source.
- Running `@latest`, or leaving telemetry enabled because the flag is inconvenient.
- Treating an empty search as proof that no guidance exists.
- Adopting a non-Baseline feature without its fallback and without a declared policy.
- Reporting guidance as applied when only the search ran.

## Definition of done

The capability was searched by what the user sees, the matching guide was retrieved, its
fallback was applied or the project's declared policy was named, the implementation was
re-read against the guide, the guide id is recorded wherever the change is reviewed, and
anything the tool could not supply is stated as such instead of filled in from memory.
