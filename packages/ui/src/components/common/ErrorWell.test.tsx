import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { InternalRpcError, TransactionExecutionError } from 'viem'
import ErrorWell from './ErrorWell.js'

const fromChain = { displayName: 'Arbitrum' } as any

// The shape viem gives a send that the wallet's RPC refused
const walletRpcError = (details: string) =>
  new TransactionExecutionError(
    new InternalRpcError(Object.assign(new Error(details), { code: -32603 })),
    { account: undefined, chain: undefined } as any
  )

const renderError = (error: Error, hasTxHashes = false) =>
  render(
    <ErrorWell error={error} hasTxHashes={hasTxHashes} fromChain={fromChain} />
  ).container.textContent

describe('ErrorWell', () => {
  it('explains a failing wallet RPC before anything was sent', () => {
    expect(renderError(walletRpcError("Non-200 status code: '403'"))).toBe(
      "Your wallet's network connection for Arbitrum is failing. Wait a minute and try again, or change the RPC for Arbitrum in your wallet's network settings."
    )
  })

  it('keeps the generic message for other internal wallet errors', () => {
    expect(renderError(walletRpcError('execution reverted'))).toBe(
      'Oops! Something went wrong while processing your transaction.'
    )
  })

  it('does not blame the wallet RPC once a transaction was sent', () => {
    expect(
      renderError(walletRpcError('Request is being rate limited.'), true)
    ).not.toContain('network connection')
  })
})
