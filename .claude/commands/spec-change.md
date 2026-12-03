# /spec-change — the spec moves first

A new requirement landed on work that already has a spec in `docs/specs/`.

**Do not touch code in this command.** This is the one rule that keeps spec-driven work from
degenerating into waterfall with dead documents: a spec edited _after_ the code is documentation,
not a spec.

## Steps

1. Read the spec named by the user (`docs/specs/NNN-name/spec.md`), or find it via the index in
   `docs/specs/README.md`, matching by feature.
2. Read its `*.cases.md` — that is where the acceptance criteria actually live — and its
   `tasks.md` when one exists.
3. Rewrite the affected sections of the spec. Bump `Last reviewed`. If the change invalidates a
   rule rather than adding one, mark the old rule struck through with a one-line reason rather
   than deleting it silently.
4. List the `TC-NN` cases that this change **invalidates** and the ones it **requires**, and the
   `T-N` tasks in `tasks.md` it invalidates or adds. Do not write any of them yet.
5. Show the spec diff and **stop**.

## After approval

Update `tasks.md` via `/spec-plan` if the task list changed, then implement one task at a time
via `/task-impl`. Re-run `/spec-validate` at the end — an `implemented` spec that gained rules is
no longer proven.

## If there is no spec

Do not retrofit a spec onto shipped code just to have one. Route by the nature of the change:

```
Correct behavior already defined (intended code, cases.md) and merely broken?
  → direct bugfix (/bug) — the TC-NN freezes the correct behavior.
New behavior, or someone must DECIDE what correct is?
  → /feature-start — the spec that is born covers only the new change; it
    never retroactively documents the whole legacy feature.
```

A "bug" whose correct behavior is defined nowhere is a product decision in disguise — that is
`/feature-start`, not a fix.
