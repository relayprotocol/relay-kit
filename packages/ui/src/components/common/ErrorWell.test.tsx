import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import ErrorWell from './ErrorWell.js'

const GENERIC_MESSAGE =
  'Oops, something went wrong while initiating the swap. Your request was not submitted. Please try again, and make sure your wallet is unlocked.'

const walletError = (message: string, code: number) =>
  Object.assign(new Error(message), { code })

describe('ErrorWell', () => {
  afterEach(cleanup)

  it('asks to reconnect when the wallet has not authorized the site', () => {
    render(
      <ErrorWell
        error={walletError(
          'The requested method and/or account has not been authorized by the user.',
          4100
        )}
        hasTxHashes={false}
      />
    )

    expect(
      screen.getByText(
        'Your wallet has not connected this site to the selected account. Disconnect and reconnect your wallet, then try again.'
      )
    ).toBeTruthy()
    expect(screen.queryByText(GENERIC_MESSAGE)).toBeNull()
  })

  it('keeps the unlock hint for other errors before a transaction is sent', () => {
    render(
      <ErrorWell
        error={walletError('Wallet is locked', 4100)}
        hasTxHashes={false}
      />
    )

    expect(screen.getByText(GENERIC_MESSAGE)).toBeTruthy()
  })
})
