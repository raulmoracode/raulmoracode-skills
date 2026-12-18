# Question triage

Use this rubric when deciding whether to ask the user or proceed with an inference.
Read it under `dont-ask-shit` when a missing detail seems important but asking may
interrupt work that could continue.

## Triage matrix

| Ambiguity | Cost of wrong guess | Action |
| --- | --- | --- |
| Local, reversible, inside current task (naming detail, style choice consistent with repo) | Low: a quick edit to undo | Infer from repository convention, state assumption, proceed |
| Local but would redo several files | Medium: wasted work but recoverable | Infer if evidence is strong; otherwise ask one targeted question with a default |
| Changes public contract, data, security, deletion, external side effect, authorization | High: hard to reverse or affects others | Ask before acting; present the risky choice and a safe default |
| Unclear objective or acceptance criteria for a large task | High: wrong outcome | Ask or use `define-the-outcome` first |
| Answer discoverable in files/manifests/issues | Zero | Investigate before considering asking |
| Opinion or product preference (license, naming product, priority) | Varies | Ask only if it blocks the task; otherwise pick neutral default and flag |

## Before asking, run this checklist

- [ ] Did I search the repository for the answer (`rg`, config, docs, tests, git log)?
- [ ] Can I infer it from the nearest analog or existing convention?
- [ ] Is there a safe default that doesn't foreclose options?
- [ ] Would waiting for an answer block progress on a valuable, independent part?
- [ ] Is my question specific, with options and a recommended default?

## Good question shape

- **One decision per question**, with context and why it matters.
- Offer the options you see and state the default you will use if the user doesn't
  care.
- Only ask when the answer changes the work materially; do not ask to validate
  preferences you can infer.
- When several minor ambiguities exist, pick consistent defaults and list them in the
  final report rather than interrupting for each.

## When to stop and ask even if you could guess

- Irreversible actions: deleting data, publishing, sending messages, force pushes,
  settings changes.
- Authentication, payment, PII, security boundaries.
- Scope changes that contradict repository instructions or a prior user decision.
- Two interpretations lead to materially different architectures/outcomes.

## Anti-patterns

- Asking where a file is when a search answers it in seconds.
- Asking 5 separate questions when 1 decision matters; batch or default the rest.
- Guessing on a destructive or public action instead of asking.
- Presenting an open-ended "what do you want?" instead of a concrete choice with a
  recommendation.
- Blocking the whole task on a minor unknown while independent work remains.

## Output

State the assumption explicitly when proceeding: "Assuming <X> from <evidence>; tell
me if that should be <Y>." That keeps the inference visible and cheap to correct.
