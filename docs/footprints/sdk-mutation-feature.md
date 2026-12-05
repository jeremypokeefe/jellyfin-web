# Footprint: SDK mutation feature

Create, update, or delete via SDK with cache invalidation.

## Order of change

| Step | File(s) | Action |
|------|---------|--------|
| 1 | `data/repositories/<entity>Repository.ts` | Mutation SDK methods |
| 2 | `data/services/<entity>Service.ts` | Optional validation / mapping |
| 3 | `hooks/queryKeys.ts` | Keys to invalidate |
| 4 | `hooks/useMutate<Entity>.ts` | `useMutation`; `onSuccess` → `invalidateQueries` |
| 5 | Components | Trigger mutation; show pending / error |
| 6 | Vitest | Repository method invoked with expected params |

## Invalidation

Invalidate the smallest set of query keys that must refresh. Prefer feature `queryKeys` enum.

## Verifier

`npm run verify`
