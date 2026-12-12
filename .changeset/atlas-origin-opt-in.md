---
'@relayprotocol/relay-kit-ui': minor
---

Offer Zero / Atlas (`atlasvm`) as an origin when `'atlasvm'` is in `supportedWalletVMs`. Pass a wallet from `adaptAtlasWallet` (`@relayprotocol/relay-atlas-wallet-adapter`) as `wallet` while Atlas is the origin. Without `'atlasvm'`, Atlas stays destination-only. When the origin wallet's Atlas account is pending (funded, but the Atlas Terms of Use not yet accepted), the swap button becomes "Open Atlas account" and calls the new `onOpenAtlasAccount` prop, so the integrator can show the terms and have the wallet sign Enable Trading.
