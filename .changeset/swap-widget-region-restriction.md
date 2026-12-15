---
'@relayprotocol/relay-kit-ui': minor
---

`SwapWidget` now shows a region-restricted state for tokens a user can't trade where they are. The swap button is disabled and reads "<symbol> unavailable in your region", and a notice shows the reason with an optional "Learn more" link.

The state appears in two ways:

- **Quote error (no setup in the widget):** when your backend rejects a quote with `errorCode: "REGION_RESTRICTED"`, the widget shows the response's `message`. Add `currency: { chainId, address }` to the error body to name the restricted token; without it the button reads "Unavailable in your region".
- **`getTokenRegionRestriction` prop (optional hint):** to warn as soon as a token is picked, pass a function. The widget calls it with each selected token and skips quoting when it returns a `TokenRestriction` (`{ message, learnMoreUrl? }`). Tokens picked in the token selector carry an `rwa` tag (`{ assetType, issuer }`) when they're real-world assets; set `rwa` yourself on tokens you pass in, such as defaults. The hint only changes the UI, so keep enforcing the restriction in your backend.

Without either, nothing changes. `Token` gains an optional `rwa` field, and `CurrencyRwa`, `TokenRestriction` and `GetTokenRegionRestriction` are exported as types.
