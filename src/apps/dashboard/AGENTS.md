# Dashboard app — agent rules

Parent: [AGENTS.md](../../../AGENTS.md) at repo root.

## Purpose

Admin UI under `src/apps/dashboard`. Routes require `ConnectionRequired` with `level='admin'` (see `routes/routes.tsx`).

## Layout

- MUI + TanStack Query.
- Pages use `components/Page.tsx` patterns from CONTRIBUTING.
- Feature code lives in `features/<feature>/` with layered `data/` + `hooks/`.

## Plugins reference feature

The plugins feature is the layered reference implementation:

- `features/plugins/data/repositories/pluginsRepository.ts`
- `features/plugins/data/services/pluginsService.ts`
- `features/plugins/hooks/`

Legacy import path `features/plugins/api/*` re-exports from `hooks/` for compatibility.

## Dashboard-specific

- Prefer skeletons in tables/widgets while queries are pending.
- Mutations should invalidate feature `queryKeys` (see `hooks/queryKeys.ts` per feature).
- Do not add TV layout support.
