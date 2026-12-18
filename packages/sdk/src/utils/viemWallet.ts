import type { AdaptedWallet } from '../types/index.js'
import { LogLevel } from './logger.js'
import { getClient } from '../client.js'
import type { Account, Address, Hex, PublicClient, WalletClient } from 'viem'
import {
  createPublicClient,
  createWalletClient,
  custom,
  fallback,
  hexToBigInt,
  http,
  MethodNotSupportedRpcError,
  TransactionReceiptNotFoundError,
  WaitForTransactionReceiptTimeoutError
} from 'viem'
import { getTransactionCount, waitForTransactionReceipt } from 'viem/actions'

const WALLET_RPC_UNAVAILABLE =
  /rate.?limit|Non-200 status code: '(403|429)'|HTTP client error|\bUnauthorized\b|usage limit|too many errors|upstream unavailable/i
const WALLET_RPC_RETRY_DELAY_MS = 2000

/**
 * True when the wallet's own RPC for the chain refused the request, for example
 * because it is rate limited or its key is no longer authorized.
 */
export const isWalletRpcUnavailableError = (error: any) =>
  WALLET_RPC_UNAVAILABLE.test(
    `${error?.message ?? error} ${error?.cause?.message ?? ''}`
  )

const isWalletLockedError = (error: any) =>
  /controller is locked/i.test(`${error?.message ?? error}`)

// Cache for expensive RPC calls (code, balance, tx count)
interface EOACacheEntry {
  code?: { value: string | undefined; timestamp: number }
  balance?: { value: bigint; timestamp: number }
  txCount?: { value: number; timestamp: number }
}

const CACHE_DURATION_MS = 2 * 60 * 1000 // 2 minutes
const eoaCache = new Map<string, EOACacheEntry>()

function getCacheKey(address: string, chainId: number): string {
  return `${address}-${chainId}`
}

export function isViemWalletClient(
  wallet: WalletClient | AdaptedWallet
): wallet is WalletClient {
  return (
    (wallet as WalletClient).extend !== undefined &&
    (wallet as WalletClient).getPermissions !== undefined
  )
}

export type AdaptViemWalletOptions = {
  /**
   * Skip `wallet.getCapabilities` calls used for EIP-5792 atomic-batch
   * detection and smart-wallet detection. Set this for wallets with a
   * broken `getCapabilities` implementation that hangs or never resolves.
   * When true, execution falls back to sequential transactions.
   */
  disableCapabilitiesCheck?: boolean
}

export const adaptViemWallet = (
  wallet: WalletClient,
  options: AdaptViemWalletOptions = {}
): AdaptedWallet => {
  const { disableCapabilitiesCheck } = options

  // MetaMask refuses some requests while locked instead of asking to unlock,
  // so ask for the accounts, which opens the unlock prompt, then send again
  const unlockAndRetry = async <T>(send: () => Promise<T>) => {
    try {
      return await send()
    } catch (e) {
      if (!isWalletLockedError(e)) {
        throw e
      }
      await wallet.request({ method: 'eth_requestAccounts' })
      return send()
    }
  }

  return {
    vmType: 'evm',
    getChainId: async () => {
      return wallet.getChainId()
    },
    transport: custom(wallet.transport),
    address: async () => {
      let address = wallet.account?.address
      if (!address) {
        ;[address] = await wallet.getAddresses()
      }
      return address
    },
    handleSignMessageStep: async (stepItem) => {
      const client = getClient()
      const signData = stepItem.data?.sign
      let signature: string | undefined
      if (signData) {
        if (signData.signatureKind === 'eip191') {
          client.log(['Execute Steps: Signing with eip191'], LogLevel.Verbose)
          if (signData.message.match(/0x[0-9a-fA-F]{64}/)) {
            // If the message represents a hash, we need to convert it to raw bytes first
            signature = await wallet.signMessage({
              account: wallet.account as Account,
              message: {
                raw: signData.message as Hex
              }
            })
          } else {
            signature = await wallet.signMessage({
              account: wallet.account as Account,
              message: signData.message
            })
          }
        } else if (signData.signatureKind === 'eip712') {
          const signatureData = {
            account: wallet.account as Account,
            domain: signData.domain as any,
            types: signData.types as any,
            primaryType: signData.primaryType,
            message: signData.value
          }
          client.log(
            ['Execute Steps: Signing with eip712', signatureData],
            LogLevel.Verbose
          )
          signature = await wallet.signTypedData(signatureData)
        }
      }
      return signature
    },
    handleSendTransactionStep: async (chainId, stepItem) => {
      const stepData = stepItem.data
      const client = getClient()
      const chain = getClient().chains.find(
        (chain) => chain.id === chainId
      )?.viemChain
      if (!chain) {
        throw 'Chain not found when sending transaction'
      }

      const viemClient = createWalletClient({
        account: wallet.account ?? stepData.from,
        chain,
        transport: custom(wallet.transport, { retryCount: 10, retryDelay: 200 })
      })

      const params = {
        chain,
        data: stepData.data,
        account: wallet.account ?? stepData.from, // use signer.account if it's defined
        to: stepData.to,
        value: hexToBigInt((stepData.value as any) || 0),
        ...(stepData.gas &&
          client.useGasFeeEstimations && {
            gas: hexToBigInt(stepData.gas as any)
          })
      }

      const send = async () => {
        try {
          return await viemClient.sendTransaction({
            ...params,
            ...(stepData.maxFeePerGas &&
              client.useGasFeeEstimations && {
                maxFeePerGas: hexToBigInt(stepData.maxFeePerGas as any)
              }),
            ...(stepData.maxPriorityFeePerGas &&
              client.useGasFeeEstimations && {
                maxPriorityFeePerGas: hexToBigInt(
                  stepData.maxPriorityFeePerGas as any
                )
              })
          })
        } catch (e: any) {
          // Some wallets reject EIP-1559 fee fields on chains they treat as legacy,
          // retry once and let the wallet estimate the fees
          if (!e?.message?.includes('does not support EIP-1559')) {
            throw e
          }
          return await viemClient.sendTransaction(params)
        }
      }

      // The pending nonce from Relay's RPC, read before sending, tells whether a
      // failed send still reached the chain
      const relayChain = client.chains.find((chain) => chain.id === chainId)
      const address =
        typeof params.account === 'string'
          ? params.account
          : params.account?.address
      const getPendingNonce = () =>
        getTransactionCount(
          createPublicClient({
            chain,
            transport: http(relayChain?.httpRpcUrl)
          }),
          { address: address as Address, blockTag: 'pending' }
        ).catch(() => undefined)
      const nonceBeforeSend = getPendingNonce()

      try {
        return await unlockAndRetry(send)
      } catch (e) {
        // A wallet RPC that refused the request may only be briefly rate
        // limited. Send once more, unless the nonce shows a transaction landed.
        if (!isWalletRpcUnavailableError(e)) {
          throw e
        }
        await new Promise((resolve) =>
          setTimeout(resolve, WALLET_RPC_RETRY_DELAY_MS)
        )
        const [before, after] = await Promise.all([
          nonceBeforeSend,
          getPendingNonce()
        ])
        if (before === undefined || after === undefined || after !== before) {
          throw e
        }
        client.log(
          ['Execute Steps: Wallet RPC unavailable, sending again', e],
          LogLevel.Verbose
        )
        return await send()
      }
    },
    handleConfirmTransactionStep: async (
      txHash,
      chainId,
      onReplaced,
      onCancelled,
      signal
    ) => {
      const client = getClient()
      const chain = client.chains.find((chain) => chain.id === chainId)
      const rpcUrl = chain?.httpRpcUrl
      const viemClient = createPublicClient({
        chain: chain?.viemChain,
        transport: wallet.transport
          ? fallback(
              rpcUrl
                ? [http(rpcUrl), custom(wallet.transport), http()]
                : [custom(wallet.transport), http()]
            )
          : fallback([http(rpcUrl), http()]),
        pollingInterval: client.confirmationPollingInterval
      })

      // Lookups throw once aborted, which makes viem stop polling for the receipt
      const abortError = new Error('Transaction confirmation aborted')
      const guard = <T extends (...args: any[]) => any>(fn: T) =>
        ((...args: any[]) => {
          if (signal?.aborted) throw abortError
          return fn(...args)
        }) as T
      const abortableClient = viemClient.extend((c) => ({
        getTransaction: guard<typeof c.getTransaction>(c.getTransaction),
        getTransactionReceipt: guard(c.getTransactionReceipt)
      }))

      try {
        return await Promise.race([
          waitForTransactionReceipt(abortableClient, {
            hash: txHash as Address,
            onReplaced: (replacement) => {
              if (replacement.reason === 'cancelled') {
                onCancelled()
                throw Error('Transaction cancelled')
              }
              onReplaced(replacement.transaction.hash)
            }
          }),
          new Promise<never>((_, reject) =>
            signal?.addEventListener('abort', () => reject(abortError), {
              once: true
            })
          )
        ])
      } catch (error) {
        if (
          !(error instanceof WaitForTransactionReceiptTimeoutError) &&
          !(error instanceof TransactionReceiptNotFoundError)
        ) {
          throw error
        }
        // Check once more whether the transaction was mined before failing
        return await viemClient
          .getTransactionReceipt({ hash: txHash as Address })
          .catch(() => {
            throw error
          })
      }
    },
    switchChain: async (chainId: number) => {
      try {
        await wallet.switchChain({
          id: chainId
        })
        return
      } catch (e: any) {
        if (e && e?.message) {
          if (e.message.includes('does not support the requested chain')) {
            throw new Error('Wallet does not support chain')
          } else if (e.message.includes('rejected')) {
            throw e
          } else if (e.message.includes('already pending')) {
            return
          }
        }
        const client = getClient()
        const chain = client.chains.find((chain) => chain.id === chainId)
        if (!chain) {
          throw 'Chain missing from Relay Client'
        }
        try {
          await wallet.addChain({
            chain: chain?.viemChain!
          })
        } catch (e: any) {
          if (
            e instanceof Error &&
            e.name &&
            e.name === 'InternalRpcError' &&
            e.message.includes('is not a function')
          ) {
            getClient()?.log(
              [
                'Execute Steps: Detected internal RPC Error when adding a chain to the wallet',
                e
              ],
              LogLevel.Verbose
            )
            return
          } else if (e?.code === MethodNotSupportedRpcError.code) {
            // Wallet rejects wallet_addEthereumChain (EIP-1474 code -32004)
            throw new Error('Wallet does not support chain')
          } else {
            throw e
          }
        }
        return
      }
    },
    supportsAtomicBatch: async (chainId) => {
      if (disableCapabilitiesCheck) return false
      if (!wallet.account) return false
      try {
        const capabilities = await wallet.getCapabilities({
          account: wallet.account,
          chainId
        })

        return (
          capabilities?.atomicBatch?.supported ??
          (capabilities.atomic?.status &&
            capabilities.atomic.status === 'supported')
        )
      } catch {
        return false
      }
    },
    handleBatchTransactionStep: async (chainId, items) => {
      const calls = items.map((item) => ({
        to: item.data.to,
        data: item.data.data,
        value: hexToBigInt((item.data.value as any) || 0),
        ...(item.data.maxFeePerGas && {
          maxFeePerGas: hexToBigInt(item.data.maxFeePerGas as any)
        }),
        ...(item.data.maxPriorityFeePerGas && {
          maxPriorityFeePerGas: hexToBigInt(
            item.data.maxPriorityFeePerGas as any
          )
        }),
        ...(item.data.gas && {
          gas: hexToBigInt(item.data.gas as any)
        })
      }))

      const client = getClient()
      const chain = client.chains.find(
        (chain) => chain.id === chainId
      )?.viemChain

      if (!chain) {
        throw 'Chain not found when sending transaction'
      }

      const { id } = await unlockAndRetry(() =>
        wallet.sendCalls({
          chain,
          account: wallet.account as Account,
          calls
        })
      )

      return id
    },
    isEOA: async (
      chainId: number
    ): Promise<{
      isEOA: boolean
      isEIP7702Delegated: boolean
    }> => {
      if (!wallet.account) {
        return {
          isEOA: false,
          isEIP7702Delegated: false
        }
      }

      try {
        const address = wallet.account.address
        const cacheKey = getCacheKey(address, chainId)
        const now = Date.now()
        const cacheEntry: EOACacheEntry = eoaCache.get(cacheKey) ?? {}
        eoaCache.set(cacheKey, cacheEntry)

        const isFresh = <T extends { timestamp: number }>(
          cached: T | undefined
        ): cached is T =>
          cached !== undefined && now - cached.timestamp < CACHE_DURATION_MS

        let publicClient: PublicClient | undefined
        const getPublicClient = () => {
          if (!publicClient) {
            const chain = getClient().chains.find(
              (chain) => chain.id === chainId
            )
            if (!chain) {
              return undefined
            }
            publicClient = createPublicClient({
              chain: chain.viemChain,
              transport: chain.httpRpcUrl ? http(chain.httpRpcUrl) : http()
            })
          }
          return publicClient
        }

        // Always fetch capabilities fresh (wallet-specific, not cacheable)
        const getSmartWalletCapabilities = async () => {
          if (disableCapabilitiesCheck) return false
          let _hasSmartWalletCapabilities = false
          try {
            const capabilities = await wallet.getCapabilities({
              account: wallet.account,
              chainId
            })

            _hasSmartWalletCapabilities = Boolean(
              capabilities?.atomicBatch?.supported ||
                capabilities?.paymasterService?.supported ||
                capabilities?.auxiliaryFunds?.supported ||
                capabilities?.sessionKeys?.supported
            )
          } catch (capabilitiesError) {}
          return _hasSmartWalletCapabilities
        }

        const readCode = (code: string | undefined) => ({
          hasCode: Boolean(code && code !== '0x'),
          isEIP7702Delegated: Boolean(
            code && code.toLowerCase().startsWith('0xef01')
          )
        })

        const getCode = async () => {
          if (isFresh(cacheEntry.code)) {
            return readCode(cacheEntry.code.value)
          }
          const client = getPublicClient()
          if (!client) {
            throw new Error(`Chain ${chainId} not found in relay client`)
          }
          const code = await client.getCode({ address })
          cacheEntry.code = { value: code, timestamp: now }
          return readCode(code)
        }

        const getNativeBalance = async () => {
          if (isFresh(cacheEntry.balance)) {
            return cacheEntry.balance.value
          }
          const client = getPublicClient()
          if (!client) {
            return BigInt(0)
          }
          try {
            const balance = await client.getBalance({ address })
            cacheEntry.balance = { value: balance, timestamp: now }
            return balance
          } catch (error) {
            return BigInt(0)
          }
        }

        const getTransactionCount = async () => {
          if (isFresh(cacheEntry.txCount)) {
            return cacheEntry.txCount.value
          }
          const client = getPublicClient()
          if (!client) {
            return 0
          }
          try {
            const txCount = await client.getTransactionCount({ address })
            cacheEntry.txCount = { value: txCount, timestamp: now }
            return txCount
          } catch (error) {
            return 0
          }
        }

        const [
          hasSmartWalletCapabilitiesResult,
          getCodeResult,
          nativeBalanceResult,
          transactionCountResult
        ] = await Promise.allSettled([
          getSmartWalletCapabilities(),
          getCode(),
          getNativeBalance(),
          getTransactionCount()
        ])

        const hasSmartWalletCapabilities =
          hasSmartWalletCapabilitiesResult.status === 'fulfilled'
            ? hasSmartWalletCapabilitiesResult.value
            : false
        const { hasCode, isEIP7702Delegated } =
          getCodeResult.status === 'fulfilled'
            ? getCodeResult.value
            : { hasCode: false, isEIP7702Delegated: false }
        const nativeBalance =
          nativeBalanceResult.status === 'fulfilled'
            ? nativeBalanceResult.value
            : BigInt(0)
        const transactionCount =
          transactionCountResult.status === 'fulfilled'
            ? transactionCountResult.value
            : 0

        let isSmartWallet =
          hasSmartWalletCapabilities || hasCode || isEIP7702Delegated

        // If balance is zero or transaction count is <= 1, it's likely a smart wallet
        if (nativeBalance === BigInt(0) || transactionCount <= 1) {
          isSmartWallet = true
        }

        return { isEOA: !isSmartWallet, isEIP7702Delegated }
      } catch (error) {
        // On error, default to explicit deposit (isEOA: false) for safety
        return {
          isEOA: false,
          isEIP7702Delegated: false
        }
      }
    }
  }
}
