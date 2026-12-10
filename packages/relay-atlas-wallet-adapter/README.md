<h3 align="center">Relay Atlas Wallet Adapter</h3>

### Installation

```bash
yarn add @relayprotocol/relay-atlas-wallet-adapter @relayprotocol/relay-sdk viem
```

Requires `viem >= 2.26.0` and `@relayprotocol/relay-sdk` (version `9.2.0` or later for `atlasRawTransfer` and `AtlasReceipt` types) as peer dependencies.

### Usage

`adaptAtlasWallet` wraps a viem `WalletClient` as an `AdaptedWallet` (`vmType: 'atlasvm'`, chain ID `33003`) so the Relay SDK can execute native Zero / Atlas transfers.

An Atlas Main account uses its owner key's 20-byte EVM address and accepts EIP-712 signatures signed at any EVM chain ID, so any EVM wallet that supports `eth_signTypedData_v4` works without switching networks (`switchChain` is a no-op).

```ts
import { getClient } from '@relayprotocol/relay-sdk'
import { adaptAtlasWallet } from '@relayprotocol/relay-atlas-wallet-adapter'
import { createWalletClient, custom } from 'viem'
import { mainnet } from 'viem/chains'

const walletClient = createWalletClient({
  chain: mainnet,
  transport: custom(window.ethereum!)
})

const adaptedWallet = adaptAtlasWallet(walletClient)

const quote = await getClient().actions.getQuote({
  user: walletAddress,
  recipient: recipientAddress,
  chainId: 33003,
  toChainId: 8453,
  currency: '1', // Atlas USDT (8 decimals)
  toCurrency: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
  amount: '1000000000', // 10 USDT
  tradeType: 'EXACT_INPUT'
})

await getClient().actions.execute({
  quote,
  wallet: adaptedWallet
})
```

#### Options

`adaptAtlasWallet(walletClient, options)` accepts an optional `AtlasWalletOptions` object:

| Option | Default | Description |
| --- | --- | --- |
| `expirySeconds` | `86400` (24 hours) | How long a signed transfer remains valid. Capped by `transfer.signing.maxExpirySeconds` from the quote (Atlas rejects expiries longer than 14 days). |
| `pollIntervalMs` | `1000` | Interval in milliseconds between `atlas.getTransactionReceipt` polls. |
| `timeoutMs` | `120000` (2 minutes) | Maximum time in milliseconds to wait for a transfer receipt to reach `committed`. |

#### How execution works

1. Reads `stepItem.data.atlasRawTransfer` and confirms the connected EVM wallet matches `fromAccountAddress`.
2. Calls `atlas.getKeys` at `/account/rpc` (derived from `transfer.endpoint`) to fetch `ownerKeyNonce`, then uses `ownerKeyNonce + 1` as the gapless nonce.
3. Builds EIP-712 `AtlasTransaction` typed data at the wallet's active chain ID (`domainChainId`) via `getAtlasTypedData`, signs it with `walletClient.signTypedData`, and encodes the binary envelope via `encodeAtlasTransfer` (normalizing high-`s` signatures and scaling the amount to 12 decimals).
4. Submits the raw transaction to `transfer.endpoint` using `transfer.method` (`atlas.sendRawTransaction`). Because Atlas enforces gapless nonces, network errors, unreadable replies, and unknown-outcome RPC error codes (`-10010`, `-32603`) return the computed `txId` and let receipt polling decide rather than re-signing with a new nonce.
5. Polls `atlas.getTransactionReceipt` until `status === 'committed'` (honoring `timeoutMs` and any caller `AbortSignal`).

#### Additional exports

- `ATLAS_CHAIN_ID` (`33003`)
- `getAtlasTypedData(input: AtlasTransferToSign)` — builds the EIP-712 domain, types, and message for an Atlas transfer
- `encodeAtlasTransfer(toSign: AtlasTransferToSign, signature: Hex)` — encodes a signed transfer into the binary hex envelope accepted by `atlas.sendRawTransaction`
- Types: `AtlasWalletOptions`, `AtlasTransferToSign`

#### Limitations

- **Main-account owner key only.** The connected wallet address must match `fromAccountAddress`; subaccounts and bound instruction keys are not supported.
- **Active Atlas account required.** Sending out of Atlas requires an active Atlas account with trading enabled (Atlas terms accepted). Addresses with no Atlas account fail at quote time; receiving USDT at a new address creates a pending account that can quote and report a balance, but signing fails because Atlas has no signing key for it until trading is enabled in Atlas.
- **Mainnet chain ID.** `getChainId()` returns `33003` (`ATLAS_CHAIN_ID`).
- **Unsupported `AdaptedWallet` methods.** `handleSignMessageStep` throws (`Message signing not implemented for Atlas`), and `getBalance` is not implemented on the adapter.
