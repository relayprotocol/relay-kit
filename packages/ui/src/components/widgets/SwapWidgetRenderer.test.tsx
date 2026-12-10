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
const BTC_WALLET = '1BoatSLRHtKNngkdXEeobR76b53LETtpyT'
const XRP_WALLET = 'rPEPPER7kfTD9w2To4CQk6UCfuHM9c6GDY'
const OKX_SOLANA_WALLET = '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM'

const solana = {
  ...convertViemChainToRelayChain(mainnet),
  id: 792703809,
  name: 'solana',
  displayName: 'Solana',
  vmType: 'svm' as const
}
const eclipse = {
  ...solana,
  id: 9286185,
  name: 'eclipse',
  displayName: 'Eclipse'
}
const chains = [
  convertViemChainToRelayChain(mainnet),
  convertViemChainToRelayChain(base),
  convertViemChainToRelayChain(optimism),
  solana,
  eclipse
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
const ECLIPSE_ETH = token(eclipse.id, '11111111111111111111111111111111')

const defaultLinkedWallets: LinkedWallet[] = [
  { address: OLD_WALLET, vmType: 'evm', connector: 'trust' },
  { address: SOLANA_WALLET, vmType: 'svm', connector: 'phantom' },
  { address: NEW_WALLET, vmType: 'evm', connector: 'trust' },
  { address: PHANTOM_EVM_WALLET, vmType: 'evm', connector: 'phantomevm' }
]

const wallet = (address: string, vmType = 'evm') =>
  ({
    vmType,
    address: async () => address,
    getChainId: async () => mainnet.id
  }) as unknown as AdaptedWallet

const renderRecipient = ({
  wallet,
  fromToken = ETH,
  toToken = BASE_ETH,
  linkedWallets = defaultLinkedWallets,
  defaultToAddress
}: {
  wallet: AdaptedWallet
  fromToken?: ReturnType<typeof token>
  toToken?: ReturnType<typeof token>
  linkedWallets?: LinkedWallet[]
  defaultToAddress?: string
}) => {
  const renders: {
    address?: string
    recipient?: string
    recipientWalletSupportsChain?: boolean
    isValidToAddress?: boolean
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
            fromToken={fromToken}
            defaultToAddress={defaultToAddress as `0x${string}` | undefined}
            setFromToken={() => {}}
            toToken={toToken}
            setToToken={() => {}}
            context="Swap"
            wallet={wallet}
            linkedWallets={linkedWallets}
            multiWalletSupportEnabled
            supportedWalletVMs={['evm', 'svm']}
          >
            {({
              address,
              recipient,
              recipientWalletSupportsChain,
              isValidToAddress
            }) => {
              renders.push({
                address,
                recipient,
                recipientWalletSupportsChain,
                isValidToAddress
              })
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
    const recipient = renderRecipient({ wallet: wallet(NEW_WALLET) })

    expect((await recipient())?.recipient).toBe(NEW_WALLET)
  })

  it('picks a linked wallet that supports the destination when the origin wallet does not', async () => {
    const recipient = renderRecipient({
      wallet: wallet(NEW_WALLET),
      toToken: SOL
    })

    expect((await recipient())?.recipient).toBe(SOLANA_WALLET)
  })

  it('keeps a sending wallet the destination does not support, so the user picks a recipient', async () => {
    const recipient = renderRecipient({
      wallet: wallet(PHANTOM_EVM_WALLET),
      toToken: OP_ETH
    })

    expect(await recipient()).toMatchObject({
      recipient: PHANTOM_EVM_WALLET,
      recipientWalletSupportsChain: false
    })
  })

  it('keeps a Solana wallet that cannot receive on Eclipse as the recipient, with Swap disabled', async () => {
    const recipient = renderRecipient({
      wallet: wallet(SOLANA_WALLET, 'svm'),
      fromToken: SOL,
      toToken: ECLIPSE_ETH
    })

    expect(await recipient()).toMatchObject({
      recipient: SOLANA_WALLET,
      isValidToAddress: false
    })
  })

  it('matches a wallet linked on both Solana and Eclipse to the entry that can receive', async () => {
    const recipient = renderRecipient({
      wallet: wallet(OKX_SOLANA_WALLET, 'svm'),
      fromToken: SOL,
      toToken: SOL,
      linkedWallets: [
        { address: SOLANA_WALLET, vmType: 'svm', connector: 'phantom' },
        { address: OKX_SOLANA_WALLET, vmType: 'svm', connector: 'okxeclipse' },
        { address: OKX_SOLANA_WALLET, vmType: 'svm', connector: 'okxsolana' }
      ]
    })

    expect(await recipient()).toMatchObject({
      recipient: OKX_SOLANA_WALLET,
      isValidToAddress: true
    })
  })

  it.each([
    ['Bitcoin', BTC_WALLET, 'bvm'],
    ['XRP', XRP_WALLET, 'xrpvm']
  ])(
    'picks the linked Solana wallet for a %s sender whose address also passes the Solana check',
    async (_, address, vmType) => {
      const recipient = renderRecipient({
        wallet: wallet(address, vmType),
        toToken: SOL
      })

      expect((await recipient())?.recipient).toBe(SOLANA_WALLET)
    }
  )

  it.each([
    ['Bitcoin', BTC_WALLET, 'bvm'],
    ['XRP', XRP_WALLET, 'xrpvm']
  ] as const)(
    'skips a linked %s sender listed first when picking a Solana recipient',
    async (_, address, vmType) => {
      const recipient = renderRecipient({
        wallet: wallet(address, vmType),
        toToken: SOL,
        linkedWallets: [
          { address, vmType, connector: 'xverse' },
          { address: SOLANA_WALLET, vmType: 'svm', connector: 'phantom' }
        ]
      })

      expect((await recipient())?.recipient).toBe(SOLANA_WALLET)
    }
  )

  it('does not accept a linked Bitcoin wallet chosen as the recipient for a Solana destination', async () => {
    const recipient = renderRecipient({
      wallet: wallet(NEW_WALLET),
      toToken: SOL,
      defaultToAddress: BTC_WALLET,
      linkedWallets: [
        { address: BTC_WALLET, vmType: 'bvm', connector: 'xverse' },
        ...defaultLinkedWallets
      ]
    })

    expect(await recipient()).toMatchObject({
      recipient: BTC_WALLET,
      isValidToAddress: false
    })
  })

  it('does not accept a Bitcoin sender as a Solana recipient when no Solana wallet is linked', async () => {
    const recipient = renderRecipient({
      wallet: wallet(BTC_WALLET, 'bvm'),
      toToken: SOL,
      linkedWallets: [
        { address: OLD_WALLET, vmType: 'evm', connector: 'trust' }
      ]
    })

    expect(await recipient()).toMatchObject({
      recipient: BTC_WALLET,
      isValidToAddress: false
    })
  })

  it('never defaults to the dead placeholder address', async () => {
    const recipient = renderRecipient({
      wallet: wallet(getDeadAddress('evm'))
    })

    expect((await recipient())?.recipient).toBe(OLD_WALLET)
  })
})
