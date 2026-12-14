---
'@relayprotocol/relay-atlas-wallet-adapter': patch
---

`adaptAtlasWallet` now implements `getBalance`, reading an Atlas account's available balance with `atlas.getBalances`, so the swap widget shows the Atlas balance and no longer reports a funded account as having insufficient balance. An account Atlas doesn't know yet has a balance of 0.
