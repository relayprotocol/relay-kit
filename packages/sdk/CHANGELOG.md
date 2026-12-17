# @reservoir0x/relay-sdk

## 9.3.2

### Patch Changes

- 11c03bf: `isEOA` on wallets from `adaptViemWallet` no longer prints cache and RPC debug messages such as `FETCHING BALANCE FROM RPC` to the console on every EOA check. Its result, its two-minute cache of code, balance and nonce lookups, and its fallbacks when a lookup fails are unchanged.
- cbed9f2: The `/quote/v3` response types now include `metadata.rwa` (`{ assetType, issuer }`) on every quote currency, including `fees.currency`, `details.currencyIn`, `details.currencyOut` and the route legs. The API sets it when a currency is a tokenized real-world asset and omits it otherwise, matching `/currencies/v2`.
- 64a57ae: [internal] Share the transaction hash updates, state snapshot and status control type across the SDK's websocket status handlers. Behavior is unchanged.

## 9.3.1

### Patch Changes

- 27a9756: `execute` now logs a failed step's error once through the client logger. Before, an error in the second or later step of a multi-step quote, such as the swap after an approval, was logged again at every earlier step, so logs collected through the `logger` option counted one failure two or more times.

## 9.3.0

### Minor Changes

- f13bf0a: `claimAppFees` now claims through `POST /app-fees/{wallet}/claim/v2`. The wallet signs the claim's recipient, amount, chain, currency and expiry as EIP-712 typed data instead of a bare claim id, so the signing prompt shows what is being claimed and where it goes. The function's parameters and return value are unchanged. The deprecated `POST /app-fees/{wallet}/claim` endpoint retires on January 13, 2027, so upgrade before then to keep claiming app fees.

## 9.2.1

### Patch Changes

- 378c137: Export `WalletTransactionReceipt`, the union of every receipt type an adapter's `handleConfirmTransactionStep` can return (EVM, SVM, Tron, TON, Lighter, XRP and Atlas). `AdaptedWallet`, `Execute` step item receipts and `TransactionConfirmationError.receipt` now use it, so their types are unchanged. The individual receipt types are still exported.

## 9.2.0

### Minor Changes

- d4cfc86: Add Zero / Atlas origin support: new `@relayprotocol/relay-atlas-wallet-adapter` package exporting `adaptAtlasWallet`, which wraps a viem `WalletClient` so an EVM wallet can sign and submit the `atlasRawTransfer` deposit step returned for Atlas (`33003`) quotes. The SDK adds the `atlasRawTransfer` step item type and an `AtlasReceipt` confirmation type.

## 9.1.0

### Minor Changes

- c9f9362: Stop marking a swap as failed when the transaction receipt can't be fetched (an RPC rate limit, 5xx, timeout or flaky node on any chain); Relay's status check now decides the outcome. A step still fails right away when the receipt shows a revert or the wallet adapter confirms an on-chain failure, which adapters now report with the new `TransactionFailedError` export (the SVM, Tron, TON, Lighter and XRP adapters throw it). While the status websocket is connected, a receipt error no longer starts status polling: the SDK keeps waiting on the websocket and checks the status once when the polling window ends, failing with `DepositTransactionTimeoutError` only if Relay hasn't seen the deposit. `handleConfirmTransactionStep` takes an optional `AbortSignal`, which the viem adapter uses to stop polling for the receipt once Relay's status (websocket or polling) shows it has seen the deposit.

### Patch Changes

- 97ccb4f: Retry the deposit or approval without `maxFeePerGas` and `maxPriorityFeePerGas` when the wallet rejects it with "the current network does not support EIP-1559" (seen with MetaMask on BNB Chain, Polygon and Elysium), so the wallet estimates the fees instead of the transaction failing.

## 9.0.4

### Patch Changes

- aa0c8c4: `executeSteps` now logs a warning when a `gasLimit` step option (such as `depositGasLimit`) is set and the wallet batches the approval and deposit with EIP-5792, since the limit is not applied to batched transactions.

## 9.0.3

### Patch Changes

- f05b882: `executeOrder` now returns the order from the `POST /orders/{orderId}/signature` response and reads `GET /orders` again only when that response has no order. An empty read no longer makes `executeOrder` fail for an order its signature opened. `executeOrder` and `signOrder` now return only an order whose `id` matches the requested order. Signature step items expose the order a step post returns as `order`.

## 9.0.2

### Patch Changes

- df832df: `CustomAddressModal` now warns when it cannot verify that a Solana or Eclipse recipient is a wallet (the destination RPC errors, times out, or is not configured), and requires the user to tick "I confirm this is a wallet address" before saving it. Confirmed token accounts are still blocked. `isSolanaTokenAccount` now throws on a malformed `getAccountInfo` response instead of returning `false`.

## 9.0.1

### Patch Changes

- 598e410: Report why Hyperliquid rejected a deposit: when `https://api.hyperliquid.xyz/exchange` rejects a signed action, `execute` now throws an `APIError` whose message includes Hyperliquid's reason, such as `Failed to send signature to HyperLiquid: Insufficient balance for withdrawal`, with the raw response on `rawError`. Previously it threw a bare string, so `error.message` and the step's `error` were `undefined`.
- 821a5f3: `/quote/v3` now returns `details.totalImpact` and `details.swapImpact` as `null` when the input or output token has no USD price, and the SDK's quote types now allow `null` for both. The swap widget no longer shows an empty `()` next to the output amount for these quotes, and the Price Impact row and its tooltip show "Unavailable" instead of a blank value.

## 9.0.0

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

## 8.3.0

### Minor Changes

- 31ecc74: Rename `Order.latestCheck` to `Order.latestPriceCheck` to match the field the Orders API returns; read `latestPriceCheck` instead, since `latestCheck` is never set. Its shape (`OrderPriceCheck`: `marketPrice`, `allInPrice`, `reason`, `checkedAt`) is unchanged. `reason` names the first thing that stopped a fill, checked in this order: `insufficient_balance`, `insufficient_allowance`, `no_route`, then `price_not_reached`; it is null when nothing did.
- 31ecc74: The limit order types (`Order`, `CreateOrderBody`, `GetOrdersQuery`, `GetOrdersResponse` and the `Order*` enums) are now derived from the Relay API's OpenAPI spec, so they follow the API as it changes. `Order.closestPriceCheck` (`OrderPriceCheck`) is new: the check whose all-in price came closest to `targetPrice`, null until a check has an all-in price. `Order.fees` is now typed with `gas`, `relayer`, `relayerGas`, `relayerService`, `app` and `subsidized` instead of `Record<string, unknown>`, and `GetOrdersResponse` adds `status` and `txHashes`, returned when the query has an `orderId`. The API types also add the `/orders`, `/kyc/sessions`, `/kyc/status` and `/published-requests` endpoints and drop `/prices/rates`, which is no longer in the API spec.

## 8.2.0

### Minor Changes

- cee4941: Align the limit order types with the Orders API. `Order.cancelReason` is renamed to `Order.cancellationReason`; read the new name instead. `OrderOutcome` is now `filled`, `cancelled` or `expired`: an order whose funds were sent back closes as `cancelled` or `expired` and shows the amount in `refundedAmount`, so code that checked for `refunded`, `withdrawn` or `failed` should check `refundedAmount` instead. `Order.requiredAction` (`compliance_review` or `manual_refund`, typed as `OrderRequiredAction`) says what Relay has to do while an order is `requires_action`, and `OrderCreateErrorCode` adds `MAX_OPEN_ORDER_PAIRS_REACHED`. `signOrder` and `executeOrder` now treat a `409 ORDER_ALREADY_SIGNED`, returned when a signature the order was already opened with is posted again, as success and return the order as it is now; `executeOrder` then sends a last `onProgress` update with the signature step complete.

## 8.1.0

### Minor Changes

- 2e00e6b: `executeSteps` now also runs quote/v3-style flat steps, where `status`, `data` and `check` sit on the step instead of in `items`, alongside the legacy `items` steps. Flat steps are converted to the `items` shape before execution, so `onProgress` and the returned steps keep the shape they have today, and a flat step without a `requestId` takes the response's top-level `requestId`. The `FlatExecuteStep` type is exported.
- 2e00e6b: Add limit order actions for the Orders API: `createOrder` (`POST /orders`, with an optional `idempotencyKey` sent as `Idempotency-Key`), `getOrders` (`GET /orders`), `signOrder` (`POST /orders/:orderId/signature`), `cancelOrder` (`POST /orders/:orderId/cancel`, soft by default, `onchain` for the Permit2 nonce invalidation) and `executeOrder`. Given a `wallet`, `createOrder` and `cancelOrder` also run the order's steps (Permit2 approval, order signature, on-chain cancel) and report progress through `onProgress`; `executeOrder` resumes the steps of an order read with `getOrders`. Types such as `Order`, `OrderStatus` and `CreateOrderBody` are exported.
- 138f30e: Add XRP support: new `@relayprotocol/relay-xrp-wallet-adapter` package exporting `adaptXrpWallet`, which sends native XRP deposits as XRPL Payments through a wallet-supplied `sendTransaction` callback and confirms them over JSON-RPC (configurable with `rpcUrl`). The SDK adds the `XrpReceipt` type and XRP fields on transaction step data, and the UI kit now accepts `xrpvm` in `supportedWalletVMs` and lists XRP as an origin chain when an XRP wallet is supported.

### Patch Changes

- 7ff99e9: Signature post and status check endpoints from API responses must stay on the configured `baseApiUrl` origin; executions with an endpoint that resolves to another host now fail. `isRelayApiUrl` compares origins instead of string prefixes, so the API key is only sent to the Relay API.
- 1d64f9a: Set `checkStatus` to `failure` on a signature step item when the status check reports `failure`, as the refund branch and the transaction and websocket paths already do. Previously the item kept `pending` (or no status) after the step failed.
- be8501c: Stop signature steps from polling on after the status check reports `failure` or `refund`. A `failure` whose `details` did not contain "Transaction failed" was retried until the polling limit and then surfaced as a generic "Failed to get an ok response" timeout, and a `refund` was never treated as final. `execute` now rejects on the first such status, with the reported `details` for a failure and "Transaction failed: Refunded" (so `refunded` is set) for a refund, matching transaction steps.

## 8.0.5

### Patch Changes

- 73dd007: Require axios `^1.20.0` in `@relayprotocol/relay-sdk`, `@relayprotocol/relay-kit-hooks` and
  `@relayprotocol/relay-kit-ui`, so installs no longer resolve axios versions with published high
  severity advisories. The bitcoin, ethers, SVM and Tron wallet adapters no longer declare their
  own axios dependency; the ethers adapter's `axios@^0.27.2` is gone from installs.
- d7d9ca0: Update API types to the latest Relay API: add the `atlasvm` chain VM type to `ChainVM`, add types for new endpoints (`/currencies/classifications`, `/withdrawals/balances`, `/access-tokens`, `/protocol/executions/{id}`, `/protocol/transfers`), and mark the canonical+ and fallback route quote options as deprecated, since the API now ignores them. Removes types for the `/conduit/install` endpoint.

## 8.0.4

### Patch Changes

- 48d611d: Block Lighter chains as an origin, add Lighter placeholder addresses, and resolve Lighter accounts against each Lighter chain's own API
- aa83dcf: Show an unsupported chain error instead of the locked-wallet message when a wallet rejects wallet_addEthereumChain

## 8.0.3

### Patch Changes

- 18d40ba: fix: block Solana token accounts in recipient field

## 8.0.2

### Patch Changes

- 3181078: Surface the origin tx hash with a pending status for HyperCore origins as soon as the send lands on Hyperliquid, instead of waiting for the first Relay status that carries one.

## 8.0.1

### Patch Changes

- cbbf9c9: Fix Tron swap UX in the TRX/USDT flow. Tron balances now read from TronGrid's
  fullnode endpoints (`wallet/getaccount`, `wallet/triggerconstantcontract`)
  instead of the solidity node, so they reflect a completed swap without waiting
  roughly a minute for solidification or needing a manual refresh.
  `adaptTronWallet` confirms transactions with `getUnconfirmedTransactionInfo`,
  which returns the receipt seconds after inclusion, so a successful approval no
  longer hangs or reports a false "Transaction confirmation timed out".

  Same-chain swaps that the solver has to fill — Tron TRX/USDT, deposit-address
  routes, and forced solver execution — now show the cross-chain pending states
  and wait for the fill to be confirmed before reporting success. Previously any
  route whose origin and destination chain ids matched was assumed to settle with
  the user's own transaction. The new `isSolverFilledStep` export identifies these
  routes from the step the API returns.

## 8.0.0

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

## 7.0.3

### Patch Changes

- 581e9d8: Fix swap showing an error after already succeeding. When the websocket confirmed a request as successful, step execution stayed blocked on the RPC receipt lookup; if that RPC call then failed, executeSteps rejected with a TransactionConfirmationError and the swap widget flipped from Success to Error. Websocket success now resolves the step directly, late receipt errors are ignored once the backend has confirmed success, and the transaction modal no longer downgrades a Success state to Error.

## 7.0.2

### Patch Changes

- e9dbac1: Add XRP dead address and include the Tron, Zero and XRP dead addresses in isDeadAddress

## 7.0.1

### Patch Changes

- fb843c4: Sync SDK types

## 7.0.0

### Major Changes

- 07dda45: Migrate the Requests API from v2 to v3 (breaking).

  - `useRequests` / `queryRequests` and `useDepositAddressStatus` now call `GET /requests/v3` and return the v3 response shape.
  - `GET /requests/v3` requires a Relay API key (`x-api-key`). Since these hooks run client-side, the key is not sent from Relay Kit — you must point `baseApiUrl` at a proxy that injects `x-api-key` server-side. This is now required to use the UI kit. See the package README.
  - Response shape changes handled across the SDK/hooks/UI: `inTxs[].hash`/`outTxs[].hash` → `txHash`; `data.metadata.currencyIn/currencyOut/currencyGasTopup` removed — currencies for display are now derived from `data.route` (origin `inputCurrency` / destination `outputCurrency`, with `actual` → `quoted` and same-chain fallbacks); `failReason`/`refundFailReason` are `null` instead of `"N/A"`; new `submitted` status.
  - `hash` request filter removed; lookups by transaction hash now use the unified `term` search.
  - `RelayKitProvider` now warns (client-side) when `baseApiUrl` points directly at the Relay API instead of a proxy: a `console.error` if an `apiKey` is also set (it would be exposed in the browser), otherwise a `console.warn` that `/requests/v3` will fail without a proxy. Suppress with `acknowledgeApiKeyExposure: true`.
  - **Removed** the `secureBaseUrl` option from `RelayKitProvider` and the `useSecureBaseUrl` prop from `SwapWidget`. All Relay API traffic now flows through the single `baseApiUrl`, which must be a proxy — the proxy is responsible for any gas-sponsorship logic (and injecting `x-api-key`) server-side.

## 6.1.3

### Patch Changes

- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory

## 6.1.2

### Patch Changes

- 88a63b6: Fix BTC dead address preview error
- 88a63b6: Fix bitcoin dead address

## 6.1.1

### Patch Changes

- ce4d192: Fix BTC dead address preview error

## 6.1.0

### Minor Changes

- 4711f4b: Add TON support: new `@relayprotocol/relay-ton-wallet-adapter` package exporting `adaptTonWallet`, plus `tonvm` support across the SDK (vmType, TON receipt, transaction step messages, dead address) and UI kit (native TON balance, token selector).

## 6.0.1

### Patch Changes

- bb7b1bb: Convert `convertViemChainToRelayChain` from an arrow function to a function declaration (no behavior change).

## 6.0.0

### Major Changes

- 4149ded: Remove Sui support

### Patch Changes

- b61e540: Fix native TRX handling on Tron: forward call_value on the deposit transaction (was sending 0 TRX) and fix the native-TRX sentinel address (the wrong sentinel made native TRX fall through to a failing balanceOf call).

## 5.2.8

### Patch Changes

- 1fc8190: Add TON dead address

## 5.2.7

### Patch Changes

- eab4c8f: Add testnet ws

## 5.2.6

### Patch Changes

- a443358: Sync api types

## 5.2.5

### Patch Changes

- ef54ef1: Sync api types

## 5.2.4

### Patch Changes

- 670737f: lighter sdk adapter
- 0eedcc1: add disableCapabilitiesCheck option to skip wallet.getCapabilities

## 5.2.3

### Patch Changes

- eeb4695: Support atomic batching for zero-reset approval swap flows (e.g. USDT on Ethereum). `canBatchTransactions` and `prepareBatchTransaction` now accept any number of leading `approve` steps before the terminal `swap`/`deposit`, so wallets that support EIP-5792 collapse the `approve(0) → approve(amount) → swap` sequence into a single `wallet_sendCalls` instead of three separate prompts.

## 5.2.2

### Patch Changes

- 8d8aa50: Sync api types and add depositing step to deposit address status

## 5.2.1

### Patch Changes

- 7b351ab: Fix async errors not caught

## 5.2.0

### Minor Changes

- 144f7a4: Add executeGaslessBatch action to support 7702 gasless flow

## 5.1.1

### Patch Changes

- f851b3c: Refactor token selector currency metadata fetching

## 5.1.0

### Minor Changes

- 56123ee: Refactor EOA detection to improve ux

## 5.0.3

### Patch Changes

- 0f0ad9f: Fast fill sdk action
- 7acfaed: Improve fast fills error handling

## 5.0.2

### Patch Changes

- efa0aae: Add support for custom logger function in createClient initializer
- b86a59d: Add relay sdk version headers

## 5.0.1

### Patch Changes

- 9d7aab2: Improve SolverStatusTimeout error log

## 5.0.0

### Major Changes

- 7d8cfef: Move configureViemChain, configureDynamicChains, and fetchChainConfigs to new /chain-utils subpath to reduce bundle size

## 4.0.1

### Patch Changes

- dd3f0c2: Add amount param to claimAppFees action

## 4.0.0

### Major Changes

- f544c1d: Upgrade to quote/v2 api

## 3.2.0

### Minor Changes

- 2519846: Integrate hyperliquid direct deposits

### Patch Changes

- b1dbfb7: Support API key parameter in `createClient` SDK method

## 3.1.1

### Patch Changes

- 1ed92a5: Add lighter vm and enable destination txs

## 3.1.0

### Minor Changes

- 5108307: Add Tron adapter and balance logic

## 3.0.1

### Patch Changes

- 028701b: Allow getQuote to pass in headers

## 3.0.0

### Major Changes

- d38abdf: Revamped transaction steps

## 2.4.6

### Patch Changes

- 5135cd1: Fix tenderly error api

## 2.4.5

### Patch Changes

- e3a9e1d: Add bitcoin public key to quote params
- 967e95b: Refactor max slippage ui to be more pronounced

## 2.4.4

### Patch Changes

- 7b8f325: Add EOA detection

## 2.4.3

### Patch Changes

- dd8a006: Update capabilities check for batching to support MM

## 2.4.2

### Patch Changes

- 2ad3c52: Update relay branding

## 0.0.0-canary-20250822183549

### Patch Changes

- 4395d49: Fix Unverified modal buttons

## 0.0.0-canary-20250822181909

### Patch Changes

- cd12eb9: Implement final share link

## 0.0.0-canary-20250820191554

### Patch Changes

- 7badf0a: Sync with main branch

## 0.0.0-canary-20250820191315

### Patch Changes

- e3566e9: Sync with the latest main branch

## 0.0.0-canary-20250814020954

### Patch Changes

- 1d46491: Rebuild canary build

## 0.0.0-canary-20250813132716

### Minor Changes

- ef840d0: Update theme to better match Relay brand

## 2.4.1

### Patch Changes

- fd0b328: Add gas sponsorship functionality

## 2.4.0

### Minor Changes

- 6400542: Add websocket support and refactor executeSteps

## 2.3.2

### Patch Changes

- 1a88de0: Add hyperliquid usd send functionality

## 2.3.1

### Patch Changes

- d1aeceb: Enable protocol v2 for chains programatically

## 2.3.0

### Minor Changes

- aee47ea: Upgrade viem to >=2.26.0

## 2.2.0

### Minor Changes

- 3dbf1be: Upgrade sdk types and add custom logic for blast protocol v2 configuration

## 2.1.3

### Patch Changes

- 9e35bcd: Add getAppFees and claimAppFees sdk actions

## 2.1.2

### Patch Changes

- 1d8da8a: Update endpoints
- 6049aa6: Add hypevm to vmtypes for destination

## 2.1.1

### Patch Changes

- 8b4754a: Allow changing the polling interval for confirmation and improve RPC configuration

## 2.1.0

### Minor Changes

- bb63fc9: Deduplicate request IDs

### Patch Changes

- 758f8a7: Optimize same chain swapping to skip intent status if slower than receipt

## 2.0.3

### Patch Changes

- dd0f93c: Improve DEPOSIT_SUCCESS logic by checking pending status

## 2.0.2

### Patch Changes

- e169c87: Sync api types

## 2.0.1

### Patch Changes

- dab775f: Lock viem version to patch only to avoid breaking changes

## 2.0.0

### Major Changes

- 5759fd0: [BREAKING] Update sdk getQuote method to optionally include defaults

## 1.8.1

### Patch Changes

- e5d8e39: Sync api types

## 1.8.0

### Minor Changes

- d430ab3: Overhaul analytics events

## 1.7.4

### Patch Changes

- ee3693a: Add sui wallet adapter

## 1.7.3

### Patch Changes

- bc85ead: Add ability to override default logger

## 1.7.2

### Patch Changes

- 4fb4ac3: Fix add ethereum chain errors

## 1.7.1

### Patch Changes

- effd487: Add fallback mechanism when InternalJSONRPC occurrs
- af85e2a: Sync sdk types and update sugested tokens to use logoURI from featured tokens

## 1.7.0

### Minor Changes

- 6940a55: Gas top up functionality

## 1.6.15

### Patch Changes

- 293486b: Add additional refund reason messaging

## 1.6.14

### Patch Changes

- b2782e9: Add endpoint to APIError for debugging

## 1.6.13

### Patch Changes

- bf8dbdb: Breaking Changes:

  - `relay-kit-hooks`: Updated `useTokenLists` hook to use `/currencies/v2` API with new response structure
  - `relay-kit-ui`: Redesigned token selector component with improved architecture
    - Removed chain selector in favor of unified token selector component
    - Removed `defaultToToken` and `defaultFromToken` props
    - Added `toToken`, `setToToken`, `fromToken`, `setFromToken` props
    - Added `disableInputAutoFocus` and `popularChainIds` configuration options

  These changes improve token selection UX, provide better state management, and enable more flexible chain configuration.

## 1.6.12

### Patch Changes

- 66b8de8: Fix hyperevm chain configuration

## 1.6.11

### Patch Changes

- 0af5808: Update API SDK types, fix react 19 component type issues

## 1.6.10

### Patch Changes

- 769d648: Add Sui VM support

## 1.6.9

### Patch Changes

- bc77582: Add scripts for statically bundling versions
- cdc8d92: Handle custom block explorer transaction page

## 1.6.8

### Patch Changes

- 3993eb3: Update Tron dead address

## 1.6.7

### Patch Changes

- f1f6d42: Tron support

## 1.6.6

### Patch Changes

- b0d1c88: Fix sender sometimes being set to dead address

## 1.6.5

### Patch Changes

- e0133b1: Check tx confirmation error with tenderly api to enhance error data

## 1.6.4

### Patch Changes

- 0ccd0d7: SDK config option to omit gas fee estimates

## 1.6.3

### Patch Changes

- a601dfa: Handle confirmation error appropriately

## 1.6.2

### Patch Changes

- 1bf4aa7: Sync api types, append moonpay id to relay request
- 4215d2e: Fix solver status timeout ui bug and split error into sub error

## 1.6.1

### Patch Changes

- 5a9208f: Post same chain tx to solver to fix status timeout errors

## 1.6.0

### Minor Changes

- 3ae98ed: Add support for batch transactions

### Patch Changes

- 80aba91: Add support for EIP-5792 batch transactions

## 1.5.0

### Minor Changes

- 1effc86: Upgrade viem peer dependency

## 1.4.10

### Patch Changes

- 7d6f035: Improve robustness of pre tx chain id check
- f81fbfa: Fix dead address being allowed as burn address

## 1.4.9

### Patch Changes

- 2b257cd: Expose instructions in signature function

## 1.4.8

### Patch Changes

- bb5a8d0: Fix typescript error in RelayChain

## 1.4.7

### Patch Changes

- a52745f: Update zero address for zero chain

## 1.4.6

### Patch Changes

- 69df434: Support for eclipse svm

## 1.4.5

### Patch Changes

- 0292590: Add suggested tokens to token selector

## 1.4.4

### Patch Changes

- 2ea4fde: Impprove wallet switch error handling

## 1.4.3

### Patch Changes

- 3dd7177: Update solana dead address

## 1.4.2

### Patch Changes

- 631f997: Add support for unverified tokens

## 1.4.1

### Patch Changes

- 6237949: Fix bugs with bitcoin implementation

## 1.4.0

### Minor Changes

- 07917f6: Bitcoin support

## 1.3.4

### Patch Changes

- 2134530: Replace exact_output with expected_output tradeType

## 1.3.3

### Patch Changes

- 3f88d12: Fix switchChain logic to take into account missing chain in wallet

## 1.3.2

### Patch Changes

- 277bfc5: Fix wallet switching in ChainWidget, fix sdk convert viem chain to RelayChain helper

## 1.3.1

### Patch Changes

- 2c38afe: Add solana ui support in SwapWidget

## 1.3.0

### Minor Changes

- a8215cf: Abstract txs in Adapted Wallet + new Solana Adapter

## 1.2.2

### Patch Changes

- 41feac9: Expand support for svm chains when setting addresses

## 1.2.1

### Patch Changes

- 7a084fa: New swap widget ui

## 1.2.0

### Minor Changes

- 9e14a17: Better handling of transaction in flight and post transaction ui, handle refund status when polling for transaction success

## 1.1.2

### Patch Changes

- 78c6ed0: Add getPrice action

## 1.1.1

### Patch Changes

- 28ed450: Update sdk api types

## 1.1.0

### Minor Changes

- 105d1b8: Switch from execute/swap to quote api

### Patch Changes

- c158099: Drop lodash cloneDeep in favor of native cloning

## 1.0.13

### Patch Changes

- b342c8d: Add support for iconUrl chain icon override

## 1.0.12

### Patch Changes

- ec9b20f: Add supportsBridging to Relay Chain

## 1.0.11

### Patch Changes

- 92b9c71: Sync api types

## 1.0.10

### Patch Changes

- Add review quote step, refactor modal renderers
- 2d22eec: Add usePrice hook

## 1.0.9

### Patch Changes

- 3648ec3: Better contextualize actions based on operation
- be74a6a: Add blockProductionLagging to RelayChain

## 1.0.8

### Patch Changes

- 1e83361: Fix json error spreading throwing error in executeSteps

## 1.0.7

### Patch Changes

- 4335c35: Add tests and fix global axios instance

## 1.0.6

### Patch Changes

- 5184197: Improve post transaction polling to increase speed

## 1.0.5

### Patch Changes

- 1945809: Move wallet chain id check to further in the flow

## 1.0.4

### Patch Changes

- 6b5015b: Add request to quote to be passed into execute function

## 1.0.3

### Patch Changes

- 772b657: Optimize the way we import lodash

## 1.0.2

### Patch Changes

- ce46e72: Strip layers from generated ui kit stylesheet

## 1.0.1

### Patch Changes

- 4a55654: Fix deploy script

## 1.0.0

### Major Changes

- ba72406: Refactor SDK to simplify, add ui packages

## 0.7.0

### Minor Changes

- a77e30f: Migrate to v2 of call and bridge api

## 0.6.2

### Patch Changes

- 820021e: Make txs a first class parameter in swap action

## 0.6.1

### Patch Changes

- 6ae4f8d: Support swap + extra call txs

## 0.6.0

### Minor Changes

- 309af6e: Upgrade getSolverCapacity method to use config v2 api

### Patch Changes

- 96db714: Add square icons to Relay Chain
- 47a8aed: Move sdk methods to actions
- 31fecc5: Add progress state
- bce691b: Improve typescript fee execute types

## 0.5.4

### Patch Changes

- 8ef9ba6: Post deposit transactions to solver
- 9799870: Fix return types for get quote methods

## 0.5.3

### Patch Changes

- dd34345: Fix internal txhash chain id

## 0.5.2

### Patch Changes

- e795842: Await tx receipt for transaction steps

## 0.5.1

### Patch Changes

- 597371e: Swaps action and getSwapQuote method

## 0.5.0

### Minor Changes

- 74e12e1: Swap SDK action

### Patch Changes

- e0f2219: Sync types

## 0.4.0

### Minor Changes

- fc2f8ce: Improve onProgress action callback to be easier to use

### Patch Changes

- 84a2ea8: Update sdk readme

## 0.3.10

### Patch Changes

- 0dbeb4a: Sync api types + add useExactInput parameter to demo

## 0.3.9

### Patch Changes

- 4239703: Remove requestId from Execute type

## 0.3.8

### Patch Changes

- 19019b4: Skip check object if bridge is canonical

## 0.3.7

### Patch Changes

- 96d0990: Sync api types

## 0.3.6

### Patch Changes

- c9d17bb: Sync API types

## 0.3.5

### Patch Changes

- 952b5a6: Add currency id to RelayChain type

## 0.3.4

### Patch Changes

- 8bd3d17: Sync api types

## 0.3.3

### Patch Changes

- 0f291dc: Handle inTxHashes for signature step items

## 0.3.2

### Patch Changes

- a76f067: Add isValidatingSignature to step item

## 0.3.1

### Patch Changes

- f9dff0c: Sync api types and add erc20Currencies to RelayChain

## 0.3.0

### Minor Changes

- e41c632: Update bridge action to use new bridge api + usdc support

### Patch Changes

- a572a48: Handle rainbow wallet bug where txHash of "null" is returned when tx rejected

## 0.2.5

### Patch Changes

- 180d1c7: Omit duplicate types from call and bridge action options
- 4910cbf: Return route breakdown in onProgress callback
- f454345: Remove tx intent trigger api call

## 0.2.4

### Patch Changes

- ade63ae: Sync sdk types with api
- 2624964: Added readme to sdk

## 0.2.3

### Patch Changes

- 10c3e03: Make wallet parameter optional for get quote methods

## 0.2.2

### Patch Changes

- 90e4d58: Add ability to pass in a gasLimit for deposit transactions
- 8a5fdda: Add currentStep and currentStep item to onProgress callback

## 0.2.1

### Patch Changes

- b59c35a: Add getSolverCapacity, getCallQuote, getBridgeQuote methods

## 0.2.0

### Minor Changes

- 53f089b: Handle mismatched chain prior to execution

### Patch Changes

- 0fbab53: Add simplified bridge action for convenience

## 0.1.0

### Minor Changes

- 547425d: Upgrade wagmi, viem and rainbowkit to v2

### Patch Changes

- bad65fe: Automatic source detection

## 0.0.13

### Patch Changes

- 3c6c3fc: Add source attribution parameter to call action

## 0.0.12

### Patch Changes

- 60854a6: Improve chain conversion by using viem chains if available or fallback to api chain data
