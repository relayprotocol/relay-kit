import {
  MAX_INPUT_BUFFER_BPS,
  MIN_INPUT_BUFFER_UNITS
} from '../constants/maxAmountBuffer.js'
import { GAS_CURRENCY_ERC20_ADDRESSES } from '../constants/maxGasBuffer.js'

/**
 * Whether the token is an ERC-20 that spends the chain's gas balance, such as
 * USDC on Arc, so MAX must leave room for gas like it does for native tokens.
 */
export const isGasCurrencyErc20 = (
  chainId?: number,
  tokenAddress?: string
): boolean =>
  !!chainId &&
  !!tokenAddress &&
  GAS_CURRENCY_ERC20_ADDRESSES[chainId]?.toLowerCase() ===
    tokenAddress.toLowerCase()

/**
 * Converts an amount between decimals, rounding up so a converted fee buffer
 * never ends up smaller than the fee.
 */
export const convertDecimalsRoundUp = (
  amount: bigint,
  fromDecimals: number,
  toDecimals: number
): bigint => {
  if (fromDecimals <= toDecimals) {
    return amount * 10n ** BigInt(toDecimals - fromDecimals)
  }
  const divisor = 10n ** BigInt(fromDecimals - toDecimals)
  return (amount + divisor - 1n) / divisor
}

/**
 * Headroom subtracted from a native balance on MAX to avoid exact-balance
 * execution edge cases.
 */
export const getExecutionBuffer = (amount: bigint): bigint => {
  if (amount <= 0n) return 0n

  const bpsBuffer = (amount * MAX_INPUT_BUFFER_BPS) / 10000n
  const minimumBuffer =
    amount > MIN_INPUT_BUFFER_UNITS ? MIN_INPUT_BUFFER_UNITS : amount

  return bpsBuffer > minimumBuffer ? bpsBuffer : minimumBuffer
}

/**
 * Returns the amount to populate when MAX is clicked. Tokens that pay gas from
 * the same balance (native tokens and gas-currency ERC-20s) keep an execution
 * buffer plus the gas fee buffer; other tokens use the full balance.
 */
export const getMaxAmount = (
  balance: bigint,
  paysGasFromBalance: boolean,
  feeBufferAmount: bigint = 0n
): bigint => {
  if (balance <= 0n) return 0n
  if (!paysGasFromBalance) return balance

  const totalBufferAmount = getExecutionBuffer(balance) + feeBufferAmount
  return balance > totalBufferAmount ? balance - totalBufferAmount : 0n
}
