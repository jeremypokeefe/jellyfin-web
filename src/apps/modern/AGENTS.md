# Modern app — agent rules

Parent: [AGENTS.md](../../../AGENTS.md) at repo root.

## Purpose

MUI-based main UX under `src/apps/modern`. TV layout is not complete; legacy app still serves TV users.

## Layout

- Feature code in `features/<feature>/` with `data/repositories`, `data/services`, `hooks/`.
- Genres / library fetching reference: `features/libraries/data/` and `features/libraries/hooks/`.

Do not add new files under `features/<feature>/hooks/api/` — use `hooks/` at feature root.

## Parity

When changing library behavior, note whether legacy app needs a separate change (often yes until modern reaches parity).

## Components

Organize `components/` by task subfolders; respect the 8-file root cap (see `docs/footprints/feature-components.md`).
