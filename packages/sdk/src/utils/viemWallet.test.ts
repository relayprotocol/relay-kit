import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  createWalletClient,
  custom,
  TransactionReceiptNotFoundError,
  WaitForTransactionReceiptTimeoutError
} from 'viem'
import { adaptViemWallet } from './viemWallet'

const INK_CHAIN_ID = 57073

let waitForReceiptOverride: ((...args: any[]) => Promise<any>) | undefined
vi.mock('viem/actions', async (importOriginal) => {
  const actual = await importOriginal<typeof import('viem/actions')>()
  return {
    ...actual,
    waitForTransactionReceipt: (...args: any[]) =>
      (waitForReceiptOverride ?? (actual.waitForTransactionReceipt as any))(
        ...args
      )
  }
})

vi.mock('../client.js', () => ({
  getClient: () => ({
    chains: [
      {
        id: 57073,
        viemChain: {
          id: 57073,
          name: 'Ink',
          nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
          rpcUrls: { default: { http: ['https://rpc-gel.inkonchain.com'] } }
        }
      }
    ],
    confirmationPollingInterval: 10,
    log: vi.fn()
  })
}))

const buildWallet = (overrides: Record<string, any> = {}) =>
  ({
    account: { address: '0x0000000000000000000000000000000000000001' },
    transport: { request: vi.fn() },
    getCapabilities: vi
      .fn()
      .mockResolvedValue({ atomicBatch: { supported: true } }),
    ...overrides
  }) as any

describe('adaptViemWallet disableCapabilitiesCheck', () => {
  it('supportsAtomicBatch calls wallet.getCapabilities by default', async () => {
    const wallet = buildWallet()
    const adapted = adaptViemWallet(wallet)

    const result = await adapted.supportsAtomicBatch!(1)

    expect(result).toBe(true)
    expect(wallet.getCapabilities).toHaveBeenCalledWith({
      account: wallet.account,
      chainId: 1
    })
  })

  it('supportsAtomicBatch returns false and skips getCapabilities when disabled', async () => {
    const wallet = buildWallet()
    const adapted = adaptViemWallet(wallet, { disableCapabilitiesCheck: true })

    const result = await adapted.supportsAtomicBatch!(1)

    expect(result).toBe(false)
    expect(wallet.getCapabilities).not.toHaveBeenCalled()
  })

  it('does not await a hanging getCapabilities when disabled', async () => {
    // Simulates the Coinbase-Wallet-via-Dynamic case: getCapabilities
    // never resolves. With the flag, we must not call it at all.
    const hangingGetCapabilities = vi
      .fn()
      .mockImplementation(() => new Promise<never>(() => {}))
    const wallet = buildWallet({ getCapabilities: hangingGetCapabilities })
    const adapted = adaptViemWallet(wallet, { disableCapabilitiesCheck: true })

    await expect(adapted.supportsAtomicBatch!(1)).resolves.toBe(false)
    expect(hangingGetCapabilities).not.toHaveBeenCalled()
  })
})

describe('adaptViemWallet switchChain', () => {
  // EIP-1193 provider that doesn't know the chain and responds to
  // wallet_addEthereumChain with the given error (or success when undefined)
  const buildProvider = (addChainError?: {
    code: number
    message: string
  }) => ({
    request: vi.fn(async ({ method }: { method: string }) => {
      if (method === 'wallet_switchEthereumChain') {
        throw Object.assign(new Error('Unrecognized chain ID "0xdef1".'), {
          code: 4902
        })
      }
      if (method === 'wallet_addEthereumChain') {
        if (addChainError) {
          throw Object.assign(new Error(addChainError.message), {
            code: addChainError.code
          })
        }
        return null
      }
      return null
    })
  })

  const adapt = (provider: ReturnType<typeof buildProvider>) =>
    adaptViemWallet(
      createWalletClient({ transport: custom(provider, { retryCount: 0 }) })
    )

  it('maps a rejected wallet_addEthereumChain to an unsupported chain error (Coinbase Wallet, Ink origin)', async () => {
    const provider = buildProvider({
      code: -32004,
      message: 'Method "wallet_addEthereumChain" is not supported.'
    })

    await expect(adapt(provider).switchChain(INK_CHAIN_ID)).rejects.toThrow(
      'Wallet does not support chain'
    )
    expect(provider.request).toHaveBeenCalledWith(
      expect.objectContaining({ method: 'wallet_addEthereumChain' })
    )
  })

  it('rethrows other addChain errors unchanged', async () => {
    const provider = buildProvider({ code: 4100, message: 'Wallet is locked' })

    await expect(adapt(provider).switchChain(INK_CHAIN_ID)).rejects.toThrow(
      'Wallet is locked'
    )
  })

  it('resolves when addChain succeeds', async () => {
    const provider = buildProvider()

    await expect(
      adapt(provider).switchChain(INK_CHAIN_ID)
    ).resolves.toBeUndefined()
  })
})

describe('adaptViemWallet handleConfirmTransactionStep', () => {
  const hash =
    '0x1111111111111111111111111111111111111111111111111111111111111111'

  // RPC where the transaction is known but its receipt is only returned once `mined` is set
  const buildRpc = () => {
    let blockNumber = 1
    const rpc = {
      mined: false,
      request: vi.fn(async ({ method }: { method: string }) => {
        if (method === 'eth_blockNumber')
          return `0x${(blockNumber++).toString(16)}`
        if (method === 'eth_getTransactionByHash')
          return {
            hash,
            from: '0x0000000000000000000000000000000000000001',
            nonce: '0x1',
            blockNumber: null
          }
        if (method === 'eth_getBlockByNumber')
          return { number: '0x1', transactions: [] }
        if (method === 'eth_getTransactionReceipt')
          return rpc.mined
            ? { transactionHash: hash, status: '0x1', logs: [] }
            : null
        return null
      })
    }
    return rpc
  }

  const confirm = (rpc: ReturnType<typeof buildRpc>, signal?: AbortSignal) =>
    adaptViemWallet(
      createWalletClient({ transport: custom(rpc) })
    ).handleConfirmTransactionStep(hash, INK_CHAIN_ID, vi.fn(), vi.fn(), signal)

  afterEach(() => {
    waitForReceiptOverride = undefined
  })

  it.each([
    new WaitForTransactionReceiptTimeoutError({ hash }),
    new TransactionReceiptNotFoundError({ hash })
  ])(
    'returns the receipt when the wait fails with $name but the transaction was mined',
    async (error) => {
      const rpc = buildRpc()
      rpc.mined = true
      waitForReceiptOverride = vi.fn().mockRejectedValue(error)

      await expect(confirm(rpc)).resolves.toMatchObject({ status: 'success' })
    }
  )

  it('stops waiting and polling the RPC once aborted', async () => {
    const rpc = buildRpc()
    const controller = new AbortController()
    const promise = confirm(rpc, controller.signal)

    await new Promise((resolve) => setTimeout(resolve, 50))
    controller.abort()
    await expect(promise).rejects.toThrow('Transaction confirmation aborted')

    await new Promise((resolve) => setTimeout(resolve, 50))
    const callCount = rpc.request.mock.calls.length
    await new Promise((resolve) => setTimeout(resolve, 100))
    expect(rpc.request.mock.calls.length).toBe(callCount)
  })
})
