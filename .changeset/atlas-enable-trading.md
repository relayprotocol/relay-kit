---
'@relayprotocol/relay-atlas-wallet-adapter': minor
---

Add Enable Trading for pending Atlas wallets: `getAtlasAccount` reads a wallet's state, `getAtlasTerms` and `getAtlasTermsDocument` read the Atlas Terms of Use in force and check its text against the published hash, and `enableAtlasTrading` has the wallet sign one bind that accepts those terms and binds a throwaway reduce-only key.
