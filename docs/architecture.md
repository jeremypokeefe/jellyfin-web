# Jellyfin Web architecture

High-level map of how the web client is structured, bootstraps, and talks to a Jellyfin server. For contribution rules see [CONTRIBUTING.md](../CONTRIBUTING.md).

## Role

Jellyfin Web is a static SPA bundled with Webpack. It is served by the Jellyfin server (or a CDN) and used in browsers and embedded WebViews. It implements library browsing, playback, Live TV, admin dashboard, and first-run setup.

## Bootstrap flow

```mermaid
flowchart TD
  indexHtml[index.html] --> indexJsx[index.jsx init]
  indexJsx --> polyfills[lib/legacy polyfills]
  indexJsx --> connections[ServerConnections initApiClient]
  indexJsx --> i18n[globalize loadCoreDictionary]
  indexJsx --> plugins[pluginManager loadPlugins]
  indexJsx --> rootApp[React createRoot RootApp]
  rootApp --> query[TanStack Query persist]
  query --> apiCtx[ApiProvider useApi]
  apiCtx --> router[RootAppRouter hash router]
  router --> appFork{layoutManager.modern}
  appFork -->|yes| modernRoutes[apps/modern routes]
  appFork -->|no| legacyRoutes[apps/legacy routes]
  router --> dashboard[apps/dashboard]
  router --> wizard[apps/wizard]
```

| Step | File | Responsibility |
|------|------|----------------|
| Entry | `src/index.jsx` | Polyfills, server URL, plugins, platform helpers, mount React |
| Providers | `src/RootApp.tsx` | Persisted Query client, user settings, web config |
| Router | `src/RootAppRouter.tsx` | Hash router; modern **or** legacy main routes + dashboard + wizard |

At module load, `layoutManager.modern` selects one of two main route trees (modern MUI app vs legacy TV-friendly app). Dashboard and wizard routes are always registered.

## Application shells (`src/apps`)

| App | Path | Audience |
|-----|------|----------|
| Legacy | `apps/legacy` | Default main UX; TV layout; ViewManager + controllers |
| Modern | `apps/modern` | MUI rewrite (desktop-oriented; TV layout not complete) |
| Dashboard | `apps/dashboard` | Server administration |
| Wizard | `apps/wizard` | Initial server setup |

Shared UI: `src/components`. Legacy primitives: `src/elements`. Client runtime modules (video players, SyncPlay, etc.): `src/plugins` — not Jellyfin **server** plugins.

## Routing

- **React Router 6** (`createHashRouter`) for new pages; lazy loading via `components/router/AsyncRoute.tsx`.
- **ViewManager** (`components/viewManager/`) still loads legacy `controllers/*.js` + HTML views for much of the legacy app.
- Legacy hash URLs with `!` prefix: `BangRedirect` route.

## API and server state

```mermaid
flowchart LR
  UI[React components hooks]
  useApi[useApi ApiProvider]
  SDK["@jellyfin/sdk Api"]
  Legacy[jellyfin-apiclient ApiClient]
  Server[Jellyfin Server HTTP WebSocket]

  UI --> useApi
  useApi --> SDK
  useApi --> Legacy
  SDK --> Server
  Legacy --> Server
  Legacy --> compat[toApi compat bridge]
  compat --> SDK
```

| Layer | Location |
|-------|----------|
| Connection / credentials | `lib/jellyfin-apiclient/ServerConnections.js`, `connectionManager.js` |
| SDK bridge | `utils/jellyfin-apiclient/compat.ts` (`toApi()`) |
| React context | `hooks/useApi.tsx` |
| Cached server data | TanStack Query + IndexedDB (`utils/query/queryClient.ts`) |
| Route access control | `components/ConnectionRequired.tsx` |

New code should use the TypeScript SDK and TanStack Query hooks under `features/**/api` or `hooks/api`.

## Playback

`components/playback/playbackmanager.js` coordinates playback. Concrete players live in `src/plugins/` (HTML5, HLS, Chromecast, PDF, books, etc.) and register with `pluginManager`.

## Layout, i18n, themes

- **Layout:** `components/layoutManager.js` — CSS classes on `<html>` for TV / mobile / desktop; `modern` flag.
- **i18n:** `lib/globalize` + `strings/*.json` (translations via Weblate).
- **Themes:** MUI schemes in `themes/`; legacy SCSS theme chunks via Webpack entries.

## Build and quality

| Tool | Purpose |
|------|---------|
| Webpack 5 | Dev server (`npm start`), production bundle |
| Vitest + jsdom | Unit tests (`npm test`); config in `vite.config.ts` only |
| ESLint / Stylelint / `tsc` | CI quality matrix (`.github/workflows/__quality_checks.yml`) |
| Playwright | Smoke e2e (`npm run test:e2e`); see [e2e/README.md](../e2e/README.md) |

Browser support is constrained by `browserslist` in `package.json` (including older TV engines); output is checked with `es-check` after production builds.

## Migration direction

Legacy Emby-era stack (web components, ViewManager, ApiClient, jQuery) is being replaced by React + MUI + SDK + Query inside each app directory (Bulletproof React-style layout). See the legacy replacement table in CONTRIBUTING.md.

## Feature data layer

Dashboard and Modern features follow **repository → service → hook → component**:

```mermaid
flowchart LR
  Component --> Hook
  Hook --> Service
  Service --> Repository
  Repository --> Api
```

| Reference | Path |
|-----------|------|
| Dashboard plugins (full feature) | `src/apps/dashboard/features/plugins/data/` + `hooks/` |
| Dashboard backups (list query) | `src/apps/dashboard/features/backups/data/` + `hooks/` |
| Modern library genres | `src/apps/modern/features/libraries/data/` + `hooks/useGenres.ts` |
| Shared library IO | `src/data/library/repositories/libraryRepository.ts` (used by `src/hooks/useFetchItems.ts`) |
| Platform API helpers | `src/platform/api/` |

Deprecated import paths (`features/*/api/`, `hooks/api/`) re-export from `hooks/` during migration.

Agent rules: [AGENTS.md](../AGENTS.md), footprints: [docs/footprints/README.md](./footprints/README.md).

## Further reading

- [HTML injection audit](./html-injection-audit.md)
- [Jellyfin contributing docs](https://jellyfin.org/docs/general/contributing/)
