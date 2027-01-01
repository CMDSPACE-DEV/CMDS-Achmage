# R-074: Gemini 3.x Flash prices after the 2026 promotion, and Grok 5 Beta

## Status

- Evidence status: **Partially verified**; public first-party pages and automated tests, no paid requests.
- Planning use: Mandatory for this price change. Extends R-072/R-073. Investigation date: 2027-01-01. No release selected.
- Baseline: `77bbe97` (R-073, schema 35), which is not in `main`. Requires the pending catalog work.

## Executive summary and research question

Which prices and chat entries does the 2027-01-01 catalog check change? The Gemini 3.8, 3.7 and 3.6 Flash cost estimates double. Grok 5 Beta is not added, because most accounts cannot call it. No schema change or migration is needed: prices are read from the table at display time and are not stored in settings.

## Sources and evidence ledger

All sources accessed 2027-01-01. Prices are standard input/output USD per million tokens.

| ID | Class | Evidence | Source |
| --- | --- | --- | --- |
| E-01 | Verified: source | `gemini-3.8-flash` and `gemini-3.6-flash`: 0.75/3.75 "through December 31, 2026", 1.50/7.50 "starting January 1, 2027". | [Gemini pricing](https://aistudio.google.com/docs/pricing) |
| E-02 | Inference | `gemini-3.7-flash` has no section on the price page any more. It is deprecated and its requests route to 3.8 Flash, so the table uses the 3.8 Flash rates. | [Gemini deprecations](https://aistudio.google.com/docs/deprecations) |
| E-03 | Verified: source | `grok-5-beta`: API access "limited to selected enterprise teams during the beta. Teams without access won't see the model." The page recommends Grok 4.7 for other accounts. | [Grok 5 Beta guide](https://docs.grok.com/developers/grok-5-beta), [xAI models](https://docs.grok.com/developers/models) |
| E-04 | Verified: source | `src/utils/llm/price-calculator.ts` looks up `GEMINI_PRICES` by model ID. | `src/constants.ts` |

## Decision and implementation

Update three rows and the comment in `GEMINI_PRICES`. Add a `price-calculator` test for the three models. Keep `grok-4.7` as the xAI default. Revisit `grok-5-beta` when xAI opens it to all accounts or publishes a generally available ID.

## Test and release gates

Run the full Jest suite, build, bundle checks, lint and the community pre-check. Cost estimates still ignore cached, long-context, batch and priority rates.

## Security and privacy

No credentials, account identifiers, private vault content or other secrets were recorded.

## Change log

- 2027-01-01: Initial report and price update.
