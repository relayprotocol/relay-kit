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
import type { LinkedWallet, Token } from '../../../types/index.js'
import { EventNames } from '../../../constants/events.js'
import SwapWidget from './index.js'

const NVDAX = '0xc845b2894dbddd03858fd2d643b4ef725fe0849d'

const OLD_WALLET = '0x3333333333333333333333333333333333333333'
const NEW_WALLET = '0x4444444444444444444444444444444444444444'
const SOLANA_WALLET = '7EcDhSYGxXyscszYEp35KHN8vvw3svAuLKTzXwCFLtV'
const BTC_WALLET = '1BoatSLRHtKNngkdXEeobR76b53LETtpyT'

const solana = {
  ...convertViemChainToRelayChain(mainnet),
  id: 792703809,
  name: 'solana',
  displayName: 'Solana',
  vmType: 'svm' as const
}
const bitcoin = {
  ...solana,
  id: 8253038,
  name: 'bitcoin',
  displayName: 'Bitcoin',
  vmType: 'bvm' as const
}
const relayClient = createClient({
  chains: [
    convertViemChainToRelayChain(mainnet),
    convertViemChainToRelayChain(base),
    solana,
    bitcoin
  ]
})
const wagmiConfig = createConfig({
  chains: [mainnet, base],
  transports: { [mainnet.id]: http(), [base.id]: http() }
})

const token = (chainId: number, address: string, decimals = 18): Token => ({
  chainId,
  address,
  name: 'Ether',
  symbol: 'ETH',
  decimals,
  logoURI: ''
})
const ETH = token(mainnet.id, '0x0000000000000000000000000000000000000000')
const BASE_ETH = token(base.id, '0x0000000000000000000000000000000000000000')
const SOL = token(solana.id, '11111111111111111111111111111111', 9)
const BTC = token(bitcoin.id, 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh', 8)

const linkedWallets: LinkedWallet[] = [
  { address: OLD_WALLET, vmType: 'evm', connector: 'trust' },
  { address: BTC_WALLET, vmType: 'bvm', connector: 'xverse' },
  { address: SOLANA_WALLET, vmType: 'svm', connector: 'phantom' },
  { address: NEW_WALLET, vmType: 'evm', connector: 'trust' }
]

const wallet = {
  vmType: 'evm',
  address: async () => NEW_WALLET,
  getChainId: async () => mainnet.id
} as unknown as AdaptedWallet

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL) =>
      input.toString().endsWith('/cexAddresses.json')
        ? Response.json({ addresses: [] })
        : Response.json({}, { status: 500 })
    )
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
  defaultToAddress: string | undefined,
  toToken: Token,
  {
    sender = wallet,
    linked = linkedWallets
  }: { sender?: AdaptedWallet; linked?: LinkedWallet[] } = {}
) => {
  const quotedRecipients: string[] = []
  const onAnalyticEvent = (eventName: string, data?: any) => {
    if (eventName === EventNames.QUOTE_REQUESTED) {
      quotedRecipients.push(data.parameters.recipient)
    }
  }
  const widget = (toToken: Token) => (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider
        client={
          new QueryClient({ defaultOptions: { queries: { retry: false } } })
        }
      >
        <RelayClientContext.Provider value={relayClient}>
          <SwapWidget
            fromToken={ETH}
            setFromToken={() => {}}
            toToken={toToken}
            setToToken={() => {}}
            defaultToAddress={defaultToAddress as `0x${string}` | undefined}
            defaultAmount="0.1"
            wallet={sender}
            multiWalletSupportEnabled
            linkedWallets={linked}
            onLinkNewWallet={() => {}}
            supportedWalletVMs={['evm', 'svm', 'bvm']}
            onAnalyticEvent={onAnalyticEvent}
          />
        </RelayClientContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
  const { rerender } = render(widget(toToken))
  return {
    quotedRecipients,
    switchDestination: (next: Token) => rerender(widget(next))
  }
}

describe('SwapWidget recipient', () => {
  it('sends to the linked Solana wallet after the destination switches from Bitcoin to Solana', async () => {
    const { quotedRecipients, switchDestination } = renderWidget(
      BTC_WALLET,
      BTC
    )
    await waitFor(() => expect(quotedRecipients).toContain(BTC_WALLET))

    switchDestination(SOL)

    await waitFor(() => expect(quotedRecipients.at(-1)).toBe(SOLANA_WALLET))
  })

  it('never quotes a Bitcoin sender as the Solana recipient when no Solana wallet is linked', async () => {
    const { quotedRecipients } = renderWidget(undefined, SOL, {
      sender: {
        vmType: 'bvm',
        address: async () => BTC_WALLET,
        getChainId: async () => bitcoin.id
      } as unknown as AdaptedWallet,
      linked: [
        { address: BTC_WALLET, vmType: 'bvm', connector: 'xverse' },
        { address: OLD_WALLET, vmType: 'evm', connector: 'trust' }
      ]
    })

    await waitFor(() => expect(quotedRecipients.length).toBeGreaterThan(0))
    await new Promise((r) => setTimeout(r, 300))
    expect(quotedRecipients).not.toContain(BTC_WALLET)
  })

  it('sends to the sending wallet after the destination switches back from another VM', async () => {
    const quotedRecipients: string[] = []
    const onAnalyticEvent = (eventName: string, data?: any) => {
      if (eventName === EventNames.QUOTE_REQUESTED) {
        quotedRecipients.push(data.parameters.recipient)
      }
    }
    const widget = (toToken: Token) => (
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider
          client={
            new QueryClient({ defaultOptions: { queries: { retry: false } } })
          }
        >
          <RelayClientContext.Provider value={relayClient}>
            <SwapWidget
              fromToken={ETH}
              setFromToken={() => {}}
              toToken={toToken}
              setToToken={() => {}}
              defaultToAddress={SOLANA_WALLET as `0x${string}`}
              defaultAmount="0.1"
              wallet={wallet}
              multiWalletSupportEnabled
              linkedWallets={linkedWallets}
              onLinkNewWallet={() => {}}
              supportedWalletVMs={['evm', 'svm']}
              onAnalyticEvent={onAnalyticEvent}
            />
          </RelayClientContext.Provider>
        </QueryClientProvider>
      </WagmiProvider>
    )

    const { rerender } = render(widget(SOL))
    await waitFor(() => expect(quotedRecipients).toContain(SOLANA_WALLET))

    rerender(widget(BASE_ETH))

    await waitFor(() => expect(quotedRecipients.at(-1)).toBe(NEW_WALLET))
  })

  it('takes a Solana address before a destination token is chosen and uses it only for a Solana destination', async () => {
    const quotedRecipients: string[] = []
    const onAnalyticEvent = (eventName: string, data?: any) => {
      if (eventName === EventNames.QUOTE_REQUESTED) {
        quotedRecipients.push(data.parameters.recipient)
      }
    }
    const widget = (toToken?: Token) => (
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider
          client={
            new QueryClient({ defaultOptions: { queries: { retry: false } } })
          }
        >
          <RelayClientContext.Provider value={relayClient}>
            <SwapWidget
              fromToken={ETH}
              setFromToken={() => {}}
              toToken={toToken}
              setToToken={() => {}}
              defaultAmount="0.1"
              wallet={wallet}
              onConnectWallet={() => {}}
              supportedWalletVMs={['evm', 'svm']}
              onAnalyticEvent={onAnalyticEvent}
            />
          </RelayClientContext.Provider>
        </QueryClientProvider>
      </WagmiProvider>
    )

    const { rerender } = render(widget())
    fireEvent.click(await screen.findByRole('button', { name: '0x44…4444' }))
    fireEvent.change(screen.getByPlaceholderText('Enter address'), {
      target: { value: SOLANA_WALLET }
    })
    await waitFor(() =>
      expect(screen.getByTestId('save-button')).toHaveProperty(
        'disabled',
        false
      )
    )
    fireEvent.click(screen.getByTestId('save-button'))

    rerender(widget(BASE_ETH))
    await waitFor(() => expect(quotedRecipients.length).toBeGreaterThan(0))
    await screen.findByText('Enter Address')
    expect(quotedRecipients).not.toContain(SOLANA_WALLET)

    rerender(widget(SOL))
    await waitFor(() => expect(quotedRecipients.at(-1)).toBe(SOLANA_WALLET))
  })
})

describe('SwapWidget region restriction', () => {
  const NVDAx: Token = {
    chainId: base.id,
    address: NVDAX,
    name: 'NVIDIA xStock',
    symbol: 'NVDAx',
    decimals: 18,
    logoURI: '',
    rwa: { assetType: 'stock', issuer: 'xStocks' }
  }
  const USDC = token(base.id, '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913', 6)

  const renderRestricted = (fromToken: Token, toToken: Token) => {
    const quoteRequests: unknown[] = []
    render(
      <WagmiProvider config={wagmiConfig}>
        <QueryClientProvider
          client={
            new QueryClient({ defaultOptions: { queries: { retry: false } } })
          }
        >
          <RelayClientContext.Provider value={relayClient}>
            <SwapWidget
              fromToken={fromToken}
              setFromToken={() => {}}
              toToken={toToken}
              setToToken={() => {}}
              defaultAmount="0.1"
              wallet={wallet}
              multiWalletSupportEnabled
              linkedWallets={linkedWallets}
              onLinkNewWallet={() => {}}
              supportedWalletVMs={['evm']}
              onAnalyticEvent={(eventName) => {
                if (eventName === EventNames.QUOTE_REQUESTED) {
                  quoteRequests.push(eventName)
                }
              }}
              getTokenRegionRestriction={(token) =>
                token.rwa
                  ? {
                      message: 'Stock tokens are not available in your region.',
                      learnMoreUrl: 'https://support.relay.link/rwa'
                    }
                  : undefined
              }
            />
          </RelayClientContext.Provider>
        </QueryClientProvider>
      </WagmiProvider>
    )
    return { quoteRequests }
  }

  it.each([
    ['destination', ETH, NVDAx],
    ['origin', NVDAx, USDC]
  ])(
    'disables the swap and never quotes when the %s token is restricted',
    async (_side, fromToken, toToken) => {
      const { quoteRequests } = renderRestricted(fromToken, toToken)

      await waitFor(() =>
        expect(screen.getByTestId('swap-button').textContent).toBe(
          'NVDAx unavailable in your region'
        )
      )
      expect(screen.getByTestId('swap-button')).toHaveProperty('disabled', true)
      expect(
        screen.getByText(/Stock tokens are not available in your region/)
      ).toBeTruthy()
      expect(
        screen.getByRole('link', { name: 'Learn more' }).getAttribute('href')
      ).toBe('https://support.relay.link/rwa')

      await new Promise((r) => setTimeout(r, 300))
      expect(quoteRequests).toHaveLength(0)
    }
  )

  it('quotes untagged tokens normally', async () => {
    const { quoteRequests } = renderRestricted(ETH, BASE_ETH)

    await waitFor(() => expect(quoteRequests.length).toBeGreaterThan(0))
    expect(screen.queryByText(/unavailable in your region/)).toBeNull()
  })
})
