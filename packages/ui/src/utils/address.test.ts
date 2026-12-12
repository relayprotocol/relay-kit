import { describe, expect, it } from 'vitest'
import type { LinkedWallet } from '../types/index.js'
import {
  addressesEqual,
  findSupportedWallet,
  isChainVmTypeSupported,
  isOriginChainSupported,
  isValidAddress,
  isWalletVmTypeCompatible
} from './address.js'

const atlas = { id: 33003, vmType: 'atlasvm' } as any
const evmAddress = '0x82370eC4Ef1C490127852E555BFc5070dFBd3572'
const solanaAddress = '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM'

describe('Atlas destination support', () => {
  it('accepts EVM addresses as Atlas recipients and rejects other formats', () => {
    expect(isValidAddress('atlasvm', evmAddress, atlas.id)).toBe(true)
    expect(isValidAddress('atlasvm', solanaAddress, atlas.id)).toBe(false)
    expect(isValidAddress('atlasvm', '42', atlas.id)).toBe(false)
  })

  it('offers the connected EVM wallet as the Atlas recipient', () => {
    expect(isWalletVmTypeCompatible('evm', 'atlasvm')).toBe(true)
    expect(isWalletVmTypeCompatible('svm', 'atlasvm')).toBe(false)
    expect(isChainVmTypeSupported('atlasvm', ['evm'])).toBe(true)
    expect(isChainVmTypeSupported('atlasvm', ['svm'])).toBe(false)

    const wallets: LinkedWallet[] = [
      { address: solanaAddress, vmType: 'svm', connector: 'phantom' },
      { address: evmAddress, vmType: 'evm', connector: 'metamask' }
    ]
    expect(findSupportedWallet(atlas, solanaAddress, wallets)).toBe(evmAddress)
  })

  it('compares Atlas addresses case-insensitively', () => {
    expect(
      addressesEqual('atlasvm', evmAddress, evmAddress.toLowerCase())
    ).toBe(true)
  })

  it('offers Atlas as an origin only to integrators that list atlasvm', () => {
    expect(isOriginChainSupported(atlas, ['evm', 'svm'])).toBe(false)
    expect(isOriginChainSupported(atlas, undefined)).toBe(false)
    expect(isOriginChainSupported(atlas, ['evm', 'atlasvm'])).toBe(true)
  })
})
