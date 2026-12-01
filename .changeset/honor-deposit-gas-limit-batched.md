---
'@relayprotocol/relay-sdk': patch
---

`execute` now honors `depositGasLimit` on wallets that support EIP-5792 atomic batching. EIP-5792 `wallet_sendCalls` carries no per-call gas, so when a gas limit is set the SDK sends the approval and deposit as separate transactions instead of one batch, and the deposit uses the limit. `executeSteps` also logs a warning when a `stepOptions` key matches no step during execution.
