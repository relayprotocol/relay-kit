---
'@relayprotocol/relay-sdk': patch
---

`executeSteps` now logs a warning when a `gasLimit` step option (such as `depositGasLimit`) is set and the wallet batches the approval and deposit with EIP-5792, since the limit is not applied to batched transactions.
