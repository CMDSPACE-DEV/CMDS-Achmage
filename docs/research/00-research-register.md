# Smart Composer Custom Research Register

> [!IMPORTANT]
> This register is a mandatory planning input. Before creating a large combined
> update plan, read every report marked **Verified** and **Mandatory** below.

The repository-root `AGENTS.md` also requires Codex to open this register before
any non-trivial implementation work and to read the reports relevant to the
affected feature. For Plan runtime onboarding work, R-023 through R-025 are an
explicit mandatory set. R-026 is additionally mandatory when qualifying or
publishing the 2.6.2 release. R-027 is mandatory for Claude Plan authentication
classification and the 2.6.3 Pro/Max hotfix or release. R-028 is mandatory for
Gemini Plan authentication and the 2.6.4 compatibility hotfix or release.
R-029 is mandatory for Antigravity updater, ready-state UX, and the 2.6.5
patch or release. R-044 and R-050 are mandatory for the chat model catalog,
Plan model selection, model discovery, and the Anthropic API request shape.
R-049 is mandatory for Claude Plan authentication classification and partially
supersedes R-027's Team/Enterprise row. R-052 is mandatory for Claude Plan
authentication and environment preparation. R-051 records how contributor work
was integrated (planned as 1.4.0, now proposed as 1.5.0 because the `1.4.0`
tag already exists) and the release-process safeguards added after 1.3.0.

## Purpose

The custom Smart Composer roadmap will be assembled only after several features
and external plugins have been investigated across separate sessions. This
register prevents verified context from being replaced by memory, guesses, or
premature synthesis.

## Status Definitions

- **Verified**: Source inspection and/or a live test has produced reproducible
  findings.
- **Planned**: The topic is known, but no findings may be assumed yet.
- **Superseded**: A newer report replaces the older report.
- **Mandatory**: The report must be read before broad planning or implementation.
- **Partially verified**: Source or official-document evidence exists, but a
  required live environment or clean-machine reproduction is still pending.

## Research Reports

| ID | Topic | Status | Planning use | Report |
| --- | --- | --- | --- | --- |
| R-001 | GPT Plan native image generation and CMDS Eagle Cloudflare R2 workflow | **Verified** | **Mandatory** | [R-001 report](R-001-gpt-plan-native-image-cmds-eagle-r2.md) |
| R-002 | Claudian inline edit and provider architecture | **Verified** | **Mandatory** | [R-002 report](R-002-claudian-inline-edit-and-provider-architecture.md) |
| R-003 | Vault Operator agent, artifact, and performance architecture | **Verified** | **Mandatory** | [R-003 report](R-003-vault-operator-agent-artifacts-and-performance.md) |
| R-004 | Smart Composer folder/note mention and Gemini Plan regressions | **Verified** | **Mandatory** | [R-004 report](R-004-folder-note-mention-and-gemini-plan-regressions.md) |
| R-005 | Chat and inline UX/UI, motion, perceived performance, theme isolation, and the approved Hallym Conversation Studio × CMDS AI Operator Console dual skin | **Verified** | **Mandatory** | [R-005 report](R-005-chat-inline-uxui-motion-and-theme-isolation.md) |
| R-006 | Foreground chat, legacy Apply removal, background image/MCP tasks, scoped cancellation, and delayed-result anchoring | **Verified** | **Mandatory** | [R-006 report](R-006-foreground-chat-background-tasks-and-delayed-results.md) |
| R-007 | Smart Composer 2.0 reference-source cross-check and implementation boundaries | **Verified** | **Mandatory** | [R-007 report](R-007-smart-composer-2-reference-source-cross-check.md) |
| R-008 | Smart Composer 2.1 performance-refactor baseline, bundle budget, and compatibility gates | **Verified** | **Mandatory** | [R-008 report](R-008-performance-refactor-baseline-and-gates.md) |
| R-009 | Parallel inline-edit note/folder reference mentions (`@vault` deferred) | **Verified + Implemented in 2.2.0; visual parity enhanced in 2.3.3** | **Mandatory** | [R-009 report](R-009-inline-edit-vault-references.md) |
| R-010 | Beginner-safe MCP connection, authentication, tool discovery, and chat invocation UX | **Verified** | **Mandatory** | [R-010 report](R-010-mcp-connection-authentication-and-invocation-ux.md) |
| R-011 | Smart Composer 2.3 MCP implementation and automated verification | **Verified + Implemented in 2.3.0** | **Mandatory** | [R-011 report](R-011-mcp-2.3-implementation-verification.md) |
| R-012 | Remote MCP browser-CORS failure and desktop transport correction | **Verified + Implemented in 2.3.2** | **Mandatory** | [R-012 report](R-012-remote-mcp-cors-transport.md) |
| R-013 | Provider-aware long output budgets, truncation recovery, HanMark imports, and document-scale editing jobs | **Verified; document-scale inline jobs implemented in 2.4.0** | **Mandatory** | [R-013 report](R-013-long-output-and-document-scale-editing.md) |
| R-014 | High-value fact-checking/research MCP shortlist and NAVER Search/API HUB integration boundary | **Verified** | **Mandatory** | [R-014 report](R-014-high-value-fact-checking-research-mcps-and-naver-search.md) |
| R-015 | Korean official MCPs, Korean academic sources, Web of Science/SSCI, Scopus, and scholarly verification connectors | **Verified** | **Mandatory** | [R-015 report](R-015-korean-official-mcps-and-scholarly-index-connectors.md) |
| R-016 | Plan-first settings information architecture and seven-pack Research Connections implementation contract | **Verified plan + Implementation baseline** | **Mandatory** | [R-016 report](R-016-plan-first-settings-and-research-connections.md) |
| R-017 | Power 7 and Korean Law credential issuance, connection, invocation, troubleshooting, and source-boundary user guide | **Verified guide for 2.5.1** | **Mandatory** | [R-017 guide](R-017-power-7-research-connections-setup-and-usage-guide.md) |
| R-018 | NAVER API HUB provider errorCode 200, legacy Developers credential compatibility, and automatic contract detection | **Verified + Implemented in 2.5.1** | **Mandatory** | [R-018 report](R-018-naver-api-hub-legacy-credential-compatibility.md) |
| R-019 | NAVER API HUB local call metering, official-console boundary, and IAM credential security decision | **Verified + Implemented in 2.5.2** | **Mandatory** | [R-019 report](R-019-naver-api-hub-usage-meter.md) |
| R-020 | RISS Linked Data SPARQL 1.0 search, XML parsing, uppercase bindings, and bibliographic mapping compatibility | **Verified + Implemented in 2.5.3** | **Mandatory** | [R-020 report](R-020-riss-linked-data-search-compatibility.md) |
| R-021 | Full-auto MCP schema trust, all-risk tool execution, bounded automatic continuation, and fallback approval modes | **Verified + Implemented in 2.5.4** | **Mandatory** | [R-021 report](R-021-full-auto-mcp-tool-execution.md) |
| R-022 | RISS chat-tool exposure, `@` mention recovery, typed source-name routing, and legacy Auto-policy migration | **Verified + Implemented in 2.5.5** | **Mandatory** | [R-022 report](R-022-riss-chat-tool-routing-and-mention-recovery.md) |
| R-023 | Official Claude Agent SDK and Antigravity CLI Plan runtime architecture, model discovery, tool isolation, and credential migration | **Verified; SDK execution decision superseded by R-024** | **Mandatory** | [R-023 report](R-023-official-plan-runtime-architecture.md) |
| R-024 | Claude Code and Antigravity live headless protocol capture, bundled SDK failure, and direct CLI correction | **Verified + Implemented in 2.6.0 hotfix** | **Mandatory** | [R-024 report](R-024-native-plan-cli-live-protocol-and-runtime-fix.md) |
| R-025 | Native Plan onboarding state flow, Windows/macOS installation and authentication, and the 2.6.2 implementation contract | **Partially verified; source and official-document analysis complete, clean-machine validation pending** | **Mandatory** | [R-025 report](R-025-native-plan-onboarding-cross-platform.md) |
| R-026 | GitHub Actions macOS qualification and safe 2.6.2 branch/tag/release contract | **Partially verified; dual-architecture Settings and Claude transition verified, complete two-provider exact-SHA qualification and publication pending** | **Mandatory for 2.6.2 release** | [R-026 report](R-026-github-actions-macos-and-2.6.2-release.md) |
| R-027 | Claude personal Pro/Max authentication false block and 2.6.3 billing-safe hotfix contract | **Partially verified; source, current first-party documentation, local tests/build, sanitized Max authentication, and one live protocol request verified; real-Obsidian CI and release pending** | **Mandatory for Claude Plan auth and 2.6.3 release** | [R-027 report](R-027-claude-pro-max-auth-hotfix.md) |
| R-028 | Gemini Plan compatibility rollback after the 2.6.2/2.6.3 blanket quota-provenance block | **Partially verified; tagged source, R-024 live path, current first-party documentation, implementation, and local full verification complete; authenticated current-runtime and exact-SHA qualification pending** | **Mandatory for Gemini Plan auth and 2.6.4 release** | [R-028 report](R-028-gemini-plan-compatibility-unblock.md) |
| R-029 | Antigravity background update action and healthy ready-state presentation | **Partially verified; screenshot/source/first-party research, implementation, 652 local tests, and bundle verification complete; exact-SHA hosted qualification pending** | **Mandatory for Antigravity updater/ready UX and 2.6.5 release** | [R-029 report](R-029-antigravity-update-and-ready-state-ux.md) |
| R-030 | Theme-following default (supersedes the R-005 §18.1 default), owned dual skin as opt-in, palette tokenization, Style Settings surface, and Fable/Astra model registration | **Verified for source findings and CLI model probes; `gpt-6-astra` Plan path partially verified pending a Codex CLI upgrade** | **Mandatory for chat appearance and chat model catalog work** | [R-030 report](R-030-opt-in-theme-following-and-style-settings.md) |
| R-031 | Community-release vault safety: product-named default folders with Obsidian attachment-folder resolution, setting-owned artifact folder, namespaced draft provenance keys, Obsidian excluded-files respected, rebrand of 40 user-facing strings | **Verified + Implemented** | **Mandatory for vault write paths, RAG scope, and naming** | [R-031 report](R-031-community-safe-vault-defaults.md) |
| R-044 | Model catalog refresh (Opus/Sonnet 5.5, GPT-6.1 Sol / 6 Luna, Gemini 3.1 Pro / 3.8 Flash, shut-down `gemini-3-pro-preview`), OpenAI Plan runtime model discovery from the account Codex catalog, API-key "새 모델 확인", and the scheduled catalog-drift watch | **Partially verified; first-party docs, Codex source, live OpenAI/Gemini model lists, and local gates verified; live ChatGPT-account `/models` call and GPT-6 Plan chat turn pending** | **Mandatory for chat model catalog, Plan model selection, and model discovery** | [R-044 report](R-044-model-catalog-refresh-and-discovery.md) |
| R-045 | Optional research credentials (Korean Law OC, OpenAlex key), device-local SecretStorage vs synced settings, Codex catalog client 0.162.1, Claude Haiku 5.5, and the 2026-10-12 Plan lineup check | **Verified for research connections; model items partially verified (no Anthropic key)** | **Mandatory for Research Connections credential handling**; read with R-044 for model catalog work | [R-045 report](R-045-optional-research-credentials-and-device-local-secrets.md) |
| R-046 | Eagle 1.8.4 cloud upload rejected by a 1.7-only guard; capability detection and local hotfix | **Verified source, 850 tests, build and offline installed-provider integration; live UI/network untested** | **Mandatory for Eagle cloud bridge changes** | [R-046 report](R-046-eagle-cloud-api-version-compatibility.md) |
| R-048 | Plan/model catalog/Eagle integration for a proposed 1.3 update | **Locally verified; hosted CI and live release checks remain separate** | **Mandatory for this integration PR** | [R-048 report](R-048-plan-models-eagle-integration.md) |
| R-049 | Claude Team/Enterprise organization login opt-in: corrected classification (issue #38), device-local consent, managed settings for organization logins, `system/init` session guard; partially supersedes R-027's Team/Enterprise row | **Partially verified; source, 2.1.285 executable inspection, first-party documentation, fixture tests, and a live macOS Team run (owner, E-09) complete; Windows Team and Enterprise live validation pending** | **Mandatory for Claude Plan auth** | [R-049 report](R-049-claude-organization-plan-opt-in.md) |
| R-050 | Model catalog refresh 2026-10 (issue #39): Claude Plan pinned models and effort fix, GPT Plan capability table (GPT-6), Antigravity 1.2 catalog and endpoint guard, Anthropic API request shape and thinking replay, retired models, prices, schema 32 | **Partially verified; first-party sources, local Claude Code 2.1.285 and Antigravity 1.2.14 probes, and 838 local tests complete; GPT-6 on the Codex OAuth path and live API-key requests pending** | **Mandatory for chat model catalog and Plan model work** | [R-050 report](R-050-model-catalog-refresh-2026-10.md) |
| R-051 | Integrating PR #41 (R-049, R-050, R-046) onto 1.3.0 and re-integrating onto 1.3.2, research ID renumbering, Codex-catalog effort decision, the existing pre-rebrand `1.4.0` tag (1.5.0 proposed), and the release preflight that checks open PRs, unmerged branches, research ID collisions, and a taken version tag | **Partially verified; local gates, live Claude Plan init check, and offline real-vault migration done; Windows Team/Enterprise and Eagle 1.8.4 pending** | **Mandatory for this integration's release review** | [R-051 report](R-051-contributor-integration-and-release-preflight.md) |
| R-052 | Claude Plan reads the terminal's `CLAUDE_CONFIG_DIR` on macOS: Obsidian launched from the Dock misses shell-only variables, so diagnosis read a different (signed-out) login; the plugin now copies only that variable from the login shell | **Partially verified; owner-run M5 commands, real-Obsidian M1 checks, and 219 native tests complete; fixed-build M5 check pending** | **Mandatory for Claude Plan auth and environment preparation** | [R-052 report](R-052-claude-config-dir-gui-environment.md) |
| R-053 | MCP Streamable HTTP negotiation with legacy SSE fallback and desktop transport preservation | **Verified for source and local integration; Obsidian smoke pending** | **Mandatory for MCP transport negotiation** | [R-053 report](R-053-mcp-streamable-http-sse-fallback.md) |
| R-054 | Obsidian 1.13 declarative settings search via one `render` row hosting the existing React settings UI (display() kept for < 1.13), and native runtime executable path moved to `App#saveLocalStorage` with one-time legacy raw-key migration | **Partially verified; typings, reviewer rules, and unit tests verified; live Obsidian 1.13 rendering pending** | **Mandatory for the settings tab entry point and the native runtime path store** | [R-054 report](R-054-declarative-settings-and-runtime-path-storage.md) |
| R-056 | Dependency replacements, advisory paths, compatibility proofs and 1.3.1 bundle plan | **Partially verified; automated checks, desktop smoke pending** | **Mandatory for #18 and #14 integration** | [R-056 report](R-056-dependency-replacement-and-advisories.md) |
| R-055 | Exact cl100k rank Brotli compression with lazy decoding and a 1.3.1 bundle budget | **Partially verified; compiled-data parity checked, real Obsidian startup pending** | **Mandatory for #14 and production bundle changes** | [R-055 report](R-055-main-js-bundle-size.md) |
| R-061 | Windows Claude Code installed with npm: the resolver picked the unspawnable npm shim (`claude`/`claude.cmd`) from PATH; it now selects the package's native `node_modules\@anthropic-ai\claude-code\bin\claude.exe` (2.1.120+) | **Partially verified; source, npm registry, owner-device observation, and unit tests verified; fixed-build Windows run pending** | **Mandatory for Windows Claude executable discovery** | [R-061 report](R-061-windows-npm-claude-executable.md) |

## Mandatory Synthesis Rule

### New scoped reports

| ID | Topic | Status | Planning use | Report |
| --- | --- | --- | --- | --- |
| R-057 | Inline static stylesheet loading and 1.3.1 review gate regression | **Partially verified; automated and live checks tracked in report** | **Mandatory for inline stylesheet loading** | [R-057 report](R-057-inline-style-review.md) |
| R-063 | Codex catalog client version 0.162.1 → 0.164.0 (issue #44) and why the `ultra` effort stays deferred | **Partially verified; release and catalog sources verified, live ChatGPT-account `/models` call pending** | Optional; read with R-044 and R-045 for Plan model discovery | [R-063 report](R-063-codex-catalog-client-0.164.0.md) |
| R-064 | Inline edit input floated by Obsidian's global `.prompt` rule after the 1.3.2 light-DOM move (issue #112); class renamed to `edit-instruction` with a guard test | **Partially verified; cause and fix verified in a live vault, default-theme and popout checks pending** | **Mandatory for inline edit class names and light-DOM styling**; read with R-057 | [R-064 report](R-064-inline-prompt-class-collision.md) |
| R-065 | Console errors from PR #101 feedback: fresh-install settings ran the v0 migration chain on `{}` (`1_to_2` read missing Ollama blocks), and keyless Anthropic clients started the SDK credential chain whose `import('node:path')` the renderer blocks | **Partially verified; both causes reproduced (unit tests, live renderer probe), clean-vault run of the fixed build pending** | **Mandatory for settings loading/migrations and Anthropic API client construction** | [R-065 report](R-065-fresh-install-settings-and-anthropic-credential-chain.md) |
| R-066 | Style Settings YAML manifest parsing | **Partially verified; automated checks and live refresh, cold start pending** | Mandatory for this scoped feature | [R-066 report](R-066-style-settings-yaml-manifest.md) |
| R-067 | Codex catalog client 0.171.0 and GPT-6.2 visibility | **Partially verified; automated checks, live app checks pending** | Mandatory for this scoped feature | [R-067 report](R-067-codex-catalog-client-0.171.0.md) |
| R-068 | Gemini Plan model catalog sync and Gemini 4 slugs | **Partially verified; automated checks, live app checks pending** | Mandatory for this scoped feature | [R-068 report](R-068-gemini-plan-model-catalog-sync.md) |
| R-069 | IME-safe inline actions and live reference search, extending R-064 | **Partially verified** | **Mandatory for inline keyboard handling** | [R-069 report](R-069-inline-ime-actions.md) |
| R-070 | Settings load protection; narrows R-065 fresh-install handling for existing or malformed files | **Partially verified** | **Mandatory for settings loading and migrations** | [R-070 report](R-070-settings-load-protection.md) |
| R-071 | GPT-6.3 Astra catalog minimum; supersedes R-067's client version | **Partially verified** | **Mandatory for Codex catalog client updates** | [R-071 report](R-071-codex-catalog-6-3.md) |
| R-072 | December chat API defaults, schema 34 and Codex catalog client; supersedes R-071 version only | **Partially verified** | **Mandatory for this catalog refresh** | [R-072 report](R-072-december-chat-catalog.md) |
| R-073 | Claude 5.6 API defaults, reasoning settings and schema 35; depends on R-072 | **Partially verified** | **Mandatory for this refresh** | [R-073 report](R-073-claude-56-api.md) |
| R-074 | Gemini 3.x Flash prices after the 2026 promotion; why Grok 5 Beta is not a default; depends on R-073 | **Partially verified** | **Mandatory for this price change** | [R-074 report](R-074-gemini-flash-2027-prices.md) |

Do not create the final large-scale roadmap until the user explicitly asks for
the synthesis. At that point:

1. Re-open this register.
2. Read all reports currently marked **Verified** and **Mandatory**.
3. Separate verified behavior from architectural proposals.
4. Resolve contradictions between reports explicitly.
5. Preserve untested questions as validation tasks instead of silently assuming
   answers.

## Adding Future Reports

Use the next unused zero-padded ID and keep the established descriptive naming
form: `R-###-topic-slug.md`. Start from
[`REPORT_TEMPLATE.md`](REPORT_TEMPLATE.md). A materially different question
gets a new report; an older verified report is never silently repurposed or
renumbered.

Update this register in the same change that adds the report. If new evidence
contradicts an older report, identify the exact superseded claim in both the new
row/report and the older report instead of deleting history.

Each investigation should produce one report with:

- exact plugin/repository version and commit where possible;
- source paths inspected;
- live tests performed and their sanitized results;
- observed failures and boundary conditions;
- UX and architecture implications;
- known unknowns and deferred decisions;
- artifacts or reproducible examples;
- an explicit statement that no secrets were recorded.
