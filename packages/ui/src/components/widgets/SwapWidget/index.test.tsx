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

const solana = {
  ...convertViemChainToRelayChain(mainnet),
  id: 792703809,
  name: 'solana',
  displayName: 'Solana',
  vmType: 'svm' as const
}
const relayClient = createClient({
  chains: [
    convertViemChainToRelayChain(mainnet),
    convertViemChainToRelayChain(base),
    solana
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

const linkedWallets: LinkedWallet[] = [
  { address: OLD_WALLET, vmType: 'evm', connector: 'trust' },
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

describe('SwapWidget recipient', () => {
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
