import { afterEach, describe, expect, it, vi } from 'vitest'
import { createClient } from '@relayprotocol/relay-sdk'
import {
  createWalletClient,
  custom,
  hashTypedData,
  keccak256,
  toHex
} from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import {
  adaptAtlasWallet,
  encodeAtlasTransfer,
  getAtlasTypedData,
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
