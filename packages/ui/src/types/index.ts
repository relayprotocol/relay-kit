import type { RelayTransaction } from './RelayTransaction.js'
import type { BridgeFee } from './BridgeFee.js'
import type { ChainVM, paths } from '@relayprotocol/relay-sdk'
import type { FiatCurrency } from './Fiat.js'

type Token = {
  chainId: number
  address: string
  name: string
  symbol: string
  decimals: number
  logoURI: string
  verified?: boolean
  /** The `metadata.rwa` tag from `/currencies/v2`, set when the token is a real-world asset. */
  rwa?: CurrencyRwa
}

/** The `metadata.rwa` tag `/currencies/v2` returns for a real-world asset token. */
type CurrencyRwa = NonNullable<
  NonNullable<
    paths['/currencies/v2']['post']['responses']['200']['content']['application/json'][number]['metadata']
  >['rwa']
>

/** Why a token can't be traded, shown under the disabled swap button. */
type TokenRestriction = {
  message: string
  learnMoreUrl?: string
}

/** Returns a restriction for a selected token, or undefined to allow it. */
type GetTokenRegionRestriction = (token: Token) => TokenRestriction | undefined

type LinkedWallet = {
  address: string
  vmType: ChainVM
  connector: string
  walletLogoUrl?: string
}

export type {
  Token,
  RelayTransaction,
  BridgeFee,
  LinkedWallet,
  FiatCurrency,
  CurrencyRwa,
  TokenRestriction,
  GetTokenRegionRestriction
}
