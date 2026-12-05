# Footprint: SDK query feature

Read-only screen or widget backed by TanStack Query.

## Order of change

| Step | File(s) | Action |
|------|---------|--------|
| 1 | `features/<feature>/data/repositories/<entity>Repository.ts` | SDK calls; return DTOs |
| 2 | `features/<feature>/data/services/<entity>Service.ts` | Domain logic; call repository |
| 3 | `features/<feature>/hooks/queryKeys.ts` | Centralize query keys |
| 4 | `features/<feature>/hooks/use<Entity>.ts` | `queryOptions` + `useQuery`; use `useApi` + service |
| 5 | `features/<feature>/components/<task>/` | Loading, empty, error states |
| 6 | `routes/...` | Wire route; import hook in component only |
| 7 | `*.test.ts` | Vitest for repository/service |

## Rules

- Repositories: `(api: Api, options?: AxiosRequestConfig) => Promise<T>`.
- Hooks: `enabled: !!api` (and other guards).
- Components: no `@jellyfin/sdk` imports.

## Verifier

`npm run verify`

## Test case

Add `TC-NN` in a colocated `*.cases.md` or test file describing loading, empty, and error UI.
