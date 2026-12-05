# /feature-start — classify before building

Given a feature request, decide **what kind of change this is** before writing any code.
Underspecification is not the main failure mode in this repo; touching 24 of 27 coupled files is.

## Step 1 — Load context, and route

Read, in this order:

1. `AGENTS.md` (root) — the constitution and the verifier for each rule
2. `docs/footprints/README.md` and every footprint listed there
3. The specs index in `docs/specs/README.md` — **the routing check**: if an existing spec
   already covers this request and the request modifies its rules, stop here and redirect to
   `/spec-change NNN` instead of classifying a tier. Read only the index, not the specs; open a
   spec only on an overlap hit.
4. The `AGENTS.md` of the package(s) the request touches

## Step 2 — Decompose, and show your work

Break the request into **known archetypes + a novel remainder**, and print the decomposition
before doing anything else:

```
Archetypes:       entity-field(Unit) × 1, new-export-column × 1
Novel remainder:  none
```

The novel remainder is the part no footprint covers — the product decision nobody can infer from
the code. Be strict: "add a field" has no remainder; "decide which users may see the field" does.

## Step 3 — Declare the tier

| Tier  | Condition                                                                                                                                                                                                                            | Produces                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| **0** | Remainder is empty                                                                                                                                                                                                                   | No spec. Execute the footprint.                                                           |
| **1** | Remainder is one bounded product decision                                                                                                                                                                                            | `docs/specs/NNN-name/spec.md` from `_templates/spec.md`, then `tasks.md` via `/spec-plan` |
| **2** | No footprint applies, **or** it touches playback core, server connection/auth policy, or cross-app routing/layout forks | `spec.md`, then `plan.md` + `tasks.md` via `/spec-plan`                                   |

Tier 0 is the default. Justify moving **up**, never down.

**Stop here and state the tier. Wait for confirmation.**

## Step 4 — Proceed by tier

**Tier 0** — print the footprint's file table filled in for this change, listing every file you
will touch **before** touching one. Then execute it in order. Finish with a new `TC-NN` in the
relevant `*.cases.md` plus its assertion — the footprint's own notes explain why this is the step
that gets skipped. Run `npm run verify` and `npm run test`.

**Tier 1 and 2** — do **not** write code. Interview the user **one question at a time**, at most
eight, about edge cases, error behavior and scope. When the change puts anything on screen, one
of those questions is **mandatory** — what the user sees in each state:

| State           | The question                                                |
| --------------- | ----------------------------------------------------------- |
| Loading         | Skeleton, spinner, or nothing?                              |
| Empty           | What does the empty state say, and does it offer an action? |
| Query error     | What replaces the content when the fetch fails?             |
| Without the key | Hidden, or visible-but-disabled with an explanation?        |

The answers are ordinary `R-N` rules — the spec needs no UI section. Skipping this question leaves loading/empty/error states unspecified.

Write the spec to `docs/specs/NNN-name/spec.md` (next free number) covering _only_ the novel
remainder. Then **re-read it with a QA lens** before
presenting: list ambiguities, contradictions, uncovered edge cases and conflicts with the
constitution — mark each `[NEEDS CLARIFICATION]` in the spec and offer to resolve them now. Run
`npm run verify:docs-specs`, stop for approval, and name the next step: `/spec-plan`. Acceptance
criteria go in `*.cases.md`, never in the spec.

## Hard rules

- Never invent a footprint. If none applies, say so — that is a Tier 2 signal, not a reason to guess.
- Never edit `docs/footprints/` as part of a feature. A footprint changes only when the
  architecture does, in its own PR.
- Never weaken a verifier to make it pass.
