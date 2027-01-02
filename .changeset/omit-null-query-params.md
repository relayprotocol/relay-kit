---
'@relayprotocol/relay-sdk': patch
---

`setParams` now omits `null` query parameter values instead of serializing them as `key=undefined`. `undefined` values continue to be omitted, and falsy values such as `0` and `''` continue to be serialized.
