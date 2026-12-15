import { useMemo } from 'react'
import {
  NormalizedWalletName,
  WalletChainIncompatible,
  WalletChainRestricted
} from '../constants/walletCompatibility.js'
import type { LinkedWallet } from '../types/index.js'
import { isAddress } from 'viem'
import useCexAddresses from './useCexAddresses.js'

export default (
  chainId?: number,
  address?: string,
  wallets?: LinkedWallet[]
) => {
  const normalizedAddress =
    address && isAddress(address) ? address.toLowerCase() : address
  const linkedWallet = wallets?.find(
    (wallet) =>
      (wallet.vmType === 'evm'
        ? wallet.address.toLowerCase()
        : wallet.address) === normalizedAddress
  )
  const { data: cexAddresses } = useCexAddresses()
  const isRecipientCEX = cexAddresses?.addresses.includes(
    normalizedAddress ?? ''
  )

  return useMemo(() => {
    if (!chainId || !address) {
      return true
    }

    // Hyperliquid operates as a CEX, so wallet compatibility checks are skipped.
    if (chainId === 1337) {
      return true
    }

    if (!linkedWallet) {
      return !isRecipientCEX
    }
    const normalizedWalletName =
      NormalizedWalletName[linkedWallet.connector] ?? linkedWallet.connector

    const incompatibleChains = WalletChainIncompatible[normalizedWalletName]
    if (incompatibleChains && incompatibleChains.includes(chainId)) {
      return false
    }

    const restrictedChains = WalletChainRestricted[normalizedWalletName]
    if (restrictedChains && !restrictedChains.includes(chainId)) {
      return false
    }

    return true
  }, [chainId, address, linkedWallet, isRecipientCEX])
}
