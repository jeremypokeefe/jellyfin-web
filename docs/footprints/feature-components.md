# Footprint: Feature components

Add or refactor UI under `features/<feature>/components/`.

## Order of change

| Step | Action |
|------|--------|
| 1 | Count root-level `.tsx` in `components/` (max 8) |
| 2 | Pick or create task subfolder (`list/`, `dialogs/`, etc.) |
| 3 | Implement component; data via hooks only |
| 4 | Run `npm run verify:feature-components` |

## Grandfathered roots

Features listed in `scripts/check-feature-components-root.mjs` may exceed 8 until cleaned up — do not add new root files there.

## Verifier

`npm run verify:feature-components`
