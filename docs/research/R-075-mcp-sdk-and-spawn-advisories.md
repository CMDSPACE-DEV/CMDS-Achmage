# R-075: MCP SDK, cross-spawn and fast-uri advisories

## Status

- Evidence status: **Partially verified** — source, automated tests, a live MCP server and a local stdio server; no installed Obsidian or Windows check.
- Planning use: **Mandatory** for changes to the MCP transport or its dependencies. Continues R-056.
- Investigation date: 2027-01-02
- Repository baseline: `origin/main` at 1.3.2 (`0cd7655`)
- Target release, if any: not decided. No version bump in this lane.

## Executive Summary

Fourteen named packages in the community review's dependency warning reduce to
six that are emitted into `main.js`. Three of them are fixed here without a
major upgrade: `@modelcontextprotocol/sdk` 1.31.0→1.32.3, `cross-spawn`
7.0.6→7.1.2 and `fast-uri` 3.1.8→3.1.9. Three need a major version and stay as
separate lanes: `zod`, `parse5` and `minimatch`.

The SDK advisory matters to users. A remote MCP server that answered with a
redirect to another host received the connection's custom headers, which is
where header-authenticated connections keep their keys. A new test reproduces
this against 1.31.0 and passes on 1.32.3.

**Behavior change:** an MCP URL that redirects to a different host no longer
connects. The error names the address to use instead.

## Research Question

Which of the open advisories reach users, and which can be fixed without
changing behavior the plugin depends on?

### In scope

- Every package in the 1.3.2 community review dependency warning.
- The MCP HTTP and stdio transports.

### Out of scope

- Major upgrades of zod, parse5, minimatch, LangChain, Jest or esbuild.
- Version bump, release, or edits to other open pull requests.

## Baseline And Reproducibility

- macOS arm64, clean `npm ci`. Exposure is the emitted byte count per package in esbuild's `meta.json`.

```sh
npm ci
npm audit --omit=dev --json
npm run build            # meta.json
npx jest src/core/mcp
```

- To reproduce the header disclosure, install `@modelcontextprotocol/sdk@1.31.0` and run `npx jest src/core/mcp/redirect.boundary.test.ts`.

## Sources Inspected

### Repository source

- `src/core/mcp/desktopFetch.ts`, `src/core/mcp/mcpManager.ts` (transport creation, `createHeaderFetch`), `src/core/research/ResearchSourceRegistry.ts`
- Installed `@modelcontextprotocol/sdk` 1.31.0 and 1.32.3 `dist/esm/client` and `dist/esm/shared`; `cross-spawn` 7.0.6 and 7.1.2 `lib`

### First-party external sources

Accessed 2027-01-02 through `npm audit`:

- [GHSA-6prh-2h8m-c8cw](https://github.com/advisories/GHSA-6prh-2h8m-c8cw) — SDK client followed cross-origin redirects and re-sent custom headers; fixed in 1.32.0
- [GHSA-22jm-h49p-29qw](https://github.com/advisories/GHSA-22jm-h49p-29qw), [GHSA-46jr-4wx8-v453](https://github.com/advisories/GHSA-46jr-4wx8-v453), [GHSA-rvq5-wwqv-78pq](https://github.com/advisories/GHSA-rvq5-wwqv-78pq) — SDK server side, which the plugin does not run
- [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [GHSA-m6qr-m48x-3xhh](https://github.com/advisories/GHSA-m6qr-m48x-3xhh), [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) — cross-spawn command and argument injection on Windows; fixed in 7.1.1
- [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84) (parse5), [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) (zod), [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) (minimatch)

## Evidence Ledger

| ID | Claim | Class | Evidence | Confidence |
| --- | --- | --- | --- | --- |
| E-01 | Six of the named packages are emitted | Verified: source | `meta.json` byte counts below | High |
| E-02 | SDK 1.31.0 sends custom headers to a redirect target on another host | Verified: live | redirect test fails on 1.31.0: the request resolves at the second server | High |
| E-03 | SDK 1.32.3 keeps them, and still follows redirects on the same server | Verified: live | both redirect tests pass | High |
| E-04 | The two built-in MCP presets do not redirect | Verified: live | one unauthenticated `initialize` each: 200 and 402, no `Location` | High |
| E-05 | HTTP and stdio connections work after the update | Verified: live | 10 tools listed from a public server, four times; a local stdio server echoed an argument with spaces, quotes, Hangul and `%PATH%` unchanged | High |
| E-06 | Windows `.cmd` launches such as `npx` behave as before | Not verified | cross-spawn rewrote its batch-file quoting; needs a Windows machine | High |

## Verified Findings

### 1. Exposure and disposition

| Package | Installed | Emitted bytes | Result |
| --- | --- | ---: | --- |
| @modelcontextprotocol/sdk | 1.31.0 → 1.32.3 | 84,011 | Fixed |
| cross-spawn | 7.0.6 → 7.1.2 | 3,073 | Fixed |
| fast-uri | 3.1.8 → 3.1.9 | 17,118 | Fixed |
| hono, @hono/node-server, body-parser, qs, ws, semver, js-yaml | compatible range | 0 | Fixed in the lock file |
| zod | 3.25.76 | 134,776 | Deferred: 4.x |
| parse5 | 7.1.2 | 130,709 | Deferred: 8.1.1, ESM only |
| minimatch | 10.2.6 | 24,142 | Deferred: 11.x |
| glob | 10.5.0 | 0 | Deferred: no fix in its range |

`npm audit` goes from 29 entries (1 critical) to 19 (none critical).
`main.js` grows by 5,349 bytes to 4,882,409, within the 4,940,000 budget.

`npm audit fix` was tried and not used: it also moves `@langchain/openai` from
0.3.7 to 0.6.17, which R-056 left alone on purpose.

### 2. What the SDK does with redirects now

Requests go out with `redirect: 'manual'`. A redirect to the same scheme, host
and port is followed, up to five times, and so is http to https on default
ports. A POST is followed only for 307 and 308. Anything else is returned, and
the transport reports `Redirect to <address> not followed`. Our Node fetch
passes the redirect mode through and returns the real status and `Location`, so
this works without an adapter change.

### 3. A fault found on the way

Closing an HTTP connection threw `Invalid state: Controller is already closed`
from `desktopFetch.ts`: a chunk that was already on its way reached the stream
after it had been cancelled. It happens with both SDK versions. The handler now
ignores such a chunk, and a test covers it.

## Inferences Requiring Validation

- Some user-configured servers may rely on a redirect to another host, for example from a bare domain to `www`. They need the final address in the settings.
- The deferred advisories are denial-of-service faults on oversized or malformed input. parse5 reads model output, zod reads saved settings and responses, minimatch reads the user's own patterns. They can freeze the plugin but do not disclose data.

## Decision And Implementation Contract

1. Pin `@modelcontextprotocol/sdk` to 1.32.3. Do not set `redirectPolicy: 'follow'`; it brings the disclosure back.
2. Keep the redirect tests when the transport or the SDK changes.
3. Take zod, parse5 and minimatch as separate changes, parse5 first because its input is the least controlled.

## Acceptance Gates

- [x] Type check, lint, all tests, build and bundle budget
- [x] `tools/obsidian-review` gate
- [x] Live HTTP and stdio connections
- [ ] Windows: connect a stdio server started with `npx`, with a space in an argument
- [ ] Installed Obsidian: OAuth sign-in and token refresh against a real server

## Observed Outside This Scope

The built-in KOSIS preset, `https://kosismcp2026.vercel.app/api/mcp`, answered
402 on 2027-01-02, so that connection currently cannot work.

## Security

No credentials, tokens, account identifiers or vault text were recorded. Test
keys are synthetic.
