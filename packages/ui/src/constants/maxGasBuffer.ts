export const MINIMUM_GAS_PRICE_WEI = 100000000n // 0.1 Gwei
export const EVM_DEFAULT_FEE_WEI = 5000000000000000n // Default fee in Wei (0.005 ETH) for EVM
export const EVM_GAS_BUFFER_MULTIPLIER = 2n // 2x buffer
export const SOLANA_FEE_BUFFER_MULTIPLIER = 5n // 5x buffer for Solana
export const SOLANA_DEFAULT_FEE_LAMPORTS = 1000000n // Default fee in lamports (0.001 SOL) for Solana
export const ECLIPSE_FEE_BUFFER_MULTIPLIER = 200n // 200x buffer for Eclipse
export const ECLIPSE_DEFAULT_FEE_WEI = 50000000000000n // Default fee in Wei (0.00005 ETH) for Eclipse
// ERC-20s that share their balance with the chain's gas currency, so gas is paid from the same balance
export const GAS_CURRENCY_ERC20_ADDRESSES: Record<number, string> = {
  5042: '0x3600000000000000000000000000000000000000', // Arc USDC
  988: '0x779ded0c9e1022225f8e0630b35a9b54be713736' // Stable USDT0
}
