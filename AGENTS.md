# Jellyfin Web — agent constitution

Read this file before any structural or feature change. Package-specific rules override for files under that tree:

- [src/apps/dashboard/AGENTS.md](src/apps/dashboard/AGENTS.md)
- [src/apps/modern/AGENTS.md](src/apps/modern/AGENTS.md)

Also read [CONTRIBUTING.md](CONTRIBUTING.md) for PR and stack requirements.

## Scope

| Area | Layer migration |
|------|-----------------|
| `src/apps/dashboard`, `src/apps/modern` | **Required** for new and refactored features |
| `src/apps/legacy`, `src/apps/wizard` | **Frozen** — bugfixes only; no new layered structure |
| `src/components`, `src/hooks` | Shared code; migrate toward `src/data/` when cross-app |

## Data flow (mandatory for Dashboard + Modern)

```
Component → Hook (TanStack Query) → Service → Repository → Api (SDK)
```

- **Hooks** call `useApi()` and pass `api` into services. Hooks must not call `@jellyfin/sdk/lib/utils/api/*` directly after migration.
- **Repositories** accept `Api` as the first argument. No React, no MUI, no TanStack Query.
- **Services** orchestrate repositories and hold domain logic (sorting, merging, param building).
- **Components** must not import `@jellyfin/sdk`.

Connection and login stay in `lib/jellyfin-apiclient` / `useApi`. New server IO uses `@jellyfin/sdk` only.

## Feature folder layout

```
features/<feature>/
  components/<task>/   # max 8 root-level .tsx in components/
  hooks/
  data/repositories/
  data/services/
  constants/
  types/
```

Do **not** add new files under `features/<feature>/api/` (Dashboard) or `features/<feature>/hooks/api/` (Modern). Deprecated paths may re-export from `hooks/` during migration.

## Change tiers

Use [.claude/commands/feature-start.md](.claude/commands/feature-start.md):

- **Tier 0** — footprint covers the change; no spec.
- **Tier 1/2** — product remainder needs `docs/specs/NNN-name/spec.md` and tasks via `/spec-plan`.

Footprints: [docs/footprints/README.md](docs/footprints/README.md).

## Verifiers

Run before marking work complete:

```sh
npm run verify
```

| Script | Purpose |
|--------|---------|
| `verify:layers` | ESLint import boundaries |
| `verify:feature-components` | Component root file cap |
| `verify:docs-specs` | Spec index consistency |
| `build:check` | TypeScript |
| `lint` | ESLint |
| `test` | Vitest |

Do not weaken verifiers or ESLint rules to pass checks.

## Testing

- Repositories / services: Vitest unit tests.
- UI: React Testing Library per `.claude/skills/react-testing-library/SKILL.md`.
- New screens: loading, empty, query error, and mutation error behavior must be implemented (see feature-start Tier 1 interview).

## Api narrowing

Use `assertApi` from `platform/api/assertApi` inside hook `queryFn` / `mutationFn` when `api` is required.
