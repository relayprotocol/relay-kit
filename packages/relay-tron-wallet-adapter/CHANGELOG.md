# @relayprotocol/relay-tron-wallet-adapter

## 10.0.19

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2

## 10.0.18

### Patch Changes

- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1

## 10.0.17

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0

## 10.0.16

### Patch Changes

- 1645a87: Accept the owner's high-s signatures, which older wallet builds produce and the Tron network accepts, and the owner's signature from wallets that sign under one of the owner's active permissions (Permission_id set), by rebuilding the checked transaction with that permission. The node's reply is now refused unless it is a single smart contract call whose JSON, raw_data_hex and txID all match the request, so the transaction that is checked is the one that is broadcast. The wallet signs a copy of that checked transaction, a signature that isn't a single string is refused, and a step whose owner isn't the connected wallet is refused before the node call.
  
  The adapter still requires a single signature from the owner's own key. Owners that need several signatures (multi-sig) or sign with a key other than the owner's, such as a delegated key in an active permission or a reassigned owner permission, are refused with "Your wallet signed as …" and can't send through this adapter.
- 8487539: Only broadcast a Tron transaction signed by its owner: refuse when the wallet's active account differs before building or signing, and check the signature's signer before broadcasting
- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1

## 10.0.15

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0

## 10.0.14

### Patch Changes

- c9f9362: Stop marking a swap as failed when the transaction receipt can't be fetched (an RPC rate limit, 5xx, timeout or flaky node on any chain); Relay's status check now decides the outcome. A step still fails right away when the receipt shows a revert or the wallet adapter confirms an on-chain failure, which adapters now report with the new `TransactionFailedError` export (the SVM, Tron, TON, Lighter and XRP adapters throw it). While the status websocket is connected, a receipt error no longer starts status polling: the SDK keeps waiting on the websocket and checks the status once when the polling window ends, failing with `DepositTransactionTimeoutError` only if Relay hasn't seen the deposit. `handleConfirmTransactionStep` takes an optional `AbortSignal`, which the viem adapter uses to stop polling for the receipt once Relay's status (websocket or polling) shows it has seen the deposit.
- Updated dependencies [c9f9362]
- Updated dependencies [97ccb4f]
  - @relayprotocol/relay-sdk@9.1.0

## 10.0.13

### Patch Changes

- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4

## 10.0.12

### Patch Changes

- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3

## 10.0.11

### Patch Changes

- 2e78c9c: Fix Tron transactions from OKX Wallet being sent without their calldata and reverting on chain. `adaptTronWallet` now posts the calldata to the node's `wallet/triggersmartcontract` directly instead of through the wallet's injected TronWeb, whose builds before 5.3 (OKX Wallet ships 5.1) dropped it. The reply is still checked against the request before signing.
- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2

## 10.0.10

### Patch Changes

- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1

## 10.0.9

### Patch Changes

- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0

## 10.0.8

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0

## 10.0.7

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0

## 10.0.6

### Patch Changes

- 7abf878: Build TRON transactions with tronweb's triggerSmartContract so the node's reply is verified against the request before signing
- 574be36: Fail Tron transaction steps as soon as the node rejects the broadcast. `sendRawTransaction` reports a rejected broadcast (for example `TRANSACTION_EXPIRATION_ERROR` when the wallet prompt stays open past the transaction's expiry) in its result instead of throwing, so `handleSendTransactionStep` returned the txid of a transaction that never reached the chain and execution only failed after the 90 second confirmation timeout. It now throws `Broadcast failed: <reason>` with the node's decoded message. A duplicate broadcast (`DUP_TRANSACTION_ERROR`, the node already has the transaction) still goes on to confirmation.
- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0

## 10.0.5

### Patch Changes

- 73dd007: Require axios `^1.20.0` in `@relayprotocol/relay-sdk`, `@relayprotocol/relay-kit-hooks` and
  `@relayprotocol/relay-kit-ui`, so installs no longer resolve axios versions with published high
  severity advisories. The bitcoin, ethers, SVM and Tron wallet adapters no longer declare their
  own axios dependency; the ethers adapter's `axios@^0.27.2` is gone from installs.
- Updated dependencies [73dd007]
- Updated dependencies [d7d9ca0]
  - @relayprotocol/relay-sdk@8.0.5

## 10.0.4

### Patch Changes

- Updated dependencies [48d611d]
- Updated dependencies [aa83dcf]
  - @relayprotocol/relay-sdk@8.0.4

## 10.0.3

### Patch Changes

- Updated dependencies [18d40ba]
  - @relayprotocol/relay-sdk@8.0.3

## 10.0.2

### Patch Changes

- Updated dependencies [3181078]
  - @relayprotocol/relay-sdk@8.0.2

## 10.0.1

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

## 10.0.0

### Patch Changes

- Updated dependencies [c7ba781]
  - @relayprotocol/relay-sdk@8.0.0

## 9.0.3

### Patch Changes

- Updated dependencies [581e9d8]
  - @relayprotocol/relay-sdk@7.0.3

## 9.0.2

### Patch Changes

- Updated dependencies [e9dbac1]
  - @relayprotocol/relay-sdk@7.0.2

## 9.0.1

### Patch Changes

- Updated dependencies [fb843c4]
  - @relayprotocol/relay-sdk@7.0.1

## 9.0.0

### Patch Changes

- Updated dependencies [07dda45]
  - @relayprotocol/relay-sdk@7.0.0

## 8.0.3

### Patch Changes

- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory
- Updated dependencies [0020895]
  - @relayprotocol/relay-sdk@6.1.3

## 8.0.2

### Patch Changes

- Updated dependencies [88a63b6]
- Updated dependencies [88a63b6]
  - @relayprotocol/relay-sdk@6.1.2

## 8.0.1

### Patch Changes

- Updated dependencies [ce4d192]
  - @relayprotocol/relay-sdk@6.1.1

## 8.0.0

### Patch Changes

- Updated dependencies [4711f4b]
  - @relayprotocol/relay-sdk@6.1.0

## 7.0.1

### Patch Changes

- Updated dependencies [bb7b1bb]
  - @relayprotocol/relay-sdk@6.0.1

## 7.0.0

### Patch Changes

- b61e540: Fix native TRX handling on Tron: forward call_value on the deposit transaction (was sending 0 TRX) and fix the native-TRX sentinel address (the wrong sentinel made native TRX fall through to a failing balanceOf call).
- Updated dependencies [4149ded]
- Updated dependencies [b61e540]
  - @relayprotocol/relay-sdk@6.0.0

## 6.0.8

### Patch Changes

- Updated dependencies [1fc8190]
  - @relayprotocol/relay-sdk@5.2.8

## 6.0.7

### Patch Changes

- Updated dependencies [eab4c8f]
  - @relayprotocol/relay-sdk@5.2.7

## 6.0.6

### Patch Changes

- Updated dependencies [a443358]
  - @relayprotocol/relay-sdk@5.2.6

## 6.0.5

### Patch Changes

- Updated dependencies [ef54ef1]
  - @relayprotocol/relay-sdk@5.2.5

## 6.0.4

### Patch Changes

- Updated dependencies [670737f]
- Updated dependencies [0eedcc1]
  - @relayprotocol/relay-sdk@5.2.4

## 6.0.3

### Patch Changes

- Updated dependencies [eeb4695]
  - @relayprotocol/relay-sdk@5.2.3

## 6.0.2

### Patch Changes

- Updated dependencies [8d8aa50]
  - @relayprotocol/relay-sdk@5.2.2

## 6.0.1

### Patch Changes

- Updated dependencies [7b351ab]
  - @relayprotocol/relay-sdk@5.2.1

## 6.0.0

### Patch Changes

- Updated dependencies [144f7a4]
  - @relayprotocol/relay-sdk@5.2.0

## 5.0.1

### Patch Changes

- Updated dependencies [f851b3c]
  - @relayprotocol/relay-sdk@5.1.1

## 5.0.0

### Patch Changes

- Updated dependencies [56123ee]
  - @relayprotocol/relay-sdk@5.1.0

## 4.0.3

### Patch Changes

- Updated dependencies [0f0ad9f]
- Updated dependencies [7acfaed]
  - @relayprotocol/relay-sdk@5.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [efa0aae]
- Updated dependencies [b86a59d]
  - @relayprotocol/relay-sdk@5.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [9d7aab2]
  - @relayprotocol/relay-sdk@5.0.1

## 4.0.0

### Patch Changes

- Updated dependencies [7d8cfef]
  - @relayprotocol/relay-sdk@5.0.0

## 3.0.1

### Patch Changes

- Updated dependencies [dd3f0c2]
  - @relayprotocol/relay-sdk@4.0.1

## 3.0.0

### Patch Changes

- Updated dependencies [f544c1d]
  - @relayprotocol/relay-sdk@4.0.0

## 2.0.0

### Patch Changes

- Updated dependencies [2519846]
- Updated dependencies [b1dbfb7]
  - @relayprotocol/relay-sdk@3.2.0

## 1.0.1

### Patch Changes

- Updated dependencies [1ed92a5]
  - @relayprotocol/relay-sdk@3.1.1

## 1.0.0

### Minor Changes

- 5108307: Add Tron adapter and balance logic

### Patch Changes

- Updated dependencies [5108307]
  - @relayprotocol/relay-sdk@3.1.0
