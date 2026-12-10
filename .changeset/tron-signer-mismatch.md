---
'@relayprotocol/relay-tron-wallet-adapter': patch
---

Only broadcast a Tron transaction signed by its owner: refuse when the wallet's active account differs before building or signing, and check the signature's signer before broadcasting
