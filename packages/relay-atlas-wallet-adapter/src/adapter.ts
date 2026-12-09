import {
  getClient,
  LogLevel,
  type AdaptedWallet,
  type AtlasReceipt,
  type TransactionStepItem
} from '@relayprotocol/relay-sdk'
import {
  concat,
  hashTypedData,
  numberToHex,
  parseSignature,
  hexToBigInt,
  type Address,
  type Hex,
  type WalletClient
} from 'viem'

export const ATLAS_CHAIN_ID = 33003

type AtlasRawTransfer = NonNullable<
  TransactionStepItem['data']['atlasRawTransfer']
>

export type AtlasWalletOptions = {
  // How long a signed transfer stays valid. Atlas refuses more than 14 days.
  expirySeconds?: number
  pollIntervalMs?: number
  timeoutMs?: number
}

const TRANSFER_SELECTOR = '0x6e61'
const TYPED_SCHEME = '0x11'
const SIGNED_AMOUNT_DECIMALS = 12
const SECP256K1_N =
  0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n

// Error codes after which a submitted transfer may still apply
const UNKNOWN_OUTCOME_CODES = [-10010, -32603]

const types = {
  AtlasTransaction: [
    { name: 'txType', type: 'uint8' },
    { name: 'sigSuite', type: 'bytes1' },
    { name: 'transaction', type: 'Transaction_Gapless' }
  ],
  Transaction_Gapless: [
    { name: 'chainId', type: 'uint32' },
    { name: 'authority', type: 'address' },
    { name: 'signer', type: 'address' },
    { name: 'nonce', type: 'Nonce_Gapless' },
    { name: 'selector', type: 'bytes2' },
    { name: 'command', type: 'Transfer' }
  ],
  Nonce_Gapless: [
    { name: 'Gapless', type: 'bool' },
    { name: 'gapless_nonce', type: 'uint64' },
    { name: 'expires_at', type: 'uint64' }
  ],
  Transfer: [
    { name: 'account', type: 'address' },
    { name: 'toAccount', type: 'address' },
    { name: 'asset', type: 'uint32' },
    { name: 'amount', type: 'int128' },
    { name: 'memo', type: 'bytes' }
  ]
} as const

export type AtlasTransferToSign = {
  transfer: AtlasRawTransfer
  signer: Address
  nonce: bigint
  expiresAt: bigint
  // The EIP-712 domain chain ID: the chain the wallet signs at
  domainChainId: number
}

export const getAtlasTypedData = ({
  transfer,
  signer,
  nonce,
  expiresAt,
  domainChainId
}: AtlasTransferToSign) => {
  const scale = SIGNED_AMOUNT_DECIMALS - transfer.assetDecimals
  return {
    domain: {
      name: transfer.domain.name,
      version: transfer.domain.version,
      chainId: domainChainId,
      salt: transfer.domain.salt
    },
    types,
    primaryType: 'AtlasTransaction' as const,
    message: {
      txType: 0,
      sigSuite: TYPED_SCHEME,
      transaction: {
        chainId: transfer.atlasChainId,
        authority: transfer.fromAccountAddress as Address,
        signer,
        nonce: { Gapless: true, gapless_nonce: nonce, expires_at: expiresAt },
        selector: TRANSFER_SELECTOR,
        command: {
          account: transfer.fromAccountAddress as Address,
          toAccount: transfer.toAccountAddress as Address,
          asset: transfer.assetId,
          amount: BigInt(transfer.amount) * 10n ** BigInt(scale),
          memo: transfer.memo
        }
      }
    }
  } as const
}

// Encodes a signed transfer as the binary envelope atlas.sendRawTransaction takes
export const encodeAtlasTransfer = (
  toSign: AtlasTransferToSign,
  signature: Hex
): Hex => {
  const { message } = getAtlasTypedData(toSign)
  const { transaction } = message
  const { r, s, yParity } = parseSignature(signature)
  let sValue = hexToBigInt(s)
  let v = yParity ?? 0
  // Atlas refuses high-s signatures, so normalise and flip the recovery id
  if (sValue > SECP256K1_N / 2n) {
    sValue = SECP256K1_N - sValue
    v = v === 0 ? 1 : 0
  }
  const rawTx = concat([
    '0x00',
    TYPED_SCHEME,
    numberToHex(transaction.chainId, { size: 4 }),
    transaction.authority,
    transaction.signer,
    '0x00',
    numberToHex(transaction.nonce.gapless_nonce, { size: 8 }),
    numberToHex(transaction.nonce.expires_at, { size: 8 }),
    TRANSFER_SELECTOR,
    transaction.command.account,
    transaction.command.toAccount,
    numberToHex(transaction.command.asset, { size: 4 }),
    numberToHex(transaction.command.amount, { size: 16, signed: true }),
    transaction.command.memo,
    numberToHex(toSign.domainChainId, { size: 8 }),
    '0x41',
    r,
    numberToHex(sValue, { size: 32 }),
    numberToHex(v, { size: 1 })
  ])
  return rawTx.toLowerCase() as Hex
}

const rpc = async (
  url: string,
  method: string,
  params: unknown,
  signal?: AbortSignal
) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    signal
  })
  return (await response.json()) as {
    result?: any
    error?: { code: number; message: string }
  }
}

/**
 * Adapts an EVM wallet so it can send native Atlas transfers. An Atlas Main
 * account is addressed by its owner key's EVM address, and the wallet signs
 * each transfer as EIP-712 typed data at whatever chain it is on.
 */
export const adaptAtlasWallet = (
  walletClient: WalletClient,
  options: AtlasWalletOptions = {}
): AdaptedWallet => {
  const {
    expirySeconds = 24 * 60 * 60,
    pollIntervalMs = 1000,
    timeoutMs = 2 * 60 * 1000
  } = options
  // Where each submitted transfer's receipt is read, by txId
  const receiptUrls = new Map<string, string>()

  const getAddress = async () => {
    if (walletClient.account) return walletClient.account.address
    const [address] = await walletClient.getAddresses()
    if (!address) throw new Error('No account connected')
    return address
  }

  return {
    vmType: 'atlasvm',
    getChainId: async () => ATLAS_CHAIN_ID,
    address: getAddress,
    handleSignMessageStep: async () => {
      throw new Error('Message signing not implemented for Atlas')
    },
    handleSendTransactionStep: async (_chainId, stepItem) => {
      const client = getClient()
      const transfer = stepItem.data?.atlasRawTransfer
      if (!transfer) {
        throw new Error('Step is not an Atlas transfer')
      }
      const signer = await getAddress()
      if (signer.toLowerCase() !== transfer.fromAccountAddress.toLowerCase()) {
        throw new Error(
          `Connected wallet ${signer} does not own Atlas account ${transfer.fromAccountAddress}`
        )
      }
      const accountRpcUrl = new URL('/account/rpc', transfer.endpoint).href

      const keys = await rpc(accountRpcUrl, 'atlas.getKeys', {
        accountAddress: transfer.fromAccountAddress
      })
      if (keys.error || keys.result?.ownerKeyNonce === undefined) {
        throw new Error(
          `Could not read the Atlas account nonce: ${keys.error?.message ?? 'no nonce returned'}`
        )
      }

      const maxExpiry = Math.min(
        expirySeconds,
        transfer.signing.maxExpirySeconds
      )
      const toSign: AtlasTransferToSign = {
        transfer,
        signer,
        nonce: BigInt(keys.result.ownerKeyNonce) + 1n,
        expiresAt: BigInt(Math.floor(Date.now() / 1000) + maxExpiry),
        domainChainId: await walletClient.getChainId()
      }
      const typedData = getAtlasTypedData(toSign)
      const txId = hashTypedData(typedData)
      const signature = await walletClient.signTypedData({
        account: walletClient.account ?? signer,
        ...typedData
      })
      const rawTx = encodeAtlasTransfer(toSign, signature)

      client.log(['Submitting Atlas transfer', txId], LogLevel.Verbose)
      receiptUrls.set(txId, accountRpcUrl)
      let submitted: Awaited<ReturnType<typeof rpc>>
      try {
        submitted = await rpc(transfer.endpoint, transfer.method, [rawTx])
      } catch (error) {
        // A lost or unreadable reply leaves the outcome open; the receipt decides it
        client.log(
          ['Atlas submission outcome unknown, polling receipt', error],
          LogLevel.Warn
        )
        return txId
      }
      if (
        submitted.error &&
        !UNKNOWN_OUTCOME_CODES.includes(submitted.error.code)
      ) {
        receiptUrls.delete(txId)
        throw new Error(
          `Atlas transfer refused (${submitted.error.code}): ${submitted.error.message}`
        )
      }
      return txId
    },
    handleConfirmTransactionStep: async (
      txId,
      _chainId,
      _onReplaced,
      _onCancelled,
      signal
    ): Promise<AtlasReceipt> => {
      const url = receiptUrls.get(txId)
      if (!url) throw new Error(`Unknown Atlas transfer ${txId}`)
      const deadline = Date.now() + timeoutMs
      while (Date.now() < deadline) {
        if (signal?.aborted) throw new Error('Receipt wait aborted')
        // Each read ends at the deadline or when the caller cancels the wait
        const request = new AbortController()
        const timer = setTimeout(
          () => request.abort(),
          Math.max(deadline - Date.now(), 0)
        )
        const cancel = () => request.abort()
        signal?.addEventListener('abort', cancel)
        const receipt = await rpc(
          url,
          'atlas.getTransactionReceipt',
          { txId },
          request.signal
        )
          .catch(() => undefined)
          .finally(() => {
            clearTimeout(timer)
            signal?.removeEventListener('abort', cancel)
          })
        if (signal?.aborted) throw new Error('Receipt wait aborted')
        if (receipt?.result?.status === 'committed') {
          receiptUrls.delete(txId)
          return { txId, status: 'committed' }
        }
        await new Promise((resolve) => setTimeout(resolve, pollIntervalMs))
      }
      throw new Error(`Atlas transfer ${txId} was not committed in time`)
    },
    switchChain: async () => {
      // Atlas accepts a signature made at any chain, so the wallet stays put
    }
  }
}
