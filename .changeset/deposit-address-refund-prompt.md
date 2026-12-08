---
'@relayprotocol/relay-kit-ui': minor
---

Ask for a refund address before deposit-address swaps and MoonPay onramps. Deposit-address quotes that need a destination swap require `refundTo`, so the deposit address and onramp modals now open on a step where the user enters an address on the origin chain, validated for that chain's VM. Funds are returned there if the order can't be completed. Pass the `refundTo` prop to `SwapWidget` or `OnrampWidget` to skip the step.
