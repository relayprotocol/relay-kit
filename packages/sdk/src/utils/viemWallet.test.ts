import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest'
import {
  createWalletClient,
  custom,
  numberToHex,
  TransactionReceiptNotFoundError,
  WaitForTransactionReceiptTimeoutError
} from 'viem'
import { adaptViemWallet } from './viemWallet'

const INK_CHAIN_ID = 57073

let waitForReceiptOverride: ((...args: any[]) => Promise<any>) | undefined
const pendingNonce = vi.fn(async (): Promise<number> => 7)
vi.mock('viem/actions', async (importOriginal) => {
  const actual = await importOriginal<typeof import('viem/actions')>()
  return {
    ...actual,
    getTransactionCount: () => pendingNonce(),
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

  describe('when the wallet RPC refuses the request', () => {
    const rateLimited = {
      code: -32005,
      message: 'Request is being rate limited.'
    }

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['setTimeout'] })
      pendingNonce.mockReset()
    })
    afterEach(() => {
      vi.useRealTimers()
    })

    const handle = async (adapted: ReturnType<typeof send>['adapted']) => {
      const result = adapted
        .handleSendTransactionStep(INK_CHAIN_ID, stepItem)
        .then(
          (hash) => ({ hash }),
          (error) => ({ error })
        )
      await vi.advanceTimersByTimeAsync(2000)
      return result
    }

    it('sends once more when the pending nonce has not moved', async () => {
      pendingNonce.mockResolvedValue(7)
      const { adapted, sent } = send(rateLimited)

      expect(await handle(adapted)).toEqual({ hash: '0xabc' })
      expect(sent()).toHaveLength(2)
      expect(sent()[1].maxFeePerGas).toBe(stepItem.data.maxFeePerGas)
    })

    it('does not send again when the pending nonce moved', async () => {
      pendingNonce.mockResolvedValueOnce(7).mockResolvedValueOnce(8)
      const { adapted, sent } = send({
        code: -32603,
        message: "Non-200 status code: '403'"
      })

      const result = await handle(adapted)
      expect((result as any).error?.message).toContain('403')
      expect(sent()).toHaveLength(1)
    })

    it('does not send again when the nonce cannot be read', async () => {
      pendingNonce.mockRejectedValue(new Error('RPC down'))
      const { adapted, sent } = send(rateLimited)

      const result = await handle(adapted)
      expect((result as any).error?.message).toContain('rate limited')
      expect(sent()).toHaveLength(1)
    })

    it('sends only once more when the retry also fails', async () => {
      pendingNonce.mockResolvedValue(7)
      const { adapted, sent } = send(rateLimited, rateLimited)

      const result = await handle(adapted)
      expect((result as any).error?.message).toContain('rate limited')
      expect(sent()).toHaveLength(2)
    })
  })
})

describe('adaptViemWallet when MetaMask is locked', () => {
  const locked = Object.assign(
    new Error(
      'KeyringController - The operation cannot be completed while the controller is locked.'
    ),
    { code: -32603 }
  )

  it('asks to unlock and sends again', async () => {
    let isLocked = true
    const request = vi.fn(async ({ method }: { method: string }) => {
      if (method === 'eth_chainId') return numberToHex(INK_CHAIN_ID)
      if (method === 'eth_requestAccounts') {
        isLocked = false
        return ['0x0000000000000000000000000000000000000001']
      }
      if (method === 'eth_sendTransaction') {
        if (isLocked) throw locked
        return '0xabc'
      }
    })
    const adapted = adaptViemWallet(
      createWalletClient({ transport: custom({ request }, { retryCount: 0 }) })
    )

    await expect(
      adapted.handleSendTransactionStep(INK_CHAIN_ID, {
        data: {
          from: '0x0000000000000000000000000000000000000001',
          to: '0x0000000000000000000000000000000000000002',
          data: '0x',
          value: '0x0'
        }
      } as any)
    ).resolves.toBe('0xabc')
    const methods = request.mock.calls.map(([{ method }]) => method)
    expect(methods.filter((m) => m === 'eth_sendTransaction')).toHaveLength(2)
    expect(methods).toContain('eth_requestAccounts')
  })

  it('asks to unlock before sending a batch again', async () => {
    const request = vi.fn(async () => [])
    const sendCalls = vi
      .fn()
      .mockRejectedValueOnce(locked)
      .mockResolvedValue({ id: 'batch-1' })
    const adapted = adaptViemWallet(buildWallet({ request, sendCalls }))

    await expect(
      adapted.handleBatchTransactionStep!(INK_CHAIN_ID, [
        { data: { to: '0x02', data: '0x', value: '0x0' } } as any
      ])
    ).resolves.toBe('batch-1')
    expect(request).toHaveBeenCalledWith({ method: 'eth_requestAccounts' })
    expect(sendCalls).toHaveBeenCalledTimes(2)
  })

  it('surfaces a declined unlock without sending again', async () => {
    const request = vi.fn(async () => {
      throw Object.assign(new Error('User rejected the request.'), {
        code: 4001
      })
    })
    const sendCalls = vi.fn().mockRejectedValue(locked)
    const adapted = adaptViemWallet(buildWallet({ request, sendCalls }))

    await expect(
      adapted.handleBatchTransactionStep!(INK_CHAIN_ID, [
        { data: { to: '0x02', data: '0x', value: '0x0' } } as any
      ])
    ).rejects.toThrow('User rejected')
    expect(sendCalls).toHaveBeenCalledTimes(1)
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

describe('adaptViemWallet isEOA', () => {
  const rpcCalls: string[] = []
  let rpcResults: Record<string, string | Error>

  const eoaWallet = (address: string) =>
    buildWallet({
      account: { address },
      getCapabilities: vi.fn().mockResolvedValue({})
    })

  beforeEach(() => {
    rpcCalls.length = 0
    rpcResults = {
      eth_getCode: '0x',
      eth_getBalance: '0xde0b6b3a7640000',
      eth_getTransactionCount: '0x5'
    }
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: { body: string }) => {
        const { id, method } = JSON.parse(init.body)
        rpcCalls.push(method)
        const result = rpcResults[method]
        const body =
          result instanceof Error
            ? { jsonrpc: '2.0', id, error: { code: -32000, message: 'nope' } }
            : { jsonrpc: '2.0', id, result }
        return new Response(JSON.stringify(body), {
          headers: { 'Content-Type': 'application/json' }
        })
      })
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('detects an EOA and reuses the RPC results for two minutes', async () => {
    const start = 1_700_000_000_000
    const now = vi.spyOn(Date, 'now').mockReturnValue(start)
    const adapted = adaptViemWallet(
      eoaWallet('0x00000000000000000000000000000000000000a1')
    )

    await expect(adapted.isEOA!(INK_CHAIN_ID)).resolves.toEqual({
      isEOA: true,
      isEIP7702Delegated: false
    })
    expect([...rpcCalls].sort()).toEqual([
      'eth_getBalance',
      'eth_getCode',
      'eth_getTransactionCount'
    ])

    now.mockReturnValue(start + 2 * 60 * 1000 - 1)
    await expect(adapted.isEOA!(INK_CHAIN_ID)).resolves.toEqual({
      isEOA: true,
      isEIP7702Delegated: false
    })
    expect(rpcCalls).toHaveLength(3)

    now.mockReturnValue(start + 2 * 60 * 1000)
    await adapted.isEOA!(INK_CHAIN_ID)
    expect(rpcCalls).toHaveLength(6)
  })

  it('reports EIP-7702 delegated code as delegated and not an EOA', async () => {
    rpcResults.eth_getCode = `0xef0100${'ab'.repeat(20)}`
    const adapted = adaptViemWallet(
      eoaWallet('0x00000000000000000000000000000000000000a2')
    )

    await expect(adapted.isEOA!(INK_CHAIN_ID)).resolves.toEqual({
      isEOA: false,
      isEIP7702Delegated: true
    })
  })

  it('falls back per lookup when an RPC call fails and retries it next time', async () => {
    rpcResults.eth_getCode = new Error('code')
    const adapted = adaptViemWallet(
      eoaWallet('0x00000000000000000000000000000000000000a3')
    )

    await expect(adapted.isEOA!(INK_CHAIN_ID)).resolves.toEqual({
      isEOA: true,
      isEIP7702Delegated: false
    })

    rpcCalls.length = 0
    rpcResults.eth_getCode = `0xef0100${'ab'.repeat(20)}`
    await expect(adapted.isEOA!(INK_CHAIN_ID)).resolves.toEqual({
      isEOA: false,
      isEIP7702Delegated: true
    })
    expect(rpcCalls).toEqual(['eth_getCode'])

    const freshWallet = adaptViemWallet(
      eoaWallet('0x00000000000000000000000000000000000000a4')
    )
    rpcResults.eth_getCode = '0x'
    rpcResults.eth_getBalance = new Error('balance')
    await expect(freshWallet.isEOA!(INK_CHAIN_ID)).resolves.toEqual({
      isEOA: false,
      isEIP7702Delegated: false
    })
  })

  it('is not an EOA on a chain the client does not know, without calling an RPC', async () => {
    const adapted = adaptViemWallet(
      eoaWallet('0x00000000000000000000000000000000000000a5')
    )

    await expect(adapted.isEOA!(1)).resolves.toEqual({
      isEOA: false,
      isEIP7702Delegated: false
    })
    expect(rpcCalls).toEqual([])
  })
})
