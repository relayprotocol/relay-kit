import {
  getDeadAddress,
  isDeadAddress,
  type ChainVM,
  type RelayChain
} from '@relayprotocol/relay-sdk'
import { isAddress } from 'viem'
import { isBitcoinAddress } from '../utils/bitcoin.js'
import {
  eclipse,
  eclipseWallets,
  isSolanaAddress,
  solana
} from '../utils/solana.js'
import type { LinkedWallet } from '../types/index.js'
import type { RelayKitProviderProps } from '../providers/RelayKitProvider.js'
import { isTronAddress } from './tron.js'
import { isTonAddress } from './ton.js'
import { isLighterAddress } from './lighter.js'
import { isXrpAddress } from './xrp.js'
import { UnsupportedDepositAddressChainIds } from '../constants/depositAddresses.js'
import {
  NormalizedWalletName,
  WalletChainIncompatible,
  WalletChainRestricted
} from '../constants/walletCompatibility.js'

export const isWalletChainCompatible = (connector: string, chainId: number) => {
  // Hyperliquid operates as a CEX, so wallet restrictions don't apply there
  if (chainId === 1337) {
    return true
  }
  const walletName = NormalizedWalletName[connector] ?? connector
  if (WalletChainIncompatible[walletName]?.includes(chainId)) {
    return false
  }
  const restrictedChains = WalletChainRestricted[walletName]
  return !restrictedChains || restrictedChains.includes(chainId)
}

export const isWalletVmTypeCompatible = (
  walletVmType?: ChainVM,
  chainVmType?: ChainVM
) => {
  if (!walletVmType || !chainVmType) {
    return false
  }

  if (walletVmType === chainVmType) {
    return true
  }

  // Hyperliquid and Atlas use EVM-style addresses/wallets for signing.
  return (
    (chainVmType === 'hypevm' || chainVmType === 'atlasvm') &&
    walletVmType === 'evm'
  )
}

export const isChainVmTypeSupported = (
  chainVmType: ChainVM | undefined,
  supportedWalletVMs: Omit<ChainVM, 'hypevm' | 'lvm'>[]
) => {
  if (!chainVmType) {
    return true
  }

  if (chainVmType === 'hypevm' || chainVmType === 'atlasvm') {
    return supportedWalletVMs.includes('evm')
  }

  return supportedWalletVMs.includes(
    chainVmType as Omit<ChainVM, 'hypevm' | 'lvm'>
  )
}

// Lighter and Atlas chains are destination-only, and chains without deposit address
// support need a connected wallet VM to be used as the origin
export const isOriginChainSupported = (
  chain?: RelayChain,
  supportedWalletVMs?: Omit<ChainVM, 'hypevm' | 'lvm'>[]
) => {
  if (!chain) {
    return true
  }

  if (chain.vmType === 'lvm' || chain.vmType === 'atlasvm') {
    return false
  }

  return (
    !UnsupportedDepositAddressChainIds.includes(chain.id) ||
    (supportedWalletVMs?.some((vm) => vm === chain.vmType) ?? false)
  )
}

export const isValidAddress = (
  vmType?: ChainVM,
  address?: string,
  chainId?: number,
  connector?: string,
  connectorKeyOverrides?: RelayKitProviderProps['options']['vmConnectorKeyOverrides']
) => {
  let eclipseConnectorKeys: string[] | undefined = undefined
  if (connectorKeyOverrides && connectorKeyOverrides[eclipse.id]) {
    eclipseConnectorKeys = connectorKeyOverrides[eclipse.id]
  } else if (vmType === 'svm') {
    eclipseConnectorKeys = eclipseWallets
  }

  if (address) {
    if (
      vmType === 'evm' ||
      vmType === 'hypevm' ||
      vmType === 'atlasvm' ||
      !vmType
    ) {
      return isAddress(address)
    } else if (vmType === 'svm') {
      if (chainId && connector) {
        if (
          chainId === eclipse.id &&
          !eclipseConnectorKeys!.includes(connector.toLowerCase())
        ) {
          return false
        }
        if (
          chainId === solana.id &&
          eclipseConnectorKeys!.includes(connector.toLowerCase())
        ) {
          return false
        }
      }

      return isSolanaAddress(address)
    } else if (vmType === 'bvm') {
      return isBitcoinAddress(address)
    } else if (vmType === 'tvm') {
      return isTronAddress(address)
    } else if (vmType === 'tonvm') {
      return isTonAddress(address)
    } else if (vmType === 'lvm') {
      return isLighterAddress(address)
    } else if (vmType === 'xrpvm') {
      return isXrpAddress(address)
    }
  }
  return false
}

export const addressWithFallback = (
  vmType?: ChainVM,
  address?: string,
  chainId?: number,
  connector?: string,
  connectorKeyOverrides?: Parameters<typeof isValidAddress>['4']
) => {
  return address &&
    !isDeadAddress(address) &&
    isValidAddress(
      vmType ?? 'evm',
      address,
      chainId,
      connector,
      connectorKeyOverrides
    )
    ? address
    : getDeadAddress(vmType, chainId)
}

export function findSupportedWallet(
  chain: RelayChain,
  currentAddress: string | undefined,
  linkedWallets: LinkedWallet[],
  connectorKeyOverrides?: Parameters<typeof isValidAddress>['4']
): string | undefined {
  const currentWallet = linkedWallets.find(
    (wallet) => wallet.address === currentAddress
  )
  if (
    !isWalletVmTypeCompatible(currentWallet?.vmType, chain.vmType) ||
    (currentWallet &&
      !isValidAddress(
        chain.vmType,
        currentWallet.address,
        chain.id,
        currentWallet.connector,
        connectorKeyOverrides
      ))
  ) {
    const supportedWallet = linkedWallets.find((wallet) =>
      isValidAddress(
        chain.vmType,
        wallet.address,
        chain.id,
        wallet.connector,
        connectorKeyOverrides
      )
    )
    return supportedWallet?.address
  }
  return undefined
}

export function addressesEqual(
  vmType: ChainVM,
  a?: string,
  b?: string
): boolean {
  if (!a || !b) return false
  if (vmType === 'evm' || vmType === 'hypevm' || vmType === 'atlasvm') {
    return a.toLowerCase() === b.toLowerCase()
  }
  return a === b
}
