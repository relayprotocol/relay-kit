---
'@relayprotocol/relay-sdk': patch
---

Export `WalletTransactionReceipt`, the union of every receipt type an adapter's `handleConfirmTransactionStep` can return (EVM, SVM, Tron, TON, Lighter, XRP and Atlas). `AdaptedWallet`, `Execute` step item receipts and `TransactionConfirmationError.receipt` now use it, so their types are unchanged. The individual receipt types are still exported.
