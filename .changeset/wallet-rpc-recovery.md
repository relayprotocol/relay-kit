---
'@relayprotocol/relay-sdk': patch
'@relayprotocol/relay-kit-ui': patch
---

Recover from two wallet-side failures when sending transactions with `adaptViemWallet`:

- When MetaMask refuses a transaction or batch because it is locked, the SDK asks for the accounts, which opens the unlock prompt, and sends again once.
- When the wallet's own RPC refuses a send (rate limited, 403, Unauthorized, HTTP client error, usage limit), the SDK waits two seconds and sends once more, but only if the account's pending nonce on the chain's RPC has not changed since before the first attempt. If the nonce moved or cannot be read, the original error is thrown.

The SDK exports `isWalletRpcUnavailableError` for these RPC errors, and the UI's error message now tells the user their wallet's network connection is failing and how to change its RPC.
