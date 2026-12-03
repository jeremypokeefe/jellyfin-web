# /task-impl — one task, then stop

Implement exactly one task. Not the next one. Not a related cleanup you noticed.

## Steps

1. Restate the task in one line, and name which footprint step or spec rule (`R-N`) it covers.
   When the spec has a `tasks.md`, the task **is** one of its `T-N` entries — name it, respect
   its declared dependencies, and take its "Done when" as the exit criterion.
2. **Write the test first.** For frontend integration work, add the `TC-NN` to the suite's
   `*.cases.md` before writing the assertion — the criterion is the contract, the test enforces
   it. Follow `.claude/commands/integration-testing.md`.
3. Implement the minimum that makes it pass.
4. Run the suite and **paste the real result**. Never report a pass you did not observe.
5. Run `npm run verify`.
6. Mark the task done — tick its checkbox in `tasks.md` when one exists — and **stop**. Report
   what you did and which `T-N` is next (the first unticked one whose dependencies are ticked).

## Why stopping matters

Chaining tasks produces a diff nobody can review, which removes the only human checkpoint in the
loop. One task, one verifiable result, one decision point.

## Hard rules

- **No drive-by refactoring.** Note anything you spot and leave it alone.
- **Never modify a component to make a test pass.** If `getByLabelText` fails, the accessibility
  is wrong — not the query. If a button is disabled, understand why; do not remove the condition.
- **Never weaken a verifier.** If `verify:layers` or ESLint boundary rules block you, fix the import layer or adjust the change — do not disable rules without an explicit decision.
- If the task turns out to need a product decision, stop and escalate to `/spec-change` or
  `/feature-start`. Do not decide it yourself.
