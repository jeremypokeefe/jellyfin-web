# HTML injection audit

This document inventories DOM HTML injection patterns in `src/` and prioritizes hardening work. Regenerate machine-readable stats with:

```sh
node scripts/html-injection-audit.mjs
```

That writes [html-injection-audit-generated.md](./html-injection-audit-generated.md).

## Summary (baseline)

| Metric | Approx. value |
|--------|----------------:|
| Files with `.innerHTML =` | 123 |
| Total `.innerHTML =` assignments | 356 |
| Files importing sanitizer in same file | 40 |
| Files with no sanitizer import (heuristic) | 83 |
| `insertAdjacentHTML` call sites (files) | 17 |
| `dangerouslySetInnerHTML` (React) | 7 |
| Explicit `DOMPurify.sanitize()` call sites | 6 |

**Heuristic limitation:** A file may import DOMPurify but still assign unsanitized server or user strings to `innerHTML` elsewhere in the same file. Manual review is required for flagged hotspots.

## Known safe patterns

| Pattern | Location | Notes |
|---------|----------|--------|
| Markdown overview | `MarkdownBox.tsx`, `listview/listview.js`, `itemDetails/index.js` | `markdown-it` + `DOMPurify.sanitize` |
| Dialog body text | `components/dialog/dialog.js` | `DOMPurify.sanitize(displayText)` |
| Login disclaimer | `session/login/index.js` | Custom DOMPurify instance + sanitize |
| Connection errors | `ConnectionErrorPage.tsx` | Sanitized `dangerouslySetInnerHTML` |
| Video subtitles (burn-in path) | `plugins/htmlVideoPlayer/plugin.js` | Sanitized subtitle HTML |

## Priority issues (recommended fixes)

### P0 — Server-controlled rich text

| ID | File | Risk | Issue | Recommendation |
|----|------|------|-------|----------------|
| H-001 | `apps/legacy/controllers/itemDetails/index.js` | High | Imports DOMPurify but many `innerHTML` assignments use interpolated item metadata, links, and templates without passing through `DOMPurify.sanitize` | Audit each assignment; sanitize any string containing server fields (`Overview` already sanitized at one site — extend pattern) |
| H-002 | `apps/legacy/controllers/session/login/index.js` | Medium | `#divUsers` built from server user list HTML | Ensure user names/branding cannot break out of markup; sanitize or use DOM APIs |
| H-003 | `components/metadataEditor/metadataEditor.js` | Medium | Admin metadata forms render HTML from API fields | Sanitize or escape user-editable text fields before `innerHTML` |
| H-004 | `components/libraryoptionseditor/libraryoptionseditor.js` | Medium | Large innerHTML surface in admin library options | Same as H-003 |

### P1 — Playback and remote UI (mixed server + app templates)

| ID | File | Assignments | Issue |
|----|------|------------:|-------|
| H-010 | `apps/legacy/controllers/playback/video/index.js` | 14 | OSD / media info HTML from helpers; verify all paths escape server titles |
| H-011 | `components/remotecontrol/remotecontrol.js` | 14 | Now-playing and session UI |
| H-012 | `components/playback/playbackSettings.js` | 8 | Settings markup |
| H-013 | `components/lyricseditor/lyricseditor.js` | 10 | User-editable lyrics content |
| H-014 | `components/subtitleeditor/subtitleeditor.js` | 7 | Subtitle text |

### P2 — Mostly static UI templates (lower XSS, still worth centralizing)

Examples: `elements/emby-*`, recording creator wizards, home sections, guide/grid builders. Prefer shared `setInnerHtml(element, html, { trustServer: boolean })` helper over ad-hoc assignment.

### P3 — React `dangerouslySetInnerHTML` without DOMPurify

| File | Notes |
|------|--------|
| `elements/CheckBoxElement.tsx`, `SelectElement.tsx`, `IconButtonElement.tsx`, `ItemsScrollerContainerElement.tsx` | Factory HTML for web-component compatibility — confirm inputs are static templates only |
| `apps/legacy/features/search/components/SearchResultsRow.tsx` | Scroller title — ensure title is escaped |

## insertAdjacentHTML inventory

Files using `insertAdjacentHTML` (review alongside innerHTML):

- `elements/emby-toggle`, `emby-slider`, `emby-select`, `emby-scroller`, `emby-radio`, `emby-collapse`, `emby-checkbox`
- `components/userdatabuttons`, `remotecontrol`, `nowPlayingBar`, `guide`, `filterIndicator`, `cardBuilder`, `appFooter`
- `components/playback/skipsegment.ts`
- `apps/legacy/controllers/list.js`, `itemDetails/index.js`

## Threat model (admin-generated content)

| Source | Who can set | Rendered in |
|--------|-------------|-------------|
| Login disclaimer / branding | Admin | Login page |
| Custom CSS | Admin | Injected styles (separate from this audit) |
| Item overview / markdown fields | Admin/metadata editors | Details, list views |
| Plugin / server messages | Admin | Dashboard, dialogs |

Document any new persistence or rendering path that accepts HTML from the server in this file.

## Remediation strategy

1. Add `src/utils/sanitizeHtml.ts` wrapping DOMPurify with Jellyfin-allowed tags (align with login page config where needed).
2. Replace direct `.innerHTML =` in P0/P1 files when touching them; do not drive a single mega-PR.
3. ESLint custom rule (future): flag `innerHTML` assignment outside allowlisted files.
4. Extend unit tests for sanitize helper and markdown pipeline edge cases.

## Related work

- Architecture overview: [architecture.md](./architecture.md)
- CONTRIBUTING security expectations for new React code: use MUI/components, not raw HTML injection
