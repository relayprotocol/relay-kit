import { TronWeb, utils } from 'tronweb'
import {
  getClient,
  LogLevel,
  safeStructuredClone,
  TransactionFailedError,
  type AdaptedWallet
} from '@relayprotocol/relay-sdk'

const SECP256K1_N = BigInt(
  '0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141'
)

// Java-Tron accepts high-s signatures, which older wallet builds produce about
// half the time but tronweb 6 refuses to recover, so recover from the
// equivalent low-s form
const toLowS = (signature: string) => {
  const sig = signature.replace(/^0x/, '')
  const v = parseInt(sig.slice(128, 130), 16)
  if (!/^[0-9a-fA-F]{130}$/.test(sig) || ![0, 1, 27, 28].includes(v)) {
    throw new Error('Malformed signature')
  }
  const s = BigInt(`0x${sig.slice(64, 128)}`)
  if (s <= SECP256K1_N / BigInt(2)) return sig
  const flipped = v >= 27 ? 55 - v : v ^ 1
  return (
    sig.slice(0, 64) +
    (SECP256K1_N - s).toString(16).padStart(64, '0') +
    flipped.toString(16).padStart(2, '0')
  )
}

// A node reply is checked field by field only for the contract type it names,
// so refuse anything but a single smart contract call
const isSingleTrigger = (transaction: any) => {
  const contract = transaction?.raw_data?.contract
  return (
    transaction.visible !== true &&
    Array.isArray(contract) &&
    contract.length === 1 &&
    contract[0]?.type === 'TriggerSmartContract' &&
    contract[0]?.parameter?.type_url ===
      'type.googleapis.com/protocol.TriggerSmartContract'
  )
}

// The JSON a broadcast sends must match both the request and its own
// raw_data_hex and txID, which are all a signature covers
const matchesRequest = (transaction: any, args: Record<string, unknown>) =>
  isSingleTrigger(transaction) &&
  utils.transaction.txCheck(transaction) &&
  utils.transaction.txCheckWithArgs(transaction, args, {})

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

      const ownerAddress = stepItem.data.parameter?.owner_address
      if (
        !ownerAddress ||
        TronWeb.address.toHex(ownerAddress) !==
          TronWeb.address.toHex(walletAddress)
      ) {
        throw new Error('This transaction is not from the connected wallet')
      }
      const owner = TronWeb.address.fromHex(ownerAddress)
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
        owner_address: ownerHex,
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
      // Copy the reply to plain data once, then check, sign and broadcast only
      // that copy, so what is checked is what is sent
      const checked = safeStructuredClone(res.transaction)
      // Rebuild the transaction from the request with this package's tronweb
      // and refuse a reply that doesn't match it before we sign it.
      if (!matchesRequest(checked, body)) {
        throw new Error('Invalid transaction')
      }

      //2) Send the transaction
      assertActiveAccount()
      // The wallet gets a copy, so it can't change the transaction checked above
      const walletSigned = await tronWeb.trx.sign(safeStructuredClone(checked))
      const sig =
        Array.isArray(walletSigned?.signature) &&
        walletSigned.signature.length === 1 &&
        typeof walletSigned.signature[0] === 'string'
          ? (walletSigned.signature[0] as string)
          : undefined
      const recoverSigner = (txID: string) => {
        try {
          if (sig) return utils.crypto.ecRecover(txID, toLowS(sig))
        } catch {}
        return undefined
      }
      // Some wallets expose no active account, and the user can switch while
      // the prompt is open, so only broadcast the owner's own signature over
      // the transaction built above
      let transaction = checked
      let signer = recoverSigner(transaction.txID)
      // Some wallets sign under one of the owner's active permissions, which
      // sets Permission_id and so changes the txID. Accept that one change by
      // rebuilding the checked transaction from the request with it, never the
      // wallet's copy. Active permissions are numbered from 2.
      const permissionId = walletSigned?.raw_data?.contract?.[0]?.Permission_id
      if (
        (!signer || TronWeb.address.toHex(signer) !== ownerHex) &&
        Number.isInteger(permissionId) &&
        permissionId >= 2 &&
        permissionId <= 0x7fffffff
      ) {
        const args = { ...body, Permission_id: permissionId }
        const rawData = safeStructuredClone(checked.raw_data)
        rawData.contract[0].Permission_id = permissionId
        const pb = utils.transaction.txJsonToPbWithArgs(
          { ...checked, raw_data: rawData },
          args,
          {}
        )
        const rebuilt = {
          ...checked,
          raw_data: rawData,
          raw_data_hex: utils.transaction.txPbToRawDataHex(pb),
          txID: utils.transaction.txPbToTxID(pb).replace(/^0x/, '')
        }
        if (
          matchesRequest(rebuilt, args) &&
          String(walletSigned.txID).replace(/^0x/, '') === rebuilt.txID
        ) {
          transaction = rebuilt
          signer = recoverSigner(rebuilt.txID)
        }
      }
      if (!signer || TronWeb.address.toHex(signer) !== ownerHex) {
        throw new Error(
          `Your wallet signed as ${
            signer ? TronWeb.address.fromHex(signer) : 'another account'
          }, not ${owner}. Switch to that account in your wallet or reconnect it.`
        )
      }
      const signed = { ...transaction, signature: [sig] }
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

      return receipt?.txid || signed.txID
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
