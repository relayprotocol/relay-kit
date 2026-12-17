# @reservoir0x/relay-bitcoin-wallet-adapter

## 21.0.19

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2

## 21.0.18

### Patch Changes

- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1

## 21.0.17

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0

## 21.0.16

### Patch Changes

- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1

## 21.0.15

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0

## 21.0.14

### Patch Changes

- Updated dependencies [c9f9362]
- Updated dependencies [97ccb4f]
  - @relayprotocol/relay-sdk@9.1.0

## 21.0.13

### Patch Changes

- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4

## 21.0.12

### Patch Changes

- 398c7f0: `@relayprotocol/relay-bitcoin-wallet-adapter` now depends on `bitcoinjs-lib` 7.0.2, up from 7.0.1, which fixes CVE-2026-107846 (`Block.checkMerkleRoot` accepting duplicated Merkle tree nodes). The adapter only handles PSBTs and never calls the block validation APIs, so behavior is unchanged; the bump clears the advisory from dependency scans.
- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3

## 21.0.11

### Patch Changes

- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2

## 21.0.10

### Patch Changes

- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1

## 21.0.9

### Patch Changes

- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0

## 21.0.8

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0

## 21.0.7

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0

## 21.0.6

### Patch Changes

- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0

## 21.0.5

### Patch Changes

- 73dd007: Require axios `^1.20.0` in `@relayprotocol/relay-sdk`, `@relayprotocol/relay-kit-hooks` and
  `@relayprotocol/relay-kit-ui`, so installs no longer resolve axios versions with published high
  severity advisories. The bitcoin, ethers, SVM and Tron wallet adapters no longer declare their
  own axios dependency; the ethers adapter's `axios@^0.27.2` is gone from installs.
- Updated dependencies [73dd007]
- Updated dependencies [d7d9ca0]
  - @relayprotocol/relay-sdk@8.0.5

## 21.0.4

### Patch Changes

- Updated dependencies [48d611d]
- Updated dependencies [aa83dcf]
  - @relayprotocol/relay-sdk@8.0.4

## 21.0.3

### Patch Changes

- 06036f8: Fix Bitcoin swaps from Taproot (`bc1p`) addresses failing before broadcast. `adaptBitcoinWallet`
  now initializes an ECC library before finalizing the signed PSBT, which resolves
  `No ECC Library provided`, and skips inputs the wallet already finalized, which resolves
  `Can not finalize input #0` from wallets that auto-finalize such as OKX.
- Updated dependencies [18d40ba]
  - @relayprotocol/relay-sdk@8.0.3

## 21.0.2

### Patch Changes

- Updated dependencies [3181078]
  - @relayprotocol/relay-sdk@8.0.2

## 21.0.1

### Patch Changes

- Updated dependencies [cbbf9c9]
  - @relayprotocol/relay-sdk@8.0.1

## 21.0.0

### Patch Changes

- Updated dependencies [c7ba781]
  - @relayprotocol/relay-sdk@8.0.0

## 20.0.3

### Patch Changes

- Updated dependencies [581e9d8]
  - @relayprotocol/relay-sdk@7.0.3

## 20.0.2

### Patch Changes

- Updated dependencies [e9dbac1]
  - @relayprotocol/relay-sdk@7.0.2

## 20.0.1

### Patch Changes

- Updated dependencies [fb843c4]
  - @relayprotocol/relay-sdk@7.0.1

## 20.0.0

### Patch Changes

- Updated dependencies [07dda45]
  - @relayprotocol/relay-sdk@7.0.0

## 19.0.3

### Patch Changes

- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory
- Updated dependencies [0020895]
  - @relayprotocol/relay-sdk@6.1.3

## 19.0.2

### Patch Changes

- Updated dependencies [88a63b6]
- Updated dependencies [88a63b6]
  - @relayprotocol/relay-sdk@6.1.2

## 19.0.1

### Patch Changes

- Updated dependencies [ce4d192]
  - @relayprotocol/relay-sdk@6.1.1

## 19.0.0

### Patch Changes

- Updated dependencies [4711f4b]
  - @relayprotocol/relay-sdk@6.1.0

## 18.0.1

### Patch Changes

- Updated dependencies [bb7b1bb]
  - @relayprotocol/relay-sdk@6.0.1

## 18.0.0

### Patch Changes

- Updated dependencies [4149ded]
- Updated dependencies [b61e540]
  - @relayprotocol/relay-sdk@6.0.0

## 17.0.9

### Patch Changes

- Updated dependencies [1fc8190]
  - @relayprotocol/relay-sdk@5.2.8

## 17.0.8

### Patch Changes

- Updated dependencies [eab4c8f]
  - @relayprotocol/relay-sdk@5.2.7

## 17.0.7

### Patch Changes

- Updated dependencies [a443358]
  - @relayprotocol/relay-sdk@5.2.6

## 17.0.6

### Patch Changes

- Updated dependencies [ef54ef1]
  - @relayprotocol/relay-sdk@5.2.5

## 17.0.5

### Patch Changes

- Updated dependencies [670737f]
- Updated dependencies [0eedcc1]
  - @relayprotocol/relay-sdk@5.2.4

## 17.0.4

### Patch Changes

- Updated dependencies [eeb4695]
  - @relayprotocol/relay-sdk@5.2.3

## 17.0.3

### Patch Changes

- Updated dependencies [8d8aa50]
  - @relayprotocol/relay-sdk@5.2.2

## 17.0.2

### Patch Changes

- daaae5b: bump bitcoinjs-lib dep version

## 17.0.1

### Patch Changes

- Updated dependencies [7b351ab]
  - @relayprotocol/relay-sdk@5.2.1

## 17.0.0

### Patch Changes

- Updated dependencies [144f7a4]
  - @relayprotocol/relay-sdk@5.2.0

## 16.0.1

### Patch Changes

- Updated dependencies [f851b3c]
  - @relayprotocol/relay-sdk@5.1.1

## 16.0.0

### Patch Changes

- Updated dependencies [56123ee]
  - @relayprotocol/relay-sdk@5.1.0

## 15.0.3

### Patch Changes

- Updated dependencies [0f0ad9f]
- Updated dependencies [7acfaed]
  - @relayprotocol/relay-sdk@5.0.3

## 15.0.2

### Patch Changes

- Updated dependencies [efa0aae]
- Updated dependencies [b86a59d]
  - @relayprotocol/relay-sdk@5.0.2

## 15.0.1

### Patch Changes

- Updated dependencies [9d7aab2]
  - @relayprotocol/relay-sdk@5.0.1

## 15.0.0

### Patch Changes

- Updated dependencies [7d8cfef]
  - @relayprotocol/relay-sdk@5.0.0

## 14.0.1

### Patch Changes

- Updated dependencies [dd3f0c2]
  - @relayprotocol/relay-sdk@4.0.1

## 14.0.0

### Patch Changes

- Updated dependencies [f544c1d]
  - @relayprotocol/relay-sdk@4.0.0

## 13.0.0

### Patch Changes

- Updated dependencies [2519846]
- Updated dependencies [b1dbfb7]
  - @relayprotocol/relay-sdk@3.2.0

## 12.0.1

### Patch Changes

- Updated dependencies [1ed92a5]
  - @relayprotocol/relay-sdk@3.1.1

## 12.0.0

### Patch Changes

- Updated dependencies [5108307]
  - @relayprotocol/relay-sdk@3.1.0

## 11.0.1

### Patch Changes

- Updated dependencies [028701b]
  - @relayprotocol/relay-sdk@3.0.1

## 11.0.0

### Patch Changes

- Updated dependencies [d38abdf]
  - @relayprotocol/relay-sdk@3.0.0

## 10.0.7

### Patch Changes

- Updated dependencies [5135cd1]
  - @relayprotocol/relay-sdk@2.4.6

## 10.0.6

### Patch Changes

- e3a9e1d: Add bitcoin public key to quote params
- Updated dependencies [e3a9e1d]
- Updated dependencies [967e95b]
  - @relayprotocol/relay-sdk@2.4.5

## 10.0.5

### Patch Changes

- Updated dependencies [7b8f325]
  - @relayprotocol/relay-sdk@2.4.4

## 10.0.4

### Patch Changes

- Updated dependencies [dd8a006]
  - @relayprotocol/relay-sdk@2.4.3

## 10.0.3

### Patch Changes

- 7615501: Allow default sighash when sending tx

## 10.0.2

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

## 10.0.1

### Patch Changes

- Updated dependencies [fd0b328]
  - @relayprotocol/relay-sdk@2.4.1

## 10.0.0

### Minor Changes

- 6400542: Add websocket support and refactor executeSteps

### Patch Changes

- Updated dependencies [6400542]
  - @reservoir0x/relay-sdk@2.4.0

## 9.0.2

### Patch Changes

- Updated dependencies [1a88de0]
  - @reservoir0x/relay-sdk@2.3.2

## 9.0.1

### Patch Changes

- Updated dependencies [d1aeceb]
  - @reservoir0x/relay-sdk@2.3.1

## 9.0.0

### Minor Changes

- aee47ea: Upgrade viem to >=2.26.0

### Patch Changes

- Updated dependencies [aee47ea]
  - @reservoir0x/relay-sdk@2.3.0

## 8.0.0

### Patch Changes

- Updated dependencies [3dbf1be]
  - @reservoir0x/relay-sdk@2.2.0

## 7.0.3

### Patch Changes

- Updated dependencies [9e35bcd]
  - @reservoir0x/relay-sdk@2.1.3

## 7.0.2

### Patch Changes

- Updated dependencies [1d8da8a]
- Updated dependencies [6049aa6]
  - @reservoir0x/relay-sdk@2.1.2

## 7.0.1

### Patch Changes

- Updated dependencies [8b4754a]
  - @reservoir0x/relay-sdk@2.1.1

## 7.0.0

### Patch Changes

- Updated dependencies [bb63fc9]
- Updated dependencies [758f8a7]
  - @reservoir0x/relay-sdk@2.1.0

## 6.0.3

### Patch Changes

- Updated dependencies [dd0f93c]
  - @reservoir0x/relay-sdk@2.0.3

## 6.0.2

### Patch Changes

- Updated dependencies [e169c87]
  - @reservoir0x/relay-sdk@2.0.2

## 6.0.1

### Patch Changes

- dab775f: Lock viem version to patch only to avoid breaking changes
- Updated dependencies [dab775f]
  - @reservoir0x/relay-sdk@2.0.1

## 6.0.0

### Patch Changes

- Updated dependencies [5759fd0]
  - @reservoir0x/relay-sdk@2.0.0

## 5.0.1

### Patch Changes

- Updated dependencies [e5d8e39]
  - @reservoir0x/relay-sdk@1.8.1

## 5.0.0

### Patch Changes

- Updated dependencies [d430ab3]
  - @reservoir0x/relay-sdk@1.8.0

## 4.0.4

### Patch Changes

- Updated dependencies [ee3693a]
  - @reservoir0x/relay-sdk@1.7.4

## 4.0.3

### Patch Changes

- Updated dependencies [bc85ead]
  - @reservoir0x/relay-sdk@1.7.3

## 4.0.2

### Patch Changes

- Updated dependencies [4fb4ac3]
  - @reservoir0x/relay-sdk@1.7.2

## 4.0.1

### Patch Changes

- Updated dependencies [effd487]
- Updated dependencies [af85e2a]
  - @reservoir0x/relay-sdk@1.7.1

## 4.0.0

### Patch Changes

- Updated dependencies [6940a55]
  - @reservoir0x/relay-sdk@1.7.0

## 3.0.15

### Patch Changes

- Updated dependencies [293486b]
  - @reservoir0x/relay-sdk@1.6.15

## 3.0.14

### Patch Changes

- Updated dependencies [b2782e9]
  - @reservoir0x/relay-sdk@1.6.14

## 3.0.13

### Patch Changes

- Updated dependencies [bf8dbdb]
  - @reservoir0x/relay-sdk@1.6.13

## 3.0.12

### Patch Changes

- Updated dependencies [66b8de8]
  - @reservoir0x/relay-sdk@1.6.12

## 3.0.11

### Patch Changes

- Updated dependencies [0af5808]
  - @reservoir0x/relay-sdk@1.6.11

## 3.0.10

### Patch Changes

- Updated dependencies [769d648]
  - @reservoir0x/relay-sdk@1.6.10

## 3.0.9

### Patch Changes

- Updated dependencies [bc77582]
- Updated dependencies [cdc8d92]
  - @reservoir0x/relay-sdk@1.6.9

## 3.0.8

### Patch Changes

- Updated dependencies [3993eb3]
  - @reservoir0x/relay-sdk@1.6.8

## 3.0.7

### Patch Changes

- Updated dependencies [f1f6d42]
  - @reservoir0x/relay-sdk@1.6.7

## 3.0.6

### Patch Changes

- Updated dependencies [b0d1c88]
  - @reservoir0x/relay-sdk@1.6.6

## 3.0.5

### Patch Changes

- Updated dependencies [e0133b1]
  - @reservoir0x/relay-sdk@1.6.5

## 3.0.4

### Patch Changes

- Updated dependencies [0ccd0d7]
  - @reservoir0x/relay-sdk@1.6.4

## 3.0.3

### Patch Changes

- Updated dependencies [a601dfa]
  - @reservoir0x/relay-sdk@1.6.3

## 3.0.2

### Patch Changes

- Updated dependencies [1bf4aa7]
- Updated dependencies [4215d2e]
  - @reservoir0x/relay-sdk@1.6.2

## 3.0.1

### Patch Changes

- Updated dependencies [5a9208f]
  - @reservoir0x/relay-sdk@1.6.1

## 3.0.0

### Minor Changes

- 3ae98ed: Add support for batch transactions

### Patch Changes

- 80aba91: Add support for EIP-5792 batch transactions
- Updated dependencies [3ae98ed]
- Updated dependencies [80aba91]
  - @reservoir0x/relay-sdk@1.6.0

## 2.0.0

### Minor Changes

- 1effc86: Upgrade viem peer dependency

### Patch Changes

- Updated dependencies [1effc86]
  - @reservoir0x/relay-sdk@1.5.0

## 1.0.10

### Patch Changes

- Updated dependencies [7d6f035]
- Updated dependencies [f81fbfa]
  - @reservoir0x/relay-sdk@1.4.10

## 1.0.9

### Patch Changes

- Updated dependencies [2b257cd]
  - @reservoir0x/relay-sdk@1.4.9

## 1.0.8

### Patch Changes

- Updated dependencies [bb5a8d0]
  - @reservoir0x/relay-sdk@1.4.8

## 1.0.7

### Patch Changes

- Updated dependencies [a52745f]
  - @reservoir0x/relay-sdk@1.4.7

## 1.0.6

### Patch Changes

- Updated dependencies [69df434]
  - @reservoir0x/relay-sdk@1.4.6

## 1.0.5

### Patch Changes

- Updated dependencies [0292590]
  - @reservoir0x/relay-sdk@1.4.5

## 1.0.4

### Patch Changes

- Updated dependencies [2ea4fde]
  - @reservoir0x/relay-sdk@1.4.4

## 1.0.3

### Patch Changes

- Updated dependencies [3dd7177]
  - @reservoir0x/relay-sdk@1.4.3

## 1.0.2

### Patch Changes

- Updated dependencies [631f997]
  - @reservoir0x/relay-sdk@1.4.2

## 1.0.1

### Patch Changes

- Updated dependencies [6237949]
  - @reservoir0x/relay-sdk@1.4.1

## 1.0.0

### Minor Changes

- 07917f6: Bitcoin support

### Patch Changes

- Updated dependencies [07917f6]
  - @reservoir0x/relay-sdk@1.4.0
