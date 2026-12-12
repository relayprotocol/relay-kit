---
'@relayprotocol/relay-sdk': minor
---

`claimAppFees` now claims through `POST /app-fees/{wallet}/claim/v2`. The wallet signs the claim's recipient, amount, chain, currency and expiry as EIP-712 typed data instead of a bare claim id, so the signing prompt shows what is being claimed and where it goes. The function's parameters and return value are unchanged. The deprecated `POST /app-fees/{wallet}/claim` endpoint retires on January 13, 2027, so upgrade before then to keep claiming app fees.
