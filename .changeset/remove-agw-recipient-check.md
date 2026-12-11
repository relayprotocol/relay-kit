---
'@relayprotocol/relay-kit-ui': patch
---

Remove the Abstract Global Wallet (AGW) recipient check ahead of the Abstract shutdown on December 15, 2026. The swap widget no longer reads the AGW registry on Abstract to restrict AGW recipients to Abstract, `onAnalyticEvent` no longer emits `AGW_CHECK_ERROR`, and the `abstract` wallet connector is no longer limited to chain 2741.
