# Footprints

Mechanical change archetypes for Jellyfin Web. A footprint lists **which files to touch in order** — not product decisions.

Before building, run `/feature-start` and check whether a footprint applies (Tier 0).

| Footprint | Use when |
|-----------|----------|
| [sdk-query-feature.md](./sdk-query-feature.md) | New read-only data + UI |
| [sdk-mutation-feature.md](./sdk-mutation-feature.md) | Create / update / delete via SDK |
| [split-legacy-hook.md](./split-legacy-hook.md) | Extract layers from a fat hook |
| [feature-components.md](./feature-components.md) | Add or reorganize feature UI components |

**Verifier (Tier 0 exit):** `npm run verify`

**Tests:** Add or extend Vitest / RTL cases as noted in each footprint.
