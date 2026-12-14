# R-071: OpenAI Plan catalog visibility for GPT-6.3 Astra

## Status

- Evidence status: **Partially verified**; tagged public catalog and automated sync verified, real account pending.
- Planning use: Mandatory for Codex catalog client updates. Supersedes R-067's version choice, not its preservation rules.
- Investigation date: 2026-12-14. Baseline: `bd005b8b666f3219b1ac78b91fcca7c771515628` (#111 and #117). No release selected.

## Executive summary and question

Does #111 still cover the listed models? Its 0.171.0 request cannot satisfy a minimum of 0.177.0. Use the current stable 0.177.4 for the catalog query only. This does not install a CLI or promise account access.

## Sources and evidence

| ID | Evidence | Classification |
| --- | --- | --- |
| E-01 | [Official stable release](https://github.com/openai/codex/releases/tag/rust-v0.177.4) and [tagged catalog](https://github.com/openai/codex/blob/rust-v0.177.4/codex-rs/models-manager/models.json), accessed 2026-12-14. Blob `4a770ec93bc3850a64b7335cd47bcae47e129a5e` lists `gpt-6.3-astra`, minimum 0.177.0, default low. | Verified: upstream source |
| E-02 | `src/core/llm/planModelSync.test.ts` extends the #111 version-gated fixture. At 0.171.0 Astra 6.3 was absent. With the updated constant the fixture passed, preserving the selected model, disabled custom Terra and idempotent saves. | Verified: automated |
| E-03 | `node scripts/model-catalog-watch.mjs --dry-run` without credentials found no version-hidden public entry. `ultra` and `persistent` remain unsupported. API-key catalogs were skipped. | Verified: public dry run |

## Decision, change surface and release gates

Only update `CODEX_CATALOG_CLIENT_VERSION` in `src/core/llm/modelDiscovery.ts`. No static Plan entries, settings migration, image model changes or new reasoning levels. R-068 remains the Gemini parser and discovery contract. Before release, verify startup and manual refresh on connected accounts, send a real turn with consent and check that the user's selection and disabled entries survive restart. A public catalog does not establish entitlement, request compatibility or billing behavior.

## Security and privacy

No credentials, account identifiers, private vault content or other secrets were recorded.

## Change log

- 2026-12-14: Initial catalog refresh and regression fixture.
