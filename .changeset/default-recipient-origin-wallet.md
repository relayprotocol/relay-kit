---
'@relayprotocol/relay-kit-ui': patch
---

With `multiWalletSupportEnabled`, the swap widget's default recipient is the connected sending wallet again whenever it can receive on the destination chain, instead of the first entry in `linkedWallets`. A linked wallet is only picked when the sending wallet can't receive there, and the dead placeholder address is never used as the recipient.
