import * as React from 'react'
import { Text } from '../primitives/index.js'
import type { AxiosError } from 'axios'
import {
  isWalletRpcUnavailableError,
  type RelayChain
} from '@relayprotocol/relay-sdk'
import { cn } from '../../utils/cn.js'

interface Props {
  error?: Error | null | AxiosError
  hasTxHashes?: boolean
  fromChain?: RelayChain | null
}

const ErrorWell: React.FC<Props> = ({ error, hasTxHashes, fromChain }) => {
  const renderedErrorMessage = React.useMemo((): React.ReactNode => {
    if (error && ((error as AxiosError).response?.data as any)?.message) {
      return (error as any).response?.data?.message
    }
    if (!hasTxHashes && error && isWalletRpcUnavailableError(error)) {
      const chainName = fromChain?.displayName ?? 'this chain'
      return `Your wallet's network connection for ${chainName} is failing. Wait a minute and try again, or change the RPC for ${chainName} in your wallet's network settings.`
    }
    if (
      error?.message?.includes('An internal error was received.') ||
      !error?.message
    ) {
      return 'Oops! Something went wrong while processing your transaction.'
    } else if (
      error?.name &&
      (error?.message?.includes('does not support chain') ||
        error?.message?.match(/Chain \d+ not supported/) ||
        error?.message?.match(/wallet_addEthereumChain.*not supported/))
    ) {
      const chainName = fromChain?.displayName ?? 'this chain'
      return `Your wallet does not support ${chainName}. Add ${chainName} to your wallet manually or connect a different wallet, then try again.`
    }
    if (error?.name === 'AtlasRateLimitError') {
      return error.message
    }
    if (
      !hasTxHashes ||
      error?.message?.includes('Deposit transaction with hash')
    ) {
      return 'Oops, something went wrong while initiating the swap. Your request was not submitted. Please try again, and make sure your wallet is unlocked.'
    } else if (error?.message?.includes('solver status check')) {
      return 'This transaction is taking longer than usual to process. Please visit the transaction page for more details.'
    } else if (error?.message?.includes('OUT_OF_ENERGY')) {
      return 'Your wallet does not have enough energy to complete the transaction. Please top up your energy.'
    } else if (error.name === 'TransactionConfirmationError') {
      return 'Transaction Failed. Try adjusting slippage or gas limits and try again.'
    }
    return error?.message
  }, [error?.message, hasTxHashes, fromChain?.displayName])

  const shouldScrollErrorMessage =
    typeof renderedErrorMessage === 'string' &&
    renderedErrorMessage.length > 280

  return (
    <Text
      style="subtitle1"
      className={cn(
        'relay:my-4 relay:text-center relay:w-full relay:break-words',
        '[overflow-wrap:anywhere]',
        shouldScrollErrorMessage && [
          'relay:max-h-[min(36vh,220px)] relay:overflow-y-auto relay:px-1',
          '[scrollbar-width:thin]',
          '[scrollbar-color:var(--relay-colors-gray5)_transparent]',
          'relay:[&::-webkit-scrollbar]:w-[6px] relay:[&::-webkit-scrollbar]:bg-transparent',
          'relay:[&::-webkit-scrollbar-track]:bg-transparent',
          'relay:[&::-webkit-scrollbar-thumb]:bg-[var(--relay-colors-gray5)] relay:[&::-webkit-scrollbar-thumb]:rounded-full'
        ]
      )}
    >
      {renderedErrorMessage}
    </Text>
  )
}

export default ErrorWell
