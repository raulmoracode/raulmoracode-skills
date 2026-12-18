---
name: architecture-decision-records
description: "Records significant architectural decisions as lightweight, numbered Architecture Decision Records in docs/adr/: context, decision, alternatives considered, consequences and risks, with proposed/accepted/deprecated/superseded status and an index in docs/adr/README.md. Use when asked to record a decision or write an ADR, when choosing between frameworks, databases, patterns or other durable options, or when answering why a system is shaped this way from its recorded decisions. Drafts first and writes files only after explicit consent; does not promise agents or automation."
---
## Composition

```yaml
role: specialist
direct-invocation: yes
support-limit: 0
max-depth: 0
supports: []
```

Operational metadata only; related skills are conceptual unless listed here.

# Architecture decision records

A decision that shapes boundaries, dependencies, data or operations is easy to make in
a session and hard to recover six months later. An Architecture Decision Record keeps
the context, the choice and the alternatives next to the code, so a future reader can
tell what was deliberate from what was merely inherited.

This skill owns writing, indexing, reading and superseding ADRs. It uses the
lightweight Nygard format: short, dated, numbered and explicit about status.

**Core rule:** record one decision per numbered file with its context, alternatives and
consequences, and never create or rewrite an ADR file without explicit consent.

## When to use

Use when:

- The user says "record this decision", "write an ADR" or "ADR this".
- A durable choice is made between frameworks, libraries, languages, databases,
  storage layouts, protocols, deployment models or architectural patterns.
- The user asks why a past architecture choice exists and the project keeps ADRs.
- A decision is proposed, accepted, deprecated or replaced and its status needs to be
  reflected in the record and the index.
- A pull request or design review changes the boundaries a prior ADR described.

Do not use to:

- Trace how the current system executes or is wired → `how`.
- Reconstruct undocumented rationale from code, comments and history → `why`.
- Decide which architecture is better before recording it → `software-architect`.
- Sequence the migration or rollout of the chosen design → `plan-before-coding`.

## Process

### 1. Decide whether the decision deserves a record

Record decisions that are durable, consequential and had real alternatives: a
datastore, a messaging model, a public interface shape, a security boundary, a
deployment topology, a testing strategy that constrains future code. Do not record
naming preferences, formatting choices, one-line fixes or anything reversible at no
cost. If the user asks to record a trivial choice, draft it briefly rather than
lecturing; keep the ADR readable in about two minutes.

### 2. Read the existing record first

Check `docs/adr/` and its `docs/adr/README.md` index before writing anything. Read
neighboring ADRs: an earlier record may already settle the question, constrain the
alternatives or need to be marked superseded. Number the next file from the highest
existing number, using four zero-padded digits. Do not reuse a retired number.

When the user asks why a decision exists, start from the ADR index, read the matching
records and quote the context and decision with their status. If no record matches,
say "No ADR found for that decision" and offer to write one; do not present an
invented rationale.

### 3. Draft before writing, and ask before creating files

If `docs/adr/` does not exist, propose creating the directory, an index
`docs/adr/README.md` with the table header, and a blank `docs/adr/template.md` for
manual use. Wait for explicit consent before creating them.

Draft the ADR in your response and present it for review. Write
`docs/adr/NNNN-<kebab-case-title>.md` only after the user approves the draft. If they
decline, discard it without touching the repository. Do not create ADRs automatically
from a conversation, and do not wire hooks or agents to generate them later.

### 4. Write the record in the standard shape

Use `references/adr-template.md` for the exact headings and a worked example. Keep the
content to the fields below:

- **Title:** `# ADR-NNNN: <decision in a few words>`.
- **Date:** `YYYY-MM-DD`; for a backfilled decision use the date it was actually made
  and say it is backfilled.
- **Status:** one of `proposed`, `accepted`, `deprecated` or
  `superseded by ADR-NNNN`.
- **Context:** two to five sentences naming the situation, constraints and forces that
  forced a choice; link related issues or prior ADRs when known.
- **Decision:** one to three sentences in present tense stating what is chosen.
- **Alternatives considered:** at least one real alternative, with its pros, cons and
  the specific reason it was rejected. "We just picked it" is not a rationale.
- **Consequences:** what becomes easier and harder, including negative consequences.
- **Risks:** concrete risks and how they are mitigated or when the decision is
  revisited.

Use present tense ("We use X") for accepted decisions. State facts the user or the
repository provided; mark unknowns rather than inventing dates, names or constraints.

### 5. Update the index and the lifecycle

Append a row to `docs/adr/README.md` with a relative link, title, status and date.
When a decision replaces an older one, write the new ADR with status accepted (or
proposed) and update the old record's status line to `superseded by ADR-NNNN`; do not
rewrite the old context or decision. Mark a no-longer-relevant record `deprecated` and
leave its history intact. Never silently delete an ADR.

### 6. Report what was written

The report names every file created or edited, the assigned ADR number, its status,
the index change and any superseded record. If nothing was written because consent was
not given, say that the draft is ready and no file changed.

## Interaction with other skills

- `why` — reconstructs rationale from code, comments and history when no ADR exists;
  this skill reads ADRs for answers and records new rationale when asked.
- `software-architect` — evaluates the options and recommends the simplest adequate
  design before any ADR is written; this skill records the decision and its trade-offs.
- `plan-before-coding` — sequences the implementation once the decision is made; the
  ADR captures why that plan exists.
- `contract-and-migration` — evolves public contracts safely; an ADR records the
  compatibility strategy chosen when a contract changes.
- `git-workflow` — owns committing and proposing the ADR files inside a change flow.
- `understand-before-acting` — reads existing project structure and conventions before
  writing; ADRs follow the repository's own `docs/adr` layout if one exists.

## Anti-patterns

- Writing an ADR file without asking, or creating `docs/adr/` on your own initiative.
- Recording trivial choices such as formatting, naming or one-line fixes.
- Omitting alternatives, or listing them without saying why they lost.
- Rewriting an accepted ADR's decision instead of superseding it.
- Backfilling a decision and presenting the writing date as the decision date.
- Turning an ADR into an essay or a task plan; keep it short and decision-focused.
- Inventing contributors, dates, metrics or constraints the user never supplied.
- Claiming an ADR answers a "why" question without reading the matched record.
- Wiring generators, hooks or agents into ADR creation.

## Definition of done

The decision is one real, durable choice; the draft was shown before any file was
created; the ADR uses the standard shape with date, status, context, decision,
alternatives, consequences and risks; the index row was added or updated; superseded
or deprecated records point to their replacement and retain their original content;
and the report names the files written and anything left as an unwritten draft.
