---
'@relayprotocol/relay-kit-ui': patch
---

The swap widget now reports more wallet rejections as `USER_REJECTED_WALLET` instead of `DEPOSIT_ERROR` or `APPROVAL_ERROR`, and closes the transaction modal for them. It now checks the EIP-1193 code 4001 and errors nested under `cause` or `error`, and recognizes wordings such as OKX's "User denied request signature" and bare "Transaction canceled", Rainbow's "Operation cancelled by the user", Trust Wallet's "User disapproved requested methods", TronLink's "Confirmation declined by user", and cancel messages in other languages such as "Anda membatalkan", "交易已取消" and "Транзакция отменена". A wallet that hasn't authorized the site (4100) and Bitget's Solana code 5001, which it sends for every failure, are still reported as errors.
