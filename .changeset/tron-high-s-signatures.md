---
'@relayprotocol/relay-tron-wallet-adapter': patch
---

Accept the owner's high-s signatures, which older wallet builds produce and the Tron network accepts, and the owner's signature from wallets that sign under one of the owner's active permissions (Permission_id set), by rebuilding the checked transaction with that permission. The wallet now signs a copy of the checked transaction, a signature that isn't a single string is refused, and a step whose owner isn't the connected wallet is refused before the node call.
