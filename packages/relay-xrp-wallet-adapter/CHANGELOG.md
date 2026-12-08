# @relayprotocol/relay-xrp-wallet-adapter

## 1.0.7

### Patch Changes

- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4

## 1.0.6

### Patch Changes

- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3

## 1.0.5

### Patch Changes

- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2

## 1.0.4

### Patch Changes

- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1

## 1.0.3

### Patch Changes

- ab8033c: `getBalance` in `adaptXrpWallet` now returns the spendable XRP balance, excluding the account reserve (`reserve_base_xrp` plus `OwnerCount` × `reserve_inc_xrp`, read from `server_info`), floored at 0. Previously it returned the full `account_info` balance, so the swap widget overstated XRP balances by at least 1 XRP and MAX built Payments the ledger rejected.
- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0

## 1.0.2

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0

## 1.0.1

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0

## 1.0.0

### Major Changes

- 138f30e: Add XRP support: new `@relayprotocol/relay-xrp-wallet-adapter` package exporting `adaptXrpWallet`, which sends native XRP deposits as XRPL Payments through a wallet-supplied `sendTransaction` callback and confirms them over JSON-RPC (configurable with `rpcUrl`). The SDK adds the `XrpReceipt` type and XRP fields on transaction step data, and the UI kit now accepts `xrpvm` in `supportedWalletVMs` and lists XRP as an origin chain when an XRP wallet is supported.

### Patch Changes

- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0
