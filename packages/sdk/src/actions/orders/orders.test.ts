import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { base } from 'viem/chains'
import { createClient } from '../../client'
import { MAINNET_RELAY_API } from '../../constants'
import { axios } from '../../utils'
import { convertViemChainToRelayChain } from '../../utils/chain'
import type { Order, OrderStep } from '../../types'
import type { OrderProgressData } from './executeOrder'

const ORDER_ID = 'order_id_1'
const USER = '0xAbC0000000000000000000000000000000000001'

const approveStep: OrderStep = {
  id: 'approve',
  action: 'Approve Permit2',
  description: 'Approve Permit2 to spend the token',
  kind: 'transaction',
  status: 'incomplete',
  data: {
    from: USER,
    to: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
    data: '0x095ea7b3',
    value: '0',
    chainId: base.id
  }
}

const authorizeStep: OrderStep = {
  id: 'authorize',
  action: 'Sign the order',
  description: 'Sign the order',
  kind: 'signature',
  status: 'incomplete',
  data: {
    sign: {
      signatureKind: 'eip712',
      domain: { name: 'Permit2', chainId: base.id },
      types: {},
      primaryType: 'PermitWitnessTransferFrom',
      value: {}
    },
    post: {
      endpoint: `/orders/${ORDER_ID}/signature`,
      method: 'POST',
      body: { kind: 'permit2', requestId: '0x01' }
    }
  }
}

const cancelStep: OrderStep = {
  id: 'cancel',
  action: "Invalidate the order's permit",
  description: 'Burns the Permit2 nonce',
  kind: 'transaction',
  status: 'incomplete',
  data: {
    from: USER,
    to: '0x000000000022d473030f116ddee9f6b43ac78ba3',
    data: '0x3ff9dcb1',
    value: '0',
    chainId: base.id
  }
}

const order = (fields: Partial<Order>) =>
  ({
    id: ORDER_ID,
    status: 'pending',
    outcome: null,
    originChainId: base.id,
    steps: [],
    ...fields
  }) as Order

const mockWallet = () => ({
  vmType: 'evm' as const,
  getChainId: vi.fn().mockResolvedValue(base.id),
  address: vi.fn().mockResolvedValue(USER),
  handleSignMessageStep: vi.fn().mockResolvedValue('0xsignature'),
  handleSendTransactionStep: vi.fn().mockResolvedValue('0xtxhash'),
  handleConfirmTransactionStep: vi.fn().mockResolvedValue({
    status: 'success'
  }),
  switchChain: vi.fn()
})

const mockApi = (responses: Record<string, unknown>) =>
  vi.spyOn(axios, 'request').mockImplementation((config) => {
    const path = new URL(config.url!).pathname
    const data = responses[`${config.method?.toUpperCase()} ${path}`]
    if (!data) {
      return Promise.reject(new Error(`Unexpected request ${path}`))
    }
    return Promise.resolve({ data, status: 200 })
  })

const mockAdapter = (
  responses: Record<string, { status: number; data: unknown }>
) => {
  const adapter = vi.fn(async (config: InternalAxiosRequestConfig) => {
    const path = new URL(config.url!).pathname
    const { status, data } = responses[
      `${config.method?.toUpperCase()} ${path}`
    ] ?? { status: 404, data: { message: `Unexpected request ${path}` } }
    const response = { data, status, statusText: '', headers: {}, config }
    if (status >= 400) {
      throw new AxiosError('Request failed', undefined, config, null, response)
    }
    return response
  })
  axios.defaults.adapter = adapter
  return adapter
}

const relayCalls = (spy: ReturnType<typeof mockApi>) =>
  spy.mock.calls.map(([config]) => ({
    method: config.method,
    path: new URL(config.url!).pathname,
    data: config.data,
    params: config.params,
    headers: config.headers
  }))

describe('Limit order actions', () => {
  let client: ReturnType<typeof createClient>
  const defaultAdapter = axios.defaults.adapter

  afterEach(() => {
    axios.defaults.adapter = defaultAdapter
  })

  beforeEach(() => {
    vi.restoreAllMocks()
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      apiKey: 'test-api-key',
      chains: [convertViemChainToRelayChain(base)]
    })
  })

  it('creates an order, sends its approval, then posts its signature', async () => {
    const opened = order({ status: 'open' })
    const api = mockApi({
      'POST /orders': {
        order: order({ steps: [approveStep, authorizeStep] })
      },
      [`POST /orders/${ORDER_ID}/signature`]: { order: opened }
    })
    const wallet = mockWallet()
    const progress: string[][] = []

    const result = await client.actions.createOrder({
      order: {
        type: 'limit',
        user: USER,
        side: 'sell',
        targetCurrency: '0x4200000000000000000000000000000000000006',
        targetChainId: base.id,
        settlementCurrency: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
        settlementChainId: base.id,
        targetPrice: '4000',
        amount: '1000000000000000000',
        expiresAt: '2099-01-01T00:00:00Z'
      },
      idempotencyKey: 'retry-1',
      wallet,
      onProgress: ({ steps }) =>
        progress.push(steps.map((step) => step.items[0].status))
    })

    expect(result).toEqual(opened)
    expect(wallet.handleSendTransactionStep).toHaveBeenCalledWith(
      base.id,
      expect.objectContaining({ data: approveStep.data }),
      expect.objectContaining({ id: 'approve' })
    )
    expect(
      wallet.handleSendTransactionStep.mock.invocationCallOrder[0]
    ).toBeLessThan(wallet.handleSignMessageStep.mock.invocationCallOrder[0])
    expect(wallet.handleSignMessageStep).toHaveBeenCalledWith(
      expect.objectContaining({ data: authorizeStep.data }),
      expect.objectContaining({ id: 'authorize' })
    )

    const calls = relayCalls(api)
    expect(calls.map(({ method, path }) => `${method} ${path}`)).toEqual([
      'post /orders',
      `POST /orders/${ORDER_ID}/signature`
    ])
    expect(calls[0].headers).toMatchObject({
      'Idempotency-Key': 'retry-1',
      'x-api-key': 'test-api-key'
    })
    expect(calls[1].params).toEqual({ signature: '0xsignature' })
    expect(JSON.parse(calls[1].data)).toMatchObject(
      authorizeStep.data.post.body
    )
    expect(progress[0]).toEqual(['incomplete', 'incomplete'])
    expect(progress.at(-1)).toEqual(['complete', 'complete'])
  })

  it('returns the pending order with its steps when no wallet is given', async () => {
    const pending = order({ steps: [authorizeStep] })
    const api = mockApi({ 'POST /orders': { order: pending } })

    const result = await client.actions.createOrder({
      order: {} as any
    })

    expect(result).toBe(pending)
    expect(api).toHaveBeenCalledTimes(1)
    expect(relayCalls(api)[0].headers).not.toHaveProperty('Idempotency-Key')
  })

  it('returns the order its signature post opened without reading it again', async () => {
    const opened = order({ status: 'open' })
    const api = mockApi({
      [`POST /orders/${ORDER_ID}/signature`]: { order: opened },
      'GET /orders': { orders: [] }
    })

    const result = await client.actions.executeOrder({
      order: order({ steps: [authorizeStep] }),
      wallet: mockWallet()
    })

    expect(result).toEqual(opened)
    expect(relayCalls(api).map(({ path }) => path)).toEqual([
      `/orders/${ORDER_ID}/signature`
    ])
  })

  it('fails when the order is not returned or listed after its steps run', async () => {
    mockApi({
      [`POST /orders/${ORDER_ID}/signature`]: { ok: true },
      'GET /orders': { orders: [order({ id: 'order_id_2', status: 'open' })] }
    })

    await expect(
      client.actions.executeOrder({
        order: order({ steps: [authorizeStep] }),
        wallet: mockWallet()
      })
    ).rejects.toThrow(`Order ${ORDER_ID} ran its steps but is not listed`)
  })

  it('lists orders with comma-separated statuses', async () => {
    const api = mockApi({ 'GET /orders': { orders: [], continuation: 'c1' } })

    const result = await client.actions.getOrders({
      user: USER,
      status: ['open', 'processing'],
      limit: 10
    })

    expect(result).toEqual({ orders: [], continuation: 'c1' })
    expect(relayCalls(api)[0].params).toEqual({
      user: USER,
      status: 'open,processing',
      limit: 10
    })
  })

  it("returns an open order's latest price check", async () => {
    const latestPriceCheck = {
      marketPrice: '3012.45',
      allInPrice: '3020.10',
      reason: 'insufficient_allowance' as const,
      checkedAt: '2026-11-17T21:04:12.000Z'
    }
    mockApi({
      'GET /orders': {
        orders: [order({ status: 'open', latestPriceCheck })]
      }
    })

    const { orders } = await client.actions.getOrders({ user: USER })

    expect(orders[0].latestPriceCheck).toEqual(latestPriceCheck)
  })

  it('soft cancels by default and sends no transaction', async () => {
    const cancelled = order({ status: 'closed', outcome: 'cancelled' })
    const api = mockApi({
      [`POST /orders/${ORDER_ID}/cancel`]: { order: cancelled }
    })
    const wallet = mockWallet()

    const result = await client.actions.cancelOrder({
      orderId: ORDER_ID,
      wallet
    })

    expect(result).toBe(cancelled)
    expect(JSON.parse(JSON.stringify(relayCalls(api)[0].data))).toEqual({})
    expect(wallet.handleSendTransactionStep).not.toHaveBeenCalled()
    expect(api).toHaveBeenCalledTimes(1)
  })

  it('sends the permit invalidation of an onchain cancel', async () => {
    const cancelled = order({
      status: 'closed',
      outcome: 'cancelled',
      steps: [cancelStep]
    })
    const api = mockApi({
      [`POST /orders/${ORDER_ID}/cancel`]: { order: cancelled },
      'GET /orders': { orders: [cancelled] }
    })
    const wallet = mockWallet()

    await client.actions.cancelOrder({
      orderId: ORDER_ID,
      onchain: true,
      wallet
    })

    expect(relayCalls(api)[0].data).toEqual({ onchain: true })
    expect(wallet.handleSendTransactionStep).toHaveBeenCalledWith(
      base.id,
      expect.objectContaining({ data: cancelStep.data }),
      expect.objectContaining({ id: 'cancel' })
    )
    expect(wallet.handleSignMessageStep).not.toHaveBeenCalled()
  })

  it('reads the order again when its signature was already posted', async () => {
    const opened = order({ status: 'open' })
    const adapter = mockAdapter({
      [`POST /orders/${ORDER_ID}/signature`]: {
        status: 409,
        data: {
          message: 'Order is already signed',
          errorCode: 'ORDER_ALREADY_SIGNED'
        }
      },
      'GET /orders': { status: 200, data: { orders: [opened] } }
    })

    const progress: OrderProgressData[] = []

    const result = await client.actions.executeOrder({
      order: order({ steps: [authorizeStep] }),
      wallet: mockWallet(),
      onProgress: (data) => progress.push(structuredClone(data))
    })

    expect(result).toEqual(opened)
    expect(adapter).toHaveBeenCalledTimes(2)
    expect(progress.some(({ steps }) => steps[0].items[0].error)).toBe(true)
    const last = progress.at(-1)!
    expect(last.order).toEqual(opened)
    expect(last.steps[0].error).toBeUndefined()
    expect(last.steps[0].items[0]).toMatchObject({ status: 'complete' })
    expect(last.steps[0].items[0].error).toBeUndefined()
  })

  it('returns the current order when signOrder posts a signature again', async () => {
    const opened = order({ status: 'open' })
    mockAdapter({
      [`POST /orders/${ORDER_ID}/signature`]: {
        status: 409,
        data: {
          message: 'Order is already signed',
          errorCode: 'ORDER_ALREADY_SIGNED'
        }
      },
      'GET /orders': { status: 200, data: { orders: [opened] } }
    })

    await expect(
      client.actions.signOrder({ orderId: ORDER_ID, signature: '0xsig' })
    ).resolves.toEqual(opened)
  })

  it('fails when signOrder posts a signature again and reads another order', async () => {
    mockAdapter({
      [`POST /orders/${ORDER_ID}/signature`]: {
        status: 409,
        data: {
          message: 'Order is already signed',
          errorCode: 'ORDER_ALREADY_SIGNED'
        }
      },
      'GET /orders': {
        status: 200,
        data: { orders: [order({ id: 'order_id_2', status: 'open' })] }
      }
    })

    await expect(
      client.actions.signOrder({ orderId: ORDER_ID, signature: '0xsig' })
    ).rejects.toMatchObject({
      rawError: { errorCode: 'ORDER_ALREADY_SIGNED' }
    })
  })

  it('still fails on a signature the order was not opened with', async () => {
    mockAdapter({
      [`POST /orders/${ORDER_ID}/signature`]: {
        status: 409,
        data: { message: 'Order is open', errorCode: 'ORDER_NOT_PENDING' }
      },
      'GET /orders': { status: 200, data: { orders: [order({})] } }
    })

    await expect(
      client.actions.executeOrder({
        order: order({ steps: [authorizeStep] }),
        wallet: mockWallet()
      })
    ).rejects.toMatchObject({
      rawError: { errorCode: 'ORDER_NOT_PENDING' }
    })
    await expect(
      client.actions.signOrder({ orderId: ORDER_ID, signature: '0xsig' })
    ).rejects.toMatchObject({
      rawError: { errorCode: 'ORDER_NOT_PENDING' }
    })
  })
})
