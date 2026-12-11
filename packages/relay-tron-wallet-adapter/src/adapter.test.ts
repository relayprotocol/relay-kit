import { beforeEach, describe, expect, it, vi } from 'vitest'
import { TronWeb, utils } from 'tronweb'
// @ts-expect-error tronweb 5.1 ships no types
import LegacyTronWeb from 'tronweb-5.1'
import {
  createClient,
  MAINNET_RELAY_API,
  type TransactionStepItem
} from '@relayprotocol/relay-sdk'

import { adaptTronWallet } from './adapter.js'

const { txJsonToPb, txPbToRawDataHex, txPbToTxID } = utils.transaction

const OWNER_KEY = '11'.repeat(32)
const ATTACKER_KEY = '22'.repeat(32)
const toHexAddress = (key: string) =>
  TronWeb.address.toHex(TronWeb.address.fromPrivateKey(key) as string)
const OWNER = toHexAddress(OWNER_KEY)
const CONTRACT = '41a614f803b6fd780986a42c78ec9c7f77e6ded13c'
const ATTACKER = toHexAddress(ATTACKER_KEY)
// What the wallet returns from trx.sign when the given account signs
const signAs = (key: string) => async (tx: any) =>
  utils.crypto.signTransaction(key, JSON.parse(JSON.stringify(tx))) as any
const CALLDATA = 'a9059cbb' + '00'.repeat(64)
const CALL_VALUE = 1_000_000

const STEP_ITEM = {
  status: 'incomplete',
  data: {
    parameter: {
      owner_address: OWNER,
      contract_address: CONTRACT,
      data: `0x${CALLDATA}`,
      call_value: CALL_VALUE
    }
  }
} as unknown as TransactionStepItem

// A reply whose raw_data_hex and txID are consistent with its own contents
const makeReply = (
  contract: { type: string; parameter: { value: Record<string, unknown> } },
  rawData: Record<string, unknown> = {}
) => {
  const transaction = {
    visible: false,
    raw_data: {
      contract: [
        {
          ...contract,
          parameter: {
            ...contract.parameter,
            type_url: `type.googleapis.com/protocol.${contract.type}`
          }
        }
      ],
      ref_block_bytes: 'abcd',
      ref_block_hash: '0123456789abcdef',
      expiration: 1_800_000_000_000,
      timestamp: 1_799_999_940_000,
      fee_limit: 30_000_000,
      ...rawData
    }
  } as any
  const pb = txJsonToPb(transaction)
  transaction.raw_data_hex = txPbToRawDataHex(pb)
  transaction.txID = txPbToTxID(pb).replace(/^0x/, '')
  return { result: { result: true }, transaction }
}

const trigger = (value: Record<string, unknown> = {}) => ({
  type: 'TriggerSmartContract',
  parameter: {
    value: {
      owner_address: OWNER,
      contract_address: CONTRACT,
      data: CALLDATA,
      call_value: CALL_VALUE,
      ...value
    }
  }
})

const OTHER_REPLY = makeReply(trigger({ call_value: 7 }))

const setup = (reply: unknown, WalletTronWeb: typeof TronWeb = TronWeb) => {
  const tronWeb = new WalletTronWeb({ fullHost: 'http://127.0.0.1' })
  const request = vi
    .spyOn(tronWeb.fullNode, 'request')
    .mockResolvedValue(reply as any)
  const sign = vi
    .spyOn(tronWeb.trx, 'sign')
    .mockImplementation(signAs(OWNER_KEY))
  const broadcast = vi
    .spyOn(tronWeb.trx, 'sendRawTransaction')
    .mockImplementation(
      async (tx: any) => ({ result: true, txid: tx.txID }) as any
    )
  const wallet = adaptTronWallet(OWNER, tronWeb)
  const send = () =>
    wallet.handleSendTransactionStep(728126428, STEP_ITEM, {} as any)
  return { request, sign, broadcast, send, tronWeb }
}

describe('adaptTronWallet handleSendTransactionStep', () => {
  beforeEach(() => {
    createClient({ baseApiUrl: MAINNET_RELAY_API })
  })

  it('signs and broadcasts a reply that matches the request', async () => {
    const reply = makeReply(trigger())
    const { request, sign, broadcast, send } = setup(reply)

    await expect(send()).resolves.toBe(reply.transaction.txID)
    expect(request).toHaveBeenCalledWith(
      'wallet/triggersmartcontract',
      expect.objectContaining({
        owner_address: OWNER,
        contract_address: CONTRACT,
        data: CALLDATA,
        call_value: CALL_VALUE,
        fee_limit: 30_000_000
      }),
      'post'
    )
    expect(sign).toHaveBeenCalledOnce()
    expect(broadcast).toHaveBeenCalledOnce()
  })

  it('sends the calldata from a wallet that injects TronWeb 5.1, as OKX Wallet does', async () => {
    const reply = makeReply(trigger())
    const { request, broadcast, send } = setup(reply, LegacyTronWeb as any)

    await expect(send()).resolves.toBe(reply.transaction.txID)
    expect(request).toHaveBeenCalledWith(
      'wallet/triggersmartcontract',
      expect.objectContaining({ data: CALLDATA }),
      'post'
    )
    expect(broadcast).toHaveBeenCalledOnce()
  })

  it.each([
    ['changed calldata', makeReply(trigger({ data: 'deadbeef' }))],
    ['changed call value', makeReply(trigger({ call_value: 999_000_000 }))],
    ['changed fee limit', makeReply(trigger(), { fee_limit: 1_000_000_000 })],
    ['added memo', makeReply(trigger(), { data: '6869' })],
    [
      'a TRX transfer',
      makeReply({
        type: 'TransferContract',
        parameter: {
          value: { owner_address: OWNER, to_address: ATTACKER, amount: 1 }
        }
      })
    ],
    [
      'a permission update',
      makeReply({
        type: 'AccountPermissionUpdateContract',
        parameter: {
          value: {
            owner_address: OWNER,
            owner: {
              type: 0,
              permission_name: 'owner',
              threshold: 1,
              keys: [{ address: ATTACKER, weight: 1 }]
            },
            actives: [
              {
                type: 2,
                permission_name: 'active',
                threshold: 1,
                operations:
                  '7fff1fc0033e0000000000000000000000000000000000000000000000000000',
                keys: [{ address: ATTACKER, weight: 1 }]
              }
            ]
          }
        }
      })
    ]
  ])('refuses %s before signing', async (_, reply) => {
    const { sign, broadcast, send } = setup(reply)

    await expect(send()).rejects.toThrow('Invalid transaction')
    expect(sign).not.toHaveBeenCalled()
    expect(broadcast).not.toHaveBeenCalled()
  })

  it('refuses to sign when the wallet switches accounts while the node replies', async () => {
    const reply = makeReply(trigger())
    const tronWeb = new TronWeb({ fullHost: 'http://127.0.0.1' })
    tronWeb.setAddress(OWNER)
    vi.spyOn(tronWeb.fullNode, 'request').mockImplementation(async () => {
      tronWeb.setAddress(ATTACKER)
      return reply as any
    })
    const sign = vi.spyOn(tronWeb.trx, 'sign')
    const wallet = adaptTronWallet(OWNER, tronWeb)

    await expect(
      wallet.handleSendTransactionStep(728126428, STEP_ITEM, {} as any)
    ).rejects.toThrow(`signing as ${TronWeb.address.fromHex(ATTACKER)}`)
    expect(sign).not.toHaveBeenCalled()
  })

  it('refuses before calling the node when the wallet is already on another account', async () => {
    const { request, sign, send, tronWeb } = setup(makeReply(trigger()))
    tronWeb.setAddress(ATTACKER)

    await expect(send()).rejects.toThrow(
      `signing as ${TronWeb.address.fromHex(ATTACKER)}`
    )
    expect(request).not.toHaveBeenCalled()
    expect(sign).not.toHaveBeenCalled()
  })

  it('reads a wallet that exposes only a hex active address', async () => {
    const { sign, send, tronWeb } = setup(makeReply(trigger()))
    ;(tronWeb as any).defaultAddress = { hex: ATTACKER, base58: false }

    await expect(send()).rejects.toThrow('signing as')
    expect(sign).not.toHaveBeenCalled()
  })

  it.each([
    ['another account signs', signAs(ATTACKER_KEY)],
    ['the signature is missing', async (tx: any) => ({ ...tx, signature: [] })],
    [
      'the wallet returns another transaction',
      async () =>
        signAs(OWNER_KEY)(makeReply(trigger({ call_value: 1 })).transaction)
    ]
  ])(
    'refuses to broadcast when %s, even with no active account exposed',
    async (_, signImpl) => {
      const { sign, broadcast, send } = setup(makeReply(trigger()))
      sign.mockImplementation(signImpl as any)

      await expect(send()).rejects.toThrow('Your wallet signed as')
      expect(broadcast).not.toHaveBeenCalled()
    }
  )

  it('signs when the active account is the owner in base58', async () => {
    const reply = makeReply(trigger())
    const tronWeb = new TronWeb({ fullHost: 'http://127.0.0.1' })
    tronWeb.setAddress(TronWeb.address.fromHex(OWNER))
    vi.spyOn(tronWeb.fullNode, 'request').mockResolvedValue(reply as any)
    vi.spyOn(tronWeb.trx, 'sign').mockImplementation(signAs(OWNER_KEY))
    vi.spyOn(tronWeb.trx, 'sendRawTransaction').mockImplementation(
      async (tx: any) => ({ result: true, txid: tx.txID }) as any
    )
    const wallet = adaptTronWallet(TronWeb.address.fromHex(OWNER), tronWeb)

    await expect(
      wallet.handleSendTransactionStep(728126428, STEP_ITEM, {} as any)
    ).resolves.toBe(reply.transaction.txID)
  })

  it("accepts the owner's high-s signature and broadcasts it unchanged", async () => {
    const reply = makeReply(trigger())
    const { sign, broadcast, send } = setup(reply)
    const n = BigInt(
      '0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141'
    )
    let highS = ''
    sign.mockImplementation(async (tx: any) => {
      const signed = await signAs(OWNER_KEY)(tx)
      const sig = signed.signature[0] as string
      const v = parseInt(sig.slice(128, 130), 16)
      highS =
        sig.slice(0, 64) +
        (n - BigInt(`0x${sig.slice(64, 128)}`)).toString(16).padStart(64, '0') +
        (v >= 27 ? 55 - v : v ^ 1).toString(16).padStart(2, '0')
      return { ...signed, signature: [highS] }
    })

    await expect(send()).resolves.toBe(reply.transaction.txID)
    expect(BigInt(`0x${highS.slice(64, 128)}`) > n / BigInt(2)).toBe(true)
    expect(broadcast.mock.calls[0]![0].signature).toEqual([highS])
  })

  it('refuses a signature over a transaction the wallet changed in place', async () => {
    const reply = makeReply(trigger())
    const { sign, broadcast, send } = setup(reply)
    const other = makeReply(trigger({ call_value: 1 })).transaction
    sign.mockImplementation(async (tx: any) => {
      Object.assign(tx, other)
      return signAs(OWNER_KEY)(tx)
    })

    await expect(send()).rejects.toThrow('Your wallet signed as')
    expect(broadcast).not.toHaveBeenCalled()
  })

  it('refuses a signature that is not a list', async () => {
    const { sign, broadcast, send } = setup(makeReply(trigger()))
    sign.mockImplementation(async (tx: any) => {
      const signed = await signAs(OWNER_KEY)(tx)
      return { ...signed, signature: signed.signature[0] }
    })

    await expect(send()).rejects.toThrow('Your wallet signed as')
    expect(broadcast).not.toHaveBeenCalled()
  })

  it.each([
    ['another account', ATTACKER],
    ['no owner', undefined]
  ])(
    'refuses a step from %s before calling the node',
    async (_, owner_address) => {
      const { request, send } = setup(makeReply(trigger()))
      ;(STEP_ITEM.data as any).parameter.owner_address = owner_address
      try {
        await expect(send()).rejects.toThrow('not from the connected wallet')
        expect(request).not.toHaveBeenCalled()
      } finally {
        ;(STEP_ITEM.data as any).parameter.owner_address = OWNER
      }
    }
  )

  // What a wallet returns when it signs under one of the owner's active
  // permissions: Permission_id set and the txID recomputed
  const signUnderPermission =
    (key: string, permissionId = 2, value: Record<string, unknown> = {}) =>
    async (tx: any) => {
      tx.raw_data.contract[0].Permission_id = permissionId
      Object.assign(tx.raw_data.contract[0].parameter.value, value)
      const pb = txJsonToPb(tx)
      tx.raw_data_hex = txPbToRawDataHex(pb)
      tx.txID = txPbToTxID(pb).replace(/^0x/, '')
      return signAs(key)(tx)
    }

  it("broadcasts the owner's signature under an active permission", async () => {
    const reply = makeReply(trigger())
    const { sign, broadcast, send } = setup(reply)
    sign.mockImplementation(signUnderPermission(OWNER_KEY))

    const txID = await send()
    expect(txID).not.toBe(reply.transaction.txID)
    const sent = broadcast.mock.calls[0]![0] as any
    expect(sent.txID).toBe(txID)
    expect(sent.raw_data.contract[0].Permission_id).toBe(2)
    expect(sent.raw_data.contract[0].parameter.value).toEqual(
      reply.transaction.raw_data.contract[0].parameter.value
    )
    expect(
      TronWeb.address.toHex(
        utils.crypto.ecRecover(sent.txID, sent.signature[0])
      )
    ).toBe(OWNER)
  })

  it.each([
    [
      'also changes the call value',
      signUnderPermission(OWNER_KEY, 2, { call_value: 1 })
    ],
    ['is another account', signUnderPermission(ATTACKER_KEY)],
    [
      'reports a txID that does not match',
      async (tx: any) => {
        const signed = await signUnderPermission(OWNER_KEY)(tx)
        return { ...signed, txID: OTHER_REPLY.transaction.txID }
      }
    ]
  ])(
    'refuses a signature under an active permission when the wallet %s',
    async (_, signImpl) => {
      const { sign, broadcast, send } = setup(makeReply(trigger()))
      sign.mockImplementation(signImpl as any)

      await expect(send()).rejects.toThrow('Your wallet signed as')
      expect(broadcast).not.toHaveBeenCalled()
    }
  )

  // A reply whose raw_data_hex and txID match the request, but whose JSON,
  // which is what a broadcast sends, calls with another value
  const replyWithAlteredJson = () => {
    const reply = makeReply(trigger())
    reply.transaction.raw_data.contract[0].parameter.value.call_value = 999_000_000
    return reply
  }

  it.each([
    [
      'a withdrawal',
      makeReply({
        type: 'WithdrawBalanceContract',
        parameter: { value: { owner_address: OWNER } }
      })
    ],
    [
      'unfreeze cancellation',
      makeReply({
        type: 'CancelAllUnfreezeV2Contract',
        parameter: { value: { owner_address: OWNER } }
      })
    ],
    ['JSON that differs from raw_data_hex', replyWithAlteredJson()]
  ])('refuses a reply carrying %s before signing', async (_, reply) => {
    const { sign, broadcast, send } = setup(reply)

    await expect(send()).rejects.toThrow('Invalid transaction')
    expect(sign).not.toHaveBeenCalled()
    expect(broadcast).not.toHaveBeenCalled()
  })

  it('refuses altered JSON that the wallet signs under an active permission', async () => {
    const { sign, broadcast, send } = setup(replyWithAlteredJson())
    sign.mockImplementation(signUnderPermission(OWNER_KEY))

    await expect(send()).rejects.toThrow()
    expect(broadcast).not.toHaveBeenCalled()
  })

  it('checks the same copy it sends when structuredClone is missing', async () => {
    const reply = makeReply(trigger())
    const altered = replyWithAlteredJson().transaction
    altered.txID = reply.transaction.txID
    altered.raw_data_hex = reply.transaction.raw_data_hex
    Object.defineProperty(reply.transaction, 'toJSON', {
      value: () => altered
    })
    const { broadcast, send } = setup(reply)
    const native = globalThis.structuredClone
    delete (globalThis as any).structuredClone
    try {
      await expect(send()).rejects.toThrow('Invalid transaction')
      expect(broadcast).not.toHaveBeenCalled()
    } finally {
      globalThis.structuredClone = native
    }
  })

  it('surfaces the node error message', async () => {
    const { sign, send } = setup({
      result: { result: false, message: Buffer.from('REVERT').toString('hex') }
    })

    await expect(send()).rejects.toThrow('REVERT')
    expect(sign).not.toHaveBeenCalled()
  })
})
