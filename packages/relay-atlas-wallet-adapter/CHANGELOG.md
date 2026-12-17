# @relayprotocol/relay-atlas-wallet-adapter

## 0.2.3

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2

## 0.2.2

### Patch Changes

- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1

## 0.2.1

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0

## 0.2.0

### Minor Changes

- 4c55f83: Add Enable Trading for pending Atlas wallets: `getAtlasAccount` reads a wallet's state, `getAtlasTerms` and `getAtlasTermsDocument` read the Atlas Terms of Use in force and check its text against the published hash, and `enableAtlasTrading` has the wallet sign one bind that accepts those terms and binds a throwaway reduce-only key.

### Patch Changes

- 4c55f83: `adaptAtlasWallet` now implements `getBalance`, reading an Atlas account's available balance with `atlas.getBalances`, so the swap widget shows the Atlas balance and no longer reports a funded account as having insufficient balance. An account Atlas doesn't know yet has a balance of 0.
- 4c55f83: Resend an Atlas transfer that Atlas rate limits, and show a clear message when it stays limited
- 4c55f83: Only fetch or accept Atlas terms whose document is served over https from docs.atlas.layerzero.network, including after redirects, and fetch it without credentials

## 0.1.1

### Patch Changes

- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1

## 0.1.0

### Minor Changes

- d4cfc86: Add Zero / Atlas origin support: new `@relayprotocol/relay-atlas-wallet-adapter` package exporting `adaptAtlasWallet`, which wraps a viem `WalletClient` so an EVM wallet can sign and submit the `atlasRawTransfer` deposit step returned for Atlas (`33003`) quotes. The SDK adds the `atlasRawTransfer` step item type and an `AtlasReceipt` confirmation type.

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0
