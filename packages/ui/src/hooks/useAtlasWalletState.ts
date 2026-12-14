import { isAddress } from 'viem'
import { useQuery } from '@tanstack/react-query'
import type { RelayChain } from '@relayprotocol/relay-sdk'

// https://docs.atlas.layerzero.network/accounts/account-model
// unknown: never funded. pending: funded, but the owner hasn't enabled trading
// by accepting the Atlas Terms of Use, so it can't send. active: can send.
export type AtlasWalletState = 'unknown' | 'pending' | 'active' | 'exitOnly'

const useAtlasWalletState = (chain?: RelayChain, address?: string) =>
  useQuery<AtlasWalletState>({
    queryKey: ['atlasWalletState', chain?.id, address?.toLowerCase()],
    queryFn: async () => {
      const res = await fetch(new URL('/account/rpc', chain!.httpRpcUrl).href, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'atlas.getAccountState',
          params: { accountAddress: address }
        })
      })
      const { result, error } = await res.json()
      if (error?.message === 'Unknown account') return 'unknown'
      if (error) throw new Error(error.message)
      return result.walletState
    },
    enabled: Boolean(
      chain?.vmType === 'atlasvm' &&
        chain.httpRpcUrl &&
        address &&
        isAddress(address)
    ),
    staleTime: 60 * 1000
  })

export default useAtlasWalletState
