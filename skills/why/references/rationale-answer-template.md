# Rationale answer template

Fill-in answer shape for `why` questions. Read this when writing an account of why a
decision, implementation or behavior exists. Lead with the answer and label the
evidence category for every claim.

```markdown
# Why <specific decision / behavior>

**Answer:** <one or two sentences: recorded reason, or "no recorded rationale found".>

**Evidence class:** Documented | Inferred | Unknown

## What was decided

<One sentence naming the specific choice and the alternative it was contrasted with.>

## Evidence

- **Decision record:** `docs/adr/<file>` — <quoted context/decision, if any>.
- **Commit history:** `<sha>` — <subject/body excerpt>; changed `<path>`.
- **Code/comment:** `path/file:line` — <comment or pattern quoted>.
- **Doc:** `<path>` section — <statement quoted>.
- **Tests:** `path/test:line` — <test name implying the constraint>.

## Reasoning (if inferred)

State the evidence and the inference in one line: "probably X because commit Y
changed A to B and test Z asserts the boundary". If two explanations fit equally
well, list both and what evidence would distinguish them.

## What it does not establish

- <intent of author not recorded in commit/docs>
- <discussion in PR/issue not read or unavailable>
- <prior history squashed/shallow clone>

## What would settle it

<Person/issue/doc/experiment that would confirm or refute the explanation.>
```

## Rules

- **Do not invent intent.** If nobody recorded it, say "no recorded rationale found"
  in the first sentence.
- **Do not attribute belief to an author** from a commit name or era.
- **Cite precisely**: file:line, commit SHA and subject, doc path/section.
- **Quote** decisive comments or messages instead of paraphrasing them.
- **Separate history from judgment**: an old decision is historical, not
  automatically correct; evaluating it now is `software-architect`.
- **Suggest recording durable decisions** with `architecture-decision-records` when
  the user wants a lasting answer for future readers.
- **Stay honest about unavailable evidence**: no access to PR threads, review comments,
  chat or deployment history; say so rather than approximating.
