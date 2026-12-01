---
'@relayprotocol/relay-sdk': minor
'@relayprotocol/relay-svm-wallet-adapter': patch
'@relayprotocol/relay-tron-wallet-adapter': patch
'@relayprotocol/relay-ton-wallet-adapter': patch
'@relayprotocol/relay-lighter-wallet-adapter': patch
'@relayprotocol/relay-xrp-wallet-adapter': patch
---

Stop marking a swap as failed when the transaction receipt can't be fetched (an RPC rate limit, 5xx, timeout or flaky node on any chain); Relay's status check now decides the outcome. A step still fails right away when the receipt shows a revert or the wallet adapter confirms an on-chain failure, which adapters now report with the new `TransactionFailedError` export (the SVM, Tron, TON, Lighter and XRP adapters throw it). While the status websocket is connected, a receipt error no longer starts status polling: the SDK keeps waiting on the websocket and checks the status once when the polling window ends, failing with `DepositTransactionTimeoutError` only if Relay hasn't seen the deposit. `handleConfirmTransactionStep` takes an optional `AbortSignal`, which the viem adapter uses to stop polling for the receipt once Relay's status (websocket or polling) shows it has seen the deposit.
