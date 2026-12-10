import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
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

const OLD_WALLET = '0xb46E09353B6E6C28B9d2cd48378a62d66003dfe7'
const NEW_WALLET = '0x5154f570cc3d4ED60acb20Ff5BB13684F2f69f9a'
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
})
