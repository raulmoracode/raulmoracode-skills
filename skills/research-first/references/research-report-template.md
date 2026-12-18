# Research report template

Fill-in report for `research-first`. Read this when the investigation must hand a
decision-maker an evidenced answer. Every claim must name a source you actually
opened and the version you checked; delete questions that were withdrawn.

## Report skeleton

```markdown
# Research: <decision question>

**Decision this unblocks:** <who will decide what, by when>
**Questions:**
1. <specific answerable question> — unblocks: <decision>
2. <specific answerable question> — unblocks: <decision>

## Answers

### 1. <question>
- **Answer:** one or two sentences, or `UNRESOLVED` with reason.
- **Confidence:** high | medium | low — why not higher.
- **Evidence:**
  - <source title, version/date, URL or local path>
  - <command run and observed result, if applicable>
- **Caveats:** version/platform limits, conflicts between sources.

## Comparison (if the decision is a choice)

| Criterion | Candidate A | Candidate B | Evidence |
| --- | --- | --- | --- |
| Fit for this codebase | ... | ... | ... |
| Maintenance/release activity | ... | ... | ... |
| Adoption/migration cost | ... | ... | ... |
| Risk if wrong | ... | ... | ... |

**Deciding criterion:** <which row decided it and why>.
**If the decision is taste:** say so; do not dress preference as evidence.

## Sources consulted

| Source | Type | Version/date | What it established |
| --- | --- | --- | --- |
| Official docs / spec | primary | vX.Y | ... |
| Upstream code / release notes | primary | sha/tag | ... |
| Local repo / lockfile | primary | local | ... |
| Article / thread | secondary | date | lead only, not relied on |

## Still unknown

- <gap> — cheapest probe: <read/run/ask>; changes decision? yes/no.

## What changes

- <implementation / plan / decision that should change because of this>
```

## Evidence grading quick reference

| Grade | Meaning | Can support a decision? |
| --- | --- | --- |
| Documented | An authoritative source states it; you opened it and checked version | Yes |
| Observed | You ran a probe or read the installed artifact | Yes, with environment recorded |
| Inferred | Reasoned from documented/observed facts | Yes if reasoning is stated; mark as inference |
| Assumed | Nobody knows; written down as an assumption | Only if impact/wrong cost is stated |
| Secondary only | Blog/community claim with no primary source | No; use as lead only |

## Stopping record

Write two lines even when research ends quickly:

```text
Stopped because: <one primary source answered / two independent sources agree /
next source lower quality / decision would not change / budget hit>
Remaining uncertainty: <none / named gap with probe>
```

## Pitfalls to check before sending

- A question whose answer would not change any decision was researched anyway.
- A claim cites a page without a version while the project runs a different version.
- Source dates predate a major release the project depends on.
- Two conflicting sources averaged instead of reported separately.
- "Best practice" written as evidence; name the actual source or label as opinion.
- Cost estimates or benchmarks quoted without the conditions that produced them.
