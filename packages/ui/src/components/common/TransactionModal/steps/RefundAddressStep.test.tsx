import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { getDeadAddress, type RelayChain } from '@relayprotocol/relay-sdk'
import { RefundAddressStep } from './RefundAddressStep.js'

vi.mock('@relayprotocol/relay-kit-hooks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@relayprotocol/relay-kit-hooks')>()),
  useTokenList: () => ({ data: [], isLoading: false })
}))

const USDT_TRON = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t'

const tron = {
  id: 728126428,
  vmType: 'tvm',
  displayName: 'Tron',
  erc20Currencies: [{ address: USDT_TRON, symbol: 'USDT' }]
} as RelayChain

const VALID_TRON = 'TQrY8tryqsYVCYS3MFbtffiPp2ccyn4STm'

describe('RefundAddressStep', () => {
  afterEach(cleanup)

  it('rejects an address that is not valid on the origin chain', () => {
    const onSubmit = vi.fn()
    render(<RefundAddressStep chain={tron} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByPlaceholderText('Enter Tron address'), {
      target: { value: '0x03508bB71268BBA25ECaCC8F620e01866650532c' }
    })

    expect(screen.getByText('Enter a valid Tron address')).toBeTruthy()
    const button = screen.getByRole('button', { name: 'Continue' })
    expect((button as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(button)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it.each([
    [
      'the burn address',
      getDeadAddress('tvm', 728126428),
      'Enter a valid Tron address'
    ],
    [
      'a token contract',
      USDT_TRON,
      'This address is the contract for USDT, not a wallet. Enter a wallet address.'
    ]
  ])('rejects %s', (_, value, message) => {
    const onSubmit = vi.fn()
    render(<RefundAddressStep chain={tron} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByPlaceholderText('Enter Tron address'), {
      target: { value }
    })

    expect(screen.getByText(message)).toBeTruthy()
    const button = screen.getByRole('button', { name: 'Continue' })
    expect((button as HTMLButtonElement).disabled).toBe(true)
  })

  it('submits a valid address trimmed and with its case kept', () => {
    const onSubmit = vi.fn()
    render(<RefundAddressStep chain={tron} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByPlaceholderText('Enter Tron address'), {
      target: { value: `  ${VALID_TRON} ` }
    })

    expect(screen.queryByText('Enter a valid Tron address')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(onSubmit).toHaveBeenCalledWith(VALID_TRON)
  })
})
