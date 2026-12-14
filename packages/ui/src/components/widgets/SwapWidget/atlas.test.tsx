import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { base, mainnet } from 'viem/chains'
import {
  convertViemChainToRelayChain,
  createClient,
  type AdaptedWallet
} from '@relayprotocol/relay-sdk'
import { RelayClientContext } from '../../../providers/RelayClientProvider.js'
import type { Token } from '../../../types/index.js'
import SwapWidget from './index.js'

const OWNER = '0x4444444444444444444444444444444444444444'
const OTHER_OWNER = '0x5555555555555555555555555555555555555555'

const atlas = {
  ...convertViemChainToRelayChain(mainnet),
  id: 33003,
  name: 'atlas',
  displayName: 'Zero / Atlas',
  vmType: 'atlasvm' as const,
  httpRpcUrl: 'https://api.atlas.layerzero.network'
}
const relayClient = createClient({
  chains: [convertViemChainToRelayChain(base), atlas]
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

const atlasWallet = (owner: string) =>
  ({
    vmType: 'atlasvm',
    address: async () => owner,
    getChainId: async () => atlas.id
  }) as unknown as AdaptedWallet

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      if (String(init?.body).includes('atlas.getAccountState')) {
        return Response.json({ result: { walletState: 'pending' } })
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

const renderWidget = (
  toToken: Token | undefined,
  onOpenAtlasAccount: (address: string) => Promise<void>
) => {
  const widget = (owner: string) => (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider
        client={
          new QueryClient({ defaultOptions: { queries: { retry: false } } })
        }
      >
        <RelayClientContext.Provider value={relayClient}>
          <SwapWidget
            fromToken={USDT}
            setFromToken={() => {}}
            toToken={toToken}
            setToToken={() => {}}
            defaultAmount="0.1"
            wallet={atlasWallet(owner)}
            multiWalletSupportEnabled
            linkedWallets={[
              { address: OWNER, vmType: 'evm', connector: 'x' },
              { address: OTHER_OWNER, vmType: 'evm', connector: 'x' }
            ]}
            onLinkNewWallet={() => {}}
            supportedWalletVMs={['evm', 'atlasvm']}
            onOpenAtlasAccount={onOpenAtlasAccount}
          />
        </RelayClientContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
  const { rerender } = render(widget(OWNER))
  return { switchWallet: (owner: string) => rerender(widget(owner)) }
}

describe('SwapWidget with a pending Atlas origin', () => {
  it('shows why opening the account failed', async () => {
    const onOpenAtlasAccount = vi.fn(async () => {
      throw new Error('Atlas refused Enable Trading (-20011): Terms mismatch')
    })
    renderWidget(BASE_ETH, onOpenAtlasAccount)

    fireEvent.click(
      await screen.findByRole('button', { name: 'Open Atlas account' })
    )

    expect(
      await screen.findByText(
        'Atlas refused Enable Trading (-20011): Terms mismatch'
      )
    ).toBeTruthy()
    expect(onOpenAtlasAccount).toHaveBeenCalledWith(OWNER)
  })

  it("doesn't show one account's error for another account", async () => {
    const { switchWallet } = renderWidget(BASE_ETH, async () => {
      throw new Error('Opening failed')
    })
    fireEvent.click(
      await screen.findByRole('button', { name: 'Open Atlas account' })
    )
    await screen.findByText('Opening failed')

    switchWallet(OTHER_OWNER)

    // Wait until B's button is back, past the switch, then check A's error
    await waitFor(() =>
      expect(
        screen.queryByRole('button', { name: 'Open Atlas account' })
      ).toBeNull()
    )
    await screen.findByRole('button', { name: 'Open Atlas account' })
    expect(screen.queryByText('Opening failed')).toBeNull()
  })

  it('keeps earlier steps ahead of opening the account', async () => {
    const onOpenAtlasAccount = vi.fn(async () => {})
    renderWidget(undefined, onOpenAtlasAccount)

    await waitFor(() =>
      expect(screen.getAllByText(/select a token/i).length).toBeGreaterThan(0)
    )
    await new Promise((r) => setTimeout(r, 300))
    expect(screen.queryByRole('button', { name: 'Open Atlas account' })).toBe(
      null
    )
  })
})
