# TLA+ toolchain reference

Lookup material for `tla-plus` when writing a specification, choosing a tool or
diagnosing a translation or model-checking error. For exact flags, version behavior and
installation details, use `read-the-f-docs` against the official TLA+ documentation.

## Language and tool roles

| Piece | Role |
| --- | --- |
| TLA+ | Math-based specification language: state, initial predicate, next-state action and temporal formulas. |
| PlusCal | Imperative-style algorithm language translated into TLA+; supports processes, labels, `await` and nondeterminism. |
| SANY | Parser and semantic checker for TLA+ modules. |
| TLC | Explicit-state model checker for finite TLA+ models; checks invariants, temporal properties and deadlocks. |
| TLAPS | Deductive proof system for TLA+ specifications, including infinite-state arguments. |
| Toolbox / VS Code | Editors and launchers for PlusCal translation and TLC models; the CLI tools are also usable directly. |

## TLA+ module skeleton

```tla
--------------------------- MODULE Example ---------------------------
EXTENDS Naturals, TLC

CONSTANTS N

VARIABLES x, y

Init == x = 0 /\ y = 0

Next ==
  \/ /\ x < N
     /\ x' = x + 1
     /\ y' = y
  \/ UNCHANGED <<x, y>>

Spec == Init /\ [][Next]_<<x, y>>

Inv == x <= N
=====================================================================
```

Key points:

- `Init` restricts the starting states.
- `Next` is a disjunction of allowed transitions; `UNCHANGED` makes stuttering explicit.
- `[][Next]_vars` means every step either satisfies `Next` or leaves `vars` unchanged.
- `Spec` combines the initial predicate with the step relation; liveness properties use
  temporal operators such as `[]`, `<>` and `~>`.
- A state invariant is a predicate checked on every reachable state; safety and liveness
  are different obligations.

## PlusCal skeleton

```tla
---- MODULE ExamplePlusCal ----
EXTENDS Naturals

(*--algorithm Counter
variables x = 0;
process P \in 0..2
begin
  Loop:
    while x < 3 do
      x := x + 1;
    end while;
end process;
end algorithm; *)
====
```

- PlusCal algorithms live inside a TLA+ module and are translated into TLA+.
- Labels define the grain of atomicity; keep them coarse enough to model what matters
  and fine enough to expose real interleavings.
- `await` expresses blocking conditions; process-local and shared variables must be
  declared deliberately.
- Translation produces the TLA+ form used by TLC; a stale translation is not the model
  under review.

## Model checking and proofs

- TLC needs a finite model: assign concrete constants and bounds in the model
  configuration or a wrapper module, and record them.
- TLC checks safety invariants and supported temporal properties over reachable states;
  check deadlock separately from invariant violations.
- A passing TLC run covers only the supplied bounds and model configuration.
- TLAPS is appropriate when the property must hold for all values or an unbounded state
  space; proofs are substantially more effort than model checking.
- Counterexample traces are state-by-state sequences leading to a failed property. Read
  the sequence, identify the first unexpected state, and classify the cause as design
  defect, missing assumption, modeling error or insufficient bound.

## Common failure modes

| Symptom | Likely cause |
| --- | --- |
| Parse or semantic error | Missing `EXTENDS`, unbalanced operators, malformed module delimiter or a type/domain error in a constant. |
| PlusCal translation fails | A label is missing where required, a process variable is used outside its scope, or an assignment is malformed. |
| TLC explores forever | Unbounded or infinite state space, missing symmetry or too-large bounds. |
| TLC reports a deadlock | A reachable state has no enabled next step; decide whether the design or the model should allow stuttering. |
| Invariant fails immediately | `Init` admits an unintended state or the invariant ignores an assumption. |
| Passes trivially | Bounds are too small, the next-state action is over-constrained, or the property is vacuous. |

## Practical rules

- State the model bounds, constants and assumptions in the report, not only the verdict.
- Run the smallest model that exercises the interesting interleavings, then widen it to
  check whether a passing result was an artifact of small bounds.
- Keep the specification, model configuration and tool output together so another
  engineer can reproduce the run.
- Do not claim a TLC or TLAPS result without the command and observed output.
