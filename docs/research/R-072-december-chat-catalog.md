# R-072: December API chat catalog and Plan discovery

## Status

- Evidence status: **Partially verified**; public sources and automated tests, not account access.
- Planning use: Mandatory for this catalog revision. Extends R-044/R-050/R-068. Supersedes only R-071's catalog client version.
- Investigation date: 2026-12-20. Baseline: `dd70e4405bef098ee3a65dff16581dde361643ff`, including the unpublished 32 → 33 migration. No release selected.

## Executive summary and research question

Which current general-purpose chat models are missing after the earlier integration, and how should existing installations receive them without overriding user choices? Add seven API entries once, not on every startup. Keep account-based discovery independent of the API defaults.

## Sources and evidence ledger

All sources accessed 2026-12-20. Prices below are standard input/output USD per million tokens, not cached, long-context or service-tier billing estimates.

| ID | Verified evidence | Source |
| --- | --- | --- |
| E-01 | `claude-fable-5-2` (8/40). The existing always-on Fable request family omits sampling. | [Claude model overview](https://platform.claude.com/docs/en/about-claude/models/overview), `src/core/llm/anthropicRequestShape.ts` |
| E-02 | `gpt-6.3-astra` (8/40), `gpt-6.2-sol` (2/10) and `gpt-6.1-terra` (1/5) list Chat Completions. | OpenAI model cards: [Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra), [Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol), [Terra](https://developers.openai.com/api/docs/models/gpt-6.1-terra) |
| E-03 | `gemini-4-carbon` (4/20), `gemini-4-neon` (3/15) and `gemini-helium` (1.5/7.5). Helium is listed for generateContent; local `agy models` showed four effort suffixes: low, medium, high, xhigh. | [Gemini release notes](https://aistudio.google.com/docs/changelog), [pricing](https://aistudio.google.com/docs/pricing), local CLI model listing only |
| E-04 | Codex release 0.179.0 ships the same models blob `4a770ec93bc3850a64b7335cd47bcae47e129a5e` as R-071. The latest required version among listed entries remains 0.177.0. | [Stable release](https://github.com/openai/codex/releases/tag/rust-v0.179.0), [tagged catalog](https://github.com/openai/codex/blob/rust-v0.179.0/codex-rs/models-manager/models.json) |

## Decision and implementation

`src/constants.ts` seeds new installations and base prices. `src/settings/schema/migrations/33_to_34.ts` adds missing entries once by provider and model, skipping occupied display IDs and keeping disabled or renamed entries. It does not remap selections, change credentials or install a runtime. Existing 32 → 33 behavior is unchanged. `src/core/llm/modelDiscovery.ts` reports the new stable catalog client. The current CLI parser handles versionless Helium slugs; no static Plan entitlement or new reasoning level is inferred.

## Reproducibility, tests and release gates

- Run Jest for `33_to_34.test.ts`, `geminiPlanModelSync.test.ts`, `planModelSync.test.ts` and the full suite. Verify fresh settings, 32 and 33 upgrades, deletion after upgrade, custom IDs, retained selections and repeated sync. Fresh settings acquire the separate API image catalog on first reload; this revision tests chat entries independently.
- Run `node scripts/model-catalog-watch.mjs --dry-run` without keys. No client-version gap was reported. Authenticated API lists were skipped. `ultra` and `persistent` remain unsupported.
- The local disposable desktop did not reliably finish plugin startup. This is not a verified desktop upgrade. `.github/scripts/obsidian-smoke-macos.sh` now checks a synthetic schema 32 profile after fresh startup and again on reload. Require hosted results on both architectures and official branch scans before publication.

## Known unknowns and security

Provider documentation and runtime discovery do not establish entitlement, actual request compatibility or billing. No paid generation requests were made. No credentials, account identifiers, private vault content or other secrets were recorded.

## Change log

- 2026-12-20: Initial source comparison, additive API migration, Plan discovery checks and hosted desktop upgrade fixture.
