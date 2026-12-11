---
'@relayprotocol/relay-kit-ui': patch
---

With `multiWalletSupportEnabled`, the swap widget's default recipient is the connected sending wallet again, instead of the first entry in `linkedWallets`. A linked wallet is picked only when the sending wallet's address can't be used on the destination chain, and the dead placeholder address is never picked. When the sending wallet's address fits but the wallet can't receive on that chain (for example, a Solana wallet swapping to Eclipse), it stays the recipient and Swap is disabled until the user picks another wallet. Switching the destination to another chain type no longer sets the first linked wallet as the recipient.
