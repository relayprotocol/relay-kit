---
'@relayprotocol/relay-sdk': patch
---

Stop failing steps that have a status check when waiting for the transaction receipt times out or the receipt can't be found; the status check now decides the outcome. Receipt timeouts on other steps re-check for the receipt once before failing. `handleConfirmTransactionStep` takes an optional `AbortSignal`, which the viem adapter uses to stop polling for the receipt once the request is confirmed.
