import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { base, mainnet } from 'viem/chains'
import {
  convertViemChainToRelayChain,
  createClient
} from '@relayprotocol/relay-sdk'
import { RelayClientContext } from '../../providers/RelayClientProvider.js'
import type { Token } from '../../types/index.js'
import SwapWidgetRenderer, { type ChildrenProps } from './SwapWidgetRenderer.js'

const NVDAX = '0xc845b2894dbddd03858fd2d643b4ef725fe0849d'
const CACHED_QUOTE = {
  steps: [],
  fees: {},
  details: { currencyIn: { amount: '1' }, currencyOut: { amount: '1' } }
}
let quoteResult: { data?: unknown; error: unknown; isFetching?: boolean } = {
  data: CACHED_QUOTE,
  error: null
}
let quoteOptions: { refetchInterval?: unknown } | undefined

// The quote result is controlled by the test
vi.mock('@relayprotocol/relay-kit-hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@relayprotocol/relay-kit-hooks')>()),
  useQuote: (...args: unknown[]) => {
    quoteOptions = args[5] as typeof quoteOptions
    return {
      isFetching: false,
      ...quoteResult,
      executeQuote: () => {},
      queryKey: ['quote']
    }
  }
}))

const relayClient = createClient({
  chains: [convertViemChainToRelayChain(base)]
})
const wagmiConfig = createConfig({
  chains: [mainnet, base],
  transports: { [mainnet.id]: http(), [base.id]: http() }
})

const ETH: Token = {
  chainId: base.id,
  address: '0x0000000000000000000000000000000000000000',
  name: 'Ether',
  symbol: 'ETH',
  decimals: 18,
  logoURI: ''
}
const NVDAx: Token = {
  ...ETH,
  address: NVDAX,
  name: 'NVDAx',
  symbol: 'NVDAx',
  rwa: { assetType: 'stock', issuer: 'xStocks' }
}

beforeEach(() => {
  quoteResult = { data: CACHED_QUOTE, error: null }
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL) =>
      input.toString().endsWith('/cexAddresses.json')
        ? Response.json({ addresses: [] })
        : Response.json({}, { status: 500 })
    )
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const regionError = (body: Record<string, unknown>) => ({
  data: undefined,
  error: {
    response: {
      status: 403,
      data: { errorCode: 'REGION_RESTRICTED', ...body }
    }
  }
})

const renderWithCachedQuote = ({
  fromToken = ETH,
  toToken = NVDAx,
  withHint = true
}: { fromToken?: Token; toToken?: Token; withHint?: boolean } = {}) => {
  const renders: Pick<
    ChildrenProps,
    'quote' | 'tokenRestriction' | 'ctaCopy' | 'error'
  >[] = []
  const widget = () => (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={new QueryClient()}>
        <RelayClientContext.Provider value={relayClient}>
          <SwapWidgetRenderer
            transactionModalOpen={false}
            setTransactionModalOpen={() => {}}
            depositAddressModalOpen={false}
            fromToken={fromToken}
            setFromToken={() => {}}
            toToken={toToken}
            setToToken={() => {}}
            defaultAmount="0.1"
            context="Swap"
            supportedWalletVMs={['evm']}
            getTokenRegionRestriction={
              withHint
                ? (token) => (token.rwa ? { message: 'Restricted' } : undefined)
                : undefined
            }
          >
            {({ quote, tokenRestriction, ctaCopy, error }) => {
              renders.push({ quote, tokenRestriction, ctaCopy, error })
              return null
            }}
          </SwapWidgetRenderer>
        </RelayClientContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
  render(widget())
  return { renders }
}

describe('SwapWidgetRenderer region restriction', () => {
  it('hides a cached quote when the hint restricts a token', async () => {
    const { renders } = renderWithCachedQuote()

    await waitFor(() => expect(renders.length).toBeGreaterThan(0))
    expect(renders.every((r) => r.quote === undefined)).toBe(true)
    expect(renders.at(-1)?.tokenRestriction?.token?.symbol).toBe('NVDAx')
  })

  it.each([
    ['origin', NVDAx, ETH],
    ['destination', ETH, NVDAx]
  ])(
    'shows a backend REGION_RESTRICTED error for the %s token it names',
    async (_side, fromToken, toToken) => {
      quoteResult = regionError({
        message: "This asset isn't available in your region.",
        currency: { chainId: base.id, address: NVDAX.toUpperCase() }
      })
      const { renders } = renderWithCachedQuote({
        fromToken,
        toToken,
        withHint: false
      })

      await waitFor(() =>
        expect(renders.at(-1)?.ctaCopy).toBe('NVDAx unavailable in your region')
      )
      expect(renders.at(-1)?.tokenRestriction?.message).toBe(
        "This asset isn't available in your region."
      )
      expect(renders.at(-1)?.error).toBeNull()
    }
  )

  it('keeps the restricted state while refetching and stops polling', async () => {
    quoteResult = { ...regionError({ message: 'Not here.' }), isFetching: true }
    const { renders } = renderWithCachedQuote({ withHint: false })

    await waitFor(() =>
      expect(renders.at(-1)?.ctaCopy).toBe('Unavailable in your region')
    )
    const refetchInterval = (error: unknown) =>
      (
        quoteOptions?.refetchInterval as (query: {
          state: { error: unknown }
        }) => number | undefined
      )({ state: { error } })
    await waitFor(() => expect(refetchInterval(null)).toBe(12000))
    expect(refetchInterval(quoteResult.error)).toBeUndefined()
  })

  it('falls back to generic copy when the error names no token', async () => {
    quoteResult = regionError({ message: 'Not here.' })
    const { renders } = renderWithCachedQuote({ withHint: false })

    await waitFor(() =>
      expect(renders.at(-1)?.ctaCopy).toBe('Unavailable in your region')
    )
    expect(renders.at(-1)?.tokenRestriction?.message).toBe('Not here.')
  })

  it('leaves other quote errors to the error well', async () => {
    quoteResult = {
      data: undefined,
      error: {
        response: { data: { errorCode: 'UNSUPPORTED_CURRENCY', message: 'x' } }
      }
    }
    const { renders } = renderWithCachedQuote({ withHint: false })

    await waitFor(() => expect(renders.at(-1)?.error).toBeTruthy())
    expect(renders.at(-1)?.tokenRestriction).toBeUndefined()
  })
})
