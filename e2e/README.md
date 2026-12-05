# End-to-end smoke tests

Playwright smoke tests validate that the Webpack dev bundle loads and optionally exercise a live Jellyfin server.

## Local (default)

Starts `npm run serve` automatically and runs shell tests only:

```sh
npm run test:e2e
```

First-time setup installs the Chromium browser:

```sh
npm run test:e2e:install
```

## Against a Jellyfin server

Set environment variables and point Playwright at an already-running dev server or production bundle:

| Variable | Description |
|----------|-------------|
| `JELLYFIN_E2E_SERVER` | Server base URL (e.g. `http://localhost:8096`) |
| `JELLYFIN_E2E_USER` | Username for integration tests |
| `JELLYFIN_E2E_PASSWORD` | Password for integration tests |
| `PLAYWRIGHT_BASE_URL` | Client URL if not using the default dev server (optional) |

Example:

```sh
PLAYWRIGHT_BASE_URL=http://127.0.0.1:8080 \
JELLYFIN_E2E_SERVER=http://localhost:8096 \
JELLYFIN_E2E_USER=admin \
JELLYFIN_E2E_PASSWORD=secret \
npm run test:e2e
```

Integration tests are skipped when server credentials are omitted so CI can run shell checks without a backend.

## CI

The `e2e` workflow job runs shell smoke tests on pull requests. Full server integration runs only when repository secrets are configured (see `.github/workflows/__e2e.yml`).
