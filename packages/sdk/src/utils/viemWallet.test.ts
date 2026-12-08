import { describe, it, expect, vi } from 'vitest'
import { createWalletClient, custom, numberToHex } from 'viem'
import { adaptViemWallet } from './viemWallet'

const INK_CHAIN_ID = 57073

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
    log: vi.fn(),
    useGasFeeEstimations: true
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

describe('adaptViemWallet handleSendTransactionStep', () => {
  const stepItem = {
    data: {
      from: '0x0000000000000000000000000000000000000001',
      to: '0x0000000000000000000000000000000000000002',
      data: '0x',
      value: '0x0',
      gas: numberToHex(21000),
      maxFeePerGas: numberToHex(5_000_000_000),
      maxPriorityFeePerGas: numberToHex(1_000_000_000)
    }
  } as any

  const eip1559Error = {
    code: -32603,
    message:
      'params specify an EIP-1559 transaction but the current network does not support EIP-1559'
  }

  // Each send rejects with the next error in order, then sends succeed
  const send = (...errors: { code: number; message: string }[]) => {
    const request = vi.fn(async ({ method }: { method: string }) => {
      if (method === 'eth_chainId') return numberToHex(INK_CHAIN_ID)
      if (method === 'eth_sendTransaction') {
        const error = errors.shift()
        if (error) {
          throw Object.assign(new Error(error.message), { code: error.code })
        }
        return '0xabc'
      }
    })
    const adapted = adaptViemWallet(
      createWalletClient({ transport: custom({ request }, { retryCount: 0 }) })
    )
    const sent = () =>
      request.mock.calls
        .filter(([{ method }]) => method === 'eth_sendTransaction')
        .map(([{ params }]: any) => params[0])
    return { adapted, sent }
  }

  it('retries once without fee fields when the wallet rejects EIP-1559 params', async () => {
    const { adapted, sent } = send(eip1559Error)

    await expect(
      adapted.handleSendTransactionStep(INK_CHAIN_ID, stepItem)
    ).resolves.toBe('0xabc')

    const [first, second] = sent()
    expect(sent()).toHaveLength(2)
    expect(first.maxFeePerGas).toBeDefined()
    expect(second.maxFeePerGas).toBeUndefined()
    expect(second.maxPriorityFeePerGas).toBeUndefined()
    expect(second.gas).toBe(stepItem.data.gas)
  })

  it('surfaces the error when the retry is rejected too', async () => {
    const { adapted, sent } = send(eip1559Error, {
      code: 4001,
      message: 'User rejected'
    })

    await expect(
      adapted.handleSendTransactionStep(INK_CHAIN_ID, stepItem)
    ).rejects.toThrow('User rejected')
    expect(sent()).toHaveLength(2)
  })

  it('does not retry other errors', async () => {
    const { adapted, sent } = send({ code: 4001, message: 'User rejected' })

    await expect(
      adapted.handleSendTransactionStep(INK_CHAIN_ID, stepItem)
    ).rejects.toThrow('User rejected')
    expect(sent()).toHaveLength(1)
  })
})
