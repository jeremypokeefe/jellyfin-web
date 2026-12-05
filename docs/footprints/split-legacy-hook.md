# Footprint: Split legacy hook

Extract repository + service from a hook that calls the SDK inline (e.g. shared `src/hooks/useFetchItems.ts`).

## Order of change

| Step | File(s) | Action |
|------|---------|--------|
| 1 | `src/data/<domain>/repositories/*.ts` | Move fetch functions |
| 2 | `src/data/<domain>/services/*.ts` | Move param assembly / sorting |
| 3 | Original hook | Thin `useQuery` calling service |
| 4 | Re-export | Keep old import paths working temporarily |
| 5 | Vitest | Cover extracted pure logic |

## Scope

Dashboard + Modern only unless explicitly migrating shared hooks used by legacy.

## Verifier

`npm run verify`
