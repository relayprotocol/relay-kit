---
'@relayprotocol/relay-sdk': patch
---

`execute` now passes `depositGasLimit` to wallets that batch the approval and deposit with EIP-5792 `wallet_sendCalls`. The viem adapter sends the limit as an ERC-8132 `gasLimitOverride` capability on the deposit call, marked `optional: true`, and logs a warning when the wallet does not report `gasLimitOverride` support. Items in a batched step passed to a custom adapter's `handleBatchTransactionStep` now carry `data.gas` only when it comes from `stepOptions`, not from the API's per-transaction estimate. `executeSteps` also logs a warning when a `stepOptions` key matches no step during execution.
