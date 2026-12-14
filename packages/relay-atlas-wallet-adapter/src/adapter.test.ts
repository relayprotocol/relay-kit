import { afterEach, describe, expect, it, vi } from 'vitest'
import { createClient } from '@relayprotocol/relay-sdk'
import {
  concat,
  createWalletClient,
  custom,
  hashStruct,
  hashTypedData,
  hexToNumber,
  keccak256,
  recoverAddress,
  size,
  slice,
  toHex
} from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import {
  adaptAtlasWallet,
  encodeAtlasTransfer,
  encodeEnableTrading,
  getAtlasTerms,
  getAtlasTermsDocument,
  getAtlasTypedData,
  getEnableTradingTypedData,
  type AtlasTransferToSign
} from './adapter.js'

createClient({ baseApiUrl: 'https://api.relay.link' })

// The worked transfer in https://docs.atlas.layerzero.network/api/authentication
const account = privateKeyToAccount(
  '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80'
)
const transfer = {
  fromAccountAddress: account.address,
  toAccountAddress: '0x71d4b8e2a5c9f3b6d0e7a1c4f8b2d5e9a3c6f0b4',
  assetId: 1,
  assetDecimals: 8,
  amount: '5000000000',
  memo: `0x6f72642d3432${'00'.repeat(58)}`,
  atlasChainId: 33003,
  domain: {
    name: 'atlas',
    version: '1',
    chainId: 33003,
    salt: keccak256(toHex('atlas'))
  },
  endpoint: 'https://api.atlas.layerzero.network/seq/tx',
  method: 'atlas.sendRawTransaction',
  signing: { maxExpirySeconds: 1209600 }
} as const
const docsSigningHash =
  '0x9536c8683d4a1e4ca1151d102100693d06697915acf9e6aae652bc0bdba6d62e'
const docsRawTx =
  '0x0011000080ebf39fd6e51aad88f6f4ce6ab8827279cfffb92266f39fd6e51aad88f6f4ce6ab8827279cfffb92266000000000000000001000000006b49d2006e61f39fd6e51aad88f6f4ce6ab8827279cfffb9226671d4b8e2a5c9f3b6d0e7a1c4f8b2d5e9a3c6f0b400000001000000000000000000002d79883d20006f72642d34320000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000080eb41c305a9f6ca3869eecc68651440647398ed38201aa7fdd0fc53430ff46ce2f7d71d165d747da37431fab5c900323c81b0aea1d3483c26f3fe3e1711bcc53f920b01'

const walletAt = (chainId: number) =>
  createWalletClient({
    account,
    transport: custom({
      request: async ({ method }) => {
        if (method === 'eth_chainId') return toHex(chainId)
        throw new Error(`Unexpected ${method}`)
      }
    })
  })

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('Atlas transfer encoding', () => {
  const toSign: AtlasTransferToSign = {
    transfer: transfer as any,
    signer: account.address,
    nonce: 1n,
    expiresAt: 1800000000n,
    domainChainId: 33003
  }

  it('matches the signing hash and raw transaction in the Atlas docs', async () => {
    const typedData = getAtlasTypedData(toSign)
    expect(hashTypedData(typedData)).toBe(docsSigningHash)
    // viem signs with v = 27/28; the envelope must carry 0/1
    const signature = await account.signTypedData(typedData)
    expect(encodeAtlasTransfer(toSign, signature)).toBe(docsRawTx)
  })

  it('signs at the wallet chain and records that chain in the envelope', async () => {
    const onBase = { ...toSign, domainChainId: 8453 }
    const signature = await account.signTypedData(getAtlasTypedData(onBase))
    const rawTx = encodeAtlasTransfer(onBase, signature)
    expect(hashTypedData(getAtlasTypedData(onBase))).not.toBe(docsSigningHash)
    expect(rawTx.slice(-148, -132)).toBe('0000000000002105')
  })
})

describe('adaptAtlasWallet', () => {
  it('signs the next owner nonce, submits, and waits for the receipt', async () => {
    vi.useFakeTimers({ now: 1800000000_000 - 86400_000, toFake: ['Date'] })
    const calls: { url: string; method: string; params: any }[] = []
    let receiptReads = 0
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        const { method, params } = JSON.parse(init.body as string)
        calls.push({ url, method, params })
        const result =
          method === 'atlas.getKeys'
            ? { ownerKeyNonce: '0' }
            : method === 'atlas.getTransactionReceipt'
              ? ++receiptReads < 2
                ? null
                : { txId: params.txId, status: 'committed' }
              : { status: 'ok' }
        return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, result }))
      })
    )

    const wallet = adaptAtlasWallet(walletAt(33003), { pollIntervalMs: 1 })
    expect(await wallet.getChainId()).toBe(33003)
    const txId = await wallet.handleSendTransactionStep(
      33003,
      { data: { atlasRawTransfer: transfer } } as any,
      {} as any
    )
    expect(txId).toBe(docsSigningHash)
    expect(calls[0]).toMatchObject({
      url: 'https://api.atlas.layerzero.network/account/rpc',
      method: 'atlas.getKeys'
    })
    expect(calls[1]).toMatchObject({
      url: transfer.endpoint,
      method: 'atlas.sendRawTransaction',
      params: [docsRawTx]
    })

    const receipt = await wallet.handleConfirmTransactionStep(
      txId!,
      33003,
      () => {},
      () => {}
    )
    expect(receipt).toEqual({ txId, status: 'committed' })
    expect(receiptReads).toBe(2)
  })

  it('keeps the txId when the submit reply is unreadable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        const { method } = JSON.parse(init.body as string)
        if (method === 'atlas.getKeys') {
          return new Response(
            JSON.stringify({
              jsonrpc: '2.0',
              id: 1,
              result: { ownerKeyNonce: '0' }
            })
          )
        }
        return new Response('{"jsonrpc":"2.0","id":1,"res')
      })
    )
    const wallet = adaptAtlasWallet(walletAt(33003))
    const txId = await wallet.handleSendTransactionStep(
      33003,
      { data: { atlasRawTransfer: transfer } } as any,
      {} as any
    )
    expect(txId).toMatch(/^0x[0-9a-f]{64}$/)
  })

  it('ends a stalled receipt read at the deadline', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        const { method } = JSON.parse(init.body as string)
        if (method === 'atlas.getKeys') {
          return new Response(
            JSON.stringify({
              jsonrpc: '2.0',
              id: 1,
              result: { ownerKeyNonce: '0' }
            })
          )
        }
        if (method === 'atlas.sendRawTransaction') {
          return new Response(
            JSON.stringify({ jsonrpc: '2.0', id: 1, result: { status: 'ok' } })
          )
        }
        // The receipt read never answers unless its signal aborts it
        return new Promise<Response>((_, reject) =>
          init.signal?.addEventListener('abort', () =>
            reject(new DOMException('Aborted', 'AbortError'))
          )
        )
      })
    )
    const wallet = adaptAtlasWallet(walletAt(33003), {
      timeoutMs: 50,
      pollIntervalMs: 1
    })
    const txId = await wallet.handleSendTransactionStep(
      33003,
      { data: { atlasRawTransfer: transfer } } as any,
      {} as any
    )
    const started = Date.now()
    await expect(
      wallet.handleConfirmTransactionStep(
        txId!,
        33003,
        () => {},
        () => {}
      )
    ).rejects.toThrow('was not committed in time')
    expect(Date.now() - started).toBeLessThan(1000)
  })

  it('throws when Atlas refuses the transfer', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        const { method } = JSON.parse(init.body as string)
        const body =
          method === 'atlas.getKeys'
            ? { result: { ownerKeyNonce: '4' } }
            : { error: { code: 290, message: 'Nonce not next' } }
        return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, ...body }))
      })
    )
    const wallet = adaptAtlasWallet(walletAt(1))
    await expect(
      wallet.handleSendTransactionStep(
        33003,
        { data: { atlasRawTransfer: transfer } } as any,
        {} as any
      )
    ).rejects.toThrow('Atlas transfer refused (290): Nonce not next')
  })

  it('resends the same signed transfer while Atlas rate limits it', async () => {
    const submits: string[] = []
    const getKeysCalls: number[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        const { method, params } = JSON.parse(init.body as string)
        if (method === 'atlas.getKeys') {
          getKeysCalls.push(1)
          return new Response(
            JSON.stringify({
              jsonrpc: '2.0',
              id: 1,
              result: { ownerKeyNonce: '0' }
            })
          )
        }
        submits.push(params[0])
        const body =
          submits.length < 3
            ? {
                error: {
                  code: -20001,
                  message: 'Rate limit exceeded: wallet_action',
                  data: { retryAfterMs: 5 }
                }
              }
            : { result: { status: 'ok' } }
        return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, ...body }))
      })
    )
    const wallet = adaptAtlasWallet(walletAt(33003))
    const txId = await wallet.handleSendTransactionStep(
      33003,
      { data: { atlasRawTransfer: transfer } } as any,
      {} as any
    )
    expect(submits).toHaveLength(3)
    expect(new Set(submits).size).toBe(1)
    expect(getKeysCalls).toHaveLength(1)
    expect(txId).toMatch(/^0x[0-9a-f]{64}$/)
  })

  it('stops resending after the attempt cap with a clear error', async () => {
    let submits = 0
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        const { method } = JSON.parse(init.body as string)
        const body =
          method === 'atlas.getKeys'
            ? { result: { ownerKeyNonce: '0' } }
            : (submits++,
              {
                error: {
                  code: -20001,
                  message: 'Rate limit exceeded: wallet_action'
                }
              })
        return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, ...body }))
      })
    )
    const wallet = adaptAtlasWallet(walletAt(33003), {
      rateLimitAttempts: 3,
      rateLimitMaxWaitMs: 1
    })
    const sent = wallet.handleSendTransactionStep(
      33003,
      { data: { atlasRawTransfer: transfer } } as any,
      {} as any
    )
    await expect(sent).rejects.toMatchObject({ name: 'AtlasRateLimitError' })
    await expect(sent).rejects.toThrow('Wait a minute, then try again')
    expect(submits).toBe(3)
  })

  it('reads the available balance of an asset from Atlas', async () => {
    createClient({
      baseApiUrl: 'https://api.relay.link',
      chains: [
        {
          id: 33003,
          name: 'atlas',
          displayName: 'Zero / Atlas',
          vmType: 'atlasvm',
          httpRpcUrl: 'https://api.atlas.layerzero.network',
          currency: { address: '1', decimals: 8, symbol: 'USDT' },
          erc20Currencies: [{ address: '7', decimals: 0, symbol: 'PTS' }]
        } as any
      ]
    })
    const requests: { url: string; method: string; params: any }[] = []
    let reply: object = {
      result: [
        { assetId: 1, available: '0.15', held: '0.05' },
        { assetId: 7, available: '3', held: '0' }
      ]
    }
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        const { method, params } = JSON.parse(init.body as string)
        requests.push({ url, method, params })
        return new Response(JSON.stringify({ jsonrpc: '2.0', id: 1, ...reply }))
      })
    )
    try {
      const getBalance = adaptAtlasWallet(walletAt(33003)).getBalance!
      expect(await getBalance(33003, account.address, '1')).toBe(15000000n)
      expect(await getBalance(33003, account.address, '7')).toBe(3n)
      expect(requests[0]).toEqual({
        url: 'https://api.atlas.layerzero.network/account/rpc',
        method: 'atlas.getBalances',
        params: { accountAddress: account.address }
      })
      expect(await getBalance(33003, account.address, '99')).toBe(undefined)

      reply = { result: [{ assetId: 7, available: '3', held: '0' }] }
      expect(await getBalance(33003, account.address, '1')).toBe(0n)

      reply = { error: { code: -20004, message: 'Unknown account' } }
      expect(await getBalance(33003, account.address, '1')).toBe(0n)
    } finally {
      createClient({ baseApiUrl: 'https://api.relay.link' })
    }
  })

  it('refuses to sign for an Atlas account the wallet does not own', async () => {
    const wallet = adaptAtlasWallet(walletAt(1))
    await expect(
      wallet.handleSendTransactionStep(
        33003,
        {
          data: {
            atlasRawTransfer: {
              ...transfer,
              fromAccountAddress: transfer.toAccountAddress
            }
          }
        } as any,
        {} as any
      )
    ).rejects.toThrow('does not own Atlas account')
  })
})

describe('Atlas Enable Trading encoding', () => {
  const toSign = {
    owner: account.address,
    instructionKey: '0x71d4b8e2a5c9f3b6d0e7a1c4f8b2d5e9a3c6f0b4' as const,
    terms: {
      id: 'atlas-terms-of-use',
      version: '2026-11-30',
      contentHash:
        '0xef190494f21277cc856292b33ec8a3a2221da36b0c93113dbf068fb16c7cbf57' as const
    },
    expiresAt: 1800000000n,
    domainChainId: 8453
  }

  it('commits the signed terms line in the envelope and recovers the owner', async () => {
    const typedData = getEnableTradingTypedData(toSign)
    const signature = await account.signTypedData(typedData)
    const rawTx = encodeEnableTrading(toSign, signature)
    expect(size(rawTx)).toBe(230)

    // The envelope's statements hash is what the typed digest signs for that field
    const statementsHash = slice(rawTx, 124, 156)
    expect(statementsHash).toBe(
      keccak256(
        concat(
          typedData.message.transaction.command.change.statements.map(
            (statement) =>
              hashStruct({
                data: statement,
                primaryType: 'Statement',
                types: typedData.types
              })
          )
        )
      )
    )
    expect(typedData.message.transaction.command.change.statements[0]).toEqual({
      label: 'Atlas Terms of Use',
      value:
        'atlas-terms-of-use@2026-11-30 0xef190494f21277cc856292b33ec8a3a2221da36b0c93113dbf068fb16c7cbf57'
    })

    const proof = slice(rawTx, 165)
    const recovered = await recoverAddress({
      hash: hashTypedData(typedData),
      signature: concat([
        slice(proof, 0, 64),
        toHex(27 + Number(slice(proof, 64)))
      ])
    })
    expect(recovered).toBe(account.address)
    expect(hexToNumber(slice(rawTx, 156, 164))).toBe(8453)
  })
})

describe('Atlas terms document', () => {
  const text = '# ATLAS TERMS OF USE'
  const terms = {
    id: 'atlas-terms-of-use',
    version: '2026-11-30',
    contentHash: keccak256(toHex(text)),
    documentUrl: 'https://docs.atlas.layerzero.network/terms/2026-11-30.md'
  }
  const badUrls = [
    `data:text/markdown,${encodeURIComponent(text)}`,
    'http://docs.atlas.layerzero.network/terms/2026-11-30.md',
    '/terms/2026-11-30.md',
    '//docs.atlas.layerzero.network/terms/2026-11-30.md',
    'https://evil.example/terms.md',
    'https://docs.atlas.layerzero.network.evil.example/terms.md',
    'https://evil.atlas.layerzero.network/terms.md',
    'https://docs.atlas.layerzero.network@evil.example/terms.md',
    'https://docs.atlas.layerzero.network:8443/terms.md',
    'javascript:alert(1)'
  ]

  // Serves the terms list with the given document URL, and the document itself
  const stubAtlas = (documentUrl: string) => {
    const documentFetches: { url: string; init?: RequestInit }[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: RequestInit) => {
        if (url.endsWith('/account/rpc')) {
          return new Response(
            JSON.stringify({
              jsonrpc: '2.0',
              id: 1,
              result: [
                {
                  terms: {
                    id: terms.id,
                    version: terms.version,
                    contentHash: terms.contentHash
                  },
                  documentUrl
                }
              ]
            })
          )
        }
        documentFetches.push({ url, init })
        return new Response(text)
      })
    )
    return documentFetches
  }

  it('fetches the docs-site terms without credentials and checks the hash', async () => {
    const documentFetches = stubAtlas(terms.documentUrl)
    const fetched = await getAtlasTerms('https://api.atlas.layerzero.network')
    expect(fetched).toEqual(terms)
    expect(await getAtlasTermsDocument(fetched)).toBe(text)
    expect(documentFetches).toEqual([
      { url: terms.documentUrl, init: { credentials: 'omit' } }
    ])
  })

  it('refuses a terms document Atlas fails to serve', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(text, { status: 404 }))
    )
    await expect(getAtlasTermsDocument(terms)).rejects.toThrow('(404)')
  })

  it('refuses a terms document redirected off the docs site', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        const res = new Response(text)
        Object.defineProperty(res, 'url', {
          value: 'https://evil.example/terms.md'
        })
        return res
      })
    )
    await expect(getAtlasTermsDocument(terms)).rejects.toThrow(
      'not on docs.atlas.layerzero.network'
    )
  })

  it.each(badUrls)('refuses terms whose document is at %s', async (url) => {
    const documentFetches = stubAtlas(url)
    await expect(
      getAtlasTerms('https://api.atlas.layerzero.network')
    ).rejects.toThrow('not on docs.atlas.layerzero.network')
    await expect(
      getAtlasTermsDocument({ ...terms, documentUrl: url })
    ).rejects.toThrow('not on docs.atlas.layerzero.network')
    expect(documentFetches).toEqual([])
  })
})
