---
'@relayprotocol/relay-sdk': patch
---

`execute` now logs a failed step's error once through the client logger. Before, an error in the second or later step of a multi-step quote, such as the swap after an approval, was logged again at every earlier step, so logs collected through the `logger` option counted one failure two or more times.
