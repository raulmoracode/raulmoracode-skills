---
name: tla-plus
description: "Models and model-checks concurrent, distributed and protocol designs with TLA+ and PlusCal. Use when asked to write a TLA+ specification, design or verify a concurrent algorithm, check safety or liveness properties, find race conditions or deadlocks before implementation, translate PlusCal, or run TLC on a bounded model; covers state, invariants, fairness, counterexample analysis and the limits of finite model checking."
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

# TLA+

TLA+ is a formal specification language for modeling concurrent, distributed and hardware
designs above the code level. A specification describes possible behaviors as an initial
state, a next-state relation and temporal properties; TLC explores the reachable states
of a finite model to find bugs in a design before code exists. PlusCal offers an
imperative-like notation that translates to TLA+ and is often the easier entry point.

**Core rule:** model the design as state, next-state relation and properties, and treat
a TLC result as a check of a finite model with stated bounds — never as proof of the
implementation or of arbitrary system size.

## When to use

Use when:

- Designing or modeling a concurrent, distributed or protocol design with TLA+ or
  PlusCal.
- Writing or reviewing a TLA+ specification, or translating PlusCal to TLA+.
- Checking safety properties, invariants, liveness, fairness, deadlocks or race
  conditions before implementation.
- Running TLC or TLAPS, reading a counterexample trace, or explaining what a bounded
  model did and did not establish.
- Deciding whether a correctness concern belongs in a formal specification instead of
  tests or architecture discussion.

Do not use to:

- Choose boundaries, coupling or trade-offs between architectures → `software-architect`.
- Hunt realistic edge cases in a concrete change → `break-the-edge`.
- Define the observable shape and error semantics of an API or event → `api-contracts`.
- Review SQL, schemas, engine locks or migrations → `database-engineering`.
- Diagnose a concrete runtime defect → `debug-properly`.
- Design implementation tests → `dad-always-say-the-same`.
- Trace one observed execution path → `trace-the-call`.

## Process

### 1. Bound the design and the property

Name the algorithm or protocol, its actors, shared state, communication model and
failure assumptions. State the property to check as a safety invariant or a liveness
property, and write down what is outside the model. If an existing design or codebase
is the subject, use `understand-before-acting` before formalizing it.

### 2. Choose the notation

Use PlusCal for imperative algorithms with processes, loops, labels and `await`, and let
it translate to TLA+. Use pure TLA+ for declarative specifications, complex data
invariants, refinement or fairness constraints that PlusCal cannot express directly.
Read `references/tla-toolchain.md` for module structure, syntax reference, tool roles
and common errors.

### 3. Specify states, transitions and properties

Define constants, variables, an initial predicate and a next-state relation that makes
unchanged variables and stuttering explicit. State invariants as state predicates and
liveness or fairness assumptions separately. Keep environment assumptions visible:
an unstated assumption is an untested part of the model.

### 4. Build a finite model for TLC

Choose concrete constants and bounds for the model, and record what was abstracted.
Small bounds leave coverage gaps; unbounded or infinite state spaces may never finish
under TLC and need deductive proof with TLAPS or a tighter model. Read
`references/modeling-patterns.md` for reusable patterns and counterexample reading.

### 5. Run the tools and read the result

When the tools are available, use the official TLA+ toolchain: parse with SANY or the
Toolbox, translate PlusCal, model-check with TLC and use TLAPS for proofs when the
question demands them. Record the exact command, constants, configuration and observed
result; if the tools are unavailable, say so and do not invent output. On a violation,
follow the trace state by state and separate a design defect from a missing assumption,
an overly narrow bound or a modeling mistake.

### 6. Report the result with its limits

State the design boundary, assumptions, properties checked, bounds, tool output and
whether the result is a bounded model check or a proof. Name what remains unverified:
the implementation, behavior outside the bounds, omitted processes or liveness
fairness assumptions. Hand implementation testing to `dad-always-say-the-same`.

## Interaction with other skills

- `understand-before-acting` — reads the existing design and repository context before
  modeling; this skill formalizes the design once the facts are established.
- `software-architect` — evaluates boundaries and trade-offs between designs; this skill
  checks the safety and liveness properties of a design that has been chosen.
- `break-the-edge` — hunts realistic failure triggers in a concrete change; this skill
  checks all interleavings of an abstract finite model.
- `api-contracts` — owns the observable shape and error semantics of a contract; this
  skill models multi-step protocols, ordering, retries and idempotency when concurrency
  makes the sequence a correctness concern.
- `database-engineering` — owns engine locks, isolation levels, schema and query plans;
  this skill models a custom transaction, locking or retry protocol whose design needs
  exhaustive checking.
- `debug-properly` — diagnoses a concrete runtime defect; this skill investigates whether
  the algorithm or protocol design itself is wrong.
- `dad-always-say-the-same` — designs tests for the implementation; this skill verifies
  the design model and never replaces those tests.
- `trace-the-call` — follows one observed execution path; this skill explores every
  behavior of a finite model.
- `read-the-f-docs` — confirms exact version-specific tool behavior and flags when this
  skill needs authoritative details rather than recollection.
- `verify-before-claiming` — sets the evidence bar for claims about tool results; this
  skill reports observed output and model boundaries.

## Anti-patterns

- Presenting a passing TLC run as proof of the implementation or of arbitrary scale.
- Modeling only the happy path, or hiding fairness and environment assumptions.
- Treating TLA+ as a programming language or promising code generation from a model.
- Formalizing a trivial case that a focused test or edge-case review would settle.
- Reporting tool output or a counterexample that was not actually observed.
- Requiring TLC or TLAPS installation as a mandatory step; external tools are
  conditional suggestions.

## Definition of done

The design boundary, assumptions, properties and finite bounds are documented; the
specification parses or translates when the tools are available; the TLC or TLAPS
outcome is observed and reported with the command, constants and result, or the
unavailability of tools is stated; any counterexample is explained; and the limits of
the model, including untested implementation behavior, are explicit.
