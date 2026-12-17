---
'@relayprotocol/relay-sdk': patch
---

`isEOA` on wallets from `adaptViemWallet` no longer prints cache and RPC debug messages such as `FETCHING BALANCE FROM RPC` to the console on every EOA check. Its result, its two-minute cache of code, balance and nonce lookups, and its fallbacks when a lookup fails are unchanged.
