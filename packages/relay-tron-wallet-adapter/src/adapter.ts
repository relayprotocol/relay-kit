import { TronWeb, utils } from 'tronweb'
import {
  getClient,
  LogLevel,
  TransactionFailedError,
  type AdaptedWallet
} from '@relayprotocol/relay-sdk'

/**
 * Adapts a Tron wallet to work with the Relay SDK
 * @param walletAddress - The public key address of the Tron wallet
 * @param tronWeb - The TronWeb instance for interacting with the Tron network
 * @returns An AdaptedWallet object that conforms to the Relay SDK interface
 */
export const adaptTronWallet = (
  walletAddress: string,
  tronWeb: TronWeb
): AdaptedWallet => {
  const getChainId = async () => {
    return 728126428
  }

  return {
    vmType: 'tvm',
    getChainId,
    address: async () => {
      return walletAddress
    },
    handleSignMessageStep: async () => {
      throw new Error('Message signing not implemented for Tron')
    },
    handleSendTransactionStep: async (_chainId, stepItem) => {
      const client = getClient()

      if (!walletAddress) throw new Error('No wallet address provided')

      const owner = TronWeb.address.fromHex(
        stepItem.data.parameter?.owner_address!
      )
      const ownerHex = TronWeb.address.toHex(owner)
      // Wallets sign with whichever account is active in the app, which can
      // differ from the transaction's owner. Checked before the node call for
      // a clear error, and again before signing in case the user switched.
      const assertActiveAccount = () => {
        const { base58, hex } = tronWeb.defaultAddress ?? {}
        const active = base58 || (hex ? TronWeb.address.fromHex(hex) : '')
        if (active && TronWeb.address.toHex(active) !== ownerHex) {
          throw new Error(
            `Your wallet is signing as ${active}, but this transaction is from ${owner}. Switch to that account in your wallet or reconnect it.`
          )
        }
      }
      assertActiveAccount()

      // TRON node expects hex strings WITHOUT "0x"
      const strip0x = (s: string) => (s.startsWith('0x') ? s.slice(2) : s)

      const body = {
        owner_address: TronWeb.address.toHex(
          stepItem.data.parameter?.owner_address!
        ),
        contract_address: TronWeb.address.toHex(
          stepItem.data.parameter?.contract_address!
        ),
        data: strip0x(stepItem.data.parameter?.data!),
        // Native TRX amount rides in call_value, not calldata
        call_value: stepItem.data.parameter?.call_value ?? 0,
        fee_limit: 30_000_000,
        visible: false
      }

      client.log(['Building Tron Transaction', body], LogLevel.Verbose)

      // 1) Ask the node to build the transaction from raw calldata. Wallets
      // inject their own tronweb, and builds before 5.3 (OKX Wallet ships
      // 5.1) drop calldata passed to triggerSmartContract, so post it directly.
      const res = await tronWeb.fullNode.request<any>(
        'wallet/triggersmartcontract',
        body,
        'post'
      )
      if (!res?.transaction) {
        const reason = res?.result?.message
          ? Buffer.from(res.result.message, 'hex').toString()
          : res?.Error || 'Unknown trigger error'
        throw new Error(`Trigger failed: ${reason}`)
      }
      // Rebuild the transaction from the request with this package's tronweb
      // and refuse a reply that doesn't match it before we sign it.
      if (!utils.transaction.txCheckWithArgs(res.transaction, body, {})) {
        throw new Error('Invalid transaction')
      }

      //2) Send the transaction
      assertActiveAccount()
      const signature = (await tronWeb.trx.sign(res.transaction))?.signature
      // Some wallets expose no active account, and the user can switch while
      // the prompt is open, so only broadcast the owner's own signature over
      // the transaction built above
      let signer: string | undefined
      try {
        if (signature?.length === 1) {
          signer = utils.crypto.ecRecover(res.transaction.txID, signature[0])
        }
      } catch {}
      if (!signer || TronWeb.address.toHex(signer) !== ownerHex) {
        throw new Error(
          `Your wallet signed as ${
            signer ? TronWeb.address.fromHex(signer) : 'another account'
          }, not ${owner}. Switch to that account in your wallet or reconnect it.`
        )
      }
      const signed = { ...res.transaction, signature }
      const receipt = await tronWeb.trx.sendRawTransaction(signed)

      // A rejected broadcast resolves with `result` unset and an error code
      // (e.g. TRANSACTION_EXPIRATION_ERROR) instead of throwing. A duplicate
      // means the node already has this transaction, so it still goes on to
      // confirmation.
      const code = String(receipt?.code ?? '')
      const isDuplicate = code === 'DUP_TRANSACTION_ERROR' || code === '5'
      if (!receipt?.result && !isDuplicate) {
        // `message` is usually hex encoded; when it is not, the decode comes
        // back empty, so fall back to the code.
        const decoded = receipt?.message
          ? Buffer.from(receipt.message, 'hex').toString()
          : ''
        const reason = decoded || code || 'Unknown broadcast error'
        throw new Error(`Broadcast failed: ${reason}`)
      }

      client.log(['Tron Transaction Broadcasted', receipt], LogLevel.Verbose)

      return receipt?.txid || signed?.txID || res.transaction.txID
    },
    handleConfirmTransactionStep: async (txId) => {
      const pollMs = 1500
      const timeoutMs = 90_000
      const targetConfs = 1

      const start = Date.now()
      const getTip = async () =>
        (await tronWeb.trx.getCurrentBlock())?.block_header?.raw_data?.number ??
        0

      while (true) {
        // 1) Ask for the execution receipt (appears once included in a block).
        // Fullnode variant: the solidity node only serves it after solidification (~57s).
        const info = await tronWeb.trx
          .getUnconfirmedTransactionInfo(txId)
          .catch(() => undefined)

        if (info && typeof info.blockNumber === 'number') {
          const tip = await getTip()
          const confirmations = Math.max(0, tip - info.blockNumber + 1)

          // execution result: 'SUCCESS' or an error like 'OUT_OF_ENERGY'
          const result = info.receipt?.result as string | undefined
          const success = result === 'SUCCESS'

          // 2) Return once we have enough confirmations
          if (confirmations >= targetConfs) {
            if (success) {
              return info
            } else {
              throw new TransactionFailedError(
                txId,
                `Transaction reverted: ${result}`
              )
            }
          }
          // Not enough confs yet — keep polling (even if reverted; caller may still want N confs)
        }

        if (Date.now() - start > timeoutMs) {
          throw new Error('Transaction confirmation timed out')
        }

        await new Promise((r) => setTimeout(r, pollMs))
      }
    },
    switchChain: (_chainId: number) => {
      return new Promise((res) => res())
    }
  }
}
