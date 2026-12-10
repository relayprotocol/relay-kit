import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { base, mainnet, optimism } from 'viem/chains'
import {
  convertViemChainToRelayChain,
  createClient,
  getDeadAddress,
  type AdaptedWallet
} from '@relayprotocol/relay-sdk'
import { RelayClientContext } from '../../providers/RelayClientProvider.js'
import type { LinkedWallet } from '../../types/index.js'
import SwapWidgetRenderer from './SwapWidgetRenderer.js'

const OLD_WALLET = '0xb46E09353B6E6C28B9d2cd48378a62d66003dfe7'
const NEW_WALLET = '0x5154f570cc3d4ED60acb20Ff5BB13684F2f69f9a'
const SOLANA_WALLET = '7EcDhSYGxXyscszYEp35KHN8vvw3svAuLKTzXwCFLtV'
const PHANTOM_EVM_WALLET = '0x2222222222222222222222222222222222222222'

const solana = {
  ...convertViemChainToRelayChain(mainnet),
  id: 792703809,
  name: 'solana',
  displayName: 'Solana',
  vmType: 'svm' as const
}
const chains = [
  convertViemChainToRelayChain(mainnet),
  convertViemChainToRelayChain(base),
  convertViemChainToRelayChain(optimism),
  solana
]

const token = (chainId: number, address: string) => ({
  chainId,
  address,
  name: 'Ether',
  symbol: 'ETH',
  decimals: chainId === solana.id ? 9 : 18,
  logoURI: ''
})
const ETH = token(mainnet.id, '0x0000000000000000000000000000000000000000')
const BASE_ETH = token(base.id, '0x0000000000000000000000000000000000000000')
const OP_ETH = token(optimism.id, '0x0000000000000000000000000000000000000000')
const SOL = token(solana.id, '11111111111111111111111111111111')

const linkedWallets: LinkedWallet[] = [
  { address: OLD_WALLET, vmType: 'evm', connector: 'trust' },
  { address: SOLANA_WALLET, vmType: 'svm', connector: 'phantom' },
  { address: NEW_WALLET, vmType: 'evm', connector: 'trust' },
  { address: PHANTOM_EVM_WALLET, vmType: 'evm', connector: 'phantomevm' }
]

const evmWallet = (address: string) =>
  ({
    vmType: 'evm',
    address: async () => address,
    getChainId: async () => mainnet.id
  }) as unknown as AdaptedWallet

const renderRecipient = ({
  wallet,
  toToken = BASE_ETH
}: {
  wallet: AdaptedWallet
  toToken?: ReturnType<typeof token>
}) => {
  const renders: {
    address?: string
    recipient?: string
    recipientWalletSupportsChain?: boolean
  }[] = []
  render(
    <WagmiProvider
      config={createConfig({
        chains: [mainnet, base, optimism],
        transports: {
          [mainnet.id]: http(),
          [base.id]: http(),
          [optimism.id]: http()
        }
      })}
    >
      <QueryClientProvider
        client={
          new QueryClient({ defaultOptions: { queries: { retry: false } } })
        }
      >
        <RelayClientContext.Provider value={createClient({ chains })}>
          <SwapWidgetRenderer
            transactionModalOpen={false}
            setTransactionModalOpen={() => {}}
            depositAddressModalOpen={false}
            fromToken={ETH}
            setFromToken={() => {}}
            toToken={toToken}
            setToToken={() => {}}
            context="Swap"
            wallet={wallet}
            linkedWallets={linkedWallets}
            multiWalletSupportEnabled
            supportedWalletVMs={['evm', 'svm']}
          >
            {({ address, recipient, recipientWalletSupportsChain }) => {
              renders.push({ address, recipient, recipientWalletSupportsChain })
              return null
            }}
          </SwapWidgetRenderer>
        </RelayClientContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
  // The wallet resolves its address after the first render
  return async () => {
    const address = await wallet.address()
    await waitFor(() => expect(renders.at(-1)?.address).toBe(address))
    return renders.at(-1)
  }
}

beforeEach(() => {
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

describe('SwapWidgetRenderer default recipient', () => {
  it('sends to the active origin wallet, not the first linked wallet', async () => {
    const recipient = renderRecipient({ wallet: evmWallet(NEW_WALLET) })

    expect((await recipient())?.recipient).toBe(NEW_WALLET)
  })

  it('picks a linked wallet that supports the destination when the origin wallet does not', async () => {
    const recipient = renderRecipient({
      wallet: evmWallet(NEW_WALLET),
      toToken: SOL
    })

    expect((await recipient())?.recipient).toBe(SOLANA_WALLET)
  })

  it('keeps a sending wallet the destination does not support, so the user picks a recipient', async () => {
    const recipient = renderRecipient({
      wallet: evmWallet(PHANTOM_EVM_WALLET),
      toToken: OP_ETH
    })

    expect(await recipient()).toMatchObject({
      recipient: PHANTOM_EVM_WALLET,
      recipientWalletSupportsChain: false
    })
  })

  it('never defaults to the dead placeholder address', async () => {
    const recipient = renderRecipient({
      wallet: evmWallet(getDeadAddress('evm'))
    })

    expect((await recipient())?.recipient).toBe(OLD_WALLET)
  })
})
