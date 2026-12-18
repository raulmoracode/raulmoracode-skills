---
name: skill-authoring
description: "Creates, edits, renames and retires skills in the raulmoracode-skills catalog for OpenCode v2. Use when adding a new skill, changing a skill body or reference, deciding whether guidance belongs in a new skill, an existing skill or a references/ file, or wiring index.json, README.md, routing and CHANGELOG.md for a catalog change. Enforces the catalog's exact frontmatter, Composition metadata, canonical sections, relative reference paths, version bumps and validation commands so the published catalog stays consistent for every consumer."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0-1
max-depth: 1
supports: [`understand-before-acting`]
```

Operational metadata only; related skills are conceptual unless listed here.

# Skill authoring

A skill in this catalog is a small product with one owner, one responsibility and a
contract a static cache understands. Adding one is not writing a long prompt: it is
choosing an owner, writing an activation surface, listing the files a consumer will
download and updating every place that records the inventory.

**Core rule:** one skill owns one responsibility; every changed file is listed in
`index.json`, named in the entry body and covered by a version bump.

## When to use

Use when:

- Adding a new skill, or a `references/` lookup file, to this catalog.
- Editing a skill's description, body, composition metadata or references.
- Deciding whether a piece of guidance is a new skill, an extension of an existing
  skill, or a reference file.
- Renaming or retiring a skill and updating all the places that mention it.
- Wiring `index.json`, `README.md`, routing and `CHANGELOG.md` for a catalog change.

Do not use to:

- Evaluate whether a route, description or neighbor boundary works → `skill-evaluation`.
- Edit application code outside the catalog → `code`.
- Scaffold repository-standard files → `repo-setup`.
- Explain where catalog files live to a newcomer → `project-structure`.

## Process

### 1. Read the catalog the way a consumer does

- `index.json` is the whole external contract: `{"skills":[{"name","version","files"}]}`
  and no other keys. OpenCode fetches it, then every file listed for a skill.
- The skill ID derives from `skills/<name>/<name>.md`. Frontmatter `name` must equal the
  catalog name, and the skill is cached by `version`; a content change without a version
  bump never reaches consumers.
- At each model step the model sees only the ID, name and description before loading the
  body. The description is the activation surface: state what the skill does, when to use
  it and the words a user would type.
- Support files are downloaded but never auto-loaded. The entry body must name each one
  by its exact relative path, for example `references/skill-template.md`.

### 2. Choose the smallest owner that fits

Search the catalog before writing anything (`rg` over `skills/` and `README.md`). Compare
the request with the closest neighbor's responsibility and description:

- **New skill** when the work is a distinct outcome no existing skill owns, the
  description would clearly select it, and its neighbors stay distinguishable.
- **Extend an existing skill** when the same owner already covers the outcome; add the
  rule, section or step there instead of a near-duplicate skill.
- **Add a reference** when the detail is a table, command list, template, rubric or
  worked example that would bloat the entry body.

When a new skill wins, copy the shape of the nearest sibling rather than inventing a
format. A single-file skill is a finished skill; create `references/` only for lookup
material.

### 3. Write the entry markdown

Frontmatter contains only `name` and `description` (≤1024 characters, third person,
English). Do not import metadata, tools, license fields or host-specific directives from
other skill ecosystems.

Every entry keeps the catalog's structure:

- `## Composition` with one fenced ```yaml block containing exactly `role`,
  `direct-invocation`, `support-limit`, `max-depth` and `supports`.
- The role is `orchestrator`, `specialist`, `support` or `policy`; `support-limit` stays
  within 0-3; `max-depth` is 0 or 1; support skills cannot compose further skills and an
  orchestrator cannot be a support target.
- A core rule, `## When to use` with an explicit "Do not use to" list, `## Process`,
  `## Interaction with other skills`, `## Anti-patterns` and `## Definition of done`.
- Interaction entries name only real catalog skills and say who owns what this skill does
  not. Avoid backticked non-skill tokens in that section.
- One owner per rule. Point at the sibling that owns a shared rule instead of copying it;
  no prose line of 80 characters or more may repeat across entries.

Name the skill's boundaries plainly. Do not claim platform lifecycle hooks, slash
commands, automatic execution or script integration: OpenCode exposes no lifecycle hooks
to skills. External CLIs are conditional suggestions ("if available"), never required
steps.

### 4. Put lookup material in references

Create `skills/<name>/references/<topic>.md` for dense tables, command recipes,
templates, checklists or worked examples. Keep the decision rules in the entry and refer
to the file at the point where it is needed by its relative path, such as
`references/<topic>.md`. A reference the body never names is dead weight the agent will
not read, and validation fails on it.

### 5. Wire the catalog

- `index.json`: add or update `name`, `version` and the complete `files` array. `files`
  includes `<name>.md` and every reference, using safe relative paths with no `..`, `\`,
  `?` or `#`. Every file under `skills/<name>/` must be listed; validation rejects
  unlisted orphan files.
- Versions: a new skill starts at `1.0.0`; a content or reference change bumps the patch
  version; a change to routing or guidance bumps the minor. Renaming a skill creates the
  new name and version and updates every reference to the old one.
- `catalog-version.json`: bump when the inventory, catalog contract or published layout
  changes (new, removed or renamed skill), not for content-only updates.
- `README.md`: add or remove the table row with the same version, update the skill count,
  and keep `+N ref` markers equal to the number of listed support files. Validation
  rejects README drift.
- Routing: add the request shape to `raulmoracode-mode.md` and the full inventory and
  confusable pair to `skills/raulmoracode-mode/references/skill-selection.md`. Update
  the interaction sections of the siblings that must point at the new owner.
- `CHANGELOG.md`: record the skill, its version and the wiring under `[Unreleased]`; a
  catalog release adds a section for the current catalog version.
- Release tag: inventory or catalog-version changes require the `v<catalog-version>` tag
  to exist, match `catalog-version.json` and be an ancestor of `HEAD`; validation
  requires the CHANGELOG section for the current catalog version.
- Renames and retirements: search with `rg -w <old-name>` and replace every mention in
  `skills/`, `README.md` and scripts before deleting the old directory and index entry.
  Historical `CHANGELOG.md` entries stay as history.

### 6. Verify and report

Read `references/skill-template.md` when writing a new entry or reference. Run the
catalog's checks and keep their real output for the report:

- `node scripts/validate.mjs` — structure, frontmatter, composition, references, real
  sibling names, duplicated prose, orphan files, README sync and CHANGELOG version
  section; fix every failure.
- `node scripts/check-version-bump.mjs` — confirms every changed skill was bumped and
  that inventory changes bump `catalog-version.json` against the comparison base
  (`BASE_REF` or `BASE_SHA`).
- `node scripts/check-release-tag.mjs` — confirms the `v<catalog-version>` tag exists,
  matches `catalog-version.json` and is an ancestor of `HEAD`.
- `node --test tests/*.test.mjs` — runs the catalog script test suite.
- `node scripts/build-site.mjs` — rebuilds `_site/` and `catalogue.html`; confirm the
  listed skill count and names match `index.json` and the README.

Read the real diff before opening a pull request. For a new route or a changed
description, `skill-evaluation` can supply before-and-after evidence; it is optional and
never replaces the required checks.

## Interaction with other skills

- `skill-evaluation` — evaluates routing, description clarity and token cost with
  representative tasks once the authoring change has a concrete boundary to test.
- `understand-before-acting` — inspects the catalog, index and neighbor skills before
  any file is written; this skill assumes that context is established.
- `git-workflow` — owns the committed-change flow, labels and pull request that carry a
  catalog edit; this skill owns only the catalog's content rules and wiring.
- `mom-always-say-the-same` — keeps README, CHANGELOG, index and published site telling
  the same story; this skill applies that discipline to skill files.
- `raulmoracode-mode` — routes requests about authoring or changing catalog skills here.

## Anti-patterns

- Adding a second skill that owns a responsibility an existing skill already owns.
- Writing a long reference as an entry body, or a long entry as a reference.
- Listing a support file in `index.json` without naming its path in the entry body.
- Omitting a reference from `index.json` so consumers never download it.
- Changing skill content without bumping its `version`.
- Bumping `catalog-version.json` for a content-only change, or forgetting it for a new,
  removed or renamed skill.
- Copying another ecosystem's frontmatter fields, hooks, slash commands or scripts.
- Leaving README, routing tables, `skill-selection.md` or CHANGELOG describing the old
  inventory.
- Promising automatic skill execution or lifecycle behavior the platform does not have.
- Reporting validation as passed without running it, or skipping the site build.

## Definition of done

The skill has one clear owner and a description that selects it over its neighbors; the
entry and any reference follow the catalog shape; every referenced path is listed in
`index.json` and named in the body; every changed skill has a bumped version and
`catalog-version.json` matches the inventory rule; README, routing, `skill-selection.md`
and CHANGELOG are updated or deliberately untouched; `validate.mjs`,
`check-version-bump.mjs` and `build-site.mjs` ran with their real results reported; and
renamed or retired names remain only in historical changelog entries.
