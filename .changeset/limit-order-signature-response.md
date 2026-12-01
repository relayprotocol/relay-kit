---
'@relayprotocol/relay-sdk': patch
---

`executeOrder` now returns the order from the `POST /orders/{orderId}/signature` response and reads `GET /orders` again only when that response has no order. An empty read no longer makes `executeOrder` fail for an order its signature opened. `executeOrder` and `signOrder` now return only an order whose `id` matches the requested order. Signature step items expose the order a step post returns as `order`.
