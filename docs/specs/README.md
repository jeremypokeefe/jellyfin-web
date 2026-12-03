# Specs index

Specs capture **product decisions** footprints do not cover. Mechanical work stays in [footprints](../footprints/README.md).

## Routing check

Before writing code, read this index. If an existing spec already governs the behavior you are changing, use `/spec-change NNN` instead of a new spec.

| ID | Title | Status |
|----|-------|--------|
| _(none yet)_ | | |

## Workflow

1. `/feature-start` — tier 0/1/2
2. Tier 1/2: `docs/specs/NNN-short-name/spec.md` from `_templates/spec.md`
3. `/spec-plan` — `tasks.md` (+ `plan.md` for tier 2)
4. `/task-impl` — one task at a time

Regenerate this index: `npm run verify:docs-specs`
