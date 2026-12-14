# R-069: Inline IME input, reference discovery and commit actions

## Status

- Evidence status: **Partially verified** (Jest and real macOS Obsidian with synthetic composition; physical keyboards pending).
- Planning use: Mandatory for inline instruction keyboard handling.
- Investigation date: 2026-12-14. Baseline: `233b9c68d18a8a2150f1246ed71efce37565cdca`, based on main `0cd7655`. No release selected.

## Executive summary and research question

Can a composing user see live results without accidentally submitting an edit? Yes. Keep the editable draft and the list live, but guard the entire shortcut path, not just Enter. This extends R-064; its scoped CSS remains in place.

## Baseline, sources and evidence

| ID | Evidence | Classification |
| --- | --- | --- |
| E-01 | `src/core/inline/InlineEditController.ts` dispatched to the picker before checking composition, then checked only `isComposing` for submission. In jsdom, Enter with keyCode 229 and a false flag submitted once; composing Escape closed once. | Verified: source and synthetic events |
| E-02 | `src/core/inline/InlineReferencePicker.ts` suppressed search during composition and handled chip deletion before its guard. | Verified: source |
| E-03 | `src/core/inline/InlineEditWidget.test.ts` exercises prompt and clarification, Shift+Enter, normal Enter, live results, click, Tab, chip deletion and final selection. The three added tests failed before the change and passed after it. | Verified: test |
| E-04 | Disposable macOS Obsidian (installer 1.13.6), synthetic Markdown fixtures, default and Minimal themes. Select a range, invoke inline edit, insert `@`, then use CDP `Input.imeSetComposition` with `한`. One candidate appeared. Synthetic Enter/Escape 229 left the text intact. Commit via `Input.insertText` then Enter: one chip. | Verified: desktop automation |

## Decision and change surface

Track the composition lifecycle in the widget. Return before the picker or shortcuts on an active composition, `isComposing`, or key code 229, leaving default IME behavior intact. During composition, debounce search by 60 ms on the owning window, flush on composition end and cancel on teardown. Do not replace input on option click while composing. No schema, provider or request changes.

## Release gates and unknowns

In narrow main windows and real popouts the textarea was 72 CSS pixels high with positive clearance above actions on both themes. This does not prove every theme or physical IME event sequence. Verify physical Korean keyboards on macOS and Windows, Shift+Enter, and a community update before closing #115. See R-057 and R-064.

## Security and privacy

Only synthetic notes and isolated profiles were used. No credentials, account identifiers, private vault content or other secrets were recorded.

## Change log

- 2026-12-14: Initial investigation and guard.
