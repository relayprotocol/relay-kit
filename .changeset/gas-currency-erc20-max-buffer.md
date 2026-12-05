---
'@relayprotocol/relay-kit-ui': patch
---

MAX now leaves room for gas on ERC-20s that share their balance with the chain's gas currency (USDC on Arc, USDT0 on Stable), so those deposits no longer revert for insufficient balance.
