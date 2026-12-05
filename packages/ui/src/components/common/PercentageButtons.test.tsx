import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react'
import type { RelayChain } from '@relayprotocol/relay-sdk'
import { PercentageButtons } from './PercentageButtons.js'

const arc = {
  id: 5042,
  vmType: 'evm',
  currency: {
    address: '0x0000000000000000000000000000000000000000',
    decimals: 18
  }
} as unknown as RelayChain

const ARC_USDC = '0x3600000000000000000000000000000000000000'
const ARC_OTHER_TOKEN = '0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a'

const clickMax = async (props: {
  fromToken: { address: string; decimals: number }
  balance: bigint
  feeBufferWei: bigint
}) => {
  const onPercentageClick = vi.fn()
  const getFeeBufferAmount = vi.fn().mockResolvedValue(props.feeBufferWei)
  render(
    <PercentageButtons
      balance={props.balance}
      onPercentageClick={onPercentageClick}
      getFeeBufferAmount={getFeeBufferAmount}
      fromChain={arc}
      isFromNative={false}
      fromToken={props.fromToken}
    />
  )
  fireEvent.click(screen.getByLabelText('MAX'))
  await waitFor(() => expect(onPercentageClick).toHaveBeenCalled())
  return { onPercentageClick, getFeeBufferAmount }
}

describe('PercentageButtons MAX', () => {
  afterEach(cleanup)

  it('leaves room for gas when the ERC-20 shares its balance with the gas currency', async () => {
    const { onPercentageClick } = await clickMax({
      fromToken: { address: ARC_USDC, decimals: 6 },
      balance: 1_048_179n,
      feeBufferWei: 24_000_000_000_000_001n
    })
    // 0.1% execution buffer (1,048) plus the 18-decimal fee rounded up to 6 decimals (24,001)
    expect(onPercentageClick).toHaveBeenCalledWith(1_023_130n, 'max', 24_001n)
  })

  it('uses the full balance for other ERC-20s on the same chain', async () => {
    const { onPercentageClick, getFeeBufferAmount } = await clickMax({
      fromToken: { address: ARC_OTHER_TOKEN, decimals: 6 },
      balance: 1_048_179n,
      feeBufferWei: 24_000_000_000_000_000n
    })
    expect(getFeeBufferAmount).not.toHaveBeenCalled()
    expect(onPercentageClick).toHaveBeenCalledWith(1_048_179n, 'max', 0n)
  })
})
