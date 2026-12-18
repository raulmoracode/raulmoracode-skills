# Explanation template

Fill-in shape for answering how something works. Read this when writing a mechanism
explanation for a reader. Delete sections the question does not need; a one-line
question gets one sentence plus file names.

```markdown
# How <system / flow> works

**Short answer:** one or two sentences naming the mechanism and the result.

## Parts

| Part | Responsibility | Where |
| --- | --- | --- |
| <component> | <one line> | `path/file` |

## Walkthrough: <one concrete instance>

1. <trigger arrives at entry point>` — <what happens> (`file:line`).
2. <next call/decision> — <data transformed>.
3. <side effect / boundary crossed> — <store/queue/response>.

## Branches and edge cases

- When <condition>, <alternative path> (`file:line`).
- Failure path: <what happens and what the caller sees>.

## Boundaries and dependencies

- Calls out to: <service/store/queue> at `file:line`.
- Read/written state: <table/config/cache>.
- Configuration that changes behavior: <key/env> (default: <value if read>).

## Evidence and confidence

- **Observed:** <files read / commands run / trace ids>.
- **Documented:** <comments, docs, ADRs>.
- **Inferred / unknown:** <what remains unconfirmed>.
```

## Quality checks

- **Lead with the answer**, not a restatement of the question or the directory tree.
- **Name the files** for every part; an explanation without paths is hard to verify.
- **Trace one real instance** instead of describing every branch abstractly.
- **Mark boundaries** where control leaves the process or crosses a trust boundary.
- **Label evidence**: observed in code, documented in a file, inferred, or unavailable.
- **State limits** when you could not run the system or inspect external state.
- **Stop at the question's depth**: don't produce an architecture document for "where
  is this variable set?".
- **Point to `trace-the-call`** when the deliverable must be an execution trace rather
  than a readable explanation, and to `why` for rationale.
