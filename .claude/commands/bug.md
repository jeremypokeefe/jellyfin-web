# /bug — reproduce before fixing

For local bugfixes — the work that needs no footprint, no spec, no ceremony. This command only
encodes the one discipline that pays for itself: the failing test comes first.

## Steps

1. Restate the bug in one line: **expected vs actual**.
2. Write the test that reproduces it **first** — and run it. It must fail for the reason the bug
   describes. A repro test that passes means the bug is not understood yet.
3. Apply the minimum fix. The repro test goes green and becomes the regression test.
4. If the fix changes observable behavior, add or update the `TC-NN` in the suite's `*.cases.md`.
   If the suite has no `cases.md` yet, this TC is its first entry.
5. Run the suite and `pnpm run verify`; paste the real results.

## Hard rules

- **If the "correct behavior" is not defined anywhere** — not in the code's intent, not in a
  `cases.md`, not in a spec — stop: that is a product decision disguised as a bug. Escalate to
  `/feature-start`.
- If the feature has a spec in `docs/specs/` and the bug contradicts it, the spec wins — fix the
  code toward the spec. If the _spec_ is what's wrong, that is `/spec-change`, not a bugfix.
- No drive-by refactoring; note what you spot and leave it alone.
- Never modify a component just to make the repro test pass.
