# @relayprotocol/relay-atlas-wallet-adapter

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
