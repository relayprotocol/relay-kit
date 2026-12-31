---
'@relayprotocol/relay-kit-ui': patch
---

The To Address modal in `SwapWidget` now accepts Solana, Bitcoin, Tron, TON and XRP addresses when no destination token is selected, instead of only EVM addresses. Once a destination token is picked, the widget still requires an address that fits that chain before it quotes or swaps.
