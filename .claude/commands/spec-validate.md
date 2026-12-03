# /spec-validate — walk the spec rule by rule

Prove that an implemented spec is actually covered: every rule maps to a test that ran green.
Run it as the last task of a spec's `tasks.md`, before the PR.

## Steps

1. Read `docs/specs/NNN-name/spec.md` (the `R-N` rules), its `tasks.md`, and every `*.cases.md`
   it references (the `TC-NN` cases).
2. Run `pnpm run test` and `pnpm run verify`. **Paste the real results** — never report a pass
   you did not observe.
3. Emit the traceability table:

   ```
   | Rule | TC    | Suite                  | Result |
   | ---- | ----- | ---------------------- | ------ |
   | R1   | TC-04 | import-unit-occupancy  | ✅     |
   | R3   | —     | NOT COVERED            | ❌     |
   ```

4. The validation **fails** if: any rule has no `TC-NN` (NOT COVERED), any referenced test is
   red, any task in `tasks.md` is unticked, or `verify` is not green. Report the gaps and stop —
   closing them is new `/task-impl` work.
5. Only when everything is green: set the spec to `**Status:** implemented`, bump
   `**Last reviewed:**`, and run `pnpm run docs:specs`. Attach the table to the PR description.

## Hard rules

- **Never mark a spec `implemented` with a coverage gap.** The table with a ❌ in it _is_ the
  deliverable in that case.
- A struck-through rule (from `/spec-change`) needs no coverage; every live rule does.
- Do not write or modify tests here — this command only measures. Fixing a gap is a task.
