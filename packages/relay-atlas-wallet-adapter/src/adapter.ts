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
  parseUnits,
  hexToBigInt,
  keccak256,
  stringToBytes,
  type Address,
  type Hex,
  type WalletClient
} from 'viem'
import { generatePrivateKey, privateKeyToAddress } from 'viem/accounts'

export const ATLAS_CHAIN_ID = 33003

type AtlasRawTransfer = NonNullable<
  TransactionStepItem['data']['atlasRawTransfer']
>

export type AtlasWalletOptions = {
  // How long a signed transfer stays valid. Atlas refuses more than 14 days.
  expirySeconds?: number
  pollIntervalMs?: number
  timeoutMs?: number
  // How often a rate-limited transfer is sent, and the longest wait between sends
  rateLimitAttempts?: number
  rateLimitMaxWaitMs?: number
}

// Atlas limits how often a wallet acts, and a new account has just spent some of
// its budget opening, so a transfer right after can be refused for a while
export class AtlasRateLimitError extends Error {
  override name = 'AtlasRateLimitError'
  constructor() {
    super(
      'Atlas is limiting how often this account can send right now. Your request was not submitted. Wait a minute, then try again.'
    )
  }
}

const RATE_LIMITED_CODE = -20001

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
    encodeProof(signature)
  ])
  return rawTx.toLowerCase() as Hex
}

// The envelope's proof: its length, then r ‖ s ‖ v. Atlas refuses high-s
// signatures, so s is normalised and the recovery id flipped.
const encodeProof = (signature: Hex): Hex => {
  const { r, s, yParity } = parseSignature(signature)
  let sValue = hexToBigInt(s)
  let v = yParity ?? 0
  if (sValue > SECP256K1_N / 2n) {
    sValue = SECP256K1_N - sValue
    v = v === 0 ? 1 : 0
  }
  return concat([
    '0x41',
    r,
    numberToHex(sValue, { size: 32 }),
    numberToHex(v, { size: 1 })
  ])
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
    error?: {
      code: number
      message: string
      data?: { retryAfterMs?: number }
    }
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
    timeoutMs = 2 * 60 * 1000,
    rateLimitAttempts = 6,
    rateLimitMaxWaitMs = 30 * 1000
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
    // The available balance of one asset, by asset id. An account Atlas doesn't
    // know yet holds nothing.
    getBalance: async (chainId, walletAddress, tokenAddress) => {
      const chain = getClient().chains.find((c) => c.id === chainId)
      const currency = [
        chain?.currency,
        ...(chain?.erc20Currencies ?? [])
      ].find((c) => c?.address === tokenAddress)
      if (!chain?.httpRpcUrl || currency?.decimals == null) return undefined
      const { result, error } = await rpc(
        new URL('/account/rpc', chain.httpRpcUrl).href,
        'atlas.getBalances',
        { accountAddress: walletAddress }
      )
      if (error?.message === 'Unknown account') return 0n
      if (error) throw new Error(error.message)
      const balance = (
        result as { assetId: number; available: string }[]
      )?.find((b) => String(b.assetId) === tokenAddress)
      return balance ? parseUnits(balance.available, currency.decimals) : 0n
    },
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
      // A rate-limited submit resends the same signed bytes, so it can't send twice
      for (let attempt = 1; ; attempt++) {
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
        if (submitted.error?.code !== RATE_LIMITED_CODE) break
        const waitMs = Math.min(
          submitted.error.data?.retryAfterMs ?? 1000 * 2 ** (attempt - 1),
          rateLimitMaxWaitMs
        )
        if (attempt >= rateLimitAttempts) {
          receiptUrls.delete(txId)
          throw new AtlasRateLimitError()
        }
        client.log(
          ['Atlas rate limited the transfer, resending in', waitMs],
          LogLevel.Warn
        )
        await new Promise((resolve) => setTimeout(resolve, waitMs))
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

export type AtlasWalletState = 'unknown' | 'pending' | 'active' | 'exitOnly'

export type AtlasTerms = {
  id: string
  version: string
  contentHash: Hex
  documentUrl: string
}

export type AtlasAccount = {
  walletState: AtlasWalletState
  // The terms version the wallet accepted, if any
  terms?: Omit<AtlasTerms, 'documentUrl'>
}

// Reads whether an Atlas wallet can send: unknown (never funded), pending (funded,
// terms not accepted) or active
export const getAtlasAccount = async (
  apiUrl: string,
  accountAddress: string
): Promise<AtlasAccount> => {
  const { result, error } = await rpc(
    new URL('/account/rpc', apiUrl).href,
    'atlas.getAccountState',
    { accountAddress }
  )
  if (error?.message === 'Unknown account') return { walletState: 'unknown' }
  if (error) throw new Error(error.message)
  return {
    walletState: result.walletState,
    terms: result.terms ?? undefined
  }
}

// The one Atlas Terms of Use version in force
export const getAtlasTerms = async (apiUrl: string): Promise<AtlasTerms> => {
  const { result, error } = await rpc(
    new URL('/account/rpc', apiUrl).href,
    'atlas.getTerms',
    {}
  )
  const terms = result?.[0]
  if (error || !terms) {
    throw new Error(error?.message ?? 'Atlas returned no terms')
  }
  assertAtlasTermsUrl(terms.documentUrl)
  return { ...terms.terms, documentUrl: terms.documentUrl }
}

const ATLAS_TERMS_HOST = 'docs.atlas.layerzero.network'

// Whether a terms link points at Atlas's docs site over https, so a bad API reply
// can't make the app fetch or link to another page with a matching hash
export const isAtlasTermsUrl = (url: string) => {
  try {
    const parsed = new URL(url)
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === ATLAS_TERMS_HOST &&
      !parsed.port &&
      !parsed.username &&
      !parsed.password
    )
  } catch {
    return false
  }
}

const assertAtlasTermsUrl = (url: string) => {
  if (!isAtlasTermsUrl(url)) {
    throw new Error(`Atlas terms document is not on ${ATLAS_TERMS_HOST}`)
  }
}

// The terms text, checked against the hash Atlas publishes for it
export const getAtlasTermsDocument = async (terms: AtlasTerms) => {
  assertAtlasTermsUrl(terms.documentUrl)
  const res = await fetch(terms.documentUrl, { credentials: 'omit' })
  if (!res.ok) {
    throw new Error(`Could not load the Atlas terms document (${res.status})`)
  }
  // A redirect must also end on Atlas's docs site
  if (res.url) assertAtlasTermsUrl(res.url)
  const text = await res.text()
  if (keccak256(stringToBytes(text)) !== terms.contentHash.toLowerCase()) {
    throw new Error('Atlas terms document does not match its published hash')
  }
  return text
}

const SET_INSTRUCTION_KEY_SELECTOR = '0xef2b'
const REDUCE_ONLY_SCOPE = 2
const GAPLESS_NONCE_MODE = 0
const STATEMENT_TYPEHASH = keccak256(
  stringToBytes('Statement(string label,string value)')
)

const enableTradingTypes = {
  AtlasTransaction: [
    { name: 'txType', type: 'uint8' },
    { name: 'sigSuite', type: 'bytes1' },
    { name: 'transaction', type: 'Transaction_Gapless_Bind' }
  ],
  Transaction_Gapless_Bind: [
    { name: 'chainId', type: 'uint32' },
    { name: 'authority', type: 'address' },
    { name: 'signer', type: 'address' },
    { name: 'nonce', type: 'Nonce_Gapless' },
    { name: 'selector', type: 'bytes2' },
    { name: 'command', type: 'SetInstructionKey_Bind' }
  ],
  Nonce_Gapless: [
    { name: 'Gapless', type: 'bool' },
    { name: 'gapless_nonce', type: 'uint64' },
    { name: 'expires_at', type: 'uint64' }
  ],
  SetInstructionKey_Bind: [
    { name: 'account', type: 'address' },
    { name: 'instructionKey', type: 'address' },
    { name: 'change', type: 'KeyChange_Bind' }
  ],
  KeyChange_Bind: [
    { name: 'Bind', type: 'bool' },
    { name: 'scope', type: 'uint8' },
    { name: 'builderFeeCap', type: 'BuilderFeeCap' },
    { name: 'nonceMode', type: 'uint8' },
    { name: 'statements', type: 'Statement[]' }
  ],
  BuilderFeeCap: [
    { name: 'perpBps', type: 'int64' },
    { name: 'spotBps', type: 'int64' }
  ],
  Statement: [
    { name: 'label', type: 'string' },
    { name: 'value', type: 'string' }
  ]
} as const

export type AtlasStatement = { label: string; value: string }

export type AtlasEnableTradingToSign = {
  owner: Address
  // The key the wallet binds. A reduce-only key can't move funds.
  instructionKey: Address
  terms: Omit<AtlasTerms, 'documentUrl'>
  expiresAt: bigint
  domainChainId: number
}

// Accepting the terms is the signed Terms of Use line; Atlas refuses any
// version other than the one in force
export const getEnableTradingStatements = (
  terms: Omit<AtlasTerms, 'documentUrl'>
): AtlasStatement[] => [
  {
    label: 'Atlas Terms of Use',
    value: `${terms.id}@${terms.version} ${terms.contentHash}`
  },
  { label: 'Request', value: 'enableTrading' }
]

export const getEnableTradingTypedData = ({
  owner,
  instructionKey,
  terms,
  expiresAt,
  domainChainId
}: AtlasEnableTradingToSign) =>
  ({
    domain: {
      name: 'atlas',
      version: '1',
      chainId: domainChainId,
      salt: keccak256(stringToBytes('atlas'))
    },
    types: enableTradingTypes,
    primaryType: 'AtlasTransaction',
    message: {
      txType: 0,
      sigSuite: TYPED_SCHEME,
      transaction: {
        chainId: ATLAS_CHAIN_ID,
        authority: owner,
        signer: owner,
        // Enable Trading is the owner key's first command
        nonce: { Gapless: true, gapless_nonce: 1n, expires_at: expiresAt },
        selector: SET_INSTRUCTION_KEY_SELECTOR,
        command: {
          account: owner,
          instructionKey,
          change: {
            Bind: true,
            scope: REDUCE_ONLY_SCOPE,
            builderFeeCap: { perpBps: 0n, spotBps: 0n },
            nonceMode: GAPLESS_NONCE_MODE,
            statements: getEnableTradingStatements(terms)
          }
        }
      }
    }
  }) as const

// The bind carries its statements as one hash: the keccak256 of each line's
// EIP-712 struct hash, in order
const hashStatements = (statements: AtlasStatement[]) =>
  keccak256(
    concat(
      statements.map(({ label, value }) =>
        keccak256(
          concat([
            STATEMENT_TYPEHASH,
            keccak256(stringToBytes(label)),
            keccak256(stringToBytes(value))
          ])
        )
      )
    )
  )

export const encodeEnableTrading = (
  toSign: AtlasEnableTradingToSign,
  signature: Hex
): Hex =>
  concat([
    '0x00',
    TYPED_SCHEME,
    numberToHex(ATLAS_CHAIN_ID, { size: 4 }),
    toSign.owner,
    toSign.owner,
    '0x00',
    numberToHex(1n, { size: 8 }),
    numberToHex(toSign.expiresAt, { size: 8 }),
    SET_INSTRUCTION_KEY_SELECTOR,
    toSign.owner,
    toSign.instructionKey,
    '0x00',
    numberToHex(REDUCE_ONLY_SCOPE, { size: 1 }),
    numberToHex(0n, { size: 8, signed: true }),
    numberToHex(0n, { size: 8, signed: true }),
    numberToHex(GAPLESS_NONCE_MODE, { size: 1 }),
    hashStatements(getEnableTradingStatements(toSign.terms)),
    numberToHex(toSign.domainChainId, { size: 8 }),
    encodeProof(signature)
  ]).toLowerCase() as Hex

/**
 * Opens a pending Atlas wallet: the owner signs one bind that accepts the
 * given Terms of Use and binds a throwaway reduce-only key, which can't move
 * funds. Show the user the terms before calling this. Safe to repeat.
 */
export const enableAtlasTrading = async (
  walletClient: WalletClient,
  apiUrl: string,
  terms: Omit<AtlasTerms, 'documentUrl'>
) => {
  const owner =
    walletClient.account?.address ?? (await walletClient.getAddresses())[0]
  if (!owner) throw new Error('No account connected')
  const toSign: AtlasEnableTradingToSign = {
    owner,
    instructionKey: privateKeyToAddress(generatePrivateKey()),
    terms,
    expiresAt: BigInt(Math.floor(Date.now() / 1000) + 60 * 60),
    domainChainId: await walletClient.getChainId()
  }
  const signature = await walletClient.signTypedData({
    account: walletClient.account ?? owner,
    ...getEnableTradingTypedData(toSign)
  })
  const { error } = await rpc(
    new URL('/seq/tx', apiUrl).href,
    'atlas.sendWalletReadyRequest',
    [
      'enableTrading',
      encodeEnableTrading(toSign, signature),
      getEnableTradingStatements(terms)
    ]
  )
  if (error) {
    throw new Error(
      `Atlas refused Enable Trading (${error.code}): ${error.message}`
    )
  }
}
