# Skill template

Fill-in shapes for adding a skill or a reference to the catalog. Read this when
authoring a new entry, a new reference file, or the wiring a change needs. Copy the
closest neighbor for tone; use these blocks for structure and checklists.

## Entry skeleton

```markdown
---
name: <kebab-case-name>
description: "<Third-person sentence: what it does, when to use it, and the words a user would type. ≤1024 chars. Distinguishable from neighboring skills.>"
---
## Composition

    ```yaml
    role: specialist
    direct-invocation: yes
    support-limit: 0-1
    max-depth: 1
    supports: [`<real-skill>`]
    ```

Operational metadata only; related skills are conceptual unless listed here.

# <Title>

<One or two paragraphs naming the problem this skill owns.>

**Core rule:** <The single rule that decides disputes.>

## When to use

Use when:

- <trigger>
- <trigger>

Do not use to:

- <neighbor concern> → `<owner-skill>`
- <another concern> → `<owner-skill>`

## Process

### 1. <First decision or action>

<Steps grounded in evidence; name files, commands or criteria only when stable.>

### 2. <Next stage>

<Keep the decision rules here.>

## Interaction with other skills

- `<owner-skill>` — <what it owns; what this skill owns instead>.
- `<neighbor-skill>` — <boundary>.

## Anti-patterns

- <failure mode>
- <failure mode>

## Definition of done

<Observable conditions that prove the skill's work is finished.>
```

The `Composition` block in the real entry is a normal fenced ```yaml block at column
zero; it is indented above only so the outer example fence stays intact.

## Composition choices

| Field | Allowed values | Notes |
| --- | --- | --- |
| `role` | `orchestrator`, `specialist`, `support`, `policy` | One per skill. |
| `direct-invocation` | `yes`, `no` | Whether a user request can invoke it directly. |
| `support-limit` | `0`, `0-1`, `0-2`, `0-3` or a single digit | Maximum supports a specialist may load. |
| `max-depth` | `0` or `1` | `1` when `supports` is non-empty. |
| `supports` | ``[`name`, `name`]`` or `[]` | Real catalog skills; support roles cannot compose; orchestrators are not support targets. |

Pick the shape of the nearest neighbor rather than maximizing budgets. A single-purpose
specialist usually declares `support-limit: 0` or `0-1`.

## Reference skeleton

```markdown
# <Reference topic>

<One sentence saying when the entry points a reader here.>

## <Table, command set, template or worked example>

<Dense lookup material; keep decision rules in the entry and link the owning skill
for shared rules.>
```

Reference rules:

- File lives at `skills/<name>/references/<topic>.md`.
- Listed in `index.json` under the skill's `files` array.
- Named by its exact relative path (`references/<topic>.md`) in the entry body where a
  reader needs it.
- Markdown only. No executable scripts, no host-specific lifecycle hooks.
- No long prose duplicated from another skill entry; a reference can point at the owner
  instead of restating a rule.

## Description checklist

- [ ] Third person, English, 1024 characters or fewer.
- [ ] Says what the skill does, when to use it and concrete trigger words.
- [ ] Does not use first person or "I will".
- [ ] Distinguishable from the closest sibling; names the boundary if confusion is likely.
- [ ] No claims of hooks, automatic execution or required external tools.

## Wiring checklist

- [ ] `index.json`: `{ "name": "<name>", "version": "<semver>", "files": ["<name>.md", ...] }`
- [ ] Every support file listed in `files` and named in the body.
- [ ] Version bumped for every skill whose files changed; new skill starts at `1.0.0`.
- [ ] `catalog-version.json` bumped only for inventory, contract or published-layout changes.
- [ ] `README.md`: table row with matching version and description short form; skill count
      updated; `+N ref` markers match the listed support files.
- [ ] `raulmoracode-mode.md`: routing row and interaction mention when the skill handles
      a request shape.
- [ ] `raulmoracode-mode/references/skill-selection.md`: inventory entry and confusable
      pair.
- [ ] Sibling `## Interaction with other skills` sections updated when ownership moves.
- [ ] `CHANGELOG.md`: `[Unreleased]` entry with skill name, version and wiring; a section
      for the current catalog version when the catalog release moves.
- [ ] Release tag `v<catalog-version>` exists, matches `catalog-version.json` and is an
      ancestor of `HEAD` when the catalog version changes.
- [ ] `rg -w <old-name>` returns nothing outside `CHANGELOG.md` after a rename or
      retirement.

## Verification commands

```sh
node scripts/validate.mjs
BASE_REF=main node scripts/check-version-bump.mjs
node scripts/check-release-tag.mjs
node --test tests/*.test.mjs
node scripts/build-site.mjs
```

Confirm `_site/catalogue.html` lists the expected skill count and that `index.json` and
`README.md` agree on names and versions before opening the pull request.
