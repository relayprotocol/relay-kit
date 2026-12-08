---
'@relayprotocol/relay-sdk': patch
---

Retry the deposit or approval without `maxFeePerGas` and `maxPriorityFeePerGas` when the wallet rejects it with "the current network does not support EIP-1559" (seen with MetaMask on BNB Chain, Polygon and Elysium), so the wallet estimates the fees instead of the transaction failing.
