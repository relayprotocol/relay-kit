import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import _axios from 'axios'
import { axios } from '../axios'
import { createClient } from '../../client'
import { executeBridge } from '../../../tests/data/executeBridge'
import { executeSteps } from '.'
import { MAINNET_RELAY_API } from '../../constants/servers'
import {
  http,
  HttpRequestError,
  WaitForTransactionReceiptTimeoutError
} from 'viem'
import { TransactionFailedError } from '../../errors'
import {
  mainnet,
  base,
  zora,
  optimism,
  arbitrum,
  arbitrumNova
} from 'viem/chains'
import { convertViemChainToRelayChain } from '../../utils/chain'
import { executeBridgeAuthorize } from '../../../tests/data/executeBridgeAuthorize'
import type { ChainVM, Execute } from '../../types'
import { postSignatureExtraSteps } from '../../../tests/data/postSignatureExtraSteps'
import { swapWithApproval } from '../../../tests/data/swapWithApproval'
import { swapWithZeroResetApproval } from '../../../tests/data/swapWithZeroResetApproval'
import { adaptViemWallet } from '../viemWallet'
import { sameChainDeposit } from '../../../tests/data/sameChainDeposit'

const viemChains = [mainnet, base, zora, optimism, arbitrum, arbitrumNova]
const relayChains = viemChains.map(convertViemChainToRelayChain)

const waitForTransactionReceiptMock = vi.fn().mockResolvedValue({
  blobGasPrice: 100n,
  blobGasUsed: 50n,
  blockHash: '0x123456789',
  blockNumber: 123n,
  contractAddress: '0x987654321',
  cumulativeGasUsed: 500n,
  effectiveGasPrice: 200n,
  from: '0x111111111',
  gasUsed: 300n,
  logs: [],
  logsBloom: '0xabcdef',
  root: '0x987654321',
  status: 'success',
  to: '0x222222222',
  transactionHash: '0x333333333',
  transactionIndex: 1,
  type: 'eip1559'
})

let lastCreatedWalletClient: any

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

vi.mock('viem/actions', async (importOriginal) => ({
  ...(await importOriginal<typeof import('viem/actions')>()),
  waitForTransactionReceipt: (_client: any, args: any) =>
    waitForTransactionReceiptMock(args)
}))

vi.mock('viem', async () => {
  const viem = await vi.importActual('viem')

  return {
    ...viem,
    createPublicClient: (args: any) => {
      //@ts-ignore
      const client = viem.createPublicClient(args)
      client.getBlockNumber = () => {
        return new Promise((resolve) => {
          resolve(1n)
        })
      }
      return client
    },
    createWalletClient: (args: any) => {
      console.log('CREATING WALLET CLIENT')
      //@ts-ignore
      const client = viem.createWalletClient(args)
      client.sendTransaction = vi.fn().mockResolvedValue('0x')
      lastCreatedWalletClient = client
      return client
    }
  }
})

let bridgeData: Execute = JSON.parse(JSON.stringify(executeBridge))
let swapData: Execute = JSON.parse(JSON.stringify(swapWithApproval))

let wallet = {
  vmType: 'evm' as ChainVM,
  getChainId: () => Promise.resolve(1),
  transport: http(mainnet.rpcUrls.default.http[0]),
  address: () => Promise.resolve('0x'),
  handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
  handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
  handleConfirmTransactionStep: vi.fn().mockResolvedValue('0x'),
  switchChain: vi.fn().mockResolvedValue('0x'),
  supportsAtomicBatch: vi.fn().mockResolvedValue(false),
  handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
}

let client = createClient({
  baseApiUrl: MAINNET_RELAY_API,
  chains: relayChains
})

let axiosRequestSpy: ReturnType<typeof mockAxiosRequest>
let axiosPostSpy: ReturnType<typeof mockAxiosPost>

const mockAxiosRequest = () => {
  return vi.spyOn(axios, 'request').mockImplementation((config) => {
    if (config.url?.includes('/intents/status')) {
      return Promise.resolve({
        data: { status: 'success', txHashes: ['0x'] },
        status: 200
      })
    }
    if (
      config.url?.includes('transactions/index') ||
      config.url?.includes('/transactions/single') ||
      config.url?.includes('/execute/permits')
    ) {
      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    }
    return Promise.reject(new Error('Unexpected URL'))
  })
}

const mockAxiosPost = () => {
  return vi.spyOn(axios, 'post').mockImplementation((url, data, config) => {
    return Promise.resolve({
      data: {
        results: [
          {
            message: 'string',
            orderId: 'string',
            orderIndex: 0,
            crossPostingOrderId: 'string',
            crossPostingOrderStatus: 'string'
          }
        ]
      },
      status: 200,
      statusText: '200',
      headers: {},
      config: {},
      request: null
    })
  })
}

describe('Should test the executeSteps method.', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetAllMocks()
    axiosRequestSpy = mockAxiosRequest()
    axiosPostSpy = mockAxiosPost()
    bridgeData = JSON.parse(JSON.stringify(executeBridge))
    swapData = JSON.parse(JSON.stringify(swapWithApproval))
    wallet = {
      vmType: 'evm',
      getChainId: () => Promise.resolve(1),
      transport: http(mainnet.rpcUrls.default.http[0]),
      address: () => Promise.resolve('0x'),
      handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
      handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
      handleConfirmTransactionStep: vi.fn().mockResolvedValue('0x'),
      switchChain: vi.fn().mockResolvedValue('0x'),
      supportsAtomicBatch: vi.fn().mockResolvedValue(false),
      handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
    }
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains
    })
  })

  it('Should throw: Unable to find chain error.', async () => {
    await expect(
      executeSteps(12345, {}, wallet, () => {}, {} as Execute)
    ).rejects.toThrow('Unable to find chain')
  })

  it('Should throw: Current chain id does not match expected', async () => {
    wallet.getChainId = () => Promise.resolve(8453)

    await expect(
      executeSteps(
        8453,
        {},
        wallet,
        ({ steps, fees, breakdown, details }) => {},
        bridgeData,
        undefined
      )
    ).rejects.toThrow(
      'Current chain id: 8453 does not match expected chain id: 1'
    )
  })

  it('Should execute sendTransaction method with correct parameters.', async () => {
    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      undefined
    )

    expect(wallet.handleSignMessageStep).not.toHaveBeenCalled()
    expect(wallet.handleSendTransactionStep).toHaveBeenCalled()
    expect(wallet.handleSendTransactionStep).toHaveBeenCalledWith(
      1,
      expect.objectContaining({
        data: expect.objectContaining({
          from: '0x03508bB71268BBA25ECaCC8F620e01866650532c',
          to: '0xa5f565650890fba1824ee0f21ebbbf660a179934',
          data: '0x01a25f8d',
          value: '1001599368867232',
          maxFeePerGas: '19138328136',
          maxPriorityFeePerGas: '3244774195',
          chainId: 1
        })
      }),
      expect.any(Object)
    )
  })

  it('Should handle onProgress states correctly', async () => {
    const onProgress = vi.fn()

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        onProgress(
          steps[0]?.items?.[0].progressState,
          steps[0]?.items?.[0].txHashes,
          steps[0]?.items?.[0].internalTxHashes
        )
      },
      bridgeData,
      undefined
    )

    const statusUpdates = onProgress.mock.calls.flatMap((call) => call[0])
    const txHashes = onProgress.mock.calls.flatMap((call) => call[1])

    expect(statusUpdates).toContain('confirming')
    expect(statusUpdates).toContain('complete')

    expect(txHashes).toContainEqual({ txHash: '0x', chainId: 1 })

    // Check if the last status update is 'complete'
    expect(statusUpdates[statusUpdates.length - 1]).toBe('complete')
  })

  it('Should pass in gas as 100.', async () => {
    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      {
        deposit: {
          gasLimit: '100'
        }
      }
    )

    expect(wallet.handleSendTransactionStep).toHaveBeenCalledWith(
      1,
      expect.objectContaining({
        data: expect.objectContaining({
          from: '0x03508bB71268BBA25ECaCC8F620e01866650532c',
          to: '0xa5f565650890fba1824ee0f21ebbbf660a179934',
          data: '0x01a25f8d',
          value: '1001599368867232',
          maxFeePerGas: '19138328136',
          maxPriorityFeePerGas: '3244774195',
          gas: '100',
          chainId: 1
        })
      }),
      expect.any(Object)
    )
  })

  it('Should throw: Transaction hash not returned from handleSendTransactionStep method', async () => {
    wallet.handleSendTransactionStep = vi.fn().mockResolvedValue(null)

    await expect(
      executeSteps(1, {}, wallet, ({ steps }) => {}, bridgeData, undefined)
    ).rejects.toThrow(
      'Transaction hash not returned from handleSendTransactionStep method'
    )
  })

  it('Should throw: Deposit Tx Timeout', async () => {
    vi.spyOn(axios, 'request').mockRestore()
    vi.spyOn(axios, 'request').mockClear()
    vi.spyOn(axios, 'request').mockReset()
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('intents/status')) {
        return new Promise((resolve) => {
          resolve({
            data: { status: 'waiting' },
            status: 200
          })
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      pollingInterval: 50,
      maxPollingAttemptsBeforeTimeout: 1,
      chains: relayChains
    })

    wallet.handleConfirmTransactionStep = vi.fn().mockResolvedValue(null)

    await expect(
      executeSteps(
        1,
        {},
        wallet,
        ({ steps, fees, breakdown, details }) => {},
        bridgeData,
        undefined
      )
    ).rejects.toThrow(
      `Deposit transaction with hash '0x' and request id '0xabc' is pending after 1 attempt(s).`
    )
    vi.spyOn(axios, 'request').mockRestore()
    vi.spyOn(axios, 'request').mockClear()
    vi.spyOn(axios, 'request').mockReset()
  })

  it('Should stop waiting on the receipt once polling reports the deposit', async () => {
    let status = 'depositing'
    vi.spyOn(axios, 'request').mockImplementation((config) =>
      Promise.resolve({
        data: {
          status: config.url?.includes('intents/status') ? status : 'success'
        },
        status: 200
      })
    )
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      pollingInterval: 10,
      maxPollingAttemptsBeforeTimeout: 100,
      chains: relayChains
    })
    wallet.handleConfirmTransactionStep = vi.fn(() => new Promise(() => {}))

    const execution = executeSteps(1, {}, wallet, () => {}, bridgeData)

    await vi.waitFor(() =>
      expect(
        vi.mocked(wallet.handleConfirmTransactionStep).mock.calls[0]?.[4]
          ?.aborted
      ).toBe(true)
    )
    status = 'success'
    const result = await execution
    expect(result.steps[0].items?.[0].status).toBe('complete')
    vi.spyOn(axios, 'request').mockRestore()
  })

  it('Should throw: TransactionConfirmationError', async () => {
    vi.spyOn(axios, 'request').mockRestore()
    vi.spyOn(axios, 'request').mockClear()
    vi.spyOn(axios, 'request').mockReset()
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('intents/status')) {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: { status: 'pending' },
              status: 200
            })
          }, 500)
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    wallet.handleConfirmTransactionStep = vi.fn().mockResolvedValue({
      status: 'reverted',
      gasUsed: 1
    })
    await expect(
      executeSteps(
        1,
        {},
        wallet,
        ({ steps, fees, breakdown, details }) => {},
        bridgeData,
        undefined
      )
    )
      .rejects.toThrow(`Transaction Reverted`)
      .catch((error) => {
        expect(error.receipt).toBe({
          status: 'reverted',
          gasUsed: 1
        })
      })
    vi.spyOn(axios, 'request').mockRestore()
    vi.spyOn(axios, 'request').mockClear()
    vi.spyOn(axios, 'request').mockReset()
  })

  it.each([
    [
      'times out',
      8453,
      new WaitForTransactionReceiptTimeoutError({ hash: '0x' })
    ],
    [
      'is rate limited (Bitcoin destination)',
      8253038,
      new HttpRequestError({ url: 'https://rpc', status: 429 })
    ]
  ])(
    'Should succeed when the receipt wait %s but the status check later succeeds',
    async (_, destinationChainId, receiptError) => {
      bridgeData.details!.currencyOut!.currency!.chainId = destinationChainId
      let statusChecks = 0
      vi.spyOn(axios, 'request').mockImplementation((config) => {
        if (config.url?.includes('intents/status') && statusChecks++ < 2) {
          return Promise.resolve({ data: { status: 'waiting' }, status: 200 })
        }
        return Promise.resolve({
          data: { status: 'success', txHashes: ['0x'] },
          status: 200
        })
      })
      client = createClient({
        baseApiUrl: MAINNET_RELAY_API,
        pollingInterval: 50,
        maxPollingAttemptsBeforeTimeout: 10,
        chains: relayChains
      })
      wallet.handleConfirmTransactionStep = vi
        .fn()
        .mockRejectedValue(receiptError)

      const result = await executeSteps(
        1,
        {},
        wallet,
        () => {},
        bridgeData,
        undefined
      )
      expect(statusChecks).toBeGreaterThan(2)
      expect(result.steps[0].items?.[0]).toMatchObject({
        status: 'complete',
        checkStatus: 'success'
      })
      expect(result.steps[0].items?.[0].error).toBeUndefined()
    }
  )

  it('Should fail right away when the wallet reports the transaction failed', async () => {
    let statusChecks = 0
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('intents/status')) {
        statusChecks++
        return Promise.resolve({ data: { status: 'waiting' }, status: 200 })
      }
      return Promise.resolve({ data: { status: 'success' }, status: 200 })
    })
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      pollingInterval: 50,
      maxPollingAttemptsBeforeTimeout: 10,
      chains: relayChains
    })
    wallet.handleConfirmTransactionStep = vi
      .fn()
      .mockRejectedValue(
        new TransactionFailedError('0x', 'Transaction failed: InstructionError')
      )

    await expect(
      executeSteps(1, {}, wallet, () => {}, bridgeData, undefined)
    ).rejects.toThrow('Transaction failed: InstructionError')
    expect(statusChecks).toBeLessThan(10)
  })

  it('Should throw: Solver Status Timeout when Relay saw the deposit before the receipt', async () => {
    vi.spyOn(axios, 'request').mockImplementation((config) =>
      Promise.resolve({
        data: {
          status: config.url?.includes('intents/status')
            ? 'depositing'
            : 'success'
        },
        status: 200
      })
    )
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      pollingInterval: 10,
      maxPollingAttemptsBeforeTimeout: 2,
      chains: relayChains
    })
    wallet.handleConfirmTransactionStep = vi.fn(() => new Promise(() => {}))

    await expect(
      executeSteps(1, {}, wallet, () => {}, bridgeData, undefined)
    ).rejects.toThrow(
      `Failed to receive a successful response for solver status check with hash '0x' and request id '0xabc' after 2 attempt(s).`
    )
    vi.spyOn(axios, 'request').mockRestore()
  })

  it('Should throw: Solver Status Timeout', async () => {
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      pollingInterval: 50,
      maxPollingAttemptsBeforeTimeout: 1,
      chains: relayChains
    })

    vi.spyOn(axios, 'request').mockRestore()
    vi.spyOn(axios, 'request').mockClear()
    vi.spyOn(axios, 'request').mockReset()
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('intents/status')) {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: { status: 'waiting' },
              status: 200
            })
          }, 500)
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })

    await expect(
      executeSteps(
        1,
        {},
        wallet,
        ({ steps, fees, breakdown, details }) => {},
        bridgeData,
        undefined
      )
    ).rejects.toThrow(
      `Failed to receive a successful response for solver status check with hash '0x' and request id '0xabc' after 1 attempt(s).`
    )

    vi.spyOn(axios, 'request').mockRestore()
    vi.spyOn(axios, 'request').mockClear()
    vi.spyOn(axios, 'request').mockReset()
  })

  it('Should post to solver', async () => {
    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      undefined
    )

    expect(axios.request).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining('transactions/index')
      })
    )
  })

  it('Should handle request failure to transactions/index and still process transaction', async () => {
    const axiosRequestSpy = vi
      .spyOn(axios, 'request')
      .mockImplementationOnce((config) => {
        if (config.url?.includes('transactions/index')) {
          return Promise.resolve({
            data: { status: 'failure' },
            status: 200
          })
        }

        return Promise.resolve({
          data: { status: 'success' },
          status: 200
        })
      })

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      undefined
    )

    expect(axiosRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining('transactions/index')
      })
    )

    expect(wallet.handleSendTransactionStep).toHaveBeenCalled()
  })

  it('Should handle step with id of "approve" by waiting on receipt before polling for confirmation', async () => {
    const axiosRequestSpy = vi.spyOn(axios, 'request')

    client.logLevel = 4

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      swapData,
      undefined
    )

    const waitForTransactionReceiptCallIndex =
      wallet.handleConfirmTransactionStep.mock.invocationCallOrder[0]
    const pollForConfirmationCallIndex = axiosRequestSpy.mock.calls.findIndex(
      (call) => call[0].url?.includes('/intents/status')
    )

    expect(waitForTransactionReceiptCallIndex).toBeLessThan(
      axiosRequestSpy.mock.invocationCallOrder[pollForConfirmationCallIndex]
    )
    expect(wallet.handleConfirmTransactionStep).toHaveBeenCalledTimes(2)
  })

  it('Should await tx and poll in series', async () => {
    const axiosRequestSpy = vi
      .spyOn(axios, 'request')
      .mockImplementation(async (config) => {
        await delay(100)
        return Promise.resolve({
          data: { status: 'success' },
          status: 200
        })
      })

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      undefined
    )

    const waitForTransactionReceiptCallIndex =
      wallet.handleConfirmTransactionStep.mock.invocationCallOrder[0]
    const pollForConfirmationCallIndices = axiosRequestSpy.mock.calls
      .filter((call) => call[0].url?.includes('/intents/status'))
      .map((call, index) => axiosRequestSpy.mock.invocationCallOrder[index])

    expect(Math.min(...pollForConfirmationCallIndices)).toBeLessThan(
      waitForTransactionReceiptCallIndex
    )
  })

  it('Should log an error in a later step once', async () => {
    wallet.handleSendTransactionStep = vi
      .fn()
      .mockResolvedValueOnce('0x')
      .mockRejectedValueOnce(new Error('Swap step failed'))
    const logSpy = vi.spyOn(client, 'log')

    await expect(
      executeSteps(1, {}, wallet, () => {}, swapData, undefined)
    ).rejects.toThrow('Swap step failed')

    expect(wallet.handleSendTransactionStep).toHaveBeenCalledTimes(2)
    const errorLogs = logSpy.mock.calls.filter(
      ([message]) => message[0] === 'Execute Steps: An error occurred'
    )
    expect(errorLogs).toHaveLength(1)
    expect(errorLogs[0][0][1]).toMatchObject({ message: 'Swap step failed' })
  })
})

describe('Should test a signature step.', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetAllMocks()
    vi.restoreAllMocks()
    axiosRequestSpy = mockAxiosRequest()
    axiosPostSpy = mockAxiosPost()
    bridgeData = JSON.parse(JSON.stringify(executeBridgeAuthorize))
    wallet = {
      vmType: 'evm' as ChainVM,
      getChainId: () => Promise.resolve(1),
      transport: http(mainnet.rpcUrls.default.http[0]),
      address: () => Promise.resolve('0x'),
      handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
      handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
      handleConfirmTransactionStep: vi.fn().mockResolvedValue('0x'),
      switchChain: vi.fn().mockResolvedValue('0x'),
      supportsAtomicBatch: vi.fn().mockResolvedValue(false),
      handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
    }
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains
    })
  })

  it("Detect progressState moved to 'signing'", async () => {
    wallet.handleSignMessageStep = vi.fn().mockImplementation(() => {
      return new Promise((resolve, reject) => {})
    })
    let signingStep: Execute['steps']['0'] | undefined
    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        signingStep = steps.find((step) =>
          step.items?.find(
            (item) =>
              item.status == 'incomplete' && item.progressState == 'signing'
          )
        )
      },
      bridgeData,
      undefined
    )
    await vi.waitFor(
      () => {
        if (!signingStep) {
          throw 'Waiting on signingStep'
        }
      },
      {
        timeout: 5000,
        interval: 100
      }
    )
    expect(signingStep?.items?.[0].progressState).toBe('signing')
  })
  it('Detects that handleSignMessageStep was called', async () => {
    wallet.handleSignMessageStep = vi.fn().mockImplementation((args) => {
      return new Promise((resolve, reject) => {})
    })
    executeSteps(1, {}, wallet, () => {}, bridgeData, undefined)
    await vi.waitFor(
      () => {
        if (!wallet.handleSignMessageStep.mock.calls.length) {
          throw 'Waiting for handleSignMessageStep to be called'
        }
      },
      {
        timeout: 5000,
        interval: 100
      }
    )

    const step = bridgeData.steps.find((step) =>
      step.items?.find((item) => item.status === 'incomplete')
    )

    expect(wallet.handleSignMessageStep).toHaveBeenCalledWith(
      step?.items?.[0],
      step
    )
  })
  it('Should post a signature', async () => {
    const signatureStep = bridgeData.steps.find(
      (step) => step.kind === 'signature'
    )
    const signatureStepItem: NonNullable<Execute['steps']['0']['items']>['0'] =
      signatureStep?.items?.[0] as any
    const endpoint = signatureStepItem.data.post.endpoint
    const body = signatureStepItem.data.post.body

    let progressStateSetToPosting = false

    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        const signatureStep = steps.find((step) => step.kind === 'signature')
        const signatureStepItem = signatureStep?.items?.[0]
        if (signatureStepItem?.progressState === 'posting') {
          progressStateSetToPosting = true
        }
      },
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      const postingDataRequest = axiosRequestSpy.mock.calls.find((call) =>
        call[0].url?.includes(endpoint)
      )
      if (!postingDataRequest || !progressStateSetToPosting) {
        throw 'Waiting for signature post request'
      }
    })

    expect(axios.request).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining(endpoint),
        data: expect.stringMatching(JSON.stringify(body))
      })
    )
    expect(progressStateSetToPosting).toBeTruthy()
  })
  it('Should append new steps returned in posted response', async () => {
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('/execute/permits')) {
        return Promise.resolve({
          data: { status: 'success', steps: postSignatureExtraSteps },
          status: 200
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    let progressSteps: Execute['steps']
    let extraStep: Execute['steps'][0] | undefined
    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        progressSteps = steps
      },
      bridgeData,
      undefined
    )

    await vi.waitFor(
      () => {
        extraStep = progressSteps.find(
          (step) => step.action === postSignatureExtraSteps[0].action
        )
        if (!extraStep) {
          throw 'Waiting for extra step to be appended'
        }
      },
      { interval: 100, timeout: 5000 }
    )

    expect(extraStep?.action).toBe(postSignatureExtraSteps[0].action)
  })
  it('Should append orderData returned in posted response', async () => {
    const results = [
      {
        crossPostingOrderId: '0xabc',
        orderId: '0x123',
        orderIndex: 1
      }
    ]
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('/execute/permits')) {
        return Promise.resolve({
          data: { status: 'success', results },
          status: 200
        })
      }
      if (config.url?.includes('/intents/status')) {
        return Promise.resolve({
          data: { status: 'success', txHashes: ['0x'] },
          status: 200
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    let signatureStepItemOrderData:
      | NonNullable<Execute['steps']['0']['items']>['0']['orderData']
      | undefined
    await executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        if (!signatureStepItemOrderData) {
          signatureStepItemOrderData = steps.find(
            (step) => step.kind === 'signature'
          )?.items?.[0].orderData
        }
      },
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      if (!signatureStepItemOrderData) {
        throw 'Waiting for orderData'
      }
      return true
    })

    expect(signatureStepItemOrderData).toStrictEqual(results)
  })
  it('Should append orderData returned in posted response', async () => {
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('/execute/permits')) {
        return Promise.resolve({
          data: {
            status: 'success',
            orderId: '0x123',
            crossPostingOrderId: '0xabc',
            orderIndex: 1
          },
          status: 200
        })
      }
      if (config.url?.includes('/intents/status')) {
        return Promise.resolve({
          data: { status: 'success', txHashes: ['0x'] },
          status: 200
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    let signatureStepItemOrderData:
      | NonNullable<Execute['steps']['0']['items']>['0']['orderData']
      | undefined
    await executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        if (!signatureStepItemOrderData) {
          signatureStepItemOrderData = steps.find(
            (step) => step.kind === 'signature'
          )?.items?.[0].orderData
        }
      },
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      if (!signatureStepItemOrderData) {
        throw 'Waiting for orderData'
      }
      return true
    })

    expect(signatureStepItemOrderData).toStrictEqual([
      {
        orderId: '0x123',
        crossPostingOrderId: '0xabc',
        orderIndex: 1
      }
    ])
  })
  it('Should validate a signature step item', async () => {
    let progressState = ''
    let isValidating = false
    let checkStatus = ''

    vi.spyOn(axios, 'request').mockImplementation((config) => {
      if (config.url?.includes('/intents/status')) {
        return Promise.resolve({
          data: { status: 'pending' },
          status: 200
        })
      }
      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })

    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        const signatureStep = steps.find((step) => step.kind === 'signature')
        const signatureStepItem = signatureStep?.items?.[0]
        progressState = signatureStepItem?.progressState ?? ''
        isValidating = signatureStepItem?.isValidatingSignature ? true : false
        checkStatus = signatureStepItem?.checkStatus ?? ''
      },
      bridgeData,
      undefined
    ).catch((e) => {})

    await vi.waitFor(() => {
      if (checkStatus !== 'pending') {
        throw 'Waiting for pending status'
      }
    })
    expect(checkStatus).toBe('pending')
    expect(progressState).toBe('')
    expect(isValidating).toBeFalsy()
  })
  it('Should set txHashes returned by check request', async () => {
    let signatureStep = bridgeData.steps.find(
      (step) => step.kind === 'signature'
    )
    let signatureStepItem: NonNullable<Execute['steps']['0']['items']>['0'] =
      signatureStep?.items?.[0] as any
    const checkEndpoint = signatureStepItem.check?.endpoint ?? ''
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      // Handle both the original endpoint and the v3 transformation
      const isCheckEndpoint =
        config.url?.includes(checkEndpoint) ||
        config.url?.includes(
          checkEndpoint.replace('/intents/status', '/intents/status/v3')
        )

      if (isCheckEndpoint) {
        return Promise.resolve({
          data: {
            status: 'success',
            txHashes: ['0x123'],
            destinationChainId: 10,
            originChainId: 1,
            inTxHashes: ['0xabc']
          },
          status: 200
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    let progressSteps: Execute['steps'] | undefined

    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        progressSteps = steps
      },
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      const signatureStep = progressSteps?.find(
        (step) => step.kind === 'signature'
      )
      const stepItem = signatureStep?.items?.[0]

      if (!stepItem?.txHashes?.length || !stepItem?.internalTxHashes?.length) {
        throw 'Waiting for txHashes to be set'
      }
    })
    signatureStep = progressSteps?.find((step) => step.kind === 'signature')
    signatureStepItem = signatureStep?.items?.[0] as any
    expect(signatureStepItem.txHashes).toStrictEqual(
      expect.arrayContaining([{ txHash: '0x123', chainId: 10 }])
    )
    expect(signatureStepItem.internalTxHashes).toStrictEqual(
      expect.arrayContaining([{ txHash: '0xabc', chainId: 1 }])
    )
  })
  it('Should throw an error if check fails', async () => {
    let signatureStep = bridgeData.steps.find(
      (step) => step.kind === 'signature'
    )
    let signatureStepItem: NonNullable<Execute['steps']['0']['items']>['0'] =
      signatureStep?.items?.[0] as any
    const checkEndpoint = signatureStepItem.check?.endpoint ?? ''
    let errorMessage: string | undefined
    vi.spyOn(axios, 'request').mockImplementation((config) => {
      // Handle both the original endpoint and the v3 transformation
      const isCheckEndpoint =
        config.url?.includes(checkEndpoint) ||
        config.url?.includes(
          checkEndpoint.replace('/intents/status', '/intents/status/v3')
        )

      if (isCheckEndpoint) {
        return Promise.resolve({
          data: { status: 'failure', details: 'Failed to check' },
          status: 400
        })
      }

      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      })
    })
    executeSteps(1, {}, wallet, () => {}, bridgeData, undefined).catch((e) => {
      errorMessage = e.message ?? ''
    })

    await vi.waitFor(() => {
      if (!errorMessage) {
        throw 'Waiting for check to error'
      }
    })
    expect(errorMessage).toBe('Failed to check')
  })
  it('Should mark the signature as complete when complete', async () => {
    const { steps } = await executeSteps(
      1,
      {},
      wallet,
      () => {},
      bridgeData,
      undefined
    )
    const signatureStep = steps.find((item) => item.kind === 'signature')
    const allComplete = signatureStep?.items?.every(
      (item) => item.status === 'complete' && item.progressState === 'complete'
    )
    const isValidatingSignatureDisabled = signatureStep?.items?.every(
      (item) => !item.isValidatingSignature
    )
    expect(allComplete).toBeTruthy()
    expect(
      signatureStep && signatureStep.items ? signatureStep.items.length : 0
    ).toBeGreaterThan(0)
    expect(isValidatingSignatureDisabled).toBeTruthy()
  })
})

describe('Base tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetAllMocks()
    axiosRequestSpy = mockAxiosRequest()
    axiosPostSpy = mockAxiosPost()
    bridgeData = JSON.parse(JSON.stringify(executeBridge))
    swapData = JSON.parse(JSON.stringify(swapWithApproval))
    wallet = {
      vmType: 'evm',
      getChainId: () => Promise.resolve(1),
      transport: http(mainnet.rpcUrls.default.http[0]),
      address: () => Promise.resolve('0x'),
      handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
      handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
      handleConfirmTransactionStep: vi.fn().mockResolvedValue('0x'),
      switchChain: vi.fn().mockResolvedValue('0x'),
      supportsAtomicBatch: vi.fn().mockResolvedValue(false),
      handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
    }
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains
    })
  })

  it('Should throw an error when supplied chain is not configured', async () => {
    let errorMessage: string | undefined
    executeSteps(1337, {}, wallet, () => {}, bridgeData, undefined).catch(
      (e) => {
        errorMessage = e
      }
    )
    await vi.waitFor(() => {
      if (!errorMessage) {
        throw 'Waiting for error message'
      }
    })
    expect(errorMessage).toBe('Unable to find chain: Chain id 1337')
  })

  it('Should throw an error when steps are missing', async () => {
    let errorMessage: string | undefined
    executeSteps(1, {}, wallet, () => {}, {} as any, undefined).catch((e) => {
      errorMessage = e
    })

    await vi.waitFor(() => {
      if (!errorMessage) {
        throw 'Waiting for error message'
      }
    })
    expect(errorMessage).toBeDefined()
  })

  it('Should return the final results in the execute response', async () => {
    const result = await executeSteps(
      1,
      {
        url: 'https://api.relay.link/get/quote/v2',
        method: 'GET'
      },
      wallet,
      () => {},
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      if (!result) {
        throw 'Waiting for the result'
      }
    })
    expect(result).toBeDefined()
    expect(
      result.steps.every((step) =>
        step.items?.every((item) => item.status === 'complete')
      )
    ).toBeTruthy()
  })

  it('Should execute flat quote/v3 steps like legacy steps', async () => {
    const flatSwap = {
      ...swapData,
      requestId: '0xabc',
      steps: swapData.steps.map(({ items, requestId, ...step }) => ({
        ...step,
        ...items[0]
      }))
    }

    const result = await executeSteps(1, {}, wallet, () => {}, flatSwap)

    expect(
      wallet.handleSendTransactionStep.mock.calls.map(([, item, step]) => [
        step.id,
        item.data.to
      ])
    ).toEqual([
      ['approve', swapData.steps[0].items[0].data.to],
      ['swap', swapData.steps[1].items[0].data.to]
    ])
    expect(axiosRequestSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        url: expect.stringContaining('/intents/status/v3?requestId=')
      })
    )
    expect(result.steps.map((step) => step.requestId)).toEqual([
      '0xabc',
      '0xabc'
    ])
    expect(
      result.steps.every((step) =>
        step.items.every((item) => item.status === 'complete')
      )
    ).toBeTruthy()
  })

  it('Should run the flat steps /execute/permits/v2 returns', async () => {
    const signatureItem = executeBridgeAuthorize.steps[1].items[0]
    const permitSwap = {
      id: 'swap',
      action: 'Confirm transaction in your wallet',
      description: 'Swapping USDC for ETH',
      kind: 'transaction',
      status: 'incomplete',
      data: {
        to: '0x00000000bb6dd3b0032d930f72cac8e56166d93c',
        data: '0x',
        value: '0',
        chainId: 1,
        gas: '210000'
      },
      check: { endpoint: '/intents/status/v3?requestId=0xabc', method: 'GET' }
    }
    axiosRequestSpy = vi
      .spyOn(axios, 'request')
      .mockImplementation((config) => {
        if (config.url?.includes('/execute/permits/v2')) {
          return Promise.resolve({
            data: { message: 'Success', steps: [permitSwap] },
            status: 200
          })
        }
        return Promise.resolve({
          data: { status: 'success' },
          status: 200
        })
      })

    const progress: Execute['steps'][] = []
    const result = await executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => progress.push(steps),
      {
        requestId: '0xabc',
        steps: [
          {
            id: 'authorize',
            action: 'Sign authorization',
            description: 'Sign to approve swap of USDC for ETH',
            kind: 'signature',
            status: 'incomplete',
            data: {
              ...signatureItem.data,
              post: {
                ...signatureItem.data.post,
                endpoint: '/execute/permits/v2'
              }
            }
          }
        ]
      }
    )

    expect(
      wallet.handleSendTransactionStep.mock.calls.map(([, item, step]) => [
        step.id,
        item.data.to
      ])
    ).toEqual([['swap', permitSwap.data.to]])
    expect(result.steps[1]).toMatchObject({
      id: 'swap',
      requestId: '0xabc',
      items: [{ status: 'complete', check: permitSwap.check }]
    })
    expect(
      progress.every((steps) => steps.every((step) => step.items?.length))
    ).toBe(true)
    expect(progress.some((steps) => steps.length > 2)).toBe(false)
  })

  it('Should use gas fee estimations by default', async () => {
    const viem = await vi.importActual('viem')
    //@ts-ignore
    const walletClient = viem.createWalletClient({
      chain: mainnet,
      transport: http()
    })
    walletClient.sendTransaction = vi.fn().mockResolvedValue('0x')
    walletClient.getChainId = vi.fn().mockResolvedValue(1)
    const adaptedWallet = adaptViemWallet(walletClient)
    await executeSteps(
      1,
      {},
      adaptedWallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      undefined
    )

    expect(lastCreatedWalletClient?.sendTransaction).toHaveBeenCalledWith(
      expect.objectContaining({
        maxFeePerGas: 19138328136n,
        maxPriorityFeePerGas: 3244774195n,
        gas: 10000n
      })
    )
  })

  it('Should omit gas fee estimations', async () => {
    const viem = await vi.importActual('viem')
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      useGasFeeEstimations: false,
      chains: relayChains
    })
    //@ts-ignore
    const walletClient = viem.createWalletClient({
      chain: mainnet,
      transport: http()
    })
    walletClient.sendTransaction = vi.fn().mockResolvedValue('0x')
    walletClient.getChainId = vi.fn().mockResolvedValue(1)
    const adaptedWallet = adaptViemWallet(walletClient)
    await executeSteps(
      1,
      {},
      adaptedWallet,
      ({ steps, fees, breakdown, details }) => {},
      bridgeData,
      undefined
    )
    expect(lastCreatedWalletClient?.sendTransaction).not.toHaveBeenCalledWith(
      expect.objectContaining({
        maxFeePerGas: 19138328136n,
        maxPriorityFeePerGas: 3244774195n,
        gas: 10000n
      })
    )
  })
})

describe('Should test atomic batch transactions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetAllMocks()
    axiosRequestSpy = mockAxiosRequest()
    axiosPostSpy = mockAxiosPost()
    swapData = JSON.parse(JSON.stringify(swapWithApproval))
    wallet = {
      vmType: 'evm',
      getChainId: () => Promise.resolve(1),
      transport: http(mainnet.rpcUrls.default.http[0]),
      address: () => Promise.resolve('0x'),
      handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
      handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
      handleConfirmTransactionStep: vi.fn().mockResolvedValue('0x'),
      switchChain: vi.fn().mockResolvedValue('0x'),
      supportsAtomicBatch: vi.fn().mockResolvedValue(true),
      handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
    }
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains
    })
  })

  it('Should use handleBatchTransactionStep when atomic batching is supported', async () => {
    let batchedSteps: Execute['steps'] | undefined
    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {
        batchedSteps = steps
      },
      swapData,
      undefined
    )

    // Should call handleBatchTransactionStep once for both approve and swap
    expect(wallet.handleBatchTransactionStep).toHaveBeenCalledTimes(1)
    expect(wallet.handleSendTransactionStep).not.toHaveBeenCalled()

    // Verify the steps were combined into a single batched step
    expect(batchedSteps?.[0].id).toBe('approve-and-swap')
    expect(batchedSteps?.[0].items?.length).toBe(2)
  })

  it('Should use handleSendTransactionStep when atomic batching is not supported', async () => {
    wallet.supportsAtomicBatch = vi.fn().mockResolvedValue(false)

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      swapData,
      undefined
    )

    // Should call handleSendTransactionStep twice - once for approve and once for swap
    expect(wallet.handleBatchTransactionStep).not.toHaveBeenCalled()
    expect(wallet.handleSendTransactionStep).toHaveBeenCalledTimes(2)
  })

  it('Should batch the 3-step zero-reset approval flow into a single tx', async () => {
    const zeroResetData = JSON.parse(JSON.stringify(swapWithZeroResetApproval))
    let batchedSteps: Execute['steps'] | undefined

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {
        batchedSteps = steps
      },
      zeroResetData,
      undefined
    )

    // One batched call for all three txs (approve→0, approve→amount, swap)
    expect(wallet.handleBatchTransactionStep).toHaveBeenCalledTimes(1)
    expect(wallet.handleSendTransactionStep).not.toHaveBeenCalled()

    // Three steps collapsed into a single step carrying three items in order
    expect(batchedSteps?.length).toBe(1)
    expect(batchedSteps?.[0].id).toBe('approve-and-swap')
    expect(batchedSteps?.[0].items?.length).toBe(3)
  })

  it('Should fall back to 3 sequential sends for zero-reset flow when atomic batch not supported', async () => {
    wallet.supportsAtomicBatch = vi.fn().mockResolvedValue(false)
    const zeroResetData = JSON.parse(JSON.stringify(swapWithZeroResetApproval))

    await executeSteps(
      1,
      {},
      wallet,
      ({ steps, fees, breakdown, details }) => {},
      zeroResetData,
      undefined
    )

    expect(wallet.handleBatchTransactionStep).not.toHaveBeenCalled()
    // Sequential: reset approve, amount approve, swap
    expect(wallet.handleSendTransactionStep).toHaveBeenCalledTimes(3)
  })

  it('Should warn that gasLimit is not applied when batching', async () => {
    const logSpy = vi.spyOn(client, 'log')
    swapData.steps[1].id = 'deposit'

    await executeSteps(1, {}, wallet, () => {}, swapData, {
      deposit: { gasLimit: '250000' }
    })

    expect(wallet.handleBatchTransactionStep).toHaveBeenCalledTimes(1)
    expect(
      logSpy.mock.calls.some(([[message]]) =>
        String(message).includes('gasLimit is not applied')
      )
    ).toBe(true)
  })
})

describe('Should test WebSocket functionality', () => {
  let mockWebSocket: any
  let wsConstructorSpy: any
  let originalSetTimeout: typeof setTimeout
  let originalClearTimeout: typeof clearTimeout

  beforeEach(() => {
    // Save original timer functions
    originalSetTimeout = global.setTimeout
    originalClearTimeout = global.clearTimeout

    vi.clearAllMocks()
    vi.resetAllMocks()
    // Mock axios to return pending status for WebSocket tests
    axiosRequestSpy = vi
      .spyOn(axios, 'request')
      .mockImplementation((config) => {
        if (config.url?.includes('/intents/status')) {
          return Promise.resolve({
            data: { status: 'pending' },
            status: 200
          })
        }
        if (
          config.url?.includes('transactions/index') ||
          config.url?.includes('/execute/permits')
        ) {
          return Promise.resolve({
            data: { status: 'success' },
            status: 200
          })
        }
        return Promise.reject(new Error('Unexpected URL'))
      })
    axiosPostSpy = mockAxiosPost()
    bridgeData = JSON.parse(JSON.stringify(executeBridge))

    // Add requestId to test data for WebSocket tests
    bridgeData.steps[0].requestId = '0x123'

    // Mock WebSocket
    mockWebSocket = {
      send: vi.fn(),
      close: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      readyState: 1,
      onopen: null,
      onmessage: null,
      onerror: null,
      onclose: null
    }

    wsConstructorSpy = vi.fn(function () {
      // Simulate connection opening after a brief delay
      setTimeout(() => {
        if (mockWebSocket.onopen) {
          mockWebSocket.onopen(new Event('open'))
        }
      }, 10)
      return mockWebSocket
    })
    global.WebSocket = wsConstructorSpy as any

    // Mock window for browser environment check
    if (typeof window === 'undefined') {
      ;(global as any).window = {
        WebSocket: wsConstructorSpy
      }
    } else {
      ;(window as any).WebSocket = wsConstructorSpy
    }

    wallet = {
      vmType: 'evm' as ChainVM,
      getChainId: () => Promise.resolve(1),
      transport: http(mainnet.rpcUrls.default.http[0]),
      address: () => Promise.resolve('0x'),
      handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
      handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
      handleConfirmTransactionStep: vi
        .fn()
        .mockImplementation(() => new Promise(() => {})), // Never resolves
      switchChain: vi.fn().mockResolvedValue('0x'),
      supportsAtomicBatch: vi.fn().mockResolvedValue(false),
      handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
    }

    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains,
      websocket: {
        enabled: true,
        url: 'ws://test.relay.link'
      }
    })
  })

  afterEach(() => {
    // Restore original timer functions
    global.setTimeout = originalSetTimeout
    global.clearTimeout = originalClearTimeout

    // Ensure fake timers are restored in case a test failed
    vi.useRealTimers()

    delete (global as any).WebSocket
    delete (global as any).window
  })

  it('Should open WebSocket on last step only', async () => {
    // Create multi-step data
    const multiStepData = {
      ...bridgeData,
      steps: [
        { ...bridgeData.steps[0], requestId: '0x123' }, // First step incomplete
        {
          ...bridgeData.steps[0],
          id: 'swap',
          action: 'Swap',
          requestId: '0x123'
        } // Second step incomplete
      ]
    } as Execute

    executeSteps(1, {}, wallet, ({ steps }) => {}, multiStepData, undefined)

    // Wait for first step to start processing
    await vi.waitFor(() => {
      expect(wallet.handleSendTransactionStep).toHaveBeenCalledTimes(1)
    })

    // WebSocket should NOT be opened for first step
    expect(wsConstructorSpy).not.toHaveBeenCalled()
  })

  it('Should disable polling when WebSocket connects', async () => {
    const onProgressSpy = vi.fn()

    // Add logging to debug
    const originalLog = client.log
    client.log = vi.fn((...args) => {
      console.log('CLIENT LOG:', ...args)
      originalLog.call(client, ...args)
    })

    // Verify test setup
    expect(client.websocketEnabled).toBe(true)
    expect(bridgeData.steps[0].requestId).toBe('0x123')
    expect(bridgeData.steps[0].items[0].status).toBe('incomplete')

    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        onProgressSpy(steps)
      },
      bridgeData,
      undefined
    )

    // Wait for WebSocket to be created
    await vi.waitFor(
      () => {
        expect(wsConstructorSpy).toHaveBeenCalled()
      },
      { timeout: 5000 }
    )

    // Simulate WebSocket open
    mockWebSocket.onopen?.()

    // Polling should be disabled
    await vi.waitFor(() => {
      expect(axiosRequestSpy).not.toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining('/intents/status')
        })
      )
    })
  })

  it('Should handle WebSocket success message', async () => {
    let finalSteps: Execute['steps'] | undefined

    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        finalSteps = steps
      },
      bridgeData,
      undefined
    )

    // Wait for WebSocket to be created
    await vi.waitFor(() => {
      expect(wsConstructorSpy).toHaveBeenCalled()
    })

    // Simulate WebSocket open
    mockWebSocket.onopen?.()

    // Simulate success message
    const successMessage = {
      data: JSON.stringify({
        event: 'request.status.updated',
        data: {
          status: 'success',
          txHashes: ['0x123'],
          inTxHashes: ['0xabc'],
          destinationChainId: 8453,
          originChainId: 1
        }
      })
    }

    mockWebSocket.onmessage?.(successMessage)

    // Wait for state update
    await vi.waitFor(() => {
      const stepItem = finalSteps?.[0]?.items?.[0]
      expect(stepItem?.status).toBe('complete')
      expect(stepItem?.progressState).toBe('complete')
      expect(stepItem?.checkStatus).toBe('success')
      expect(stepItem?.txHashes).toEqual([{ txHash: '0x123', chainId: 8453 }])
      expect(stepItem?.internalTxHashes).toEqual([
        { txHash: '0xabc', chainId: 1 }
      ])
    })

    // WebSocket should be closed
    expect(mockWebSocket.close).toHaveBeenCalled()
  })

  it('Should resolve execution on WebSocket success without waiting for the RPC receipt', async () => {
    // handleConfirmTransactionStep never resolves (see beforeEach), so the only
    // way execution can finish is via the websocket success message
    const execution = executeSteps(
      1,
      {},
      wallet,
      () => {},
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      expect(wsConstructorSpy).toHaveBeenCalled()
    })
    mockWebSocket.onopen?.()

    mockWebSocket.onmessage?.({
      data: JSON.stringify({
        event: 'request.status.updated',
        data: {
          status: 'success',
          txHashes: ['0x123'],
          inTxHashes: ['0xabc'],
          destinationChainId: 8453,
          originChainId: 1
        }
      })
    })

    const result = await execution
    expect(result.error).toBeUndefined()
    expect(
      result.steps.every((step) =>
        step.items?.every((item) => item.status === 'complete')
      )
    ).toBe(true)
  })

  it.each(['pending', 'depositing'])(
    'Should stop waiting on the receipt on a WebSocket %s update',
    async (status) => {
      const execution = executeSteps(1, {}, wallet, () => {}, bridgeData)
      await vi.waitFor(() => {
        expect(wsConstructorSpy).toHaveBeenCalled()
        expect(wallet.handleConfirmTransactionStep).toHaveBeenCalled()
      })
      const signal: AbortSignal = vi.mocked(wallet.handleConfirmTransactionStep)
        .mock.calls[0][4]!
      const sendStatus = (status: string) =>
        mockWebSocket.onmessage?.({
          data: JSON.stringify({
            event: 'request.status.updated',
            data: {
              status,
              txHashes: ['0x123'],
              destinationChainId: 8453,
              originChainId: 1
            }
          })
        })

      sendStatus('waiting')
      expect(signal.aborted).toBe(false)
      sendStatus(status)
      expect(signal.aborted).toBe(true)

      sendStatus('success')
      const result = await execution
      expect(result.steps[0].items?.[0]).toMatchObject({
        status: 'complete',
        checkStatus: 'success'
      })
    }
  )

  it('Should not fail when the RPC receipt errors after WebSocket success', async () => {
    // Make the receipt lookup controllable so we can fail it after the backend
    // has already confirmed success over the websocket
    let rejectReceipt: ((error: Error) => void) | undefined
    wallet.handleConfirmTransactionStep = vi.fn().mockImplementation(
      () =>
        new Promise((_, reject) => {
          rejectReceipt = reject
        })
    )

    const progressSpy = vi.fn()
    const execution = executeSteps(
      1,
      {},
      wallet,
      (data) => progressSpy(data),
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      expect(wsConstructorSpy).toHaveBeenCalled()
      expect(rejectReceipt).toBeDefined()
    })
    mockWebSocket.onopen?.()

    mockWebSocket.onmessage?.({
      data: JSON.stringify({
        event: 'request.status.updated',
        data: {
          status: 'success',
          txHashes: ['0x123'],
          inTxHashes: ['0xabc'],
          destinationChainId: 8453,
          originChainId: 1
        }
      })
    })

    // Now the RPC "fails" (e.g. node error / receipt not found) after success
    rejectReceipt?.(new Error('HTTP request failed: 502 Bad Gateway'))

    const result = await execution
    expect(result.error).toBeUndefined()
    expect(result.steps[0].items?.[0].status).toBe('complete')
    expect(result.steps[0].items?.[0].checkStatus).toBe('success')
    expect(result.steps[0].items?.[0].error).toBeUndefined()

    // No progress update should ever have carried an error
    const erroredUpdates = progressSpy.mock.calls.filter(
      ([data]) =>
        data?.error ||
        data?.steps?.some(
          (step: Execute['steps'][0]) =>
            step.error || step.items?.some((item) => item.error)
        )
    )
    expect(erroredUpdates).toHaveLength(0)
  })

  it('Should keep waiting on the WebSocket, without polling, when the receipt wait fails', async () => {
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains,
      pollingInterval: 5000,
      maxPollingAttemptsBeforeTimeout: 30,
      websocket: { enabled: true, url: 'ws://test.relay.link' }
    })
    bridgeData.steps[0].items![0].check!.endpoint =
      '/intents/status?requestId=0xreceiptfail'
    wallet.handleConfirmTransactionStep = vi
      .fn()
      .mockRejectedValue(
        new HttpRequestError({ url: 'https://rpc', status: 429 })
      )
    const execution = executeSteps(
      1,
      {},
      wallet,
      () => {},
      bridgeData,
      undefined
    )

    await vi.waitFor(() => {
      expect(wsConstructorSpy).toHaveBeenCalled()
      expect(wallet.handleConfirmTransactionStep).toHaveBeenCalled()
    })
    await delay(100)
    mockWebSocket.onmessage?.({
      data: JSON.stringify({
        event: 'request.status.updated',
        data: {
          status: 'success',
          txHashes: ['0x123'],
          destinationChainId: 8453,
          originChainId: 1
        }
      })
    })
    const result = await execution

    expect(result.steps[0].items?.[0]).toMatchObject({
      status: 'complete',
      progressState: 'complete',
      checkStatus: 'success'
    })
    expect(result.steps[0].items?.[0].error).toBeUndefined()
    const statusPolls = axiosRequestSpy.mock.calls.filter(([config]: any) =>
      config.url?.includes('requestId=0xreceiptfail')
    )
    expect(statusPolls).toHaveLength(0)
  })

  it.each([
    ['fail when Relay has not seen the deposit', 'waiting'],
    [
      'keep waiting on the WebSocket when Relay has seen the deposit',
      'pending'
    ],
    [
      'keep waiting on the WebSocket while the deposit is confirming',
      'depositing'
    ],
    ['keep waiting on the WebSocket while the fill is submitted', 'submitted'],
    ['apply a final status without waiting on the WebSocket', 'success']
  ])(
    'Should check the status once after the polling window and %s',
    async (_, status) => {
      client = createClient({
        baseApiUrl: MAINNET_RELAY_API,
        chains: relayChains,
        pollingInterval: 50,
        maxPollingAttemptsBeforeTimeout: 2,
        websocket: { enabled: true, url: 'ws://test.relay.link' }
      })
      bridgeData.steps[0].items![0].check!.endpoint =
        '/intents/status?requestId=0xreceiptfail'
      wallet.handleConfirmTransactionStep = vi
        .fn()
        .mockRejectedValue(
          new HttpRequestError({ url: 'https://rpc', status: 503 })
        )
      axiosRequestSpy.mockImplementation((config) =>
        Promise.resolve({
          data: {
            status: config.url?.includes('requestId=0xreceiptfail')
              ? status
              : 'success'
          },
          status: 200
        })
      )
      const statusPolls = () =>
        axiosRequestSpy.mock.calls.filter(([config]: any) =>
          config.url?.includes('requestId=0xreceiptfail')
        ).length

      const execution = executeSteps(
        1,
        {},
        wallet,
        () => {},
        bridgeData,
        undefined
      )

      if (status === 'waiting') {
        await expect(execution).rejects.toThrow(
          "Deposit transaction with hash '0x'"
        )
        expect(statusPolls()).toBe(1)
        return
      }

      if (status === 'success') {
        const result = await execution
        expect(result.steps[0].items?.[0]).toMatchObject({
          status: 'complete',
          checkStatus: 'success'
        })
        return
      }

      await vi.waitFor(() => expect(statusPolls()).toBe(1))
      await delay(300)
      expect(statusPolls()).toBe(1)
      mockWebSocket.onmessage?.({
        data: JSON.stringify({
          event: 'request.status.updated',
          data: {
            status: 'success',
            txHashes: ['0x123'],
            destinationChainId: 8453,
            originChainId: 1
          }
        })
      })
      const result = await execution
      expect(result.steps[0].items?.[0]).toMatchObject({
        status: 'complete',
        checkStatus: 'success'
      })
    }
  )

  describe('when the status check returns failure after the polling window', () => {
    const setup = (statuses: string[]) => {
      client = createClient({
        baseApiUrl: MAINNET_RELAY_API,
        chains: relayChains,
        pollingInterval: 50,
        maxPollingAttemptsBeforeTimeout: 2,
        websocket: { enabled: true, url: 'ws://test.relay.link' }
      })
      bridgeData.steps[0].items![0].check!.endpoint =
        '/intents/status?requestId=0xreceiptfail'
      wallet.handleConfirmTransactionStep = vi
        .fn()
        .mockRejectedValue(
          new HttpRequestError({ url: 'https://rpc', status: 503 })
        )
      let calls = 0
      axiosRequestSpy.mockImplementation((config) => {
        const isStatus = config.url?.includes('requestId=0xreceiptfail')
        const status = isStatus
          ? statuses[Math.min(calls++, statuses.length - 1)]
          : 'success'
        return Promise.resolve({ data: { status }, status: 200 })
      })
      return () => calls
    }
    const run = () =>
      executeSteps(1, {}, wallet, () => {}, bridgeData, undefined)

    it('fails the step when the status is still failure after the grace period', async () => {
      const statusCalls = setup(['failure'])
      await expect(run()).rejects.toThrow('Transaction failed')
      expect(statusCalls()).toBeGreaterThanOrEqual(2)
    })

    it('applies a refund reported after the grace period', async () => {
      setup(['failure', 'refund'])
      await expect(run()).rejects.toThrow('Transaction failed: Refunded')
    })

    it('follows the WebSocket when it reports during the grace period', async () => {
      const statusCalls = setup(['failure'])
      const execution = run()
      await vi.waitFor(() => expect(statusCalls()).toBe(1))
      mockWebSocket.onmessage?.({
        data: JSON.stringify({
          event: 'request.status.updated',
          data: {
            status: 'pending',
            originChainId: 1,
            destinationChainId: 8453
          }
        })
      })
      await delay(2500)
      expect(statusCalls()).toBe(1)
      mockWebSocket.onmessage?.({
        data: JSON.stringify({
          event: 'request.status.updated',
          data: {
            status: 'success',
            txHashes: ['0x123'],
            destinationChainId: 8453,
            originChainId: 1
          }
        })
      })
      const result = await execution
      expect(result.steps[0].items?.[0]).toMatchObject({
        status: 'complete',
        checkStatus: 'success'
      })
    })
  })

  it('Should not fail when the WebSocket sees the deposit while the status check is in flight', async () => {
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains,
      pollingInterval: 50,
      maxPollingAttemptsBeforeTimeout: 2,
      websocket: { enabled: true, url: 'ws://test.relay.link' }
    })
    bridgeData.steps[0].items![0].check!.endpoint =
      '/intents/status?requestId=0xreceiptfail'
    wallet.handleConfirmTransactionStep = vi
      .fn()
      .mockRejectedValue(
        new HttpRequestError({ url: 'https://rpc', status: 503 })
      )
    let resolveStatus: (value: any) => void = () => {}
    const statusCalls = () =>
      axiosRequestSpy.mock.calls.filter(([config]: any) =>
        config.url?.includes('requestId=0xreceiptfail')
      ).length
    axiosRequestSpy.mockImplementation((config) =>
      config.url?.includes('requestId=0xreceiptfail')
        ? new Promise((resolve) => {
            resolveStatus = resolve
          })
        : Promise.resolve({ data: {}, status: 200 })
    )

    const execution = executeSteps(
      1,
      {},
      wallet,
      () => {},
      bridgeData,
      undefined
    )
    const settled = vi.fn()
    execution.then(settled, settled)

    await vi.waitFor(() => expect(statusCalls()).toBe(1))
    const sendStatus = (status: string) =>
      mockWebSocket.onmessage?.({
        data: JSON.stringify({
          event: 'request.status.updated',
          data: {
            status,
            txHashes: ['0x123'],
            destinationChainId: 8453,
            originChainId: 1
          }
        })
      })
    sendStatus('pending')
    resolveStatus({ data: { status: 'waiting' }, status: 200 })
    await delay(300)
    expect(settled).not.toHaveBeenCalled()

    sendStatus('success')
    const result = await execution
    expect(result.steps[0].items?.[0]).toMatchObject({
      status: 'complete',
      checkStatus: 'success'
    })
  })

  it('Should fall back to polling on WebSocket error', async () => {
    const stateUpdates: any[] = []

    executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        stateUpdates.push(steps)
      },
      bridgeData,
      undefined
    )

    // Wait for WebSocket to be created and connected
    await vi.waitFor(() => {
      expect(wsConstructorSpy).toHaveBeenCalled()
    })

    // Wait for WebSocket to connect
    await vi.waitFor(() => {
      expect(mockWebSocket.send).toHaveBeenCalled()
    })

    // Simulate WebSocket error after connection
    mockWebSocket.onerror?.(new Error('Connection failed'))

    // Polling should be re-enabled and start making requests
    await vi.waitFor(
      () => {
        // Look for the GET request to check endpoint
        const checkRequests = axiosRequestSpy.mock.calls.filter(
          (call) =>
            call[0]?.url?.includes('/intents/status') &&
            call[0]?.method === 'GET'
        )
        expect(checkRequests.length).toBeGreaterThan(0)
      },
      { timeout: 2000 }
    )
  })

  it('Should handle WebSocket failure message after timeout', async () => {
    // Use fake timers to control the timeout behavior
    vi.useFakeTimers()

    try {
      let finalSteps: Execute['steps'] | undefined

      const executePromise = executeSteps(
        1,
        {},
        wallet,
        ({ steps }) => {
          finalSteps = steps
        },
        bridgeData,
        undefined
      )

      // Wait for WebSocket to be created
      await vi.waitFor(() => {
        expect(wsConstructorSpy).toHaveBeenCalled()
      })

      // Simulate WebSocket open
      mockWebSocket.onopen?.()

      // Simulate failure message
      const failureMessage = {
        data: JSON.stringify({
          event: 'request.status.updated',
          data: {
            status: 'failure'
          }
        })
      }

      mockWebSocket.onmessage?.(failureMessage)

      // Fast-forward the timers and handle the expected rejection
      const advancePromise = vi.advanceTimersByTimeAsync(2000)

      // Immediately start waiting for the rejection
      const rejectionPromise =
        expect(executePromise).rejects.toThrow('Transaction failed')

      // Wait for both the timer advancement and the rejection
      await Promise.all([advancePromise, rejectionPromise])

      // Verify the state was updated correctly
      const stepItem = finalSteps?.[0]?.items?.[0]
      expect(stepItem?.status).toBe('incomplete')
      expect(stepItem?.checkStatus).toBe('failure')
    } finally {
      // Always restore real timers
      vi.useRealTimers()
    }
  })

  it('Should handle WebSocket refund message', async () => {
    let finalSteps: Execute['steps'] | undefined

    const executePromise = executeSteps(
      1,
      {},
      wallet,
      ({ steps }) => {
        finalSteps = steps
      },
      bridgeData,
      undefined
    )

    // Wait for WebSocket to be created
    await vi.waitFor(() => {
      expect(wsConstructorSpy).toHaveBeenCalled()
    })

    // Simulate WebSocket open
    mockWebSocket.onopen?.()

    // Simulate refund message
    const refundMessage = {
      data: JSON.stringify({
        event: 'request.status.updated',
        data: {
          status: 'refund'
        }
      })
    }

    mockWebSocket.onmessage?.(refundMessage)

    // Wait for state update and expect executeSteps to reject
    await vi.waitFor(() => {
      const stepItem = finalSteps?.[0]?.items?.[0]
      expect(stepItem?.status).toBe('incomplete')
      expect(stepItem?.checkStatus).toBe('refund')
    })

    // executeSteps should reject with the refund error
    await expect(executePromise).rejects.toThrow('Transaction failed: Refunded')
  })

  it('Should handle WebSocket disabled configuration', async () => {
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains,
      websocket: {
        enabled: false
      }
    })

    executeSteps(1, {}, wallet, ({ steps }) => {}, bridgeData, undefined)

    // Wait a bit to ensure WebSocket is not created
    await new Promise((resolve) => setTimeout(resolve, 100))

    // WebSocket should NOT be created
    expect(wsConstructorSpy).not.toHaveBeenCalled()

    // Should use polling instead
    await vi.waitFor(() => {
      expect(axiosRequestSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining('/intents/status')
        })
      )
    })
  })
})

describe('Same-chain step completion.', () => {
  let statusSpy: ReturnType<typeof vi.spyOn>

  const mockStatusSequence = (statuses: string[]) => {
    let index = 0
    statusSpy = vi.spyOn(axios, 'request').mockImplementation((config: any) => {
      if (config.url?.includes('/intents/status')) {
        const status = statuses[Math.min(index, statuses.length - 1)]
        index++
        // Respond after the mocked receipt resolves
        return delay(5).then(() => ({
          data: { status, txHashes: ['0x'] },
          status: 200
        })) as any
      }
      return Promise.resolve({
        data: { status: 'success' },
        status: 200
      }) as any
    })
    return statusSpy
  }

  const statusCallCount = () =>
    statusSpy.mock.calls.filter((call: any) =>
      call[0]?.url?.includes('/intents/status')
    ).length

  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetAllMocks()
    axiosPostSpy = mockAxiosPost()
    wallet = {
      vmType: 'evm',
      getChainId: () => Promise.resolve(1),
      transport: http(mainnet.rpcUrls.default.http[0]),
      address: () => Promise.resolve('0x'),
      handleSignMessageStep: vi.fn().mockResolvedValue('0x'),
      handleSendTransactionStep: vi.fn().mockResolvedValue('0x'),
      handleConfirmTransactionStep: vi.fn().mockResolvedValue('0x'),
      switchChain: vi.fn().mockResolvedValue('0x'),
      supportsAtomicBatch: vi.fn().mockResolvedValue(false),
      handleBatchTransactionStep: vi.fn().mockResolvedValue('0x')
    }
    client = createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: relayChains,
      pollingInterval: 10
    })
  })

  it('Should complete an atomic same-chain swap without waiting for a solver fill.', async () => {
    mockStatusSequence(['pending', 'pending', 'success'])

    await executeSteps(
      1,
      {},
      wallet,
      () => {},
      JSON.parse(JSON.stringify(swapWithApproval)) as Execute,
      undefined
    )

    // The origin receipt settles the swap, so the fill status is never awaited.
    expect(statusCallCount()).toBeLessThanOrEqual(1)
  })

  it('Should wait for the solver fill on a same-chain deposit step.', async () => {
    mockStatusSequence(['pending', 'pending', 'success'])

    await executeSteps(
      1,
      {},
      wallet,
      () => {},
      JSON.parse(JSON.stringify(sameChainDeposit)) as Execute,
      undefined
    )

    expect(statusCallCount()).toBeGreaterThanOrEqual(3)
  })

  it('Should complete an atomic same-chain send without waiting for a solver fill.', async () => {
    mockStatusSequence(['pending', 'pending', 'success'])

    const quote = JSON.parse(JSON.stringify(sameChainDeposit)) as Execute
    quote.steps[0].id = 'send'

    await executeSteps(1, {}, wallet, () => {}, quote, undefined)

    expect(statusCallCount()).toBeLessThanOrEqual(1)
    expect(quote.steps[0].items?.[0].status).toBe('complete')
  })

  it('Should complete an atomic same-chain step via status when the receipt wait is aborted.', async () => {
    mockStatusSequence(['pending', 'pending', 'success'])
    wallet.handleConfirmTransactionStep = vi.fn(
      (_txHash, _chainId, _onReplaced, _onCancelled, signal) =>
        new Promise<never>((_, reject) =>
          signal?.addEventListener('abort', () => reject(new Error('aborted')))
        )
    )

    const quote = JSON.parse(JSON.stringify(sameChainDeposit)) as Execute
    quote.steps[0].id = 'send'

    await executeSteps(1, {}, wallet, () => {}, quote, undefined)

    expect(quote.steps[0].items?.[0]).toMatchObject({
      status: 'complete',
      checkStatus: 'success'
    })
  })
})

describe('Hyperliquid rejections.', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('Should surface the reason Hyperliquid rejected the action.', async () => {
    const reason = 'Insufficient balance for withdrawal'
    const exchange = vi.spyOn(_axios, 'post').mockResolvedValue({
      status: 200,
      data: { status: 'err', response: reason }
    })
    createClient({
      baseApiUrl: MAINNET_RELAY_API,
      chains: [
        ...relayChains,
        { ...relayChains[0], id: 1337, name: 'hyperliquid' }
      ]
    })
    const hyperliquidWallet = {
      ...wallet,
      getChainId: () => Promise.resolve(42161),
      handleSignMessageStep: vi
        .fn()
        .mockResolvedValue(`0x${'11'.repeat(32)}${'22'.repeat(32)}1b`)
    }
    const quote = {
      steps: [
        {
          id: 'deposit',
          kind: 'transaction',
          requestId: '0x1',
          items: [
            {
              status: 'incomplete',
              data: {
                action: {
                  type: 'sendAsset',
                  parameters: { destination: '0x2', amount: '1', nonce: 1 }
                },
                eip712Types: {},
                eip712PrimaryType: 'HyperliquidTransaction:SendAsset'
              }
            }
          ]
        }
      ]
    } as unknown as Execute
    let reported: Execute | undefined

    const error = await executeSteps(
      1337,
      {},
      hyperliquidWallet,
      (state) => (reported = state as Execute),
      quote,
      undefined
    ).catch((e) => e)

    const message = `Failed to send signature to HyperLiquid: ${reason}`
    expect(exchange).toHaveBeenCalledWith(
      'https://api.hyperliquid.xyz/exchange',
      expect.anything()
    )
    expect(error).toBeInstanceOf(Error)
    expect(error.message).toBe(message)
    expect(error.rawError).toMatchObject({ status: 'err', response: reason })
    expect(reported?.steps[0].error).toBe(message)
    expect(reported?.steps[0].items?.[0]).toMatchObject({
      error: message,
      errorData: { rawError: { response: reason } }
    })
  })
})
