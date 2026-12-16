---
'@relayprotocol/relay-kit-ui': patch
---

The swap widget now reports more wallet rejections as `USER_REJECTED_WALLET` instead of `DEPOSIT_ERROR` or `APPROVAL_ERROR`, and closes the transaction modal for them. It now checks the EIP-1193 code 4001 and errors nested under `cause` or `error`, and recognizes wordings such as OKX's "User denied request signature", Rainbow's "Operation cancelled by the user", Trust Wallet's "User disapproved requested methods" and TronLink's "Confirmation declined by user". A wallet that hasn't authorized the site (4100) is still reported as an error.
