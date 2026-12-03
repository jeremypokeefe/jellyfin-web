# /spec-plan — from approved spec to executable tasks

Given an approved spec (`docs/specs/NNN-name/spec.md`), produce the task breakdown — and for
Tier 2, the technical plan. **Do not write code in this command.**

## Steps

1. Read the spec, every footprint it names under "Footprints this change uses", and the
   `AGENTS.md` of the package(s) it touches. If the spec status is not `approved` (or `draft`
   with the user explicitly approving in-conversation), stop and say so.
2. **Tier 2 only:** write `docs/specs/NNN-name/plan.md` from
   [`_templates/plan.md`](../../docs/specs/_templates/plan.md). It covers **only the novel
   remainder** — the footprints already plan the mechanical part; repeating them is drift.
   Tier 1 skips this file entirely.
3. Write `docs/specs/NNN-name/tasks.md` from
   [`_templates/tasks.md`](../../docs/specs/_templates/tasks.md):
   - Mechanical tasks come from the footprint's "Order of change" table, instantiated for this
     change and grouped into 20–30-minute units.
   - Remainder tasks come from the spec rules — every `R-N` must be covered by some task.
   - Tests and `cases.md` entries come first within a task wherever possible.
   - A task that depends on a system this repo does not own (e.g. a migration in the separate
     `knex-migrations` repo) is marked `Blocked on: <repo/system>`. State the exact shape
     needed — table, column, type, nullability, default — in the task's own description, the
     same precision any other task gets; never draft that system's own artifact (its file,
     its syntax) here. See `entity-field.md` for the pattern.
   - The last task is always: run `/spec-validate` and attach the traceability table to the PR.
4. Run `npm run verify:docs-specs` so the index picks up the new artifacts.
5. Show the file(s) and **stop for approval**. Implementation starts only afterwards, one task
   at a time, via `/task-impl`.

## Hard rules

- **No code, no test files, no schema generation** — only the two documents above.
- If deriving tasks surfaces a product decision the spec does not answer, **stop and escalate to
  `/spec-change`**. A task list that quietly embeds an unspecced decision is how specs rot.
- Every task names what it covers (`R-N` or a footprint step) and has an observable "Done when".
  A task you cannot phrase that way is not understood yet — split it or escalate.
