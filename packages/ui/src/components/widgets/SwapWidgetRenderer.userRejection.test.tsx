import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, createConfig, http } from 'wagmi'
import { base } from 'viem/chains'
import { InternalRpcError, UnknownRpcError } from 'viem'
import {
  convertViemChainToRelayChain,
  createClient,
  type AdaptedWallet
} from '@relayprotocol/relay-sdk'
import { RelayClientContext } from '../../providers/RelayClientProvider.js'
import type { Token } from '../../types/index.js'
import { EventNames } from '../../constants/events.js'
import SwapWidgetRenderer, { type ChildrenProps } from './SwapWidgetRenderer.js'

const WALLET = '0x3333333333333333333333333333333333333333'
let executeError: unknown

vi.mock('@relayprotocol/relay-kit-hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@relayprotocol/relay-kit-hooks')>()),
  useQuote: () => ({
    isFetching: false,
    error: null,
    data: {
      steps: [
        {
          id: 'deposit',
          action: 'Confirm transaction in your wallet',
          description: 'Deposit',
          kind: 'transaction',
          requestId: '0x1',
          items: [{ status: 'incomplete', data: {} }]
        }
      ],
      fees: {},
      details: { currencyIn: { amount: '1' }, currencyOut: { amount: '1' } }
    },
    executeQuote: () => Promise.reject(executeError),
    queryKey: ['quote']
  })
}))

const ETH: Token = {
  chainId: base.id,
  address: '0x0000000000000000000000000000000000000000',
  name: 'Ether',
  symbol: 'ETH',
  decimals: 18,
  logoURI: ''
}
const USDC: Token = {
  ...ETH,
  address: '0x833589fcd6edb6e08f4c7c32d4f71b54bda02913',
  symbol: 'USDC',
  decimals: 6
}
const wallet = {
  vmType: 'evm',
  address: async () => WALLET,
  getChainId: async () => base.id
} as unknown as AdaptedWallet

const swapAndCollectEvents = async () => {
  const onAnalyticEvent = vi.fn()
  let swap: ChildrenProps['swap'] | undefined
  render(
    <WagmiProvider
      config={createConfig({
        chains: [base],
        transports: { [base.id]: http() }
      })}
    >
      <QueryClientProvider client={new QueryClient()}>
        <RelayClientContext.Provider
          value={createClient({ chains: [convertViemChainToRelayChain(base)] })}
        >
          <SwapWidgetRenderer
            transactionModalOpen={false}
            setTransactionModalOpen={() => {}}
            depositAddressModalOpen={false}
            fromToken={ETH}
            setFromToken={() => {}}
            toToken={USDC}
            setToToken={() => {}}
            defaultAmount="0.1"
            context="Swap"
            wallet={wallet}
            supportedWalletVMs={['evm']}
            onAnalyticEvent={onAnalyticEvent}
          >
            {(props) => {
              swap = props.swap
              return null
            }}
          </SwapWidgetRenderer>
        </RelayClientContext.Provider>
      </QueryClientProvider>
    </WagmiProvider>
  )
  await waitFor(() => expect(swap).toBeDefined())
  swap!()
  await waitFor(() =>
    expect(
      onAnalyticEvent.mock.calls.some(([name]) =>
        [
          EventNames.USER_REJECTED_WALLET,
          EventNames.DEPOSIT_ERROR,
          EventNames.SWAP_ERROR
        ].includes(name)
      )
    ).toBe(true)
  )
  return onAnalyticEvent.mock.calls.map(([name]) => name)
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

const walletError = (message: string, fields: Record<string, unknown> = {}) =>
  Object.assign(new Error(message), fields)

describe('SwapWidgetRenderer wallet rejections', () => {
  it.each([
    [
      'OKX denying a signature with code 4001',
      walletError('Request Signature: User denied request signature.', {
        code: 4001
      })
    ],
    ['a 4001 error with no message', walletError('', { code: 4001 })],
    [
      'Rainbow cancelling inside an internal RPC error',
      new InternalRpcError(new Error('Operation cancelled by the user.'))
    ],
    [
      'a Solana adapter wrapping a Snap rejection',
      walletError('', {
        name: 'WalletSignTransactionError',
        error: { code: 4001, message: 'User rejected the request.' }
      })
    ],
    [
      'Solflare rejecting with a description',
      { code: '-1', description: 'User rejected' }
    ],
    ['TronLink declining', 'Confirmation declined by user'],
    [
      'Trust Wallet disapproving',
      walletError('User disapproved requested methods')
    ],
    ['Jupiter rejecting', { reason: 'REJECTED' }],
    ["OKX's Solana wallet cancelling", 'Transaction canceled'],
    [
      'Bitget cancelling in Indonesian inside an internal RPC error',
      new InternalRpcError(new Error('Anda membatalkan.'))
    ],
    ['OKX cancelling in Chinese', walletError('交易已取消')],
    ['OKX cancelling in Russian', walletError('Транзакция отменена')]
  ])('reports %s as a rejection, not a deposit error', async (_, error) => {
    executeError = error

    const events = await swapAndCollectEvents()

    expect(events).toContain(EventNames.USER_REJECTED_WALLET)
    expect(events).not.toContain(EventNames.DEPOSIT_ERROR)
  })

  it.each([
    [
      'a wallet that has not authorized the site (4100)',
      walletError(
        'The requested method and/or account has not been authorized by the user.',
        { code: 4100 }
      )
    ],
    [
      'a rate-limited wallet RPC',
      new InternalRpcError(new Error('Request is being rate limited.'))
    ],
    [
      'a gas estimation failure whose transaction mentions onRejected',
      walletError(
        'cannot estimate gas; transaction may fail (transaction={"gasLimit":{"_k":{"onRejected":null}}}, code=UNPREDICTABLE_GAS_LIMIT)'
      )
    ],
    [
      "Bitget's Solana wallet failing with code 5001 and no message",
      { code: 5001, message: '' }
    ],
    [
      'a sent deposit that the wallet replaced with a cancellation',
      new Error('Transaction cancelled')
    ],
    [
      'a dropped wallet session',
      new UnknownRpcError(new Error('User disconnected.'))
    ]
  ])('reports %s as a deposit error', async (_, error) => {
    executeError = error

    const events = await swapAndCollectEvents()

    expect(events).toContain(EventNames.DEPOSIT_ERROR)
    expect(events).not.toContain(EventNames.USER_REJECTED_WALLET)
  })
})
