# R-070: Preserve stored settings when startup cannot read them

## Status

- Evidence status: **Partially verified** (Jest and disposable macOS vault; other adapters pending).
- Planning use: Mandatory for settings load and migration failures. Partially supersedes R-065.
- Investigation date: 2026-12-14. Baseline: `233b9c68d18a8a2150f1246ed71efce37565cdca` including #114. No release selected.

## Executive summary and research question

Can a failed migration overwrite stored settings? The former catch returned a valid default object which `loadSettings` saved unconditionally. Avoid returning writable defaults for unsafe input. Do not duplicate a potentially sensitive file to a synced backup location.

## Sources and evidence

| ID | Evidence | Classification |
| --- | --- | --- |
| E-01 | `src/settings/schema/settings.ts`, `setting.types.ts` and `src/main.ts`: fallback after exceptions, schema version coercion, and list-level catches could silently replace whole lists before saving. | Verified: source |
| E-02 | `src/settings/schema/settings.test.ts`: invalid roots, malformed and future versions, corrupt catalogs, migration exception; existing fresh, v0, v18 and v28 cases. | Verified: tests |
| E-03 | In a disposable macOS Obsidian vault (installer 1.13.6), enable a new install, disable, replace the test settings with JSON null, future version 999, invalid provider list, or invalid JSON, and enable again. Each file stayed byte-identical, even after an attempted settings update and disable. Restoring the valid fixture and re-enabling restored commands. | Verified: desktop automation |
| E-04 | A rejected startup can still leave a plugin object registered; the settings, task manager and inline command remained absent. | Verified: desktop automation |

## Decision and change surface

R-065's empty-object and missing-file behavior remains. An existing file yielding null is not a new install. Reject non-object documents, arrays, malformed versions, versions newer than this build and malformed migrated provider/chat/embedding lists. Keep ordinary per-field defaults. Propagate migration failures to startup; give recovery instructions without printing raw data. Stop before moving secrets, creating services or saving. Reject subsequent settings writes on an uninitialized instance. No schema bump or extra files.

## Release gates and unknowns

Other nested field defaults still apply. This is not transactional file recovery, corruption detection for every field, or protection against simultaneous external writes. Check real upgrades, Windows, external sync and the official review separately. On failure, update the plugin or restore a known-good file before re-enabling it.

## Security and privacy

No credentials, account identifiers, private vault content or other secrets were recorded. No recovery copy is created.

## Change log

- 2026-12-14: Initial implementation. R-065's fresh-install classification is narrowed as described above.
