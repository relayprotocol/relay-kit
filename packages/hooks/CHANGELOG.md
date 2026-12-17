# @reservoir0x/relay-kit-hooks

## 7.1.10

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2

## 7.1.9

### Patch Changes

- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1

## 7.1.8

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0

## 7.1.7

### Patch Changes

- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1

## 7.1.6

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0

## 7.1.5

### Patch Changes

- Updated dependencies [c9f9362]
- Updated dependencies [97ccb4f]
  - @relayprotocol/relay-sdk@9.1.0

## 7.1.4

### Patch Changes

- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4

## 7.1.3

### Patch Changes

- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3

## 7.1.2

### Patch Changes

- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2

## 7.1.1

### Patch Changes

- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1

## 7.1.0

### Minor Changes

- ddb02c0: `useExecutionStatus` and `queryExecutionStatus` now call `GET /intents/status/v3` instead of `/intents/status/v2`, which is retired on February 23, 2027. The response field `time` is renamed to `updatedAt`, so read `updatedAt` instead. `status` can now also be `submitted`, and failed requests include a `failReason`.

## 7.0.0

### Major Changes

- 9be15f3: `getQuote`, `useQuote`, `queryQuote` and the Swap, Onramp and deposit address widgets now quote with `POST /quote/v3` instead of `POST /quote/v2`, which Relay deprecates on November 25, 2026 and retires on February 23, 2027. See https://docs.relay.link/references/api/api_guides/migrating-to-quote-v3.
  
  **Breaking**
  
  - `/quote/v3` requires authentication. Server-side clients set `apiKey`; browser apps point `baseApiUrl` at a proxy that adds `x-api-key`, as the UI kit already requires for `GET /requests/v3`. Unauthenticated requests fail with `401` and `errorCode: "UNAUTHORIZED_QUOTE"`. `useQuote` now sends the client's `apiKey` when `baseApiUrl` is the Relay API, like `getQuote`.
  - `QuoteBody` no longer accepts `useExternalLiquidity` or `useFallbacks`, and the API rejects any parameter it does not know with `400` and `errorCode: "INVALID_REQUEST_PARAMS"`. Remove them, and any other extra field such as `source`, from `options`. `sponsoredFeeComponents` takes `platform` instead of `relay`, and `QuoteBody` gains `preferredSolverFillCurrency` and `preferredSolverDepositCurrency`.
  - `Execute['fees']` (`QuoteFees`) is the quote/v3 fee breakdown: `execution`, `swap`, `platform`, `app` and `sponsored`, each `{ usd, amount, amountFormatted }` (strings that can be `null`), plus one `currency`. Costs have a negative `usd`. Read `fees.platform` instead of `fees.relayerService` or `details.expandedPriceImpact.relay`, `fees.sponsored` instead of `fees.subsidized`, and the new `Execute['originGas']` instead of `fees.gas`. `fees.relayer` and `fees.relayerGas` are gone, and `details.expandedPriceImpact` is removed; `details.rate` and `details.userBalance` are strings.
  - `Execute['feeSponsorship']` uses the `GET /requests/v3` shape (`relay` is named `platform`, one shared `currency`). `Execute['protocol']` and `Execute['warnings']` (for example `FIXED_RATE_NOT_APPLIED` when a requested `fixedRate` was not applied) are added.
  - A step's `depositAddress` is an object `{ address, type, depositor, depositTxHash, recoveryAddress }` instead of a string; read `depositAddress.address`.
  - `QuoteStepId` is `'deposit' | 'approve' | 'authorize' | 'swap' | 'send'`: `authorize1` and `authorize2` are now both `authorize`. Tell repeated ids apart by position.
  - Quotes return flat steps. `getQuote` returns the new `Quote` type and `useQuote`'s `QuoteResponse` is now `Quote`: each `QuoteStep` carries `status`, `data` and `check` directly, with no `items` array and no `step.requestId`. Read `quote.steps[i].data` instead of `quote.steps[i].items[0].data`, and use the top-level `quote.requestId`. The Onramp widget's `onSuccess` and `onError` now receive a `Quote`.
  
  `execute` and `executeGaslessBatch` take a `Quote`. Execution progress keeps its shape: `onProgress` and the result of `execute` still report steps with `items`. To read a quote's steps in that shape, call the new `normalizeSteps(quote.steps, quote.requestId)` export. Signature steps post to `/execute/permits/v2` and status checks use `/intents/status/v3`, as the quote's steps specify. Hyperliquid deposits now also poll `/intents/status/v3`. `paths` and `routes` add `/quote/v3`, `/execute/permits/v2` and `/requests/exports`, and the quote types derive from the `/quote/v3` schema. `APIError.statusCode` now falls back to the HTTP status when an error body has no `statusCode`, as quote/v3 errors don't, so a `401` no longer reports `500`.

### Patch Changes

- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0

## 6.0.4

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0

## 6.0.3

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0

## 6.0.2

### Patch Changes

- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0

## 6.0.1

### Patch Changes

- 73dd007: Require axios `^1.20.0` in `@relayprotocol/relay-sdk`, `@relayprotocol/relay-kit-hooks` and
  `@relayprotocol/relay-kit-ui`, so installs no longer resolve axios versions with published high
  severity advisories. The bitcoin, ethers, SVM and Tron wallet adapters no longer declare their
  own axios dependency; the ethers adapter's `axios@^0.27.2` is gone from installs.
- Updated dependencies [73dd007]
- Updated dependencies [d7d9ca0]
  - @relayprotocol/relay-sdk@8.0.5

## 6.0.0

### Major Changes

- ab44c08: `useRelayConfig` and `queryRelayConfig` are removed. They called `GET /config/v2`, which retires with no successor on January 28, 2027. Stop calling the endpoint and drop any code that read its response.
- ab44c08: `useTokenPrice` and `queryTokenPrice` now call `GET /currencies/token/price/v2`, and `data.price` is a decimal string instead of a number. Parse it with `Number()` where you do arithmetic and keep the string for display and storage; the Swap and Onramp widgets already do. `GET /currencies/token/price` is deprecated from October 30, 2026 and retires on January 28, 2027. See https://docs.relay.link/references/api/api_guides/migrating-to-token-price-v2.

## 5.1.2

### Patch Changes

- Updated dependencies [48d611d]
- Updated dependencies [aa83dcf]
  - @relayprotocol/relay-sdk@8.0.4

## 5.1.1

### Patch Changes

- Updated dependencies [18d40ba]
  - @relayprotocol/relay-sdk@8.0.3

## 5.1.0

### Minor Changes

- 47134a3: Deposit-address flows now report the request id that owns the active lifecycle. `useDepositAddressStatus` returns a `requestId` alongside `status`, and the Swap Widget's deposit-address modal and the Onramp Widget use it for the transaction link and the `requestId` passed to render props. Previously these used the request id from the quote's deposit step, which is left permanently `pending` when the fill is regenerated against the same deposit address. Analytics `quote_id` and the MoonPay metadata post still reference the quote's request id.

### Patch Changes

- Updated dependencies [3181078]
  - @relayprotocol/relay-sdk@8.0.2

## 5.0.1

### Patch Changes

- Updated dependencies [cbbf9c9]
  - @relayprotocol/relay-sdk@8.0.1

## 5.0.0

### Major Changes

- c7ba781: `paths` and `routes` now track the current Relay API. Three endpoints are gone, request
  amount fields are nullable, and deposit addresses, fee sponsorship and route racing gained
  new options.

  **Breaking**

  - `/execute/swap`, `/requests/{requestId}/signature` and `/requests/{requestId}/signature/v2`
    are removed from `paths` and from the exported `routes` array. Quotes come from
    `POST /quote/v2`. `SwapBreakdown` and `Execute['breakdown']` are unchanged — the SDK now
    declares that shape directly instead of deriving it from `/execute/swap`.
  - On `GET /requests/v2` and `GET /requests/v3`, amount-bearing fields are now `string | null`
    rather than `string | undefined`: `appFees[]` / `paidAppFees[]` (`recipient`, `bps`,
    `amount`, `amountUsd`, `amountUsdCurrent`), `data.fees.*` (`usd`, `amount`,
    `amountFormatted`) and `data.route.*` currency amounts (`amount`, `amountFormatted`,
    `amountUsd`, `minimumAmount`). This reaches `useRequests`, `queryRequests` and
    `useDepositAddressStatus`. Passing one of these into a `string | undefined` slot no longer
    compiles — use `?? undefined`, or widen the receiving type to accept `null`.
  - `ChainVM` gains `'hederavm'`. An exhaustive `switch` over `ChainVM` with a `never`
    fallthrough needs the new case.
  - `GET /config/v2` no longer accepts `currency: "degen"` or `"usdh"`, and `GET /prices/rates`
    no longer returns `DEGEN`. Remove references to those literals; `"ausd"` is now accepted.

  **Added**

  - `GET /deposit-addresses/v2` returns a deposit address with its `deposits` and `sweeps`
    history, and `POST /deposit-addresses/{depositAddressId}/disable/v2` disables one.
    `/quote` and `/quote/v2` responses now carry `requestId` and, on deposit-address steps,
    `depositAddressId`.
  - Quote request options: `subsidizationBps` (share of each sponsored fee component the
    sponsor covers, applied before `maxSubsidizationAmount`), `indicativeQuote`,
    `referencePrice`, `useRouteRacing` and `routeRacingMinUsdSize`. `subsidizationBps` is
    echoed back in `feeSponsorship` on quotes and requests.
  - `GET /requests/v3` accepts a `referrer` filter (requires `apiKey`) and returns `apiKeyName`
    and `blockedAddresses` to the request's creator integrator. `GET /requests/v2` responses
    carry a `deprecation` block with its sunset and successor.
  - `MANUAL_REFUND_REQUIRED` joins `refundFailReason`; `GET /intents/status/v3` now reports
    `failReason` and `refundFailReason`; `GET /withdrawals/status` returns `txHash`;
    `hederavm` joins the chain VM types.

  **Deprecated**

  - The `strict` quote parameter is ignored by `/quote/v2`; deposit-address creation follows
    the requested trade type.

### Patch Changes

- Updated dependencies [c7ba781]
  - @relayprotocol/relay-sdk@8.0.0

## 4.0.4

### Patch Changes

- Updated dependencies [581e9d8]
  - @relayprotocol/relay-sdk@7.0.3

## 4.0.3

### Patch Changes

- Updated dependencies [e9dbac1]
  - @relayprotocol/relay-sdk@7.0.2

## 4.0.2

### Patch Changes

- Updated dependencies [fb843c4]
  - @relayprotocol/relay-sdk@7.0.1

## 4.0.1

### Patch Changes

- 23e4ecf: fix: block token contract addresses in recipient field

## 4.0.0

### Major Changes

- 07dda45: Migrate the Requests API from v2 to v3 (breaking).

  - `useRequests` / `queryRequests` and `useDepositAddressStatus` now call `GET /requests/v3` and return the v3 response shape.
  - `GET /requests/v3` requires a Relay API key (`x-api-key`). Since these hooks run client-side, the key is not sent from Relay Kit — you must point `baseApiUrl` at a proxy that injects `x-api-key` server-side. This is now required to use the UI kit. See the package README.
  - Response shape changes handled across the SDK/hooks/UI: `inTxs[].hash`/`outTxs[].hash` → `txHash`; `data.metadata.currencyIn/currencyOut/currencyGasTopup` removed — currencies for display are now derived from `data.route` (origin `inputCurrency` / destination `outputCurrency`, with `actual` → `quoted` and same-chain fallbacks); `failReason`/`refundFailReason` are `null` instead of `"N/A"`; new `submitted` status.
  - `hash` request filter removed; lookups by transaction hash now use the unified `term` search.
  - `RelayKitProvider` now warns (client-side) when `baseApiUrl` points directly at the Relay API instead of a proxy: a `console.error` if an `apiKey` is also set (it would be exposed in the browser), otherwise a `console.warn` that `/requests/v3` will fail without a proxy. Suppress with `acknowledgeApiKeyExposure: true`.
  - **Removed** the `secureBaseUrl` option from `RelayKitProvider` and the `useSecureBaseUrl` prop from `SwapWidget`. All Relay API traffic now flows through the single `baseApiUrl`, which must be a proxy — the proxy is responsible for any gas-sponsorship logic (and injecting `x-api-key`) server-side.

### Patch Changes

- Updated dependencies [07dda45]
  - @relayprotocol/relay-sdk@7.0.0

## 3.0.24

### Patch Changes

- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory
- Updated dependencies [0020895]
  - @relayprotocol/relay-sdk@6.1.3

## 3.0.23

### Patch Changes

- Updated dependencies [88a63b6]
- Updated dependencies [88a63b6]
  - @relayprotocol/relay-sdk@6.1.2

## 3.0.22

### Patch Changes

- Updated dependencies [ce4d192]
  - @relayprotocol/relay-sdk@6.1.1

## 3.0.21

### Patch Changes

- Updated dependencies [4711f4b]
  - @relayprotocol/relay-sdk@6.1.0

## 3.0.20

### Patch Changes

- Updated dependencies [bb7b1bb]
  - @relayprotocol/relay-sdk@6.0.1

## 3.0.19

### Patch Changes

- Updated dependencies [4149ded]
- Updated dependencies [b61e540]
  - @relayprotocol/relay-sdk@6.0.0

## 3.0.18

### Patch Changes

- Updated dependencies [1fc8190]
  - @relayprotocol/relay-sdk@5.2.8

## 3.0.17

### Patch Changes

- Updated dependencies [eab4c8f]
  - @relayprotocol/relay-sdk@5.2.7

## 3.0.16

### Patch Changes

- Updated dependencies [a443358]
  - @relayprotocol/relay-sdk@5.2.6

## 3.0.15

### Patch Changes

- Updated dependencies [ef54ef1]
  - @relayprotocol/relay-sdk@5.2.5

## 3.0.14

### Patch Changes

- Updated dependencies [670737f]
- Updated dependencies [0eedcc1]
  - @relayprotocol/relay-sdk@5.2.4

## 3.0.13

### Patch Changes

- Updated dependencies [eeb4695]
  - @relayprotocol/relay-sdk@5.2.3

## 3.0.12

### Patch Changes

- 8d8aa50: Sync api types and add depositing step to deposit address status
- Updated dependencies [8d8aa50]
  - @relayprotocol/relay-sdk@5.2.2

## 3.0.11

### Patch Changes

- ad4f08c: Add default stale time to useTokenPrice hook

## 3.0.10

### Patch Changes

- 2f0d6de: Fix minor errors
- 7b351ab: Fix async errors not caught
- Updated dependencies [7b351ab]
  - @relayprotocol/relay-sdk@5.2.1

## 3.0.9

### Patch Changes

- Updated dependencies [144f7a4]
  - @relayprotocol/relay-sdk@5.2.0

## 3.0.8

### Patch Changes

- Updated dependencies [f851b3c]
  - @relayprotocol/relay-sdk@5.1.1

## 3.0.7

### Patch Changes

- 448ec7c: Refactor deposit address transaction tracking to use requests API

## 3.0.6

### Patch Changes

- Updated dependencies [56123ee]
  - @relayprotocol/relay-sdk@5.1.0

## 3.0.5

### Patch Changes

- Updated dependencies [0f0ad9f]
- Updated dependencies [7acfaed]
  - @relayprotocol/relay-sdk@5.0.3

## 3.0.4

### Patch Changes

- Updated dependencies [efa0aae]
- Updated dependencies [b86a59d]
  - @relayprotocol/relay-sdk@5.0.2

## 3.0.3

### Patch Changes

- Updated dependencies [9d7aab2]
  - @relayprotocol/relay-sdk@5.0.1

## 3.0.2

### Patch Changes

- 7d8cfef: Move configureViemChain, configureDynamicChains, and fetchChainConfigs to new /chain-utils subpath to reduce bundle size
- Updated dependencies [7d8cfef]
  - @relayprotocol/relay-sdk@5.0.0

## 3.0.1

### Patch Changes

- Updated dependencies [dd3f0c2]
  - @relayprotocol/relay-sdk@4.0.1

## 3.0.0

### Major Changes

- f544c1d: Upgrade to quote/v2 api

### Patch Changes

- Updated dependencies [f544c1d]
  - @relayprotocol/relay-sdk@4.0.0

## 2.0.10

### Patch Changes

- Updated dependencies [2519846]
- Updated dependencies [b1dbfb7]
  - @relayprotocol/relay-sdk@3.2.0

## 2.0.9

### Patch Changes

- Updated dependencies [1ed92a5]
  - @relayprotocol/relay-sdk@3.1.1

## 2.0.8

### Patch Changes

- Updated dependencies [5108307]
  - @relayprotocol/relay-sdk@3.1.0

## 2.0.7

### Patch Changes

- Updated dependencies [028701b]
  - @relayprotocol/relay-sdk@3.0.1

## 2.0.6

### Patch Changes

- Updated dependencies [d38abdf]
  - @relayprotocol/relay-sdk@3.0.0

## 2.0.5

### Patch Changes

- Updated dependencies [5135cd1]
  - @relayprotocol/relay-sdk@2.4.6

## 2.0.4

### Patch Changes

- Updated dependencies [e3a9e1d]
- Updated dependencies [967e95b]
  - @relayprotocol/relay-sdk@2.4.5

## 2.0.3

### Patch Changes

- Updated dependencies [7b8f325]
  - @relayprotocol/relay-sdk@2.4.4

## 2.0.2

### Patch Changes

- 622c094: Fix base url for query quote function

## 2.0.1

### Patch Changes

- Updated dependencies [dd8a006]
  - @relayprotocol/relay-sdk@2.4.3

## 2.0.0

### Major Changes

- 581937b: Upgrade to React 19

## 1.13.0

### Minor Changes

- 2ad3c52: Update relay branding

### Patch Changes

- Updated dependencies [2ad3c52]
  - @relayprotocol/relay-sdk@2.4.2

## 0.0.0-canary-20250822183549

### Patch Changes

- 4395d49: Fix Unverified modal buttons
- Updated dependencies [4395d49]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250822183549

## 0.0.0-canary-20250822181909

### Patch Changes

- cd12eb9: Implement final share link
- Updated dependencies [cd12eb9]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250822181909

## 0.0.0-canary-20250820191554

### Patch Changes

- 7badf0a: Sync with main branch
- Updated dependencies [7badf0a]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250820191554

## 0.0.0-canary-20250820191315

### Patch Changes

- e3566e9: Sync with the latest main branch
- Updated dependencies [e3566e9]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250820191315

## 0.0.0-canary-20250814020954

### Patch Changes

- 1d46491: Rebuild canary build
- Updated dependencies [1d46491]
  - @reservoir0x/relay-sdk@0.0.0-canary-20250814020954

## 0.0.0-canary-20250813132716

### Patch Changes

- Updated dependencies [ef840d0]
  - @reservoir0x/relay-sdk@0.0.0-canary-20250813132716

## 1.12.1

### Patch Changes

- fd0b328: Add gas sponsorship functionality
- Updated dependencies [fd0b328]
  - @relayprotocol/relay-sdk@2.4.1

## 1.12.0

### Minor Changes

- 6400542: Add websocket support and refactor executeSteps

### Patch Changes

- Updated dependencies [6400542]
  - @reservoir0x/relay-sdk@2.4.0

## 1.11.3

### Patch Changes

- Updated dependencies [1a88de0]
  - @reservoir0x/relay-sdk@2.3.2

## 1.11.2

### Patch Changes

- Updated dependencies [d1aeceb]
  - @reservoir0x/relay-sdk@2.3.1

## 1.11.1

### Patch Changes

- 7985e6b: Add relay trending tokens to token selector

## 1.11.0

### Minor Changes

- aee47ea: Upgrade viem to >=2.26.0

### Patch Changes

- Updated dependencies [aee47ea]
  - @reservoir0x/relay-sdk@2.3.0

## 1.10.6

### Patch Changes

- Updated dependencies [3dbf1be]
  - @reservoir0x/relay-sdk@2.2.0

## 1.10.5

### Patch Changes

- Updated dependencies [9e35bcd]
  - @reservoir0x/relay-sdk@2.1.3

## 1.10.4

### Patch Changes

- 3471571: Remove referrer from requests api calls

## 1.10.3

### Patch Changes

- 1da754c: Allow headers to be configured from query functions

## 1.10.2

### Patch Changes

- 1d8da8a: Update endpoints
- Updated dependencies [1d8da8a]
- Updated dependencies [6049aa6]
  - @reservoir0x/relay-sdk@2.1.2

## 1.10.1

### Patch Changes

- Updated dependencies [8b4754a]
  - @reservoir0x/relay-sdk@2.1.1

## 1.10.0

### Minor Changes

- bb63fc9: Deduplicate request IDs

### Patch Changes

- Updated dependencies [bb63fc9]
- Updated dependencies [758f8a7]
  - @reservoir0x/relay-sdk@2.1.0

## 1.9.13

### Patch Changes

- Updated dependencies [dd0f93c]
  - @reservoir0x/relay-sdk@2.0.3

## 1.9.12

### Patch Changes

- Updated dependencies [e169c87]
  - @reservoir0x/relay-sdk@2.0.2

## 1.9.11

### Patch Changes

- dab775f: Lock viem version to patch only to avoid breaking changes
- Updated dependencies [dab775f]
  - @reservoir0x/relay-sdk@2.0.1

## 1.9.10

### Patch Changes

- Updated dependencies [5759fd0]
  - @reservoir0x/relay-sdk@2.0.0

## 1.9.9

### Patch Changes

- Updated dependencies [e5d8e39]
  - @reservoir0x/relay-sdk@1.8.1

## 1.9.8

### Patch Changes

- Updated dependencies [d430ab3]
  - @reservoir0x/relay-sdk@1.8.0

## 1.9.7

### Patch Changes

- Updated dependencies [ee3693a]
  - @reservoir0x/relay-sdk@1.7.4

## 1.9.6

### Patch Changes

- 052745e: Add a quoteRequestId when requests and receiving a quote
- fe54a20: Improve quote and swap analytics
- Updated dependencies [bc85ead]
  - @reservoir0x/relay-sdk@1.7.3

## 1.9.5

### Patch Changes

- Updated dependencies [4fb4ac3]
  - @reservoir0x/relay-sdk@1.7.2

## 1.9.4

### Patch Changes

- Updated dependencies [effd487]
- Updated dependencies [af85e2a]
  - @reservoir0x/relay-sdk@1.7.1

## 1.9.3

### Patch Changes

- 6940a55: Gas top up functionality
- Updated dependencies [6940a55]
  - @reservoir0x/relay-sdk@1.7.0

## 1.9.2

### Patch Changes

- 293486b: Add additional refund reason messaging
- Updated dependencies [293486b]
  - @reservoir0x/relay-sdk@1.6.15

## 1.9.1

### Patch Changes

- Updated dependencies [b2782e9]
  - @reservoir0x/relay-sdk@1.6.14

## 1.9.0

### Minor Changes

- bf8dbdb: Breaking Changes:

  - `relay-kit-hooks`: Updated `useTokenLists` hook to use `/currencies/v2` API with new response structure
  - `relay-kit-ui`: Redesigned token selector component with improved architecture
    - Removed chain selector in favor of unified token selector component
    - Removed `defaultToToken` and `defaultFromToken` props
    - Added `toToken`, `setToToken`, `fromToken`, `setFromToken` props
    - Added `disableInputAutoFocus` and `popularChainIds` configuration options

  These changes improve token selection UX, provide better state management, and enable more flexible chain configuration.

### Patch Changes

- Updated dependencies [bf8dbdb]
  - @reservoir0x/relay-sdk@1.6.13

## 1.8.8

### Patch Changes

- Updated dependencies [66b8de8]
  - @reservoir0x/relay-sdk@1.6.12

## 1.8.7

### Patch Changes

- Updated dependencies [0af5808]
  - @reservoir0x/relay-sdk@1.6.11

## 1.8.6

### Patch Changes

- Updated dependencies [769d648]
  - @reservoir0x/relay-sdk@1.6.10

## 1.8.5

### Patch Changes

- bc77582: Add scripts for statically bundling versions
- Updated dependencies [bc77582]
- Updated dependencies [cdc8d92]
  - @reservoir0x/relay-sdk@1.6.9

## 1.8.4

### Patch Changes

- Updated dependencies [3993eb3]
  - @reservoir0x/relay-sdk@1.6.8

## 1.8.3

### Patch Changes

- Updated dependencies [f1f6d42]
  - @reservoir0x/relay-sdk@1.6.7

## 1.8.2

### Patch Changes

- 7a675e3: Swallow useQuote error if onError handler is passed
- Updated dependencies [b0d1c88]
  - @reservoir0x/relay-sdk@1.6.6

## 1.8.1

### Patch Changes

- Updated dependencies [e0133b1]
  - @reservoir0x/relay-sdk@1.6.5

## 1.8.0

### Minor Changes

- df2820a: Remove usePrice hook, queryPrice action, and PriceResponse type

### Patch Changes

- Updated dependencies [0ccd0d7]
  - @reservoir0x/relay-sdk@1.6.4

## 1.7.2

### Patch Changes

- Updated dependencies [a601dfa]
  - @reservoir0x/relay-sdk@1.6.3

## 1.7.1

### Patch Changes

- Updated dependencies [1bf4aa7]
- Updated dependencies [4215d2e]
  - @reservoir0x/relay-sdk@1.6.2

## 1.7.0

### Minor Changes

- dc81aac: OnrampWidget and useTokenPrice hook

## 1.6.1

### Patch Changes

- Updated dependencies [5a9208f]
  - @reservoir0x/relay-sdk@1.6.1

## 1.6.0

### Minor Changes

- 3ae98ed: Add support for batch transactions

### Patch Changes

- 80aba91: Add support for EIP-5792 batch transactions
- Updated dependencies [3ae98ed]
- Updated dependencies [80aba91]
  - @reservoir0x/relay-sdk@1.6.0

## 1.5.0

### Minor Changes

- 1effc86: Upgrade viem peer dependency

### Patch Changes

- Updated dependencies [1effc86]
  - @reservoir0x/relay-sdk@1.5.0

## 1.4.16

### Patch Changes

- 9928dbc: Add quote_error analytics event

## 1.4.15

### Patch Changes

- Updated dependencies [7d6f035]
- Updated dependencies [f81fbfa]
  - @reservoir0x/relay-sdk@1.4.10

## 1.4.14

### Patch Changes

- Updated dependencies [2b257cd]
  - @reservoir0x/relay-sdk@1.4.9

## 1.4.13

### Patch Changes

- 91e7d85: Fix useRequests base url

## 1.4.12

### Patch Changes

- 1a593b5: feat: optimize usePrice hook to skip invalid canonical routes

## 1.4.11

### Patch Changes

- 561b396: Deposit Address fallback functionality

## 1.4.10

### Patch Changes

- Updated dependencies [bb5a8d0]
  - @reservoir0x/relay-sdk@1.4.8

## 1.4.9

### Patch Changes

- Updated dependencies [a52745f]
  - @reservoir0x/relay-sdk@1.4.7

## 1.4.8

### Patch Changes

- 1c68705: Fix usePrice error handling

## 1.4.7

### Patch Changes

- Updated dependencies [69df434]
  - @reservoir0x/relay-sdk@1.4.6

## 1.4.6

### Patch Changes

- Updated dependencies [0292590]
  - @reservoir0x/relay-sdk@1.4.5

## 1.4.5

### Patch Changes

- Updated dependencies [2ea4fde]
  - @reservoir0x/relay-sdk@1.4.4

## 1.4.4

### Patch Changes

- Updated dependencies [3dd7177]
  - @reservoir0x/relay-sdk@1.4.3

## 1.4.3

### Patch Changes

- Updated dependencies [631f997]
  - @reservoir0x/relay-sdk@1.4.2

## 1.4.2

### Patch Changes

- f18951c: Fetch price and quote in parallel to improve price accuracy in SwapWidget

## 1.4.1

### Patch Changes

- Updated dependencies [6237949]
  - @reservoir0x/relay-sdk@1.4.1

## 1.4.0

### Minor Changes

- d3f975d: Remove automatic refresh of quote data after execution in useQuote hook

### Patch Changes

- Updated dependencies [07917f6]
  - @reservoir0x/relay-sdk@1.4.0

## 1.3.4

### Patch Changes

- Updated dependencies [2134530]
  - @reservoir0x/relay-sdk@1.3.4

## 1.3.3

### Patch Changes

- Updated dependencies [3f88d12]
  - @reservoir0x/relay-sdk@1.3.3

## 1.3.2

### Patch Changes

- Updated dependencies [277bfc5]
  - @reservoir0x/relay-sdk@1.3.2

## 1.3.1

### Patch Changes

- Updated dependencies [2c38afe]
  - @reservoir0x/relay-sdk@1.3.1

## 1.3.0

### Minor Changes

- a8215cf: Abstract txs in Adapted Wallet + new Solana Adapter

### Patch Changes

- Updated dependencies [a8215cf]
  - @reservoir0x/relay-sdk@1.3.0

## 1.2.5

### Patch Changes

- Updated dependencies [41feac9]
  - @reservoir0x/relay-sdk@1.2.2

## 1.2.4

### Patch Changes

- 7a084fa: New swap widget ui
- Updated dependencies [7a084fa]
  - @reservoir0x/relay-sdk@1.2.1

## 1.2.3

### Patch Changes

- Updated dependencies [9e14a17]
  - @reservoir0x/relay-sdk@1.2.0

## 1.2.2

### Patch Changes

- Updated dependencies [78c6ed0]
  - @reservoir0x/relay-sdk@1.1.2

## 1.2.1

### Patch Changes

- Updated dependencies [28ed450]
  - @reservoir0x/relay-sdk@1.1.1

## 1.2.0

### Minor Changes

- b9db008: Upgrade /requests api to /requests/v2

## 1.1.0

### Minor Changes

- 105d1b8: Switch from execute/swap to quote api

### Patch Changes

- Updated dependencies [c158099]
- Updated dependencies [105d1b8]
  - @reservoir0x/relay-sdk@1.1.0

## 1.0.19

### Patch Changes

- Updated dependencies [b342c8d]
  - @reservoir0x/relay-sdk@1.0.13

## 1.0.18

### Patch Changes

- Updated dependencies [ec9b20f]
  - @reservoir0x/relay-sdk@1.0.12

## 1.0.17

### Patch Changes

- Updated dependencies [92b9c71]
  - @reservoir0x/relay-sdk@1.0.11

## 1.0.16

### Patch Changes

- fac3415: Fix chain widget testnet configuration

## 1.0.15

### Patch Changes

- Add review quote step, refactor modal renderers
- 2d22eec: Add usePrice hook
- Updated dependencies
- Updated dependencies [2d22eec]
  - @reservoir0x/relay-sdk@1.0.10

## 1.0.14

### Patch Changes

- Updated dependencies [3648ec3]
- Updated dependencies [be74a6a]
  - @reservoir0x/relay-sdk@1.0.9

## 1.0.13

### Patch Changes

- Updated dependencies [1e83361]
  - @reservoir0x/relay-sdk@1.0.8

## 1.0.12

### Patch Changes

- 4335c35: Add tests and fix global axios instance
- Updated dependencies [4335c35]
  - @reservoir0x/relay-sdk@1.0.7

## 1.0.11

### Patch Changes

- 5c1a210: Fix source getting overriden in useQuote hook

## 1.0.10

### Patch Changes

- ec5e68e: Fix useQuote hook source

## 1.0.9

### Patch Changes

- Updated dependencies [5184197]
  - @reservoir0x/relay-sdk@1.0.6

## 1.0.8

### Patch Changes

- 1945809: Move wallet chain id check to further in the flow
- Updated dependencies [1945809]
  - @reservoir0x/relay-sdk@1.0.5

## 1.0.7

### Patch Changes

- 813be48: Add onSuccess and onError callbacks for SwapWidget

## 1.0.6

### Patch Changes

- Updated dependencies [6b5015b]
  - @reservoir0x/relay-sdk@1.0.4

## 1.0.5

### Patch Changes

- 2922c29: Add useRelayConfig hook
- Updated dependencies [772b657]
  - @reservoir0x/relay-sdk@1.0.3

## 1.0.4

### Patch Changes

- ce46e72: Strip layers from generated ui kit stylesheet
- Updated dependencies [ce46e72]
  - @reservoir0x/relay-sdk@1.0.2

## 1.0.3

### Patch Changes

- 592feb1: Make tanstack query a peer dependency

## 1.0.2

### Patch Changes

- 2c6d3da: Fix esm import errors

## 1.0.1

### Patch Changes

- 4a55654: Fix deploy script
- Updated dependencies [4a55654]
  - @reservoir0x/relay-sdk@1.0.1

## 1.0.0

### Major Changes

- ba72406: Refactor SDK to simplify, add ui packages

### Patch Changes

- Updated dependencies [ba72406]
  - @reservoir0x/relay-sdk@1.0.0
