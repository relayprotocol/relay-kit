# @relayprotocol/relay-lighter-wallet-adapter

## 4.0.19

### Patch Changes

- Updated dependencies [11c03bf]
- Updated dependencies [cbed9f2]
- Updated dependencies [64a57ae]
  - @relayprotocol/relay-sdk@9.3.2

## 4.0.18

### Patch Changes

- Updated dependencies [27a9756]
  - @relayprotocol/relay-sdk@9.3.1

## 4.0.17

### Patch Changes

- Updated dependencies [f13bf0a]
  - @relayprotocol/relay-sdk@9.3.0

## 4.0.16

### Patch Changes

- Updated dependencies [378c137]
  - @relayprotocol/relay-sdk@9.2.1

## 4.0.15

### Patch Changes

- Updated dependencies [d4cfc86]
  - @relayprotocol/relay-sdk@9.2.0

## 4.0.14

### Patch Changes

- c9f9362: Stop marking a swap as failed when the transaction receipt can't be fetched (an RPC rate limit, 5xx, timeout or flaky node on any chain); Relay's status check now decides the outcome. A step still fails right away when the receipt shows a revert or the wallet adapter confirms an on-chain failure, which adapters now report with the new `TransactionFailedError` export (the SVM, Tron, TON, Lighter and XRP adapters throw it). While the status websocket is connected, a receipt error no longer starts status polling: the SDK keeps waiting on the websocket and checks the status once when the polling window ends, failing with `DepositTransactionTimeoutError` only if Relay hasn't seen the deposit. `handleConfirmTransactionStep` takes an optional `AbortSignal`, which the viem adapter uses to stop polling for the receipt once Relay's status (websocket or polling) shows it has seen the deposit.
- Updated dependencies [c9f9362]
- Updated dependencies [97ccb4f]
  - @relayprotocol/relay-sdk@9.1.0

## 4.0.13

### Patch Changes

- Updated dependencies [aa0c8c4]
  - @relayprotocol/relay-sdk@9.0.4

## 4.0.12

### Patch Changes

- Updated dependencies [f05b882]
  - @relayprotocol/relay-sdk@9.0.3

## 4.0.11

### Patch Changes

- Updated dependencies [df832df]
  - @relayprotocol/relay-sdk@9.0.2

## 4.0.10

### Patch Changes

- Updated dependencies [598e410]
- Updated dependencies [821a5f3]
  - @relayprotocol/relay-sdk@9.0.1

## 4.0.9

### Patch Changes

- Updated dependencies [9be15f3]
  - @relayprotocol/relay-sdk@9.0.0

## 4.0.8

### Patch Changes

- Updated dependencies [31ecc74]
- Updated dependencies [31ecc74]
  - @relayprotocol/relay-sdk@8.3.0

## 4.0.7

### Patch Changes

- Updated dependencies [cee4941]
  - @relayprotocol/relay-sdk@8.2.0

## 4.0.6

### Patch Changes

- Updated dependencies [7ff99e9]
- Updated dependencies [2e00e6b]
- Updated dependencies [2e00e6b]
- Updated dependencies [1d64f9a]
- Updated dependencies [be8501c]
- Updated dependencies [138f30e]
  - @relayprotocol/relay-sdk@8.1.0

## 4.0.5

### Patch Changes

- Updated dependencies [73dd007]
- Updated dependencies [d7d9ca0]
  - @relayprotocol/relay-sdk@8.0.5

## 4.0.4

### Patch Changes

- Updated dependencies [48d611d]
- Updated dependencies [aa83dcf]
  - @relayprotocol/relay-sdk@8.0.4

## 4.0.3

### Patch Changes

- Updated dependencies [18d40ba]
  - @relayprotocol/relay-sdk@8.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [3181078]
  - @relayprotocol/relay-sdk@8.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [cbbf9c9]
  - @relayprotocol/relay-sdk@8.0.1

## 4.0.0

### Patch Changes

- Updated dependencies [c7ba781]
  - @relayprotocol/relay-sdk@8.0.0

## 3.0.3

### Patch Changes

- Updated dependencies [581e9d8]
  - @relayprotocol/relay-sdk@7.0.3

## 3.0.2

### Patch Changes

- Updated dependencies [e9dbac1]
  - @relayprotocol/relay-sdk@7.0.2

## 3.0.1

### Patch Changes

- Updated dependencies [fb843c4]
  - @relayprotocol/relay-sdk@7.0.1

## 3.0.0

### Patch Changes

- Updated dependencies [07dda45]
  - @relayprotocol/relay-sdk@7.0.0

## 2.0.3

### Patch Changes

- 0020895: Embed sourcesContent in published sourcemaps so they resolve without the unpublished src directory
- Updated dependencies [0020895]
  - @relayprotocol/relay-sdk@6.1.3

## 2.0.2

### Patch Changes

- Updated dependencies [88a63b6]
- Updated dependencies [88a63b6]
  - @relayprotocol/relay-sdk@6.1.2

## 2.0.1

### Patch Changes

- Updated dependencies [ce4d192]
  - @relayprotocol/relay-sdk@6.1.1

## 2.0.0

### Patch Changes

- Updated dependencies [4711f4b]
  - @relayprotocol/relay-sdk@6.1.0

## 1.0.1

### Patch Changes

- Updated dependencies [bb7b1bb]
  - @relayprotocol/relay-sdk@6.0.1

## 1.0.0

### Patch Changes

- Updated dependencies [4149ded]
- Updated dependencies [b61e540]
  - @relayprotocol/relay-sdk@6.0.0

## 0.1.5

### Patch Changes

- Updated dependencies [1fc8190]
  - @relayprotocol/relay-sdk@5.2.8

## 0.1.4

### Patch Changes

- Updated dependencies [eab4c8f]
  - @relayprotocol/relay-sdk@5.2.7

## 0.1.3

### Patch Changes

- Updated dependencies [a443358]
  - @relayprotocol/relay-sdk@5.2.6

## 0.1.2

### Patch Changes

- Updated dependencies [ef54ef1]
  - @relayprotocol/relay-sdk@5.2.5

## 0.1.1

### Patch Changes

- 670737f: lighter sdk adapter
- Updated dependencies [670737f]
- Updated dependencies [0eedcc1]
  - @relayprotocol/relay-sdk@5.2.4
