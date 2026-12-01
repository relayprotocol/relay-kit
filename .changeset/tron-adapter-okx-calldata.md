---
'@relayprotocol/relay-tron-wallet-adapter': patch
---

Fix Tron transactions from OKX Wallet being sent without their calldata and reverting on chain. `adaptTronWallet` now posts the calldata to the node's `wallet/triggersmartcontract` directly instead of through the wallet's injected TronWeb, whose builds before 5.3 (OKX Wallet ships 5.1) dropped it. The reply is still checked against the request before signing.
