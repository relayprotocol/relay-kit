import type { Execute } from './Execute.js'

export type TransactionStepItem = Pick<
  NonNullable<Execute['steps'][0]['items']>[0],
  | 'status'
  | 'orderIds'
  | 'orderIndexes'
  | 'orderData'
  | 'check'
  | 'progressState'
  | 'txHashes'
  | 'internalTxHashes'
  | 'receipt'
  | 'checkStatus'
> & {
  data: {
    chainId?: number
    data: any
    from: `0x${string}`
    to: `0x${string}`
    value: string
    maxFeePerGas?: string
    maxPriorityFeePerGas?: string
    gas?: string
    // Solana
    instructions?: {
      keys: {
        pubkey: string
        isSigner: boolean
        isWritable: boolean
      }[]
      programId: string
      data: string
    }[]
    //Bitcoin
    addressLookupTableAddresses?: string[]
    psbt?: string
    // Tron
    parameter?: {
      owner_address: string
      contract_address: string
      data: string
      // Native TRX amount (msg.value) for payable calls
      call_value?: number
    }
    // TON (internal-message fields the wallet maps into a TON Connect request)
    messages?: {
      from?: string
      to: string
      value: string
      body?: string
      stateInit?: string
      bounce?: boolean
      mode?: number
    }[]
    // XRP (native Payment: `to` is the classic address, `amount` is in drops)
    currency?: string
    amount?: string
    memo?: string
    // Lighter (LVM)
    action?: {
      type: 'transfer'
      parameters: {
        toAccountIndex: number
        assetIndex: number
        fromRouteType: number
        toRouteType: number
        amount: number
        usdcFee: number
        memo: string
      }
    }
    type?: string
    // Atlas (native transfer, signed with EIP-712 and submitted to the Atlas API)
    atlasRawTransfer?: {
      fromAccountAddress: string
      toAccountAddress: string
      assetId: number
      assetDecimals: number
      amount: string
      memo: `0x${string}`
      atlasChainId: number
      domain: {
        name: string
        version: string
        chainId: number
        salt: `0x${string}`
      }
      endpoint: string
      method: string
      signing: {
        maxExpirySeconds: number
      }
    }
  }
}
