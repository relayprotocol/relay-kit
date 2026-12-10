---
'@relayprotocol/relay-tron-wallet-adapter': patch
---

Accept the owner's high-s signatures, which older wallet builds produce and the Tron network accepts, and the owner's signature from wallets that sign under one of the owner's active permissions (Permission_id set), by rebuilding the checked transaction with that permission. The node's reply is now refused unless it is a single smart contract call whose JSON, raw_data_hex and txID all match the request, so the transaction that is checked is the one that is broadcast. The wallet signs a copy of that checked transaction, a signature that isn't a single string is refused, and a step whose owner isn't the connected wallet is refused before the node call.

The adapter still requires a single signature from the owner's own key. Owners that need several signatures (multi-sig) or sign with a key other than the owner's, such as a delegated key in an active permission or a reassigned owner permission, are refused with "Your wallet signed as …" and can't send through this adapter.
