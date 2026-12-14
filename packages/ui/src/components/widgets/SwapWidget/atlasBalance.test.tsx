import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { createWalletClient, http as viemHttp } from 'viem'
import { base, mainnet } from 'viem/chains'
import { privateKeyToAccount } from 'viem/accounts'
import {
  convertViemChainToRelayChain,
  createClient
} from '@relayprotocol/relay-sdk'
import { adaptAtlasWallet } from '@relayprotocol/relay-atlas-wallet-adapter'
import { RelayClientContext } from '../../../providers/RelayClientProvider.js'
import type { Token } from '../../../types/index.js'
import SwapWidgetRenderer from '../SwapWidgetRenderer.js'

// A quote that takes 0.15 USDT from Atlas
vi.mock('@relayprotocol/relay-kit-hooks', async (importOriginal) => {
  const hooks =
    await importOriginal<typeof import('@relayprotocol/relay-kit-hooks')>()
  return {
    ...hooks,
    useQuote: () => ({
      data: {
        steps: [],
        fees: {},
        details: {
          currencyIn: { amount: '15000000' },
          currencyOut: { amount: '80000000000000' }
        }
      },
      error: null,
      isFetching: false,
      executeQuote: () => {},
      queryKey: ['quote']
    })
  }
})

const account = privateKeyToAccount(
  '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80'
)

const atlas = {
  ...convertViemChainToRelayChain(mainnet),
  id: 33003,
  name: 'atlas',
  displayName: 'Zero / Atlas',
  vmType: 'atlasvm' as const,
  httpRpcUrl: 'https://api.atlas.layerzero.network',
  currency: {
    id: 'usdt',
    address: '1',
    decimals: 8,
    symbol: 'USDT',
    name: 'Tether USD',
    supportsBridging: true
  },
  erc20Currencies: []
}
const relayClient = createClient({
  chains: [convertViemChainToRelayChain(base), atlas as any]
})
const wagmiConfig = createConfig({
  chains: [mainnet, base],
  transports: { [mainnet.id]: http(), [base.id]: http() }
})

const USDT: Token = {
  chainId: atlas.id,
  address: '1',
  name: 'Tether USD',
  symbol: 'USDT',
  decimals: 8,
  logoURI: ''
}
const BASE_ETH: Token = {
  chainId: base.id,
  address: '0x0000000000000000000000000000000000000000',
  name: 'Ether',
  symbol: 'ETH',
  decimals: 18,
  logoURI: ''
}

let atlasBalance = '0.2'

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const body = String(init?.body)
      if (body.includes('atlas.getAccountState')) {
        return Response.json({ result: { walletState: 'active' } })
      }
      if (body.includes('atlas.getBalances')) {
        return Response.json({
          result: [{ assetId: 1, available: atlasBalance, held: '0' }]
        })
      }
      return input.toString().endsWith('/cexAddresses.json')
        ? Response.json({ addresses: [] })
        : Response.json({}, { status: 500 })
    })
  )
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: false,
      addEventListener: () => {},
      removeEventListener: () => {}
    }))
  )
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const renderAtlasOrigin = () => {
  const renders: { fromBalance?: bigint; hasInsufficientBalance: boolean }[] =
    []
  const wallet = adaptAtlasWallet(
    // The adapter's viem types can differ from this package's
    createWalletClient({ account, chain: base, transport: viemHttp() }) as any
  )
  render(
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider
        client={
          new QueryClient({ defaultOptions: { queries: { retry: false } } })
        }
      >
        <RelayClientContext.Provider value={relayClient}>
          <SwapWidgetRenderer
            transactionModalOpen={false}
            setTransactionModalOpen={() => {}}
            depositAddressModalOpen={false}
            fromToken={USDT}
            setFromToken={() => {}}
            toToken={BASE_ETH}
            setToToken={() => {}}
            defaultAmount="0.15"
            context="Swap"
            wallet={wallet}
            linkedWallets={[
              { address: account.address, vmType: 'evm', connector: 'x' }
            ]}
            multiWalletSupportEnabled
            supportedWalletVMs={['evm', 'atlasvm']}
          >
            {({ fromBalance, hasInsufficientBalance }) => {
              renders.push({ fromBalance, hasInsufficientBalance })
              return null
            }}
          </SwapWidgetRenderer>
        </RelayClientContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
  return renders
}

describe('SwapWidget with a funded, active Atlas origin', () => {
  it('reads the Atlas balance from the adapter and allows the swap', async () => {
    atlasBalance = '0.2'
    const renders = renderAtlasOrigin()
    await waitFor(() => expect(renders.at(-1)?.fromBalance).toBe(20000000n))
    expect(renders.at(-1)?.hasInsufficientBalance).toBe(false)
  })

  it('still flags a balance below the quoted amount', async () => {
    atlasBalance = '0.1'
    const renders = renderAtlasOrigin()
    await waitFor(() => expect(renders.at(-1)?.fromBalance).toBe(10000000n))
    expect(renders.at(-1)?.hasInsufficientBalance).toBe(true)
  })
})
