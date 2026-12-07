import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { RelayChain } from '@relayprotocol/relay-sdk'
import { RefundAddressStep } from './RefundAddressStep.js'

const tron = {
  id: 728126428,
  vmType: 'tvm',
  displayName: 'Tron'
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
