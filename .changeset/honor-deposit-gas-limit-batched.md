---
'@relayprotocol/relay-sdk': patch
---

`execute` now honors `depositGasLimit` when an EIP-5792 wallet batches the approval and deposit into one `wallet_sendCalls` request; the limit is set on the deposit call instead of being dropped. `executeSteps` also logs a warning when a `stepOptions` key matches no step in the quote.
