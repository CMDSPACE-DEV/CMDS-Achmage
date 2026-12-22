# R-073: Claude 5.6 API catalog and reasoning controls

## Status

- Partially verified; mandatory for this catalog change. 2026-12-22. No release selected.
- Baseline: `56fc4ef994855001141a1850a9e8b7869fba867f` (R-072, schema 34), which includes main at `0cd7655`. Requires the pending catalog and R-050 adapter work. Do not cherry-pick onto schema 32.

## Executive summary and research question

How can both 5.6 API choices be offered without changing saved selections or sending incompatible sampling settings? Keep the provider defaults for new rows, including medium effort. Leave existing models, Plan aliases, account discovery, credentials and image selections alone.

## Sources and evidence ledger

- [December 21 release notes](https://platform.claude.com/docs/en/release-notes/overview) and [pricing](https://platform.claude.com/docs/en/about-claude/pricing), accessed 2026-12-22: Messages API IDs `claude-opus-5-6` and `claude-sonnet-5-6`, standard input/output USD per million tokens 4/20 and 2/10 respectively. Prices are not quotes for cached or fast requests.
- [Opus migration](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) and [Sonnet migration](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide), accessed 2026-12-22: use adaptive thinking, omit sampling, and map a request to minimize thinking to low effort, not disabled. Opus requires 30-day retention unless eligible for ZDR. Prior conversation edits can fail, and strict schemas can stop without a matching result.
- `src/core/llm/anthropic.ts` and `anthropicRequestShape.ts`: the existing 5.x rule already filters sampling and uses adaptive thinking. Extend the low-effort branch only. `src/constants.ts` adds the API rows and standard prices. The frozen 34 to 35 migration skips collisions and respects provider-specific custom names. No new entitlement inferred.

## Reproduction, limitations and release gates

Run Jest including `34_to_35.test.ts` and `anthropicRequestShape.test.ts`, build, lint, bundle checks and the community pre-check. Run the updated synthetic desktop upgrade smoke in hosted macOS CI before release. The public catalog watch without secrets skips authenticated discovery. These checks do not establish live multi-turn tool compatibility, retention eligibility, or access. No account data or credentials recorded.

Local results: 146 suites, 1,046 tests passed; build, tokenizer and bundle budget passed (4,893,164 of 4,940,000 bytes). Lint had zero errors and 18 warnings. The review checker exited successfully. Manifest, package and lockfile remain at 1.3.2. Hosted desktop CI and owner review are pending.

## Change log

- 2026-12-22: Added both API IDs, migration and regression coverage. No plugin version change.
