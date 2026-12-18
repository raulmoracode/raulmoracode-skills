# Comparison harness prototype

Template for running the same inputs through a released baseline and a candidate build
and capturing deterministic evidence for `backward-compatibility`. Adapt paths and
commands to the project; keep the structure: pin both states, one corpus, raw capture,
mechanical diff, manual classification.

## Fixture layout

```text
compat/
├── baselines/
│   └── <version-or-tag>/          # exact checkout path or container image
├── candidate/                     # exact revision under review
├── corpus/
│   ├── valid/                     # representative requests/inputs
│   ├── boundary/                  # empty, null, zero, max, unicode, timezone cases
│   ├── invalid/                   # malformed and rejected inputs
│   ├── stateful/                  # multi-step sequences (create -> mutate -> read)
│   └── errors/                    # dependency failure/timeout fixtures
├── run.sh                         # runs corpus against one build, writes outputs
├── compare.sh                     # diffs baseline vs candidate output trees
└── results/
    └── <date>/
        ├── baseline.jsonl
        ├── candidate.jsonl
        └── summary.md
```

Use disposable checkouts or containers for each version; do not run the candidate and
baseline against the same mutable database without resetting the fixture state between
runs. Record lockfile/toolchain versions, config, environment and the exact commands.

## Capture format

Write one JSON object per corpus case so diffs are mechanical:

```json
{
  "case_id": "valid/create-user-minimal",
  "input_digest": "sha256:...",
  "exit_code": 0,
  "status": 201,
  "headers": {"content-type": "application/json", "location": "/users/123"},
  "stdout": "...",
  "stderr": "",
  "body": {"data": {"id": "123"}},
  "state_after": {"users_count": 1, "files": ["users/123.json"]},
  "duration_ms": 42,
  "timing_note": "exclude from contract diff unless perf is in scope"
}
```

Normalize only fields that are explicitly non-contractual (generated ids, absolute
timestamps with a documented masking rule, random tokens when the contract does not
expose their format) and record every normalization rule in `summary.md`. Never
normalize away an actual difference to get a green comparison.

## Run sketch

```sh
# run.sh — usage: ./run.sh <artifact-under-test> <output.jsonl>
set -eu
for case_file in corpus/*/*.json; do
  id=$(basename "$case_file" .json)
  # invoke the system under test with the fixture; capture raw outputs
  # append JSON line with case_id, status, headers, body/stdout/stderr, state
done > "$2"
```

Stateful cases need a fresh fixture snapshot per case (or a dedicated test database
schema reset before each case). Include at least one error-injection case per external
dependency so failure semantics are compared, not only happy paths.

## Diff and classification sheet

```sh
./compare.sh results/baseline.jsonl results/candidate.jsonl > results/diff.txt
```

For each differing `case_id`, record:

| Case | Surface | Baseline output | Candidate output | Class | Consumer effect | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| valid/create-user-minimal | API response | 201, `{id}` | 201, `{id, role}` | additive | tolerant consumers ignore; strict consumers may reject | results/diff.txt lines 10–12 |
| invalid/empty-email | Error envelope | 422 `validation_error` | 400 `invalid_request` | breaking | clients branch on old code/status | lines 44–51 |
| stateful/rename-column | Persisted record | field `username` | field `display_name` | breaking | old reader fails; rollback unsafe | lines 88–104 |

Classes: `identical`, `cosmetic` (non-contractual metadata with normalization rule),
`additive`, `intended` (documented behavior change), `breaking`, `unverified` (fixture
could not run). Record the reason for every non-identical classification.

## Verification checklist

- [ ] Baseline pinned to a released artifact/deployed revision, candidate to exact SHA.
- [ ] Same platform, dependency lockfile, configuration and fixture data on both runs.
- [ ] Corpus covers valid, boundary, invalid, error-injection and stateful sequences.
- [ ] Outputs recorded raw before normalization; normalization rules written down.
- [ ] State changes (rows/files/messages) captured as well as responses.
- [ ] Both directions checked where rollback matters: new data with old code and old
      data with new code.
- [ ] Every difference classified with evidence and consumer impact; breaks handed to
      `contract-and-migration`.
- [ ] Cases that could not run are listed as unverified, not omitted.
