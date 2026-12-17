---
'@relayprotocol/relay-sdk': patch
---

The `/quote/v3` response types now include `metadata.rwa` (`{ assetType, issuer }`) on every quote currency, including `fees.currency`, `details.currencyIn`, `details.currencyOut` and the route legs. The API sets it when a currency is a tokenized real-world asset and omits it otherwise, matching `/currencies/v2`.
