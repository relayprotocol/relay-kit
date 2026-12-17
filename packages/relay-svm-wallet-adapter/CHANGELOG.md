# @reservoir0x/relay-svm-wallet-adapter

## 23.0.14

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2

## 23.0.13

### Patch Changes

- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1

## 23.0.12

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0

## 23.0.11

### Patch Changes

- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1

## 23.0.10

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0

## 23.0.9

### Patch Changes

- c9f9362: Stop marking a swap as failed when the transaction receipt can't be fetched (an RPC rate limit, 5xx, timeout or flaky node on any chain); Relay's status check now decides the outcome. A step still fails right away when the receipt shows a revert or the wallet adapter confirms an on-chain failure, which adapters now report with the new `TransactionFailedError` export (the SVM, Tron, TON, Lighter and XRP adapters throw it). While the status websocket is connected, a receipt error no longer starts status polling: the SDK keeps waiting on the websocket and checks the status once when the polling window ends, failing with `DepositTransactionTimeoutError` only if Relay hasn't seen the deposit. `handleConfirmTransactionStep` takes an optional `AbortSignal`, which the viem adapter uses to stop polling for the receipt once Relay's status (websocket or polling) shows it has seen the deposit.
- Updated dependencies [c9f9362]
- Updated dependencies [97ccb4f]
  - @relayprotocol/relay-sdk@9.1.0

## 23.0.8

### Patch Changes

- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4

## 23.0.7

### Patch Changes

- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3

## 23.0.6

### Patch Changes

- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2

## 23.0.5

### Patch Changes

- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1

## 23.0.4

### Patch Changes

- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0

## 23.0.3

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0

## 23.0.2

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0

## 23.0.1

### Patch Changes

- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0

## 23.0.0

### Major Changes

- f2cfc24: `adaptSolanaWallet` is now bound to the SVM chain it was created for. `switchChain`,
  `handleSendTransactionStep` and `handleConfirmTransactionStep` reject any other chain id
  instead of reporting the new chain while still using the original `Connection`, so a swap
  can no longer be signed against Solana after switching to Eclipse (or the reverse). To
  support several SVM chains, create one adapter per chain, each with a `Connection` for that
  chain, and pass the one matching the origin chain.

### Patch Changes

- 73dd007: Require axios `^1.20.0` in `@relayprotocol/relay-sdk`, `@relayprotocol/relay-kit-hooks` and
  `@relayprotocol/relay-kit-ui`, so installs no longer resolve axios versions with published high
  severity advisories. The bitcoin, ethers, SVM and Tron wallet adapters no longer declare their
  own axios dependency; the ethers adapter's `axios@^0.27.2` is gone from installs.
- Updated dependencies [73dd007]
- Updated dependencies [d7d9ca0]
  - @relayprotocol/relay-sdk@8.0.5

## 22.0.4

### Patch Changes

- Updated dependencies [48d611d]
- Updated dependencies [aa83dcf]
  - @relayprotocol/relay-sdk@8.0.4

## 22.0.3

### Patch Changes

- Updated dependencies [18d40ba]
  - @relayprotocol/relay-sdk@8.0.3

## 22.0.2

### Patch Changes

- Updated dependencies [3181078]
  - @relayprotocol/relay-sdk@8.0.2

## 22.0.1

### Patch Changes

- Updated dependencies [cbbf9c9]
  - @relayprotocol/relay-sdk@8.0.1

## 22.0.0

### Patch Changes

- Updated dependencies [c7ba781]
  - @relayprotocol/relay-sdk@8.0.0

## 21.0.4

### Patch Changes

- Updated dependencies [581e9d8]
  - @relayprotocol/relay-sdk@7.0.3

## 21.0.3

### Patch Changes

- 8fb110e: Skip address lookup tables that can't be resolved on the connected chain instead of crashing before signing

## 21.0.2

### Patch Changes

- Updated dependencies [e9dbac1]
  - @relayprotocol/relay-sdk@7.0.2

## 21.0.1

### Patch Changes

- Updated dependencies [fb843c4]
  - @relayprotocol/relay-sdk@7.0.1

## 21.0.0

### Patch Changes

- Updated dependencies [07dda45]
  - @relayprotocol/relay-sdk@7.0.0

## 20.0.3

### Patch Changes

- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory
- Updated dependencies [0020895]
  - @relayprotocol/relay-sdk@6.1.3

## 20.0.2

### Patch Changes

- Updated dependencies [88a63b6]
- Updated dependencies [88a63b6]
  - @relayprotocol/relay-sdk@6.1.2

## 20.0.1

### Patch Changes

- Updated dependencies [ce4d192]
  - @relayprotocol/relay-sdk@6.1.1

## 20.0.0

### Patch Changes

- Updated dependencies [4711f4b]
  - @relayprotocol/relay-sdk@6.1.0

## 19.0.1

### Patch Changes

- Updated dependencies [bb7b1bb]
  - @relayprotocol/relay-sdk@6.0.1

## 19.0.0

### Patch Changes

- Updated dependencies [4149ded]
- Updated dependencies [b61e540]
  - @relayprotocol/relay-sdk@6.0.0

## 18.0.8

### Patch Changes

- Updated dependencies [1fc8190]
  - @relayprotocol/relay-sdk@5.2.8

## 18.0.7

### Patch Changes

- Updated dependencies [eab4c8f]
  - @relayprotocol/relay-sdk@5.2.7

## 18.0.6

### Patch Changes

- Updated dependencies [a443358]
  - @relayprotocol/relay-sdk@5.2.6

## 18.0.5

### Patch Changes

- Updated dependencies [ef54ef1]
  - @relayprotocol/relay-sdk@5.2.5

## 18.0.4

### Patch Changes

- Updated dependencies [670737f]
- Updated dependencies [0eedcc1]
  - @relayprotocol/relay-sdk@5.2.4

## 18.0.3

### Patch Changes

- Updated dependencies [eeb4695]
  - @relayprotocol/relay-sdk@5.2.3

## 18.0.2

### Patch Changes

- Updated dependencies [8d8aa50]
  - @relayprotocol/relay-sdk@5.2.2

## 18.0.1

### Patch Changes

- Updated dependencies [7b351ab]
  - @relayprotocol/relay-sdk@5.2.1

## 18.0.0

### Patch Changes

- Updated dependencies [144f7a4]
  - @relayprotocol/relay-sdk@5.2.0

## 17.0.2

### Patch Changes

- 20db8bc: Add checks for base58 signature

## 17.0.1

### Patch Changes

- Updated dependencies [f851b3c]
  - @relayprotocol/relay-sdk@5.1.1

## 17.0.0

### Patch Changes

- Updated dependencies [56123ee]
  - @relayprotocol/relay-sdk@5.1.0

## 16.0.3

### Patch Changes

- Updated dependencies [0f0ad9f]
- Updated dependencies [7acfaed]
  - @relayprotocol/relay-sdk@5.0.3

## 16.0.2

### Patch Changes

- Updated dependencies [efa0aae]
- Updated dependencies [b86a59d]
  - @relayprotocol/relay-sdk@5.0.2

## 16.0.1

### Patch Changes

- Updated dependencies [9d7aab2]
  - @relayprotocol/relay-sdk@5.0.1

## 16.0.0

### Patch Changes

- Updated dependencies [7d8cfef]
  - @relayprotocol/relay-sdk@5.0.0

## 15.0.1

### Patch Changes

- Updated dependencies [dd3f0c2]
  - @relayprotocol/relay-sdk@4.0.1

## 15.0.0

### Patch Changes

- Updated dependencies [f544c1d]
  - @relayprotocol/relay-sdk@4.0.0

## 14.0.1

### Patch Changes

- 8854ced: Update solana adapter docs

## 14.0.0

### Patch Changes

- Updated dependencies [2519846]
- Updated dependencies [b1dbfb7]
  - @relayprotocol/relay-sdk@3.2.0

## 13.0.1

### Patch Changes

- Updated dependencies [1ed92a5]
  - @relayprotocol/relay-sdk@3.1.1

## 13.0.0

### Patch Changes

- Updated dependencies [5108307]
  - @relayprotocol/relay-sdk@3.1.0

## 12.0.1

### Patch Changes

- Updated dependencies [028701b]
  - @relayprotocol/relay-sdk@3.0.1

## 12.0.0

### Patch Changes

- Updated dependencies [d38abdf]
  - @relayprotocol/relay-sdk@3.0.0

## 11.0.6

### Patch Changes

- Updated dependencies [5135cd1]
  - @relayprotocol/relay-sdk@2.4.6

## 11.0.5

### Patch Changes

- Updated dependencies [e3a9e1d]
- Updated dependencies [967e95b]
  - @relayprotocol/relay-sdk@2.4.5

## 11.0.4

### Patch Changes

- Updated dependencies [7b8f325]
  - @relayprotocol/relay-sdk@2.4.4

## 11.0.3

### Patch Changes

- Updated dependencies [dd8a006]
  - @relayprotocol/relay-sdk@2.4.3

## 11.0.2

### Patch Changes

- 2ad3c52: Update relay branding
- Updated dependencies [2ad3c52]
  - @relayprotocol/relay-sdk@2.4.2

## 0.0.0-canary-20250822183549

### Patch Changes

- 4395d49: Fix Unverified modal buttons
- Updated dependencies [4395d49]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250822183549

## 0.0.0-canary-20250822181909

### Patch Changes

- cd12eb9: Implement final share link
- Updated dependencies [cd12eb9]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250822181909

## 0.0.0-canary-20250820191554

### Patch Changes

- 7badf0a: Sync with main branch
- Updated dependencies [7badf0a]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250820191554

## 0.0.0-canary-20250820191315

### Patch Changes

- e3566e9: Sync with the latest main branch
- Updated dependencies [e3566e9]
  - @relayprotocol/relay-sdk@0.0.0-canary-20250820191315

## 0.0.0-canary-20250814020954

### Patch Changes

- 1d46491: Rebuild canary build
- Updated dependencies [1d46491]
  - @reservoir0x/relay-sdk@0.0.0-canary-20250814020954

## 0.0.0-canary-20250813132716

### Patch Changes

- Updated dependencies [ef840d0]
  - @reservoir0x/relay-sdk@0.0.0-canary-20250813132716

## 11.0.1

### Patch Changes

- Updated dependencies [fd0b328]
  - @relayprotocol/relay-sdk@2.4.1

## 11.0.0

### Minor Changes

- 6400542: Add websocket support and refactor executeSteps

### Patch Changes

- Updated dependencies [6400542]
  - @reservoir0x/relay-sdk@2.4.0

## 10.0.3

### Patch Changes

- Updated dependencies [1a88de0]
  - @reservoir0x/relay-sdk@2.3.2

## 10.0.2

### Patch Changes

- Updated dependencies [d1aeceb]
  - @reservoir0x/relay-sdk@2.3.1

## 10.0.1

### Patch Changes

- e251ccd: Add an optional payerKey to customize gas payer

## 10.0.0

### Minor Changes

- aee47ea: Upgrade viem to >=2.26.0

### Patch Changes

- Updated dependencies [aee47ea]
  - @reservoir0x/relay-sdk@2.3.0

## 9.0.0

### Patch Changes

- Updated dependencies [3dbf1be]
  - @reservoir0x/relay-sdk@2.2.0

## 8.0.3

### Patch Changes

- Updated dependencies [9e35bcd]
  - @reservoir0x/relay-sdk@2.1.3

## 8.0.2

### Patch Changes

- Updated dependencies [1d8da8a]
- Updated dependencies [6049aa6]
  - @reservoir0x/relay-sdk@2.1.2

## 8.0.1

### Patch Changes

- Updated dependencies [8b4754a]
  - @reservoir0x/relay-sdk@2.1.1

## 8.0.0

### Patch Changes

- Updated dependencies [bb63fc9]
- Updated dependencies [758f8a7]
  - @reservoir0x/relay-sdk@2.1.0

## 7.0.3

### Patch Changes

- Updated dependencies [dd0f93c]
  - @reservoir0x/relay-sdk@2.0.3

## 7.0.2

### Patch Changes

- Updated dependencies [e169c87]
  - @reservoir0x/relay-sdk@2.0.2

## 7.0.1

### Patch Changes

- dab775f: Lock viem version to patch only to avoid breaking changes
- Updated dependencies [dab775f]
  - @reservoir0x/relay-sdk@2.0.1

## 7.0.0

### Patch Changes

- Updated dependencies [5759fd0]
  - @reservoir0x/relay-sdk@2.0.0

## 6.0.1

### Patch Changes

- Updated dependencies [e5d8e39]
  - @reservoir0x/relay-sdk@1.8.1

## 6.0.0

### Patch Changes

- Updated dependencies [d430ab3]
  - @reservoir0x/relay-sdk@1.8.0

## 5.0.4

### Patch Changes

- ee3693a: Add sui wallet adapter
- Updated dependencies [ee3693a]
  - @reservoir0x/relay-sdk@1.7.4

## 5.0.3

### Patch Changes

- Updated dependencies [bc85ead]
  - @reservoir0x/relay-sdk@1.7.3

## 5.0.2

### Patch Changes

- Updated dependencies [4fb4ac3]
  - @reservoir0x/relay-sdk@1.7.2

## 5.0.1

### Patch Changes

- Updated dependencies [effd487]
- Updated dependencies [af85e2a]
  - @reservoir0x/relay-sdk@1.7.1

## 5.0.0

### Patch Changes

- Updated dependencies [6940a55]
  - @reservoir0x/relay-sdk@1.7.0

## 4.0.15

### Patch Changes

- Updated dependencies [293486b]
  - @reservoir0x/relay-sdk@1.6.15

## 4.0.14

### Patch Changes

- Updated dependencies [b2782e9]
  - @reservoir0x/relay-sdk@1.6.14

## 4.0.13

### Patch Changes

- Updated dependencies [bf8dbdb]
  - @reservoir0x/relay-sdk@1.6.13

## 4.0.12

### Patch Changes

- Updated dependencies [66b8de8]
  - @reservoir0x/relay-sdk@1.6.12

## 4.0.11

### Patch Changes

- Updated dependencies [0af5808]
  - @reservoir0x/relay-sdk@1.6.11

## 4.0.10

### Patch Changes

- Updated dependencies [769d648]
  - @reservoir0x/relay-sdk@1.6.10

## 4.0.9

### Patch Changes

- Updated dependencies [bc77582]
- Updated dependencies [cdc8d92]
  - @reservoir0x/relay-sdk@1.6.9

## 4.0.8

### Patch Changes

- Updated dependencies [3993eb3]
  - @reservoir0x/relay-sdk@1.6.8

## 4.0.7

### Patch Changes

- Updated dependencies [f1f6d42]
  - @reservoir0x/relay-sdk@1.6.7

## 4.0.6

### Patch Changes

- Updated dependencies [b0d1c88]
  - @reservoir0x/relay-sdk@1.6.6

## 4.0.5

### Patch Changes

- Updated dependencies [e0133b1]
  - @reservoir0x/relay-sdk@1.6.5

## 4.0.4

### Patch Changes

- Updated dependencies [0ccd0d7]
  - @reservoir0x/relay-sdk@1.6.4

## 4.0.3

### Patch Changes

- Updated dependencies [a601dfa]
  - @reservoir0x/relay-sdk@1.6.3

## 4.0.2

### Patch Changes

- Updated dependencies [1bf4aa7]
- Updated dependencies [4215d2e]
  - @reservoir0x/relay-sdk@1.6.2

## 4.0.1

### Patch Changes

- Updated dependencies [5a9208f]
  - @reservoir0x/relay-sdk@1.6.1

## 4.0.0

### Minor Changes

- 3ae98ed: Add support for batch transactions

### Patch Changes

- 80aba91: Add support for EIP-5792 batch transactions
- Updated dependencies [3ae98ed]
- Updated dependencies [80aba91]
  - @reservoir0x/relay-sdk@1.6.0

## 3.0.0

### Minor Changes

- 1effc86: Upgrade viem peer dependency

### Patch Changes

- Updated dependencies [1effc86]
  - @reservoir0x/relay-sdk@1.5.0

## 2.0.10

### Patch Changes

- Updated dependencies [7d6f035]
- Updated dependencies [f81fbfa]
  - @reservoir0x/relay-sdk@1.4.10

## 2.0.9

### Patch Changes

- 2b257cd: Expose instructions in signature function
- Updated dependencies [2b257cd]
  - @reservoir0x/relay-sdk@1.4.9

## 2.0.8

### Patch Changes

- Updated dependencies [bb5a8d0]
  - @reservoir0x/relay-sdk@1.4.8

## 2.0.7

### Patch Changes

- Updated dependencies [a52745f]
  - @reservoir0x/relay-sdk@1.4.7

## 2.0.6

### Patch Changes

- 69df434: Support for eclipse svm
- Updated dependencies [69df434]
  - @reservoir0x/relay-sdk@1.4.6

## 2.0.5

### Patch Changes

- Updated dependencies [0292590]
  - @reservoir0x/relay-sdk@1.4.5

## 2.0.4

### Patch Changes

- Updated dependencies [2ea4fde]
  - @reservoir0x/relay-sdk@1.4.4

## 2.0.3

### Patch Changes

- Updated dependencies [3dd7177]
  - @reservoir0x/relay-sdk@1.4.3

## 2.0.2

### Patch Changes

- Updated dependencies [631f997]
  - @reservoir0x/relay-sdk@1.4.2

## 2.0.1

### Patch Changes

- Updated dependencies [6237949]
  - @reservoir0x/relay-sdk@1.4.1

## 2.0.0

### Patch Changes

- Updated dependencies [07917f6]
  - @reservoir0x/relay-sdk@1.4.0

## 1.0.4

### Patch Changes

- Updated dependencies [2134530]
  - @reservoir0x/relay-sdk@1.3.4

## 1.0.3

### Patch Changes

- Updated dependencies [3f88d12]
  - @reservoir0x/relay-sdk@1.3.3

## 1.0.2

### Patch Changes

- Updated dependencies [277bfc5]
  - @reservoir0x/relay-sdk@1.3.2

## 1.0.1

### Patch Changes

- Updated dependencies [2c38afe]
  - @reservoir0x/relay-sdk@1.3.1

## 1.0.0

### Minor Changes

- a8215cf: Abstract txs in Adapted Wallet + new Solana Adapter

### Patch Changes

- Updated dependencies [a8215cf]
  - @reservoir0x/relay-sdk@1.3.0
