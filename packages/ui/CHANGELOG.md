# @reservoir0x/relay-kit-ui

## 13.3.1

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2
  - @relayprotocol/relay-kit-hooks@7.1.10

## 13.3.0

### Minor Changes

- a235105: `SwapWidget` now shows a region-restricted state for tokens a user can't trade where they are. The swap button is disabled and reads "<symbol> unavailable in your region", and a notice shows the reason with an optional "Learn more" link.
  
  The state appears in two ways:
  
  - **Quote error (no setup in the widget):** when your backend rejects a quote with `errorCode: "REGION_RESTRICTED"`, the widget shows the response's `message`. Add `currency: { chainId, address }` to the error body to name the restricted token; without it the button reads "Unavailable in your region".
  - **`getTokenRegionRestriction` prop (optional hint):** to warn as soon as a token is picked, pass a function. The widget calls it with each selected token and skips quoting when it returns a `TokenRestriction` (`{ message, learnMoreUrl? }`). Tokens picked in the token selector carry an `rwa` tag (`{ assetType, issuer }`) when they're real-world assets; set `rwa` yourself on tokens you pass in, such as defaults. The hint only changes the UI, so keep enforcing the restriction in your backend.
  
  Without either, nothing changes. `Token` gains an optional `rwa` field, and `CurrencyRwa`, `TokenRestriction` and `GetTokenRegionRestriction` are exported as types.

### Patch Changes

- 98ce197: The swap widget now reports more wallet rejections as `USER_REJECTED_WALLET` instead of `DEPOSIT_ERROR` or `APPROVAL_ERROR`, and closes the transaction modal for them. It now checks the EIP-1193 code 4001 and errors nested under `cause` or `error`, and recognizes wordings such as OKX's "User denied request signature" and bare "Transaction canceled", Rainbow's "Operation cancelled by the user", Trust Wallet's "User disapproved requested methods", TronLink's "Confirmation declined by user", and cancel messages in other languages such as "Anda membatalkan", "交易已取消" and "Транзакция отменена". A wallet that hasn't authorized the site (4100) and Bitget's Solana code 5001, which it sends for every failure, are still reported as errors.
- a235105: Links in the dark theme now lighten on hover instead of turning darker and harder to read. Themes that set `anchor.hover.color` are unaffected.
- 5ae3034: Remove the Abstract Global Wallet (AGW) recipient check ahead of the Abstract shutdown on December 15, 2026. The swap widget no longer reads the AGW registry on Abstract to restrict AGW recipients to Abstract, `onAnalyticEvent` no longer emits `AGW_CHECK_ERROR`, and the `abstract` wallet connector is no longer limited to chain 2741.
- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1
  - @relayprotocol/relay-kit-hooks@7.1.9

## 13.2.1

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0
  - @relayprotocol/relay-kit-hooks@7.1.8

## 13.2.0

### Minor Changes

- 4c55f83: Offer Zero / Atlas (`atlasvm`) as an origin when `'atlasvm'` is in `supportedWalletVMs`. Pass a wallet from `adaptAtlasWallet` (`@relayprotocol/relay-atlas-wallet-adapter`) as `wallet` while Atlas is the origin. Without `'atlasvm'`, Atlas stays destination-only. When the origin wallet's Atlas account is pending (funded, but the Atlas Terms of Use not yet accepted), the swap button becomes "Open Atlas account" and calls the new `onOpenAtlasAccount` prop, so the integrator can show the terms and have the wallet sign Enable Trading.

### Patch Changes

- 4c55f83: Resend an Atlas transfer that Atlas rate limits, and show a clear message when it stays limited

## 13.1.3

### Patch Changes

- 2f62e6e: With `multiWalletSupportEnabled`, the swap widget's default recipient is the connected sending wallet again, instead of the first entry in `linkedWallets`. A linked wallet is picked only when the sending wallet's address can't be used on the destination chain, and the dead placeholder address is never picked. When the sending wallet's address fits but the wallet can't receive on that chain (for example, a Solana wallet swapping to Eclipse), it stays the recipient and Swap is disabled until the user picks another wallet. Switching the destination to another chain type no longer sets the first linked wallet as the recipient.
- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1
  - @relayprotocol/relay-kit-hooks@7.1.7

## 13.1.2

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0
  - @relayprotocol/relay-kit-hooks@7.1.6

## 13.1.1

### Patch Changes

- Updated dependencies [c9f9362]
- Updated dependencies [97ccb4f]
  - @relayprotocol/relay-sdk@9.1.0
  - @relayprotocol/relay-kit-hooks@7.1.5

## 13.1.0

### Minor Changes

- 94eaf72: Ask for a refund address before deposit-address swaps and MoonPay onramps. Deposit-address quotes that need a destination swap require `refundTo`, so the deposit address and onramp modals now open on a step where the user enters an address on the origin chain, validated for that chain's VM. Funds are returned there if the order can't be completed. Pass the `refundTo` prop to `SwapWidget` or `OnrampWidget` to skip the step.

### Patch Changes

- 340bc4e: Support Zero / Atlas (`atlasvm`) as a destination: Atlas recipients accept EVM addresses, and the connected EVM wallet can be picked as the recipient. Atlas is no longer offered as an origin until signing native Atlas transfers is supported.
- 83bd2e9: MAX now leaves room for gas on ERC-20s that share their balance with the chain's gas currency (USDC on Arc, USDT0 on Stable), so those deposits no longer revert for insufficient balance.
- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4
  - @relayprotocol/relay-kit-hooks@7.1.4

## 13.0.4

### Patch Changes

- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3
  - @relayprotocol/relay-kit-hooks@7.1.3

## 13.0.3

### Patch Changes

- df832df: `CustomAddressModal` now warns when it cannot verify that a Solana or Eclipse recipient is a wallet (the destination RPC errors, times out, or is not configured), and requires the user to tick "I confirm this is a wallet address" before saving it. Confirmed token accounts are still blocked. `isSolanaTokenAccount` now throws on a malformed `getAccountInfo` response instead of returning `false`.
- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2
  - @relayprotocol/relay-kit-hooks@7.1.2

## 13.0.2

### Patch Changes

- 821a5f3: `/quote/v3` now returns `details.totalImpact` and `details.swapImpact` as `null` when the input or output token has no USD price, and the SDK's quote types now allow `null` for both. The swap widget no longer shows an empty `()` next to the output amount for these quotes, and the Price Impact row and its tooltip show "Unavailable" instead of a blank value.
- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1
  - @relayprotocol/relay-kit-hooks@7.1.1

## 13.0.1

### Patch Changes

- Updated dependencies [ddb02c0]
  - @relayprotocol/relay-kit-hooks@7.1.0

## 13.0.0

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

- 9be15f3: Add a `refundTo` prop to `SwapWidget` and `OnrampWidget`. It is forwarded to `/quote/v3` as `refundTo`, so integrators can satisfy deposit-address routes that need a destination swap, which otherwise fail with "refundTo is required for deposit addresses that require a destination swap".
- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0
  - @relayprotocol/relay-kit-hooks@7.0.0

## 12.1.2

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0
  - @relayprotocol/relay-kit-hooks@6.0.4

## 12.1.1

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0
  - @relayprotocol/relay-kit-hooks@6.0.3

## 12.1.0

### Minor Changes

- 138f30e: Add XRP support: new `@relayprotocol/relay-xrp-wallet-adapter` package exporting `adaptXrpWallet`, which sends native XRP deposits as XRPL Payments through a wallet-supplied `sendTransaction` callback and confirms them over JSON-RPC (configurable with `rpcUrl`). The SDK adds the `XrpReceipt` type and XRP fields on transaction step data, and the UI kit now accepts `xrpvm` in `supportedWalletVMs` and lists XRP as an origin chain when an XRP wallet is supported.

### Patch Changes

- 0e437fd: The recipient address modal now keeps Save disabled while an ENS name is being looked up again, not only on the first lookup. Re-entering a name that was resolved earlier in the session no longer lets you save the cached address while the on-chain refetch is still running, so a name whose record changed commits the refreshed address.
- cd7d6ad: Fix the token amount shown under the Swap Widget's USD input. In USD input mode the token equivalent dropped trailing zeros from whole numbers, so $100 of USDC showed as `1 USDC` and an amount of 1,000 showed as `1,`. `formatNumber` now returns the `Intl.NumberFormat` output as is, which never ends the fraction with zeros.
- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0
  - @relayprotocol/relay-kit-hooks@6.0.2

## 12.0.8

### Patch Changes

- 1b329a1: The recipient address modal now resolves ENS names on chain through the ENS Universal Resolver instead of the ensideas API, reading through your wagmi config's Ethereum mainnet transport (or the relay client's mainnet `httpRpcUrl` when wagmi has no mainnet). It shows the resolved address before you save, keeps Save disabled until the on-chain lookup returns, and rejects names that resolve to a dead address.

## 12.0.7

### Patch Changes

- 73dd007: Require axios `^1.20.0` in `@relayprotocol/relay-sdk`, `@relayprotocol/relay-kit-hooks` and
  `@relayprotocol/relay-kit-ui`, so installs no longer resolve axios versions with published high
  severity advisories. The bitcoin, ethers, SVM and Tron wallet adapters no longer declare their
  own axios dependency; the ethers adapter's `axios@^0.27.2` is gone from installs.
- Updated dependencies [73dd007]
- Updated dependencies [d7d9ca0]
  - @relayprotocol/relay-sdk@8.0.5
  - @relayprotocol/relay-kit-hooks@6.0.1

## 12.0.6

### Patch Changes

- ab44c08: `useTokenPrice` and `queryTokenPrice` now call `GET /currencies/token/price/v2`, and `data.price` is a decimal string instead of a number. Parse it with `Number()` where you do arithmetic and keep the string for display and storage; the Swap and Onramp widgets already do. `GET /currencies/token/price` is deprecated from October 30, 2026 and retires on January 28, 2027. See https://docs.relay.link/references/api/api_guides/migrating-to-token-price-v2.
- Updated dependencies [ab44c08]
- Updated dependencies [ab44c08]
  - @relayprotocol/relay-kit-hooks@6.0.0

## 12.0.5

### Patch Changes

- 48d611d: Block Lighter chains as an origin, add Lighter placeholder addresses, and resolve Lighter accounts against each Lighter chain's own API
- aa83dcf: Show an unsupported chain error instead of the locked-wallet message when a wallet rejects wallet_addEthereumChain
- Updated dependencies [48d611d]
- Updated dependencies [aa83dcf]
  - @relayprotocol/relay-sdk@8.0.4
  - @relayprotocol/relay-kit-hooks@5.1.2

## 12.0.4

### Patch Changes

- 18d40ba: fix: block Solana token accounts in recipient field
- Updated dependencies [18d40ba]
  - @relayprotocol/relay-sdk@8.0.3
  - @relayprotocol/relay-kit-hooks@5.1.1

## 12.0.3

### Patch Changes

- 06043a4: Display thousands separators in the Swap Widget amount inputs (e.g. `183,428.03` instead of `183428.03`). Separators are display-only; the underlying amount values are unchanged.
- 47134a3: Deposit-address flows now report the request id that owns the active lifecycle. `useDepositAddressStatus` returns a `requestId` alongside `status`, and the Swap Widget's deposit-address modal and the Onramp Widget use it for the transaction link and the `requestId` passed to render props. Previously these used the request id from the quote's deposit step, which is left permanently `pending` when the fill is regenerated against the same deposit address. Analytics `quote_id` and the MoonPay metadata post still reference the quote's request id.
- 17b0ef2: MAX now uses the full balance for non-native tokens. The execution and gas buffers only apply to native tokens.
- 8a4a40f: Fix the MoonPay checkout being cut off in the Onramp Widget. The embedded MoonPay iframe always fills its container and never reports its content height, so `overflowY: 'scroll'` on that container could never scroll — MoonPay's own layout is `overflow: hidden`, so anything past the 500px container was clipped. The widget now uses MoonPay's recommended 656px embedded height inside a scrollable wrapper that shrinks to fit the modal on short viewports.
- d6344b7: Add Robinhood chain to Phantom supported chains
- 8b4ada6: Remove the Porto wallet chain restrictions from the swap widget, since Ithaca has sunset Porto. The widget no longer treats `porto` or `portoevm` wallets as limited to a fixed set of chains.
- Updated dependencies [47134a3]
- Updated dependencies [3181078]
  - @relayprotocol/relay-kit-hooks@5.1.0
  - @relayprotocol/relay-sdk@8.0.2

## 12.0.2

### Patch Changes

- a1f3a58: Use indicative quotes while the Swap Widget is previewing a route with placeholder sender or recipient addresses. Executable quotes are requested after valid wallet addresses are available.

## 12.0.1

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

- Updated dependencies [cbbf9c9]
  - @relayprotocol/relay-sdk@8.0.1
  - @relayprotocol/relay-kit-hooks@5.0.1

## 12.0.0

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
  - @relayprotocol/relay-kit-hooks@5.0.0
  - @relayprotocol/relay-sdk@8.0.0

## 11.0.6

### Patch Changes

- 581e9d8: Fix swap showing an error after already succeeding. When the websocket confirmed a request as successful, step execution stayed blocked on the RPC receipt lookup; if that RPC call then failed, executeSteps rejected with a TransactionConfirmationError and the swap widget flipped from Success to Error. Websocket success now resolves the step directly, late receipt errors are ignored once the backend has confirmed success, and the transaction modal no longer downgrades a Success state to Error.
- 1326d6d: Stop firing an unfiltered `GET /requests` when the swap success modal is closed. The
  transaction lookup in `TransactionModal` is only ever filtered by `id`, but it stayed
  enabled on the tx hashes alone — so clearing `steps` on close dropped the `requestId`
  while the query was still enabled, sending a request with no filters. It is now enabled
  only when a `requestId` is present.
- Updated dependencies [581e9d8]
  - @relayprotocol/relay-sdk@7.0.3
  - @relayprotocol/relay-kit-hooks@4.0.4

## 11.0.5

### Patch Changes

- e6ca48c: Align swap widget fee display with the Dashboard and transaction page:
  "Swap Impact" is now "Swap Cost", "Relay Fee" is "Platform Fee" (with a green
  "(Reward)" note when Relay pays the user), "Execution Fee" is "Execution
  Cost", and "Network cost" is "Deposit gas". Credits render green with a
  leading "+", zero fees display as "$0.00" instead of "-", and sub-cent
  values as signed "+< $0.01" / "-< $0.01".

## 11.0.4

### Patch Changes

- 8fb110e: Replace Backpack with Nightly and OKX as the Eclipse wallet connectors, since Backpack dropped Eclipse support
- d097a11: Fix the swap completion view showing a provisional token and amount as
  received. Destination `actual` values from `GET /requests/v3` are now only
  displayed once the request status is `success` — before that, the quoted
  output token and amount are shown instead of intermediate route values (e.g.
  an origin swap's USDC output on a route that delivers a different token). The
  transaction modal also keeps polling the request until it reaches a terminal
  status (`success`, `failure`, or `refund`) so the final received amount
  replaces the quoted one.

## 11.0.3

### Patch Changes

- e9dbac1: Add XRP vm support for destination transactions
- Updated dependencies [e9dbac1]
  - @relayprotocol/relay-sdk@7.0.2
  - @relayprotocol/relay-kit-hooks@4.0.3

## 11.0.2

### Patch Changes

- 78bf766: Add Robinhood Chain, Linea, Monad, Soneium, MegaETH, and Tempo to Uniswap Wallet's supported chains
- Updated dependencies [fb843c4]
  - @relayprotocol/relay-sdk@7.0.1
  - @relayprotocol/relay-kit-hooks@4.0.2

## 11.0.1

### Patch Changes

- 4ed6905: Normalize Uniswap Wallet connector name so its chain restrictions apply

## 11.0.0

### Major Changes

- e426f05: Migrate wallet balance fetching from Dune (sunset) to Codex

  Breaking changes:

  - `duneConfig` provider option removed — use `codexConfig` (`{ apiBaseUrl?, apiKey? }`). The default api base url is `https://graph.codex.io`; override it to proxy requests and protect your api key.
  - `useDuneBalances` hook removed — use `useCodexBalances(address, queryOptions)`. The mainnet/testnet parameter is gone; balances are fetched from Codex-supported networks and filtered by your configured chains.
  - `isDuneBalance` removed from `useCurrencyBalance`'s return value.
  - `useMultiWalletBalances` no longer takes the mainnet/testnet parameter.

  Other changes:

  - New `useSolanaBalance` hook: selected SVM tokens (Solana and Eclipse) now fetch balances directly from the chain's RPC (native via `getBalance`, SPL via `getTokenAccountsByOwner`) instead of an indexer, so post-swap balances are fresh and the aggressive periodic refetch workaround is gone. The internal eclipse-only balance hook is gone; Eclipse flows through the same path.
  - Native SVM balances (SOL, Eclipse ETH) in the consolidated token selector list are fetched from their RPCs and merged with Codex results, since Codex does not index native SVM balances (nor Eclipse at all). Their USD values come from Codex prices for wrapped SOL / mainnet WETH.
  - Spam filtering: Codex's `removeScams` plus an `isScam` drop, and a liquidity heuristic replacing Dune's spam scoring — tokens whose pool liquidity is under $1k or below the balance's usd value have their usd value stripped so they can't crowd out real holdings in the token selector (balances still display).
  - Known loss: Soon balances are gone from the token selector list; Soon is no longer a supported chain.

### Patch Changes

- d8c713c: Restrict Robinhood Wallet to its supported chains

## 10.0.1

### Patch Changes

- f1a9fd8: Complete the RefundReason error mapping. Every failReason code in the API schema now resolves to a specific user-facing explanation instead of falling back to the generic unknown-issue message, matching the copy used on relay.link and the developer dashboard.
- 628ad74: Gracefully handle broken token/chain logo images. ChainTokenIcon now falls back to the token symbol avatar and ChainIcon hides itself when the logo fails to load, instead of rendering a broken-image placeholder.
- 23e4ecf: fix: block token contract addresses in recipient field
- Updated dependencies [23e4ecf]
  - @relayprotocol/relay-kit-hooks@4.0.1

## 10.0.0

### Major Changes

- 07dda45: Migrate the Requests API from v2 to v3 (breaking).

  - `useRequests` / `queryRequests` and `useDepositAddressStatus` now call `GET /requests/v3` and return the v3 response shape.
  - `GET /requests/v3` requires a Relay API key (`x-api-key`). Since these hooks run client-side, the key is not sent from Relay Kit — you must point `baseApiUrl` at a proxy that injects `x-api-key` server-side. This is now required to use the UI kit. See the package README.
  - Response shape changes handled across the SDK/hooks/UI: `inTxs[].hash`/`outTxs[].hash` → `txHash`; `data.metadata.currencyIn/currencyOut/currencyGasTopup` removed — currencies for display are now derived from `data.route` (origin `inputCurrency` / destination `outputCurrency`, with `actual` → `quoted` and same-chain fallbacks); `failReason`/`refundFailReason` are `null` instead of `"N/A"`; new `submitted` status.
  - `hash` request filter removed; lookups by transaction hash now use the unified `term` search.
  - `RelayKitProvider` now warns (client-side) when `baseApiUrl` points directly at the Relay API instead of a proxy: a `console.error` if an `apiKey` is also set (it would be exposed in the browser), otherwise a `console.warn` that `/requests/v3` will fail without a proxy. Suppress with `acknowledgeApiKeyExposure: true`.
  - **Removed** the `secureBaseUrl` option from `RelayKitProvider` and the `useSecureBaseUrl` prop from `SwapWidget`. All Relay API traffic now flows through the single `baseApiUrl`, which must be a proxy — the proxy is responsible for any gas-sponsorship logic (and injecting `x-api-key`) server-side.

### Patch Changes

- b4a3f7c: fix: update wallet rejection errors in swap widget
- Updated dependencies [07dda45]
  - @relayprotocol/relay-kit-hooks@4.0.0
  - @relayprotocol/relay-sdk@7.0.0

## 9.1.4

### Patch Changes

- a29e409: Block base wallet from receiving / sending on rh chain

## 9.1.3

### Patch Changes

- 4ac9782: Hide non-deposit-address chains (incl. TON) from origin selector unless VM has wallet support
- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory
- Updated dependencies [0020895]
  - @relayprotocol/relay-sdk@6.1.3
  - @relayprotocol/relay-kit-hooks@3.0.24

## 9.1.2

### Patch Changes

- Updated dependencies [88a63b6]
- Updated dependencies [88a63b6]
  - @relayprotocol/relay-sdk@6.1.2
  - @relayprotocol/relay-kit-hooks@3.0.23

## 9.1.1

### Patch Changes

- Updated dependencies [ce4d192]
  - @relayprotocol/relay-sdk@6.1.1
  - @relayprotocol/relay-kit-hooks@3.0.22

## 9.1.0

### Minor Changes

- 4711f4b: Add TON support: new `@relayprotocol/relay-ton-wallet-adapter` package exporting `adaptTonWallet`, plus `tonvm` support across the SDK (vmType, TON receipt, transaction step messages, dead address) and UI kit (native TON balance, token selector).

### Patch Changes

- Updated dependencies [4711f4b]
  - @relayprotocol/relay-sdk@6.1.0
  - @relayprotocol/relay-kit-hooks@3.0.21

## 9.0.1

### Patch Changes

- Updated dependencies [bb7b1bb]
  - @relayprotocol/relay-sdk@6.0.1
  - @relayprotocol/relay-kit-hooks@3.0.20

## 9.0.0

### Major Changes

- 4149ded: Remove Sui support

### Patch Changes

- b61e540: Fix native TRX handling on Tron: forward call_value on the deposit transaction (was sending 0 TRX) and fix the native-TRX sentinel address (the wrong sentinel made native TRX fall through to a failing balanceOf call).
- Updated dependencies [4149ded]
- Updated dependencies [b61e540]
  - @relayprotocol/relay-sdk@6.0.0
  - @relayprotocol/relay-kit-hooks@3.0.19

## 8.0.12

### Patch Changes

- Updated dependencies [1fc8190]
  - @relayprotocol/relay-sdk@5.2.8
  - @relayprotocol/relay-kit-hooks@3.0.18

## 8.0.11

### Patch Changes

- d3eda06: Support TON destination bridging

## 8.0.10

### Patch Changes

- 4d73aeb: Update CEX address url

## 8.0.9

### Patch Changes

- eac2776: Add link to withdraw page on fill failure and isWithdrawable
- Updated dependencies [eab4c8f]
  - @relayprotocol/relay-sdk@5.2.7
  - @relayprotocol/relay-kit-hooks@3.0.17

## 8.0.8

### Patch Changes

- 22aa1f9: Differentiate hyperliquid usdc pills
- Updated dependencies [a443358]
  - @relayprotocol/relay-sdk@5.2.6
  - @relayprotocol/relay-kit-hooks@3.0.16

## 8.0.7

### Patch Changes

- 31cd7b4: Fix gap in token selector's suggested tokens
- Updated dependencies [ef54ef1]
  - @relayprotocol/relay-sdk@5.2.5
  - @relayprotocol/relay-kit-hooks@3.0.15

## 8.0.6

### Patch Changes

- Updated dependencies [670737f]
- Updated dependencies [0eedcc1]
  - @relayprotocol/relay-sdk@5.2.4
  - @relayprotocol/relay-kit-hooks@3.0.14

## 8.0.5

### Patch Changes

- Updated dependencies [eeb4695]
  - @relayprotocol/relay-sdk@5.2.3
  - @relayprotocol/relay-kit-hooks@3.0.13

## 8.0.4

### Patch Changes

- 8d8aa50: Sync api types and add depositing step to deposit address status
- 38dabc0: Use spotClearinghouseState for Spot USDC and unified Hyperliquid accounts. Adds a new useHyperliquidAccountMode hook to detect the user's account abstraction mode, and routes balance queries through spotClearinghouseState for unified/portfolio-margin accounts where the Perps USDC balance is reported under spot.
- Updated dependencies [8d8aa50]
  - @relayprotocol/relay-kit-hooks@3.0.12
  - @relayprotocol/relay-sdk@5.2.2

## 8.0.3

### Patch Changes

- d5bea75: Namespace keyframes with relay- prefix to prevent collisions with host apps
- 08ecc49: Add onHapticEvent callback to RelayKitProvider

## 8.0.2

### Patch Changes

- 26b2fc7: Fix CSS layer scoping and priority for host app compatibility

## 8.0.1

### Patch Changes

- 887f0e0: Fix CSS being tree-shaken in production builds by declaring styles.css as

## 8.0.0

### Major Changes

- 4c6d8d2: Migrate styling system from Panda CSS to Tailwind CSS

### Patch Changes

- 0e44e49: Optimize Font Awesome imports to use individual icon paths

## 7.1.6

### Patch Changes

- Updated dependencies [ad4f08c]
  - @relayprotocol/relay-kit-hooks@3.0.11

## 7.1.5

### Patch Changes

- 2f0d6de: Fix minor errors
- Updated dependencies [2f0d6de]
- Updated dependencies [7b351ab]
  - @relayprotocol/relay-kit-hooks@3.0.10
  - @relayprotocol/relay-sdk@5.2.1

## 7.1.4

### Patch Changes

- 1ae288f: Make progress modal error scrollable
- 3c9e0a1: Clearer error for locked wallet
- Updated dependencies [144f7a4]
  - @relayprotocol/relay-sdk@5.2.0
  - @relayprotocol/relay-kit-hooks@3.0.9

## 7.1.3

### Patch Changes

- 5b4830b: Enable multi wallet dropdown for hyperliquid

## 7.1.2

### Patch Changes

- f851b3c: Refactor token selector currency metadata fetching
- 00cad1c: Implement AGW logic when hyperliquid is selected as destination
- 8aa2bca: Add same chain selector
- c7da389: Universal max amount buffering
- Updated dependencies [f851b3c]
  - @relayprotocol/relay-sdk@5.1.1
  - @relayprotocol/relay-kit-hooks@3.0.8

## 7.1.1

### Patch Changes

- 448ec7c: Refactor deposit address transaction tracking to use requests API
- Updated dependencies [448ec7c]
  - @relayprotocol/relay-kit-hooks@3.0.7

## 7.1.0

### Minor Changes

- 56123ee: Refactor EOA detection to improve ux

### Patch Changes

- Updated dependencies [56123ee]
  - @relayprotocol/relay-sdk@5.1.0
  - @relayprotocol/relay-kit-hooks@3.0.6

## 7.0.11

### Patch Changes

- 6ff1ba6: Use expandedPriceImpact from quote response
- Updated dependencies [0f0ad9f]
- Updated dependencies [7acfaed]
  - @relayprotocol/relay-sdk@5.0.3
  - @relayprotocol/relay-kit-hooks@3.0.5

## 7.0.10

### Patch Changes

- da08649: Better handling of max input for low balances
- Updated dependencies [efa0aae]
- Updated dependencies [b86a59d]
  - @relayprotocol/relay-sdk@5.0.2
  - @relayprotocol/relay-kit-hooks@3.0.4

## 7.0.9

### Patch Changes

- Updated dependencies [9d7aab2]
  - @relayprotocol/relay-sdk@5.0.1
  - @relayprotocol/relay-kit-hooks@3.0.3

## 7.0.8

### Patch Changes

- 492e417: Add support for lighter evm address lookup

## 7.0.7

### Patch Changes

- 9cc3fac: Refactored timeout logic

## 7.0.6

### Patch Changes

- 6c804bc: Lenient eoa detection timeout

## 7.0.5

### Patch Changes

- cb3b9e9: Remove twitter share button
- Updated dependencies [7d8cfef]
  - @relayprotocol/relay-sdk@5.0.0
  - @relayprotocol/relay-kit-hooks@3.0.2

## 7.0.4

### Patch Changes

- 4323f0e: Allow setting 0 slippage tolerance

## 7.0.3

### Patch Changes

- Updated dependencies [dd3f0c2]
  - @relayprotocol/relay-sdk@4.0.1
  - @relayprotocol/relay-kit-hooks@3.0.1

## 7.0.2

### Patch Changes

- e2a4b65: Clearer eoa logs

## 7.0.1

### Patch Changes

- 34167fa: Add tracking for eoa detection

## 7.0.0

### Major Changes

- f544c1d: Upgrade to quote/v2 api

### Patch Changes

- Updated dependencies [f544c1d]
  - @relayprotocol/relay-kit-hooks@3.0.0
  - @relayprotocol/relay-sdk@4.0.0

## 6.1.1

### Patch Changes

- e27e88a: Support hyperliquid balance fetching for spot coins

## 6.1.0

### Minor Changes

- 2519846: Integrate hyperliquid direct deposits

### Patch Changes

- 3910284: Update porto wallet compatibility
- 84e79a8: Phantom support – add monad and hyperevm
- Updated dependencies [2519846]
- Updated dependencies [b1dbfb7]
  - @relayprotocol/relay-sdk@3.2.0
  - @relayprotocol/relay-kit-hooks@2.0.10

## 6.0.10

### Patch Changes

- d45f6be: Fix some deps that were incorrectly marked as peerDeps
- 65d0b3d: Stabilised ens resolution & wallet selection

## 6.0.9

### Patch Changes

- 7a9777a: Post-launch fixes for `TokenWidget`

## 6.0.8

### Patch Changes

- e65cb19: Fix no routes error handling

## 6.0.7

### Patch Changes

- a33c5b0: Stabilised tab switches

## 6.0.6

### Patch Changes

- a95b32d: Remove extra border on fee breakdown ui
- 69fcdb7: Remove canonical logic and ui
- 1ed92a5: Add lighter vm and enable destination txs
- Updated dependencies [1ed92a5]
  - @relayprotocol/relay-sdk@3.1.1
  - @relayprotocol/relay-kit-hooks@2.0.9

## 6.0.5

### Patch Changes

- b59d911: Mobile payment selector improvments

## 6.0.4

### Patch Changes

- 09031d5: Fix mobile ux

## 6.0.3

### Patch Changes

- 68788cf: Improved mobile actions

## 6.0.2

### Patch Changes

- 9e1f80a: Improve token widget

## 6.0.1

### Patch Changes

- 6fc5b9b: Enable broader support for gas top up

## 6.0.0

### Major Changes

- dbb99e3: Add TokenWidget

## 5.1.2

### Patch Changes

- 9a0dc7c: New mobile token selector

## 5.1.1

### Patch Changes

- 70badbb: Update mobile percentage buttons
- 5c80c9a: Improve mobile ui for slippage configuration
- 38ea2b6: Add clear input button to custom address modal

## 5.1.0

### Minor Changes

- 5108307: Add Tron adapter and balance logic

### Patch Changes

- Updated dependencies [5108307]
  - @relayprotocol/relay-sdk@3.1.0
  - @relayprotocol/relay-kit-hooks@2.0.8

## 5.0.6

### Patch Changes

- Updated dependencies [028701b]
  - @relayprotocol/relay-sdk@3.0.1
  - @relayprotocol/relay-kit-hooks@2.0.7

## 5.0.5

### Patch Changes

- 8ca6ff5: Improve sponsored tokens logic by switching to more flexible useSecureApi method

## 5.0.4

### Patch Changes

- 2fcce34: Improved fill time display on success screen
- d830300: Display lowercase 's' for seconds on success screen
- ae3e3bb: Improved token amount formatting on success screen

## 5.0.3

### Patch Changes

- d49b6e5: Fix starred chains feature bugs

## 5.0.2

### Patch Changes

- 7784329: Add starred chains feature to token selector

## 5.0.1

### Patch Changes

- e43a756: Improved copy for tx steps

## 5.0.0

### Major Changes

- d38abdf: Revamped transaction steps

### Patch Changes

- 3bd044c: Fix duplicate deposit success event
- Updated dependencies [d38abdf]
  - @relayprotocol/relay-sdk@3.0.0
  - @relayprotocol/relay-kit-hooks@2.0.6

## 4.0.19

### Patch Changes

- f54d1f3: Save recent custom addresses to local storage
- cda3f6d: Use fill time on success screen
- Updated dependencies [5135cd1]
  - @relayprotocol/relay-sdk@2.4.6
  - @relayprotocol/relay-kit-hooks@2.0.5

## 4.0.18

### Patch Changes

- e3a9e1d: Add bitcoin public key to quote params
- 967e95b: Refactor max slippage ui to be more pronounced
- Updated dependencies [e3a9e1d]
- Updated dependencies [967e95b]
  - @relayprotocol/relay-sdk@2.4.5
  - @relayprotocol/relay-kit-hooks@2.0.4

## 4.0.17

### Patch Changes

- eb3a8fb: Add transaction count check for explicit deposits
- 1ad6ac3: Update swap event data

## 4.0.16

### Patch Changes

- 686070b: Remove protocol v2 threshold

## 4.0.15

### Patch Changes

- 99516bb: Update gas top up copy

## 4.0.14

### Patch Changes

- 2108fb8: Update gas top up logic and ui
- ffd4dd2: Tweak logic and ui for gas top up

## 4.0.13

### Patch Changes

- 42ef53d: Increase protocol v2 threshold to $10k

## 4.0.12

### Patch Changes

- b3a83ee: Fix explicit deposit for zero native balance wallets

## 4.0.11

### Patch Changes

- 99a32eb: Increase protocolv2 threshold

## 4.0.10

### Patch Changes

- bbee152: Reimplement explicitDeposit logic

## 4.0.9

### Patch Changes

- 4749b3e: Remove explicitDeposit parameter
- 0ec9be8: Remove gas top up re-enabling on swap success

## 4.0.8

### Patch Changes

- 2467b30: Fix issue detecting EOA when disconnected

## 4.0.7

### Patch Changes

- 1bd5324: Fix bug where logged out scenario not fetching quotes

## 4.0.6

### Patch Changes

- 7e99ce4: Add character minimum for conversion rate tooltip
- Updated dependencies [7b8f325]
  - @relayprotocol/relay-sdk@2.4.4
  - @relayprotocol/relay-kit-hooks@2.0.3

## 4.0.5

### Patch Changes

- Updated dependencies [622c094]
  - @relayprotocol/relay-kit-hooks@2.0.2

## 4.0.4

### Patch Changes

- d502596: Fix fee subsidization normalization

## 4.0.3

### Patch Changes

- 4142310: Add button cta font styling to theme

## 4.0.2

### Patch Changes

- e7d50bb: Porto wallet compatibility

## 4.0.1

### Patch Changes

- 41d48e1: Remove custom fonts from ui kit base theme
- Updated dependencies [dd8a006]
  - @relayprotocol/relay-sdk@2.4.3
  - @relayprotocol/relay-kit-hooks@2.0.1

## 4.0.0

### Major Changes

- 581937b: Upgrade to React 19

### Patch Changes

- Updated dependencies [581937b]
  - @relayprotocol/relay-design-system@1.0.0
  - @relayprotocol/relay-kit-hooks@2.0.0

## 3.0.3

### Patch Changes

- 8dc4d4b: Switch to using queryQuote instead of useQuote hook
- dc26d7b: Add test ids for automation

## 3.0.2

### Patch Changes

- 34fa345: Enable protocolv2 only if destination chain supports settlement
- de102bb: Fix share icon color

## 3.0.1

### Patch Changes

- 0dae775: Add data tracking for gas subsidization

## 3.0.0

### Major Changes

- 2ad3c52: Update relay branding

### Patch Changes

- Updated dependencies [2ad3c52]
  - @relayprotocol/relay-kit-hooks@1.13.0
  - @relayprotocol/relay-sdk@2.4.2

## 0.0.0-canary-20250822183549

### Patch Changes

- 4395d49: Fix Unverified modal buttons
- Updated dependencies [4395d49]
  - @relayprotocol/relay-kit-hooks@0.0.0-canary-20250822183549
  - @relayprotocol/relay-sdk@0.0.0-canary-20250822183549

## 0.0.0-canary-20250822181909

### Patch Changes

- cd12eb9: Implement final share link
- Updated dependencies [cd12eb9]
  - @relayprotocol/relay-kit-hooks@0.0.0-canary-20250822181909
  - @relayprotocol/relay-sdk@0.0.0-canary-20250822181909

## 0.0.0-canary-20250820191554

### Patch Changes

- 7badf0a: Sync with main branch
- Updated dependencies [7badf0a]
  - @relayprotocol/relay-kit-hooks@0.0.0-canary-20250820191554
  - @relayprotocol/relay-sdk@0.0.0-canary-20250820191554

## 0.0.0-canary-20250820191315

### Patch Changes

- e3566e9: Sync with the latest main branch
- Updated dependencies [e3566e9]
  - @relayprotocol/relay-kit-hooks@0.0.0-canary-20250820191315
  - @relayprotocol/relay-sdk@0.0.0-canary-20250820191315

## 0.0.0-canary-20250814020954

### Patch Changes

- 1d46491: Rebuild canary build
- Updated dependencies [1d46491]
  - @reservoir0x/relay-kit-hooks@0.0.0-canary-20250814020954
  - @reservoir0x/relay-sdk@0.0.0-canary-20250814020954

## 0.0.0-canary-20250813132716

### Minor Changes

- ef840d0: Update theme to better match Relay brand

### Patch Changes

- Updated dependencies [ef840d0]
  - @reservoir0x/relay-sdk@0.0.0-canary-20250813132716
  - @reservoir0x/relay-kit-hooks@0.0.0-canary-20250813132716

## 2.17.5

### Patch Changes

- 5c97c8d: Fix modal gap on mobile

## 2.17.4

### Patch Changes

- fd0b328: Add gas sponsorship functionality
- Updated dependencies [fd0b328]
  - @relayprotocol/relay-kit-hooks@1.12.1
  - @relayprotocol/relay-sdk@2.4.1

## 2.17.3

### Patch Changes

- b2d6c8c: Always show price impact regardless of input mode

## 2.17.2

### Patch Changes

- 8a8d560: Reenable solana for protocolv2

## 2.17.1

### Patch Changes

- a50bea6: Disable protocol v2 on solana

## 2.17.0

### Minor Changes

- 6400542: Add websocket support and refactor executeSteps

### Patch Changes

- Updated dependencies [6400542]
  - @reservoir0x/relay-kit-hooks@1.12.0
  - @reservoir0x/relay-sdk@2.4.0

## 2.16.2

### Patch Changes

- c309276: Increase prefers v2 threshold to $100

## 2.16.1

### Patch Changes

- a284af5: revert overflow fix

## 2.16.0

### Minor Changes

- bb08004: Fix token amount overflow on success screen

### Patch Changes

- 09ccc5c: Fix Hyperliquid wallet compatability
- 2669722: Bump USD threshold for protocolv2 logic
- a437ede: Improve ui when no route are available

## 2.15.11

### Patch Changes

- 762dc3c: Add refundTo for HL withdrawals

## 2.15.10

### Patch Changes

- dce6e56: Prevent onAnalyticEvent from throwing errors internally
- 1a88de0: Add hyperliquid usd send functionality
- Updated dependencies [1a88de0]
  - @reservoir0x/relay-sdk@2.3.2
  - @reservoir0x/relay-kit-hooks@1.11.3

## 2.15.9

### Patch Changes

- cfad35b: Fix bug with selecting token from trending tokens list
- d1aeceb: Enable protocol v2 for chains programatically
- 2bc1938: Add context to CURRENCY_STEP_CHAIN_FILTER event
- Updated dependencies [d1aeceb]
  - @reservoir0x/relay-sdk@2.3.1
  - @reservoir0x/relay-kit-hooks@1.11.2

## 2.15.8

### Patch Changes

- fbb50ac: Add log to AGW check error
- 1627058: Add usd values to swap events
- 54e4628: Use max slippage between user input and quote for display
- 7985e6b: Add relay trending tokens to token selector
- a95050e: Enable more v2 protocol chains
- Updated dependencies [7985e6b]
  - @reservoir0x/relay-kit-hooks@1.11.1

## 2.15.7

### Patch Changes

- 96351f0: Add more protocol v2 chains

## 2.15.6

### Patch Changes

- 506f105: Address accessibility issues
- ff38840: Add protocol v2 enabled chains

## 2.15.5

### Patch Changes

- 7e4273d: Enable preferv2 protocol for more chains (Ethereum, Polygon, BNB, OP, Zksync)

## 2.15.4

### Patch Changes

- 1aae32c: Reenable prefers protocolv2 for a subset of chains

## 2.15.3

### Patch Changes

- 4334b2f: Disable protocolv2 usage

## 2.15.2

### Patch Changes

- be1ec2c: Enable prefersV2 for Avalanche, unichain and Gnosis

## 2.15.1

### Patch Changes

- c8ef9b5: Disable gas top up by default

## 2.15.0

### Minor Changes

- aee47ea: Upgrade viem to >=2.26.0

### Patch Changes

- Updated dependencies [aee47ea]
  - @reservoir0x/relay-kit-hooks@1.11.0
  - @reservoir0x/relay-sdk@2.3.0

## 2.14.0

### Minor Changes

- 3dbf1be: Upgrade sdk types and add custom logic for blast protocol v2 configuration

### Patch Changes

- dad85e2: Check custom address against CEX address list
- Updated dependencies [3dbf1be]
  - @reservoir0x/relay-sdk@2.2.0
  - @reservoir0x/relay-kit-hooks@1.10.6

## 2.13.3

### Patch Changes

- 1b67ee5: Add warning for missing token price detection + add stroke to all alerts

## 2.13.2

### Patch Changes

- ac027bb: Hide gas token badge for hyperliquid usdc

## 2.13.1

### Patch Changes

- Updated dependencies [9e35bcd]
  - @reservoir0x/relay-sdk@2.1.3
  - @reservoir0x/relay-kit-hooks@1.10.5

## 2.13.0

### Minor Changes

- 57c625b: Fix destination wallet alert showing without wallet selection

### Patch Changes

- 862ee79: Add themeScheme to the provider to improve SSR hydration

## 2.12.0

### Minor Changes

- e3e114e: Switch to Dune's Sim api for token balances

### Patch Changes

- 9c81150: Hide display of batch txs on success step
- b6e92a9: Improve usd fee display
- 37479c3: Adds toggle to switch between token amount and usd input
- 3471571: Remove referrer from requests api calls
- Updated dependencies [3471571]
  - @reservoir0x/relay-kit-hooks@1.10.4

## 2.11.4

### Patch Changes

- Updated dependencies [1da754c]
  - @reservoir0x/relay-kit-hooks@1.10.3

## 2.11.3

### Patch Changes

- 1d8da8a: Update endpoints
- 8d5e07c: Ellipsify conversion rate + add tooltip to prevent overflow
- c3a562f: Fix cropped token selector text
- 6049aa6: Add hypevm to vmtypes for destination
- 3aabf44: Decrease high fee warning threshold to 1.5%
- Updated dependencies [1d8da8a]
- Updated dependencies [6049aa6]
  - @reservoir0x/relay-kit-hooks@1.10.2
  - @reservoir0x/relay-sdk@2.1.2

## 2.11.2

### Patch Changes

- 8b4754a: Allow changing the polling interval for confirmation and improve RPC configuration
- Updated dependencies [8b4754a]
  - @reservoir0x/relay-sdk@2.1.1
  - @reservoir0x/relay-kit-hooks@1.10.1

## 2.11.1

### Patch Changes

- f073269: Fix solana address regex

## 2.11.0

### Minor Changes

- bb63fc9: Deduplicate request IDs

### Patch Changes

- 73334f9: Add copy for new refund reason
- d0971ec: Add better handling for eclipse rpc balance errors
- b30f584: Allow selecting wallet before selecting chain
- 42aa03d: Add context to wallet_selector events
- dc9da43: Fix distorted token images
- 4d75f3a: Capture quote to be used in TransactionModal
- Updated dependencies [bb63fc9]
- Updated dependencies [758f8a7]
  - @reservoir0x/relay-kit-hooks@1.10.0
  - @reservoir0x/relay-sdk@2.1.0

## 2.10.12

### Patch Changes

- c40a8ea: Fix tx confirmation issue preventing the error screen from showing

## 2.10.11

### Patch Changes

- df9ec72: Allow slippage to be set to 0.01 in the slippage configuration component
- 6fa5e73: Hide amount usd if returned value is 0
- eaeab61: Use eclipse RPC for widget balances

## 2.10.10

### Patch Changes

- 260725c: Remove max width from suggested token pills
- 665cc92: Fix token selector scroll bug and improve dialog animation

## 2.10.9

### Patch Changes

- dd0f93c: Improve DEPOSIT_SUCCESS logic by checking pending status
- Updated dependencies [dd0f93c]
  - @reservoir0x/relay-sdk@2.0.3
  - @reservoir0x/relay-kit-hooks@1.9.13

## 2.10.8

### Patch Changes

- dc09164: Fix broken suggested token logoUrl
- 43bee2a: add AVAX to ME wallet compatibility
- Updated dependencies [e169c87]
  - @reservoir0x/relay-sdk@2.0.2
  - @reservoir0x/relay-kit-hooks@1.9.12

## 2.10.7

### Patch Changes

- a4f7deb: Fix status code data point for quote_error

## 2.10.6

### Patch Changes

- 1df049b: Add status to quote error
- e572905: Adjust gas top up copy
- dab775f: Lock viem version to patch only to avoid breaking changes
- Updated dependencies [dab775f]
  - @reservoir0x/relay-kit-hooks@1.9.11
  - @reservoir0x/relay-sdk@2.0.1

## 2.10.5

### Patch Changes

- 2ee2f44: Fix receipt validation
- Updated dependencies [5759fd0]
  - @reservoir0x/relay-sdk@2.0.0
  - @reservoir0x/relay-kit-hooks@1.9.10

## 2.10.4

### Patch Changes

- eed08f3: Fix gas top up bigint error
- Updated dependencies [e5d8e39]
  - @reservoir0x/relay-sdk@1.8.1
  - @reservoir0x/relay-kit-hooks@1.9.9

## 2.10.3

### Patch Changes

- b74d695: Fix race condition with events

## 2.10.2

### Patch Changes

- 09be9a1: Add quote_request_id to all swap events

## 2.10.1

### Patch Changes

- 1c1c05c: Fix issues with quote_id

## 2.10.0

### Minor Changes

- d430ab3: Overhaul analytics events

### Patch Changes

- 47a0157: Add interval to regenerate hash every 15m
- 16beb2e: Refresh quote data when tx modal closes
- Updated dependencies [d430ab3]
  - @reservoir0x/relay-sdk@1.8.0
  - @reservoir0x/relay-kit-hooks@1.9.8

## 2.9.14

### Patch Changes

- ee3693a: Add sui wallet adapter
- 83769eb: Switch to sha256 from murmur3 to fix esm compatibility issue
- 3ae300a: Fix address comparison logic in MultiWalletDropdown
- Updated dependencies [ee3693a]
  - @reservoir0x/relay-sdk@1.7.4
  - @reservoir0x/relay-kit-hooks@1.9.7

## 2.9.13

### Patch Changes

- 052745e: Add a quoteRequestId when requests and receiving a quote
- fe54a20: Improve quote and swap analytics
- c3c4a53: Rename quote events
- Updated dependencies [052745e]
- Updated dependencies [fe54a20]
- Updated dependencies [bc85ead]
  - @reservoir0x/relay-kit-hooks@1.9.6
  - @reservoir0x/relay-sdk@1.7.3

## 2.9.12

### Patch Changes

- fe2398d: Display estimated USD value for input token before swap quote is available
- Updated dependencies [4fb4ac3]
  - @reservoir0x/relay-sdk@1.7.2
  - @reservoir0x/relay-kit-hooks@1.9.5

## 2.9.11

### Patch Changes

- afdb901: Render fallback token placeholder using symbol initial
- b2af4e9: Add sei to ME wallet compatibility
- effd487: Add fallback mechanism when InternalJSONRPC occurrs
- 6416987: Max Button gas estimation improvements for evm
- af85e2a: Sync sdk types and update sugested tokens to use logoURI from featured tokens
- Updated dependencies [effd487]
- Updated dependencies [af85e2a]
  - @reservoir0x/relay-sdk@1.7.1
  - @reservoir0x/relay-kit-hooks@1.9.4

## 2.9.10

### Patch Changes

- 6940a55: Gas top up functionality
- Updated dependencies [6940a55]
  - @reservoir0x/relay-sdk@1.7.0
  - @reservoir0x/relay-kit-hooks@1.9.3

## 2.9.9

### Patch Changes

- 293486b: Add additional refund reason messaging
- 9868461: Add ronin wallet compatibility
- b2187e1: Upgrade to new dune svm balance api
- Updated dependencies [293486b]
  - @reservoir0x/relay-kit-hooks@1.9.2
  - @reservoir0x/relay-sdk@1.6.15

## 2.9.8

### Patch Changes

- a8ecc87: Reset swap widget inputs after a successful swap
- d243416: Fix slice error on confirmation screens
- 0e55b40: Handle rejecting tx in AGW

## 2.9.7

### Patch Changes

- ed9cddb: Fix chain scroll bug

## 2.9.6

### Patch Changes

- 74929ec: Fix chain filter scroll into view
- 975b6d1: Add additional data to token select exit event
- b2782e9: Add endpoint to APIError for debugging
- Updated dependencies [b2782e9]
  - @reservoir0x/relay-sdk@1.6.14
  - @reservoir0x/relay-kit-hooks@1.9.1

## 2.9.5

### Patch Changes

- f0ed8bc: Prevent AGW from receiving incompatible funds

## 2.9.4

### Patch Changes

- 9eef113: Fix token symbol overflow within token selector
- e5d2bb9: Add privateChainIds to RelayKitProvider options
- be993e3: Add dropdown-border theme element

## 2.9.3

### Patch Changes

- f7a90ba: Fix useCurrencyBalnce hook bug

## 2.9.2

### Patch Changes

- e0f74be: Update analytic events for token selector
- ca56384: Fix undefined token setting in swap widget

## 2.9.1

### Patch Changes

- 40c1910: Fix token setters

## 2.9.0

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

- 12c8e59: Allow dune base api to fallback to default
- Updated dependencies [bf8dbdb]
  - @reservoir0x/relay-kit-hooks@1.9.0
  - @reservoir0x/relay-sdk@1.6.13

## 2.8.0

### Minor Changes

- ccff74e: Refactor dune api config

### Patch Changes

- 7e7df25: OnrampModal: reset recipient if vm changes and recipient is now invalid
- 36bad1d: Add a prop to disable paste address wallet option
- cff46c3: Fix conversion rate display bug
- 5b70dc4: Add a short cache for balance queries to optimize dune usage

## 2.7.19

### Patch Changes

- Updated dependencies [66b8de8]
  - @reservoir0x/relay-sdk@1.6.12
  - @reservoir0x/relay-kit-hooks@1.8.8

## 2.7.18

### Patch Changes

- 0af5808: Update API SDK types, fix react 19 component type issues
- Updated dependencies [0af5808]
  - @reservoir0x/relay-sdk@1.6.11
  - @reservoir0x/relay-kit-hooks@1.8.7

## 2.7.17

### Patch Changes

- dfbca22: Improve OnrampModal robustness
- 16c07ed: Always return QR code for deposit address flow

## 2.7.16

### Patch Changes

- 769d648: Add Sui VM support
- Updated dependencies [769d648]
  - @reservoir0x/relay-sdk@1.6.10
  - @reservoir0x/relay-kit-hooks@1.8.6

## 2.7.15

### Patch Changes

- 05733be: Uniswap wallet compatability configurations
- 93331ae: Fix max capacity error message not shown

## 2.7.14

### Patch Changes

- 7f6c958: Detect changes to destination chain and select supporting wallet
- bc77582: Add scripts for statically bundling versions
- 842b547: Improve Deposit address logic in TokenSelector
- 72f7f75: Fix a bug where changing the chain to a different vm would not find the supported linked wallet
- cdc8d92: Handle custom block explorer transaction page
- Updated dependencies [bc77582]
- Updated dependencies [cdc8d92]
  - @reservoir0x/relay-kit-hooks@1.8.5
  - @reservoir0x/relay-sdk@1.6.9

## 2.7.13

### Patch Changes

- 3b733af: Add analytic events for chain select
- 38bfb4c: Rename connect CTA to "Connect Wallet"
- 2b603a3: Fix approval tx display on swap confirmation screen

## 2.7.12

### Patch Changes

- 8376d7f: Remove duplicate price impact warning
- 63be014: Fix bug where deposit address origin prevented connecting a destination wallet
- Updated dependencies [3993eb3]
  - @reservoir0x/relay-sdk@1.6.8
  - @reservoir0x/relay-kit-hooks@1.8.4

## 2.7.11

### Patch Changes

- 00d34dd: Fix default unverified tokens not prompting approval

## 2.7.10

### Patch Changes

- 0cad99d: Fix tvm filter

## 2.7.9

### Patch Changes

- f1f6d42: Tron support
- Updated dependencies [f1f6d42]
  - @reservoir0x/relay-sdk@1.6.7
  - @reservoir0x/relay-kit-hooks@1.8.3

## 2.7.8

### Patch Changes

- Updated dependencies [7a675e3]
- Updated dependencies [b0d1c88]
  - @reservoir0x/relay-kit-hooks@1.8.2
  - @reservoir0x/relay-sdk@1.6.6

## 2.7.7

### Patch Changes

- 62952a9: Ensure quote is always fresh when TransactionModal closes

## 2.7.6

### Patch Changes

- 4f5f328: Fix transaction validating event getting triggered multiple times
- Updated dependencies [e0133b1]
  - @reservoir0x/relay-sdk@1.6.5
  - @reservoir0x/relay-kit-hooks@1.8.1

## 2.7.5

### Patch Changes

- 5107aee: Dune token api chain_ids update
- a173c5a: Remove 'Review Quote' step and consolidate tx flow into one ui state

## 2.7.4

### Patch Changes

- 99c4dbd: Fixes for suggested tokens and default token

## 2.7.3

### Patch Changes

- 5eefe1f: Fix default selected token
- a662444: Wallet compatibility for major wallets and abstract address detection

## 2.7.2

### Patch Changes

- 3a6fdd7: Update slippage tolerance logic to handle remote swaps

## 2.7.1

### Patch Changes

- 5af363f: Fix dialog and dropdown menu incompatibility

## 2.7.0

### Minor Changes

- df2820a: Remove usePrice hook, queryPrice action, and PriceResponse type

### Patch Changes

- 2aaf42a: Remap max liquidity error
- Updated dependencies [df2820a]
- Updated dependencies [0ccd0d7]
  - @reservoir0x/relay-kit-hooks@1.8.0
  - @reservoir0x/relay-sdk@1.6.4

## 2.6.11

### Patch Changes

- a601dfa: Handle confirmation error appropriately
- Updated dependencies [a601dfa]
  - @reservoir0x/relay-sdk@1.6.3
  - @reservoir0x/relay-kit-hooks@1.7.2

## 2.6.10

### Patch Changes

- 5be1e1d: Fix slippage displayed for same-chain-swaps

## 2.6.9

### Patch Changes

- 6772e0f: Fix slippage config bug on rerender

## 2.6.8

### Patch Changes

- c876fdf: Add slippage configuration component
- 914af94: Fix ChainTokenIcon fallback dimensions
- 46e6c73: Fix onramping dollar formatting
- 1cabbd1: Increase width of onramp widget

## 2.6.7

### Patch Changes

- a5e77cc: Hide fiat currency selector

## 2.6.6

### Patch Changes

- a90dc24: Add onTokenChange callback handler to OnrampWidget

## 2.6.5

### Patch Changes

- a89bedd: Fix onramping bugs

## 2.6.4

### Patch Changes

- 7c7d3ce: Fix onramp modal parseUnits error with eth amount

## 2.6.3

### Patch Changes

- 869d750: Fix onramping bugs: hide suggested tokens, avoid same chain swaps
- 620e41d: OnrampModal bugs
- 773f61e: Fix useEnsResolver hook undefined address
- 1bf4aa7: Sync api types, append moonpay id to relay request
- 4215d2e: Fix solver status timeout ui bug and split error into sub error
- Updated dependencies [1bf4aa7]
- Updated dependencies [4215d2e]
  - @reservoir0x/relay-sdk@1.6.2
  - @reservoir0x/relay-kit-hooks@1.7.1

## 2.6.2

### Patch Changes

- 9ae33f8: Fix default chain icons

## 2.6.1

### Patch Changes

- 5a8bcfc: Fix bugs with onramping input

## 2.6.0

### Minor Changes

- dc81aac: OnrampWidget and useTokenPrice hook

### Patch Changes

- Updated dependencies [dc81aac]
  - @reservoir0x/relay-kit-hooks@1.7.0

## 2.5.6

### Patch Changes

- af6c612: Fix token lock issues in SwapWidget

## 2.5.5

### Patch Changes

- c205df0: Update logs to include steps

## 2.5.4

### Patch Changes

- 72cdfad: Update radix dialog version

## 2.5.3

### Patch Changes

- f0c558e: Add slippageTolerance prop to swap widget

## 2.5.2

### Patch Changes

- 27b298c: Fix theme token usage for inputs
- 2abfa1a: Fix recipient bug when multi wallet support is not enabled

## 2.5.1

### Patch Changes

- Updated dependencies [5a9208f]
  - @reservoir0x/relay-sdk@1.6.1
  - @reservoir0x/relay-kit-hooks@1.6.1

## 2.5.0

### Minor Changes

- 3ae98ed: Add support for batch transactions

### Patch Changes

- e7f0acc: Remove usePrice hook usage from widget
- 80aba91: Add support for EIP-5792 batch transactions
- Updated dependencies [3ae98ed]
- Updated dependencies [80aba91]
  - @reservoir0x/relay-kit-hooks@1.6.0
  - @reservoir0x/relay-sdk@1.6.0

## 2.4.0

### Minor Changes

- 1effc86: Upgrade viem peer dependency

### Patch Changes

- bbc62bc: Add usdc to ink chain's suggested tokens
- Updated dependencies [1effc86]
  - @reservoir0x/relay-kit-hooks@1.5.0
  - @reservoir0x/relay-sdk@1.5.0

## 2.3.10

### Patch Changes

- cbbe9b7: Add approve + swap ux flow and update cta copy in widget and modal

## 2.3.9

### Patch Changes

- 93d9556: Extract more data out of error message when sending to analytics handler

## 2.3.8

### Patch Changes

- a273799: Fix quote_error data
- 52ceb0c: Adjust how we handle approval denied and plugin closed errors

## 2.3.7

### Patch Changes

- 9928dbc: Add quote_error analytics event
- bf0e5ef: Fix token selector height bug
- Updated dependencies [9928dbc]
  - @reservoir0x/relay-kit-hooks@1.4.16

## 2.3.6

### Patch Changes

- f81fbfa: Fix dead address being allowed as burn address
- 0f3e5f5: Upgrade dune api version to v1
- Updated dependencies [7d6f035]
- Updated dependencies [f81fbfa]
  - @reservoir0x/relay-sdk@1.4.10
  - @reservoir0x/relay-kit-hooks@1.4.15

## 2.3.5

### Patch Changes

- 9d16628: Optimize token list merging and sorting logic in TokenSelector
- 5193c1a: Fix token overflow ui bug on token selector
- Updated dependencies [2b257cd]
  - @reservoir0x/relay-sdk@1.4.9
  - @reservoir0x/relay-kit-hooks@1.4.14

## 2.3.4

### Patch Changes

- Updated dependencies [91e7d85]
  - @reservoir0x/relay-kit-hooks@1.4.13

## 2.3.3

### Patch Changes

- 73f94b2: Update token selector dimensions and breakpoints
- cd44e80: Fix slippage ui bugs

## 2.3.2

### Patch Changes

- e2e93c7: Fix token selection bugs with lockChainId and restrictedTokens
- 869d7f8: Add additional data points to switch wallet event
- 46c7bdd: Update copy for link new wallet dropdown item

## 2.3.1

### Patch Changes

- d5b3c66: Optimize usePrice hook by moving baseChainId validation to SwapWidgetRenderer and removing checkExternalLiquiditySupport prop. This improves performance by skipping invalid canonical routes based on baseChainId relationships.
- cb7ded3: Spacing for DepositAddressModal
- Updated dependencies [1a593b5]
  - @reservoir0x/relay-kit-hooks@1.4.12

## 2.3.0

### Minor Changes

- 561b396: Deposit Address fallback functionality

### Patch Changes

- aa034bd: Remove trailing zeros from formatted amount
- dc6b34c: Include additional parameters when generating tx urls
- Updated dependencies [561b396]
  - @reservoir0x/relay-kit-hooks@1.4.11

## 2.2.28

### Patch Changes

- c7167e6: Restore slippage UI component in transaction review step

## 2.2.27

### Patch Changes

- 9e50085: Allow selecting same chain from chain selector
- Updated dependencies [bb5a8d0]
  - @reservoir0x/relay-sdk@1.4.8
  - @reservoir0x/relay-kit-hooks@1.4.10

## 2.2.26

### Patch Changes

- 9255bd1: Hide slippage ui temporarily

## 2.2.25

### Patch Changes

- 3a71c56: Fix slippage ui bugs

## 2.2.24

### Patch Changes

- 90c9ef9: Add slippage details to review quote screen

## 2.2.23

### Patch Changes

- 8d62614: Add onSwapValidating callback
- 25d17fa: Use transaction data rather than quote data on success screen
- 9a34e7e: Update SwapConfirmationStep ui to fix overflow

## 2.2.22

### Patch Changes

- 68ad52a: Add new theme tokens and section ids
- 372fcd4: Fix undefined placeholder in custom address model when toChain is undefined

## 2.2.21

### Patch Changes

- dce3b7b: Ensure dead address is properly generated

## 2.2.20

### Patch Changes

- 04ba9cf: Fix zero quote api error message
- 31b754f: Fix high price impact warning
- Updated dependencies [a52745f]
  - @reservoir0x/relay-sdk@1.4.7
  - @reservoir0x/relay-kit-hooks@1.4.9

## 2.2.19

### Patch Changes

- fa63f61: Hide route selector in fee breakdown in single chain mode

## 2.2.18

### Patch Changes

- 4fffded: Allow overriding chain to connector list

## 2.2.17

### Patch Changes

- d1fd8ae: Remove route selector from single chain mode
- 604b9f6: Add chain icon to token selector in single chain mode
- ce675ba: Fix switch tokens button border theme

## 2.2.16

### Patch Changes

- 0c92f0e: Add single chain mode to swap widget
- Updated dependencies [1c68705]
  - @reservoir0x/relay-kit-hooks@1.4.8

## 2.2.15

### Patch Changes

- 69df434: Support for eclipse svm
- Updated dependencies [69df434]
  - @reservoir0x/relay-sdk@1.4.6
  - @reservoir0x/relay-kit-hooks@1.4.7

## 2.2.14

### Patch Changes

- bbad717: Fix capacity exceeded error to find max capacity
- 0292590: Add suggested tokens to token selector
- Updated dependencies [0292590]
  - @reservoir0x/relay-sdk@1.4.5
  - @reservoir0x/relay-kit-hooks@1.4.6

## 2.2.13

### Patch Changes

- ab5bc9b: Handle max capacity error when maximum not returned in error message
- 2ea4fde: Impprove wallet switch error handling
- Updated dependencies [2ea4fde]
  - @reservoir0x/relay-sdk@1.4.4
  - @reservoir0x/relay-kit-hooks@1.4.5

## 2.2.12

### Patch Changes

- 3dd7177: Update solana dead address
- Updated dependencies [3dd7177]
  - @reservoir0x/relay-sdk@1.4.3
  - @reservoir0x/relay-kit-hooks@1.4.4

## 2.2.11

### Patch Changes

- f9b6975: Remove support for setting unverified tokens from the chain selector
- 5745538: Update token uri fallback styling

## 2.2.10

### Patch Changes

- 6c52029: Update unverified token modal to link out to block explorer's token page
- 40aece0: Fix token selector trigger overflow
- aceb483: Fix pending balance bug breaking ui

## 2.2.9

### Patch Changes

- 631f997: Add support for unverified tokens
- e8681aa: Display pending balance when bitcoin tx is inflight
- 73525f1: Remove logic to prefill address with connected address in custom address modal
- Updated dependencies [631f997]
  - @reservoir0x/relay-sdk@1.4.2
  - @reservoir0x/relay-kit-hooks@1.4.3

## 2.2.8

### Patch Changes

- 742a49a: Double time estimate for bitcoin

## 2.2.7

### Patch Changes

- 87b0bca: Make selector theme optional

## 2.2.6

### Patch Changes

- a1e9418: Add disclaimer messaging in confirmation modal with long canonical relays
- bd1ec82: Add widget selector theme variable
- b68e6c1: Fix 0 price impact

## 2.2.5

### Patch Changes

- 47c6c04: Fix parallel quoting when quote returns errror but price does not
- fc902d3: Remove stroke from route selector when focused

## 2.2.4

### Patch Changes

- 321a64e: Fix double route ui issue where price error shows up alongside valid quote data

## 2.2.3

### Patch Changes

- 104fe18: Expand bitcoin address validation to taproot and base58

## 2.2.2

### Patch Changes

- f18951c: Fetch price and quote in parallel to improve price accuracy in SwapWidget
- Updated dependencies [f18951c]
  - @reservoir0x/relay-kit-hooks@1.4.2

## 2.2.1

### Patch Changes

- 6237949: Fix bugs with bitcoin implementation
- Updated dependencies [6237949]
  - @reservoir0x/relay-sdk@1.4.1
  - @reservoir0x/relay-kit-hooks@1.4.1

## 2.2.0

### Minor Changes

- 07917f6: Bitcoin support

### Patch Changes

- Updated dependencies [d3f975d]
- Updated dependencies [07917f6]
  - @reservoir0x/relay-kit-hooks@1.4.0
  - @reservoir0x/relay-sdk@1.4.0

## 2.1.9

### Patch Changes

- 29bb388: Added keyboard navigation to token selector

## 2.1.8

### Patch Changes

- ac81750: Add input and output amount to max capacity event

## 2.1.7

### Patch Changes

- 2134530: Replace exact_output with expected_output tradeType
- Updated dependencies [2134530]
  - @reservoir0x/relay-sdk@1.3.4
  - @reservoir0x/relay-kit-hooks@1.3.4

## 2.1.6

### Patch Changes

- cea3f43: Fix ux issues with canonical route selector

## 2.1.5

### Patch Changes

- af05332: Improve price impact, handle no instant liquidity ux

## 2.1.4

### Patch Changes

- fbe5a41: Improvements on the canonical fallback ux

## 2.1.3

### Patch Changes

- 25d9c9a: Fix disabled token selector background and issue with resetting canonical route

## 2.1.2

### Patch Changes

- 9b0319e: Remove hardcoded canonical currencies

## 2.1.1

### Patch Changes

- d7a2ced: Fix canonical check amount, disable token selector when one option available

## 2.1.0

### Minor Changes

- 466cf46: Implement canonical+ support into SwapWidget, remove ChainWidget

## 2.0.8

### Patch Changes

- e3044ff: Fix token selector balance display

## 2.0.7

### Patch Changes

- 49cd085: Fix swap modal closing when dynamic embedded wallet tx modal is prompted and clicked on

## 2.0.6

### Patch Changes

- Updated dependencies [3f88d12]
  - @reservoir0x/relay-sdk@1.3.3
  - @reservoir0x/relay-kit-hooks@1.3.3

## 2.0.5

### Patch Changes

- e0b311d: Patches fixes for Solana + multi wallet dropdown ui

## 2.0.4

### Patch Changes

- e763551: Fix minor CustomAddressModal bugs

## 2.0.3

### Patch Changes

- 277bfc5: Fix wallet switching in ChainWidget, fix sdk convert viem chain to RelayChain helper
- 1edca7c: Removed max button when Solana balance is less than minimum buffer.
- Updated dependencies [277bfc5]
  - @reservoir0x/relay-sdk@1.3.2
  - @reservoir0x/relay-kit-hooks@1.3.2

## 2.0.2

### Patch Changes

- 78e5d13: Added a buffer of 0.02 minimum when selecting max for a Solana balance
- b1526cb: Fix solana custom address prompt

## 2.0.1

### Patch Changes

- dc387e3: Fix solana balance cached after swapping

## 2.0.0

### Major Changes

- 2c38afe: Add solana ui support in SwapWidget

### Patch Changes

- Updated dependencies [2c38afe]
  - @reservoir0x/relay-sdk@1.3.1
  - @reservoir0x/relay-kit-hooks@1.3.1

## 1.4.1

### Patch Changes

- c5ed1d8: Improve high price impact copy

## 1.4.0

### Minor Changes

- a8215cf: Abstract txs in Adapted Wallet + new Solana Adapter

### Patch Changes

- Updated dependencies [a8215cf]
  - @reservoir0x/relay-kit-hooks@1.3.0
  - @reservoir0x/relay-sdk@1.3.0

## 1.3.20

### Patch Changes

- ae0dd9b: Remove resetting of chain filter when token selector is closed
- 10a4d30: Fix modal's "x" button size and alignment
- 41feac9: Expand support for svm chains when setting addresses
- Updated dependencies [41feac9]
  - @reservoir0x/relay-sdk@1.2.2
  - @reservoir0x/relay-kit-hooks@1.2.5

## 1.3.19

### Patch Changes

- a93ae37: Chain selector ux tweaks

## 1.3.18

### Patch Changes

- 2d33c4a: Update high price impact warning logic
- 128127f: Update swap widget padding and box shadow

## 1.3.17

### Patch Changes

- 9fe399d: Fix conversion rate formatting bug

## 1.3.16

### Patch Changes

- 7079727: Fix ui overflow on transaction modal
- 32c533e: Allow fetching solana quotes with no custom address

## 1.3.15

### Patch Changes

- e6f3183: Fix search by chain displayName
- 5caf19b: Update Swapping CTA

## 1.3.14

### Patch Changes

- 2a11467: Small token selector bug fixes

## 1.3.13

### Patch Changes

- f409525: Fix token selector chain filter bug

## 1.3.12

### Patch Changes

- 6001f8d: Use default token list when chain is filtered

## 1.3.11

### Patch Changes

- 2c6ead0: Chain selector improvements

## 1.3.10

### Patch Changes

- 9b623c2: Add styling support for undefined tokens in new swap widget

## 1.3.9

### Patch Changes

- 7a084fa: New swap widget ui
- Updated dependencies [7a084fa]
  - @reservoir0x/relay-kit-hooks@1.2.4
  - @reservoir0x/relay-sdk@1.2.1

## 1.3.8

### Patch Changes

- 9e14a17: Better handling of transaction in flight and post transaction ui, handle refund status when polling for transaction success
- Updated dependencies [9e14a17]
  - @reservoir0x/relay-sdk@1.2.0
  - @reservoir0x/relay-kit-hooks@1.2.3

## 1.3.7

### Patch Changes

- Updated dependencies [78c6ed0]
  - @reservoir0x/relay-sdk@1.1.2
  - @reservoir0x/relay-kit-hooks@1.2.2

## 1.3.6

### Patch Changes

- 7a1a4c7: Fix analytics in TransactionModal

## 1.3.5

### Patch Changes

- 7d3f84d: Update balance display for solana

## 1.3.4

### Patch Changes

- 785b732: Update solana token selector logic

## 1.3.3

### Patch Changes

- 3ae5fee: Prevent switch token button in swap widget when swapping to solana token

## 1.3.2

### Patch Changes

- 98bf004: Reduce swap conversion rate from 5 decimals to 2 decimals
- 4473144: Link out to to chain block explorer in review quote ux
- 6363308: Handle 0s time estimate
- 35d5e43: Improve custom wallet address modal ux
- 2cd9327: Improve tx error messaging
- b940e97: Reset custom address when switching to token from solana to evm chain
- a42142d: Price Impact ui tweaks
- Updated dependencies [28ed450]
  - @reservoir0x/relay-sdk@1.1.1
  - @reservoir0x/relay-kit-hooks@1.2.1

## 1.3.1

### Patch Changes

- df71a3b: Support Solana deposits in Swap widget

## 1.3.0

### Minor Changes

- b9db008: Upgrade /requests api to /requests/v2

### Patch Changes

- 4cd7401: ChainWidget: Fix copy in SwapRouteSelector
- Updated dependencies [b9db008]
  - @reservoir0x/relay-kit-hooks@1.2.0

## 1.2.0

### Minor Changes

- 105d1b8: Switch from execute/swap to quote api

### Patch Changes

- Updated dependencies [c158099]
- Updated dependencies [105d1b8]
  - @reservoir0x/relay-sdk@1.1.0
  - @reservoir0x/relay-kit-hooks@1.1.0

## 1.1.18

### Patch Changes

- efd44d6: Add price impact warning to review quote ux
- b342c8d: Add support for iconUrl chain icon override
- Updated dependencies [b342c8d]
  - @reservoir0x/relay-sdk@1.0.13
  - @reservoir0x/relay-kit-hooks@1.0.19

## 1.1.17

### Patch Changes

- f66e0f5: Fix safari modal animation flickering bug
- 87239fa: Add defaultExternalChainToken to Chain Widget

## 1.1.16

### Patch Changes

- Updated dependencies [ec9b20f]
  - @reservoir0x/relay-sdk@1.0.12
  - @reservoir0x/relay-kit-hooks@1.0.18

## 1.1.15

### Patch Changes

- Updated dependencies [92b9c71]
  - @reservoir0x/relay-sdk@1.0.11
  - @reservoir0x/relay-kit-hooks@1.0.17

## 1.1.14

### Patch Changes

- fac3415: Fix chain widget testnet configuration
- Updated dependencies [fac3415]
  - @reservoir0x/relay-kit-hooks@1.0.16

## 1.1.13

### Patch Changes

- 5acf10e: Fix swap widget cta bug

## 1.1.12

### Patch Changes

- 23b528c: Remove compact formatting from review quote

## 1.1.11

### Patch Changes

- 00da309: Decouple dune balance loading from token selector

## 1.1.10

### Patch Changes

- Add review quote step, refactor modal renderers
- af694ab: Fix dollar formatting sub 0 and price impact spacing
- e231382: Color coding price impact
- Updated dependencies
- Updated dependencies [2d22eec]
  - @reservoir0x/relay-kit-hooks@1.0.15
  - @reservoir0x/relay-sdk@1.0.10

## 1.1.9

### Patch Changes

- b3432f4: Fix dropdown item hover color

## 1.1.8

### Patch Changes

- 3648ec3: Better contextualize actions based on operation
- ea3e6c5: Only show fill time on success page if sub 10s
- d5b3f82: Export TokenSelector component
- Updated dependencies [3648ec3]
- Updated dependencies [be74a6a]
  - @reservoir0x/relay-sdk@1.0.9
  - @reservoir0x/relay-kit-hooks@1.0.14

## 1.1.7

### Patch Changes

- 7445bbf: Reset canonical selection on ChainWidget unless supported

## 1.1.6

### Patch Changes

- 433ca57: Add txHashes to success and error events
- 7c8fb89: Add transaction validating event

## 1.1.5

### Patch Changes

- 4cf2285: Update chain display in token select ui

## 1.1.4

### Patch Changes

- 02c5ea0: Sort token selector by total value usd and balance

## 1.1.3

### Patch Changes

- 643c6a6: Add success screen for canonical
- Updated dependencies [1e83361]
  - @reservoir0x/relay-sdk@1.0.8
  - @reservoir0x/relay-kit-hooks@1.0.13

## 1.1.2

### Patch Changes

- eae9b4d: ChainWidget Canonical functionality

## 1.1.1

### Patch Changes

- 3f2bd68: Remove log

## 1.1.0

### Minor Changes

- 0384db0: Refactor SwapWidget and add new ChainWidget for deposit/withdraw ux

### Patch Changes

- 4335c35: Add tests and fix global axios instance
- Updated dependencies [4335c35]
  - @reservoir0x/relay-kit-hooks@1.0.12
  - @reservoir0x/relay-sdk@1.0.7

## 1.0.16

### Patch Changes

- Updated dependencies [5c1a210]
  - @reservoir0x/relay-kit-hooks@1.0.11

## 1.0.15

### Patch Changes

- Updated dependencies [ec5e68e]
  - @reservoir0x/relay-kit-hooks@1.0.10

## 1.0.14

### Patch Changes

- f7f014b: Pass source in widget

## 1.0.13

### Patch Changes

- d264b99: Fix capabilities check when coinbase wallet connected
- 5184197: Improve post transaction polling to increase speed
- Updated dependencies [5184197]
  - @reservoir0x/relay-sdk@1.0.6
  - @reservoir0x/relay-kit-hooks@1.0.9

## 1.0.12

### Patch Changes

- 4758845: Update swap time icon color code
- 5a6f8ca: Hide balance column in TokenSelector when account is not connected
- d2c94a3: Disable useCapabilities except for on coinbase wallet

## 1.0.11

### Patch Changes

- ffb9ebe: Fix button color when token selector is locked
- 1945809: Move wallet chain id check to further in the flow
- Updated dependencies [1945809]
  - @reservoir0x/relay-kit-hooks@1.0.8
  - @reservoir0x/relay-sdk@1.0.5

## 1.0.10

### Patch Changes

- b093883: Add lock token params to swap widget"

## 1.0.9

### Patch Changes

- 577658a: Update powered by reservoir to use logo
- 525e523: Fix total price impact copy
- 813be48: Add onSuccess and onError callbacks for SwapWidget
- Updated dependencies [813be48]
  - @reservoir0x/relay-kit-hooks@1.0.7

## 1.0.8

### Patch Changes

- f0ecb82: Allow same currency swapping when different recipient
- 7361f60: Fix RelayKitProvider initialization
- Updated dependencies [6b5015b]
  - @reservoir0x/relay-sdk@1.0.4
  - @reservoir0x/relay-kit-hooks@1.0.6

## 1.0.7

### Patch Changes

- 5759936: Add app fee to breakdown ui
- 0c7e56c: Fix info icon alignment
- a3d4c06: Fix input icon position
- 0a8325b: Filter token search by configured tokens
- Updated dependencies [772b657]
- Updated dependencies [2922c29]
  - @reservoir0x/relay-sdk@1.0.3
  - @reservoir0x/relay-kit-hooks@1.0.5

## 1.0.6

### Patch Changes

- 7aa524c: Add app name and fees to RelayKitProvider options
- 9ad0dda: Add token change callbacks
- 7a073f8: Fix theme override selector

## 1.0.5

### Patch Changes

- ce46e72: Strip layers from generated ui kit stylesheet
- Updated dependencies [ce46e72]
  - @reservoir0x/relay-design-system@0.0.2
  - @reservoir0x/relay-kit-hooks@1.0.4
  - @reservoir0x/relay-sdk@1.0.2

## 1.0.4

### Patch Changes

- 592feb1: Make tanstack query a peer dependency
- Updated dependencies [592feb1]
  - @reservoir0x/relay-kit-hooks@1.0.3

## 1.0.3

### Patch Changes

- ac60282: Make wagmi a peer dependency

## 1.0.2

### Patch Changes

- 2c6d3da: Fix esm import errors
- Updated dependencies [2c6d3da]
  - @reservoir0x/relay-kit-hooks@1.0.2

## 1.0.1

### Patch Changes

- 4a55654: Fix deploy script
- Updated dependencies [4a55654]
  - @reservoir0x/relay-design-system@0.0.1
  - @reservoir0x/relay-kit-hooks@1.0.1
  - @reservoir0x/relay-sdk@1.0.1

## 1.0.0

### Major Changes

- ba72406: Refactor SDK to simplify, add ui packages

### Patch Changes

- Updated dependencies [ba72406]
  - @reservoir0x/relay-design-system@0.0.0
  - @reservoir0x/relay-kit-hooks@1.0.0
  - @reservoir0x/relay-sdk@1.0.0
