---
'@relayprotocol/relay-sdk': patch
'@relayprotocol/relay-kit-ui': patch
---

Recover from two wallet-side failures when sending transactions with `adaptViemWallet`:

- When MetaMask refuses a transaction or batch because it is locked, the SDK asks for the accounts, which opens the unlock prompt, and sends again once.
- When the wallet's own RPC refuses a lookup the wallet makes before signing, such as `eth_gasPrice` or `eth_estimateGas` (rate limited, 403, Unauthorized, HTTP client error, usage limit), the SDK waits two seconds and sends once more. Nothing was signed or sent by the failed attempt. Errors from the broadcast itself, or that don't name the failed lookup, are thrown unchanged, so a transaction is never sent twice.

The SDK exports `isWalletRpcUnavailableError` for these RPC errors, and the UI's error message now tells the user their wallet's network connection is failing and how to change its RPC.
