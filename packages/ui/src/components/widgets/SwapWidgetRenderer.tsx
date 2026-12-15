import type { Dispatch, FC, ReactNode, SetStateAction } from 'react'
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'
import {
  useCurrencyBalance,
  useRelayClient,
  useDebounceState,
  useWalletAddress,
  useDisconnected,
  usePreviousValueChange,
  useIsWalletCompatible,
  useKnownTokenContract,
  useSolanaTokenAccount,
  useFallbackState,
  useGasTopUpRequired,
  useExplicitDeposit,
  useDisplayName,
  useLighterAccount
} from '../../hooks/index.js'
import { checkSolanaTokenAccount } from '../../hooks/useSolanaTokenAccount.js'
import type { Address, WalletClient } from 'viem'
import { formatUnits, parseUnits } from 'viem'
import { useAccount, useWalletClient } from 'wagmi'
import { useCapabilities } from 'wagmi/experimental'
import type {
  GetTokenRegionRestriction,
  Token,
  TokenRestriction
} from '../../types/index.js'
import { useQueryClient } from '@tanstack/react-query'
import {
  getDeadAddress,
  type ChainVM,
  type Execute
} from '@relayprotocol/relay-sdk'
import {
  calculatePriceTimeEstimate,
  calculateRelayerFeeProportionUsd,
  getCurrentStep,
  getSwapEventData,
  isHighRelayerServiceFeeUsd,
  parseFees
} from '../../utils/quote.js'
import { useQuote, useTokenPrice } from '@relayprotocol/relay-kit-hooks'
import { EventNames } from '../../constants/events.js'
import {
  ProviderOptionsContext,
  useHapticEvent
} from '../../providers/RelayKitProvider.js'
import type { DebouncedState } from 'usehooks-ts'
import type { AdaptedWallet } from '@relayprotocol/relay-sdk'
import type { LinkedWallet } from '../../types/index.js'
import {
  addressesEqual,
  addressWithFallback,
  isValidAddress,
  findSupportedWallet,
  isChainVmTypeSupported,
  isWalletVmTypeCompatible
} from '../../utils/address.js'
import {
  adaptViemWallet,
  isDeadAddress,
  normalizeSteps
} from '@relayprotocol/relay-sdk'
import { errorToJSON } from '../../utils/errors.js'
import { useSwapButtonCta } from '../../hooks/widget/useSwapButtonCta.js'
import useAtlasWalletState from '../../hooks/useAtlasWalletState.js'
import { sha256 } from '../../utils/hashing.js'
import { get15MinuteInterval } from '../../utils/time.js'
import { isLighterAddress } from '../../utils/lighter.js'
import type { FeeBreakdown } from '../../types/FeeBreakdown.js'

export type TradeType = 'EXACT_INPUT' | 'EXPECTED_OUTPUT'

type SwapWidgetRendererProps = {
  transactionModalOpen: boolean
  setTransactionModalOpen: React.Dispatch<React.SetStateAction<boolean>>
  depositAddressModalOpen: boolean
  children: (props: ChildrenProps) => ReactNode
  fromToken?: Token
  setFromToken?: (token?: Token) => void
  toToken?: Token
  setToToken?: (token?: Token) => void
  defaultToAddress?: Address
  defaultAmount?: string
  defaultTradeType?: TradeType
  slippageTolerance?: string
  refundTo?: string
  context: 'Swap' | 'Deposit' | 'Withdraw'
  wallet?: AdaptedWallet
  linkedWallets?: LinkedWallet[]
  multiWalletSupportEnabled?: boolean
  supportedWalletVMs: Omit<ChainVM, 'hypevm' | 'lvm'>[]
  onConnectWallet?: () => void
  onAnalyticEvent?: (eventName: string, data?: any) => void
  onSwapError?: (error: string, data?: Execute) => void
  getTokenRegionRestriction?: GetTokenRegionRestriction
}

export type ChildrenProps = {
  quote?: ReturnType<typeof useQuote>['data']
  steps: Execute['steps'] | null
  setSteps: Dispatch<React.SetStateAction<Execute['steps'] | null>>
  swap: () => void
  transactionModalOpen: boolean
  details: null | Execute['details']
  feeBreakdown: FeeBreakdown | null
  fromToken?: Token
  setFromToken: Dispatch<React.SetStateAction<Token | undefined>>
  toToken?: Token
  setToToken: Dispatch<React.SetStateAction<Token | undefined>>
  swapError: Error | null
  error: Error | null
  toDisplayName?: string
  address?: Address | string
  recipient?: Address | string
  customToAddress?: Address | string
  setCustomToAddress: Dispatch<
    React.SetStateAction<Address | string | undefined>
  >
  tradeType: TradeType
  setTradeType: Dispatch<React.SetStateAction<TradeType>>
  isSameCurrencySameRecipientSwap: boolean
  amountInputValue: string
  debouncedInputAmountValue: string
  setAmountInputValue: (value: string) => void
  debouncedAmountInputControls: DebouncedState<(value: string) => void>
  amountOutputValue: string
  debouncedOutputAmountValue: string
  setAmountOutputValue: (value: string) => void
  debouncedAmountOutputControls: DebouncedState<(value: string) => void>
  toBalance?: bigint
  toBalancePending?: boolean
  fromBalance?: bigint
  fromBalancePending?: boolean
  isFetchingQuote: boolean
  isLoadingToBalance: boolean
  isLoadingFromBalance: boolean
  highRelayerServiceFee: boolean
  relayerFeeProportion: bigint
  hasInsufficientBalance: boolean
  isInsufficientLiquidityError?: boolean
  isCapacityExceededError?: boolean
  isCouldNotExecuteError?: boolean
  ctaCopy: string
  isAtlasAccountPending: boolean
  refetchAtlasWalletState: () => void
  isFromNative: boolean
  slippageTolerance?: string
  timeEstimate?: { time: number; formattedTime: string }
  isSvmSwap: boolean
  isBvmSwap: boolean
  isValidFromAddress: boolean
  isValidToAddress: boolean
  supportedWalletVMs: Omit<ChainVM, 'hypevm' | 'lvm'>[]
  fromChainWalletVMSupported: boolean
  toChainWalletVMSupported: boolean
  isRecipientLinked?: boolean
  recipientWalletSupportsChain?: boolean
  gasTopUpEnabled: boolean
  setGasTopUpEnabled: Dispatch<React.SetStateAction<boolean>>
  gasTopUpBalance?: bigint
  gasTopUpRequired: boolean
  gasTopUpAmount?: bigint
  gasTopUpAmountUsd?: string
  quoteInProgress: null | Execute
  setQuoteInProgress: Dispatch<React.SetStateAction<null | Execute>>
  linkedWallet?: LinkedWallet
  quoteParameters?: Parameters<typeof useQuote>['2']
  invalidateBalanceQueries: () => void
  invalidateQuoteQuery: () => void
  setDetails: Dispatch<React.SetStateAction<Execute['details'] | null>>
  setSwapError: Dispatch<React.SetStateAction<Error | null>>
  abortController: AbortController | null
  fromTokenPriceData: ReturnType<typeof useTokenPrice>['data']
  isLoadingFromTokenPrice: boolean
  toTokenPriceData: ReturnType<typeof useTokenPrice>['data']
  isLoadingToTokenPrice: boolean
  tokenRestriction?: TokenRestriction & { token?: Token }
}

export const REGION_RESTRICTED_ERROR_CODE = 'REGION_RESTRICTED'

type RegionRestrictedErrorBody = {
  errorCode?: string
  message?: string
  currency?: { chainId?: number; address?: string }
}

const regionRestrictedErrorBody = (
  quoteError: unknown
): RegionRestrictedErrorBody | undefined => {
  const data = (
    quoteError as { response?: { data?: RegionRestrictedErrorBody } } | null
  )?.response?.data
  return data?.errorCode === REGION_RESTRICTED_ERROR_CODE ? data : undefined
}

/**
 * Reads a REGION_RESTRICTED quote error from the integrator's backend. The
 * body's optional `currency` ({ chainId, address }) names the restricted token.
 */
const regionRestrictionFromQuoteError = (
  quoteError: unknown,
  fromToken?: Token,
  toToken?: Token
): (TokenRestriction & { token?: Token }) | undefined => {
  const data = regionRestrictedErrorBody(quoteError)
  if (!data) return undefined
  const token = [fromToken, toToken].find(
    (token) =>
      token &&
      token.chainId === data.currency?.chainId &&
      token.address.toLowerCase() === data.currency?.address?.toLowerCase()
  )
  return {
    message: data.message || "This asset isn't available in your region.",
    token
  }
}

// shared query options for useTokenPrice
const tokenPriceQueryOptions = {
  staleTime: 60 * 1000, // 1 minute
  refetchInterval: 30 * 1000, // 30 seconds
  refetchOnWindowFocus: false
}

const SwapWidgetRenderer: FC<SwapWidgetRendererProps> = ({
  transactionModalOpen,
  setTransactionModalOpen,
  depositAddressModalOpen,
  fromToken: _fromToken,
  setFromToken: _setFromToken,
  toToken: _toToken,
  setToToken: _setToToken,
  defaultToAddress,
  defaultAmount,
  defaultTradeType,
  slippageTolerance,
  refundTo,
  context,
  wallet,
  multiWalletSupportEnabled = false,
  linkedWallets,
  supportedWalletVMs,
  children,
  onAnalyticEvent,
  onSwapError,
  getTokenRegionRestriction
}) => {
  const haptic = useHapticEvent()
  const [fromToken, setFromToken] = useFallbackState(
    _setFromToken ? _fromToken : undefined,
    _setFromToken
      ? [
          _fromToken,
          _setFromToken as Dispatch<SetStateAction<Token | undefined>>
        ]
      : undefined
  )
  const [toToken, setToToken] = useFallbackState(
    _setToToken ? _toToken : undefined,
    _setToToken
      ? [_toToken, _setToToken as Dispatch<SetStateAction<Token | undefined>>]
      : undefined
  )
  const providerOptionsContext = useContext(ProviderOptionsContext)
  const connectorKeyOverrides = providerOptionsContext.vmConnectorKeyOverrides
  const relayClient = useRelayClient()
  const { connector } = useAccount()
  const walletClient = useWalletClient()
  const [customToAddress, setCustomToAddress] = useState<
    Address | string | undefined
  >(defaultToAddress)
  const address = useWalletAddress(wallet, linkedWallets)

  const [tradeType, setTradeType] = useState<'EXACT_INPUT' | 'EXPECTED_OUTPUT'>(
    defaultTradeType ?? 'EXACT_INPUT'
  )
  const queryClient = useQueryClient()
  const [steps, setSteps] = useState<null | Execute['steps']>(null)
  const [quoteInProgress, setQuoteInProgress] = useState<null | Execute>(null)
  const [waitingForSteps, setWaitingForSteps] = useState(false)
  const [details, setDetails] = useState<null | Execute['details']>(null)
  const [gasTopUpEnabled, setGasTopUpEnabled] = useState(false)
  const [abortController, setAbortController] =
    useState<AbortController | null>(null)

  const {
    value: amountInputValue,
    debouncedValue: debouncedInputAmountValue,
    setValue: setAmountInputValue,
    debouncedControls: debouncedAmountInputControls
  } = useDebounceState<string>(
    !defaultTradeType || defaultTradeType === 'EXACT_INPUT'
      ? (defaultAmount ?? '')
      : '',
    500
  )
  const {
    value: amountOutputValue,
    debouncedValue: debouncedOutputAmountValue,
    setValue: setAmountOutputValue,
    debouncedControls: debouncedAmountOutputControls
  } = useDebounceState<string>(
    defaultTradeType === 'EXPECTED_OUTPUT' ? (defaultAmount ?? '') : '',
    500
  )

  const [swapError, setSwapError] = useState<Error | null>(null)

  const toChain = relayClient?.chains.find(
    (chain) => chain.id === toToken?.chainId
  )
  const fromChain = relayClient?.chains?.find(
    (chain) => chain.id === fromToken?.chainId
  )

  const fromChainWalletVMSupported =
    isChainVmTypeSupported(fromChain?.vmType, supportedWalletVMs) ||
    fromChain?.id === 1337
  const toChainWalletVMSupported = isChainVmTypeSupported(
    toChain?.vmType,
    supportedWalletVMs
  )

  // Some wallets link one address under several connectors (OKX and Nightly on
  // Solana and Eclipse), so prefer the entry that can receive on the destination
  const findLinkedWallet = (walletAddress?: string) => {
    const matches =
      linkedWallets?.filter((linkedWallet) =>
        addressesEqual(linkedWallet.vmType, linkedWallet.address, walletAddress)
      ) ?? []
    return (
      matches.find(
        (linkedWallet) =>
          (!toChain ||
            isWalletVmTypeCompatible(linkedWallet.vmType, toChain.vmType)) &&
          isValidAddress(
            toChain?.vmType,
            linkedWallet.address,
            toChain?.id,
            linkedWallet.connector,
            connectorKeyOverrides
          )
      ) ?? matches[0]
    )
  }
  const originLinkedWallet = findLinkedWallet(address)

  // Some Bitcoin and XRP addresses also pass the Solana address check
  const originVmType = wallet?.vmType ?? originLinkedWallet?.vmType
  const originVmCompatible =
    !originVmType ||
    !toChain?.vmType ||
    isWalletVmTypeCompatible(originVmType, toChain.vmType)

  const defaultRecipient = useMemo(() => {
    const originAddress =
      address && !isDeadAddress(address) && originVmCompatible
        ? address
        : undefined
    const _isValidToAddress = isValidAddress(
      toChain?.vmType,
      customToAddress ?? originAddress ?? '',
      toChain?.id,
      !customToAddress ? originLinkedWallet?.connector : undefined,
      connectorKeyOverrides
    )
    if (
      multiWalletSupportEnabled &&
      toChain &&
      linkedWallets &&
      !_isValidToAddress
    ) {
      const supportedAddress = findSupportedWallet(
        toChain,
        customToAddress,
        linkedWallets,
        connectorKeyOverrides
      )

      return supportedAddress
    }
  }, [
    multiWalletSupportEnabled,
    toChain,
    customToAddress,
    address,
    linkedWallets,
    originLinkedWallet,
    originVmCompatible,
    connectorKeyOverrides
  ])

  const recipient = customToAddress ?? defaultRecipient ?? address
  // A recipient that is a linked wallet, or the sender, must be able to receive on
  // the destination by VM and connector, not only by address format
  const recipientIsSender = !customToAddress && !defaultRecipient
  const recipientWallet = recipientIsSender
    ? originLinkedWallet
    : findLinkedWallet(recipient)
  const recipientVmType = recipientIsSender
    ? originVmType
    : recipientWallet?.vmType
  const recipientVmCompatible =
    !recipientVmType ||
    !toChain?.vmType ||
    isWalletVmTypeCompatible(recipientVmType, toChain.vmType)
  const recipientConnector = recipientWallet?.connector

  const {
    value: fromBalance,
    queryKey: fromBalanceQueryKey,
    isLoading: isLoadingFromBalance,
    isError: fromBalanceErrorFetching,
    hasPendingBalance: fromBalancePending
  } = useCurrencyBalance({
    chain: fromChain,
    address: address,
    currency: fromToken?.address ? (fromToken.address as Address) : undefined,
    enabled: fromToken !== undefined,
    refreshInterval: undefined,
    wallet
  })

  const {
    value: toBalance,
    queryKey: toBalanceQueryKey,
    isLoading: isLoadingToBalance,
    hasPendingBalance: toBalancePending
  } = useCurrencyBalance({
    chain: toChain,
    address: recipient,
    currency: toToken?.address ? (toToken.address as Address) : undefined,
    enabled: toToken !== undefined,
    refreshInterval: undefined,
    wallet
  })

  const invalidateBalanceQueries = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['useCodexBalances'] })
    queryClient.invalidateQueries({ queryKey: fromBalanceQueryKey })
    queryClient.invalidateQueries({ queryKey: toBalanceQueryKey })
  }, [queryClient, fromBalanceQueryKey, toBalanceQueryKey, address])
  const { data: capabilities } = useCapabilities({
    query: {
      enabled:
        connector &&
        (connector.id === 'coinbaseWalletSDK' || connector.id === 'coinbase')
    }
  })
  const hasAuxiliaryFundsSupport = Boolean(
    fromToken?.chainId
      ? capabilities?.[fromToken?.chainId]?.auxiliaryFunds?.supported
      : false
  )

  const isSvmSwap = fromChain?.vmType === 'svm' || toChain?.vmType === 'svm'
  const isBvmSwap = fromChain?.vmType === 'bvm' || toChain?.vmType === 'bvm'
  const linkedWallet = linkedWallets?.find(
    (linkedWallet) =>
      address ===
        (linkedWallet.vmType === 'evm'
          ? linkedWallet.address.toLowerCase()
          : linkedWallet.address) || linkedWallet.address === address
  )

  const isRecipientLinked =
    (recipient
      ? linkedWallets?.find((wallet) => wallet.address === recipient)
      : undefined) !== undefined

  // A burn address is syntactically valid but is only ever a placeholder here
  const isValidFromAddress =
    !isDeadAddress(address) &&
    isValidAddress(
      fromChain?.vmType,
      address ?? '',
      fromChain?.id,
      linkedWallet?.connector,
      connectorKeyOverrides
    )
  const fromAddressWithFallback = addressWithFallback(
    fromChain?.vmType,
    address,
    fromChain?.id,
    linkedWallet?.connector,
    connectorKeyOverrides
  )

  // Never allow the destination token's contract address as the recipient
  const recipientIsDestinationToken = Boolean(
    toChain &&
      toToken &&
      toToken.chainId === toChain.id &&
      addressesEqual(toChain.vmType ?? 'evm', recipient, toToken.address)
  )

  // Check custom recipients against the destination chain's known currencies
  const { isKnownTokenContract: recipientMatchesKnownToken } =
    useKnownTokenContract(
      toChain,
      customToAddress,
      customToAddress !== undefined && !recipientIsDestinationToken
    )

  const {
    isTokenAccount: recipientIsSolanaTokenAccount,
    isChecking: isCheckingSolanaTokenAccount
  } = useSolanaTokenAccount(
    toChain,
    customToAddress,
    customToAddress !== undefined &&
      !recipientIsDestinationToken &&
      !recipientMatchesKnownToken
  )

  // Only confirmed matches invalidate the recipient
  const recipientIsNotWallet =
    recipientMatchesKnownToken || recipientIsSolanaTokenAccount

  const isValidToAddress =
    !recipientIsDestinationToken &&
    !recipientIsNotWallet &&
    !isDeadAddress(recipient) &&
    recipientVmCompatible &&
    isValidAddress(
      toChain?.vmType,
      recipient ?? '',
      toChain?.id,
      recipientConnector,
      connectorKeyOverrides
    )

  const toAddressWithFallback = addressWithFallback(
    toChain?.vmType,
    recipientIsDestinationToken ||
      recipientIsNotWallet ||
      !recipientVmCompatible
      ? undefined
      : recipient,
    toChain?.id,
    recipientConnector,
    connectorKeyOverrides
  )

  const { displayName: toDisplayName } = useDisplayName(
    recipient,
    toChain?.vmType,
    toChain?.id
  )

  const [currentSlippageTolerance, setCurrentSlippageTolerance] = useState<
    string | undefined
  >(slippageTolerance)

  useEffect(() => {
    setCurrentSlippageTolerance(slippageTolerance)
  }, [slippageTolerance])

  const {
    required: gasTopUpRequired,
    amount: _gasTopUpAmount,
    amountUsd: _gasTopUpAmountUsd,
    balance: gasTopUpBalance
  } = useGasTopUpRequired(toChain, fromChain, toToken, recipient)

  //  Retrieve the price of the `from` token
  const { data: fromTokenPriceData, isLoading: isLoadingFromTokenPrice } =
    useTokenPrice(
      relayClient?.baseApiUrl,
      {
        address: fromToken?.address ?? '',
        chainId: fromToken?.chainId ?? 0,
        referrer: relayClient?.source
      },
      {
        enabled: !!(fromToken?.address && fromToken.chainId),
        ...tokenPriceQueryOptions
      }
    )

  // Retrieve the price of the `to` token
  const { data: toTokenPriceData, isLoading: isLoadingToTokenPrice } =
    useTokenPrice(
      relayClient?.baseApiUrl,
      {
        address: toToken?.address ?? '',
        chainId: toToken?.chainId ?? 0,
        referrer: relayClient?.source
      },
      {
        enabled: !!(toToken?.address && toToken.chainId),
        ...tokenPriceQueryOptions
      }
    )

  const isFromNative = addressesEqual(
    fromChain?.vmType ?? 'evm',
    fromToken?.address,
    fromChain?.currency?.address
  )

  const explicitDeposit = useExplicitDeposit(
    wallet,
    fromToken?.chainId,
    fromChain?.vmType,
    address
  )

  const shouldSetQuoteParameters = fromToken && toToken
  const useDepositAddress = !fromChainWalletVMSupported

  const quoteParameters: Parameters<typeof useQuote>['2'] =
    shouldSetQuoteParameters
      ? {
          user: fromAddressWithFallback,
          originChainId: fromToken.chainId,
          destinationChainId: toToken.chainId,
          originCurrency: fromToken.address,
          destinationCurrency: toToken.address,
          recipient: toAddressWithFallback,
          tradeType,
          appFees: providerOptionsContext.appFees,
          amount:
            tradeType === 'EXACT_INPUT'
              ? parseUnits(
                  debouncedInputAmountValue,
                  fromToken.decimals
                ).toString()
              : parseUnits(
                  debouncedOutputAmountValue,
                  toToken.decimals
                ).toString(),
          referrer: relayClient?.source ?? undefined,
          useDepositAddress,
          indicativeQuote:
            !useDepositAddress && (!isValidFromAddress || !isValidToAddress)
              ? true
              : undefined,
          refundTo:
            refundTo ??
            (useDepositAddress
              ? getDeadAddress(fromChain?.vmType, fromChain?.id)
              : fromToken?.chainId === 1337
                ? address
                : undefined),
          slippageTolerance: slippageTolerance,
          topupGas: gasTopUpEnabled && gasTopUpRequired,
          ...(linkedWallet?.vmType === 'bvm' && wallet?.metadata?.publicKey
            ? {
                additionalData: {
                  userPublicKey: wallet?.metadata?.publicKey
                }
              }
            : {}),
          ...(explicitDeposit !== undefined &&
            fromChain?.vmType === 'evm' && {
              explicitDeposit: explicitDeposit
            })
        }
      : undefined

  const onQuoteRequested: Parameters<typeof useQuote>['3'] = (
    options,
    config
  ) => {
    const interval = get15MinuteInterval()
    const quoteRequestId = sha256({ ...options, interval })
    onAnalyticEvent?.(EventNames.QUOTE_REQUESTED, {
      parameters: options,
      wallet_connector: linkedWallet?.connector,
      chain_id_in: options?.originChainId,
      chain_id_out: options?.destinationChainId,
      http_config: config,
      quote_request_id: quoteRequestId
    })
  }

  const onQuoteReceived: Parameters<typeof useQuote>['4'] = (
    { details, steps, requestId },
    options
  ) => {
    const interval = get15MinuteInterval()
    const quoteRequestId = sha256({ ...options, interval })
    onAnalyticEvent?.(EventNames.QUOTE_RECEIVED, {
      parameters: options,
      wallet_connector: linkedWallet?.connector,
      amount_in: details?.currencyIn?.amountFormatted,
      amount_in_raw: details?.currencyIn?.amount,
      currency_in: details?.currencyIn?.currency?.symbol,
      chain_id_in: details?.currencyIn?.currency?.chainId,
      amount_out: details?.currencyOut?.amountFormatted,
      amount_out_raw: details?.currencyOut?.amount,
      currency_out: details?.currencyOut?.currency?.symbol,
      chain_id_out: details?.currencyOut?.currency?.chainId,
      slippage_tolerance_destination_percentage:
        details?.slippageTolerance?.destination?.percent,
      slippage_tolerance_origin_percentage:
        details?.slippageTolerance?.origin?.percent,
      steps,
      quote_request_id: quoteRequestId,
      quote_id: requestId
    })
  }

  const fromTokenRestriction = fromToken
    ? getTokenRegionRestriction?.(fromToken)
    : undefined
  const toTokenRestriction = toToken
    ? getTokenRegionRestriction?.(toToken)
    : undefined
  const hintRestriction = fromTokenRestriction
    ? { ...fromTokenRestriction, token: fromToken }
    : toTokenRestriction
      ? { ...toTokenRestriction, token: toToken }
      : undefined

  const quoteFetchingEnabled = Boolean(
    relayClient &&
      !hintRestriction &&
      ((tradeType === 'EXACT_INPUT' &&
        debouncedInputAmountValue &&
        debouncedInputAmountValue.length > 0 &&
        Number(debouncedInputAmountValue) !== 0) ||
        (tradeType === 'EXPECTED_OUTPUT' &&
          debouncedOutputAmountValue &&
          debouncedOutputAmountValue.length > 0 &&
          Number(debouncedOutputAmountValue) !== 0)) &&
      fromToken !== undefined &&
      toToken !== undefined &&
      !transactionModalOpen &&
      !depositAddressModalOpen &&
      !isCheckingSolanaTokenAccount
  )

  const {
    data: _quoteData,
    error: quoteError,
    isFetching: isFetchingQuote,
    executeQuote: executeSwap,
    queryKey: quoteQueryKey
  } = useQuote(
    relayClient ? relayClient : undefined,
    wallet,
    quoteParameters,
    onQuoteRequested,
    onQuoteReceived,
    {
      refetchOnWindowFocus: false,
      enabled: quoteFetchingEnabled && quoteParameters !== undefined,
      refetchInterval: (query: { state: { error: unknown } }) =>
        !transactionModalOpen &&
        !depositAddressModalOpen &&
        debouncedInputAmountValue === amountInputValue &&
        debouncedOutputAmountValue === amountOutputValue &&
        !regionRestrictedErrorBody(query.state.error)
          ? 12000
          : undefined
    },
    (e: any) => {
      const errorMessage = errorToJSON(
        e?.response?.data?.message ? new Error(e?.response?.data?.message) : e
      )
      const interval = get15MinuteInterval()
      const quoteRequestId = sha256({ ...quoteParameters, interval })
      onAnalyticEvent?.(EventNames.QUOTE_ERROR, {
        wallet_connector: linkedWallet?.connector,
        error_message: errorMessage,
        parameters: quoteParameters,
        quote_request_id: quoteRequestId,
        status_code: e?.response?.status ?? e?.status ?? ''
      })
    },
    undefined
  )

  const invalidateQuoteQuery = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: quoteQueryKey })
  }, [queryClient, quoteQueryKey])
  const quoteRestriction = _quoteData
    ? undefined
    : regionRestrictionFromQuoteError(quoteError, fromToken, toToken)
  const tokenRestriction = hintRestriction ?? quoteRestriction
  let error =
    tokenRestriction || _quoteData || (isFetchingQuote && quoteFetchingEnabled)
      ? null
      : quoteError
  let quote = error || tokenRestriction ? undefined : _quoteData
  const gasTopUpAmount = quote?.details?.currencyGasTopup?.amount
    ? BigInt(quote?.details?.currencyGasTopup?.amount)
    : _gasTopUpAmount
  const gasTopUpAmountUsd =
    quote?.details?.currencyGasTopup?.amountUsd ?? _gasTopUpAmountUsd

  useDisconnected(address, () => {
    setCustomToAddress(undefined)
  })

  // Auto-select Lighter account when switching to LVM chain
  const isLighterChain = toChain?.vmType === 'lvm'
  const { data: connectedLighterAccount } = useLighterAccount(
    isLighterChain && address ? address : undefined,
    undefined,
    toChain?.id
  )

  // Lighter account indexes are per chain, so clear a Lighter recipient when the destination switches Lighter chains
  const lighterChainId = useRef(isLighterChain ? toChain?.id : undefined)
  useEffect(() => {
    if (!isLighterChain) {
      return
    }
    if (
      lighterChainId.current !== undefined &&
      lighterChainId.current !== toChain?.id &&
      customToAddress &&
      isLighterAddress(customToAddress)
    ) {
      setCustomToAddress(undefined)
    }
    lighterChainId.current = toChain?.id
  }, [isLighterChain, toChain?.id])

  useEffect(() => {
    if (
      isLighterChain &&
      connectedLighterAccount?.index &&
      // Only auto-set if no valid Lighter address is already set
      (!customToAddress || !isLighterAddress(customToAddress))
    ) {
      setCustomToAddress(connectedLighterAccount.index.toString())
    }
  }, [isLighterChain, connectedLighterAccount, customToAddress])

  useEffect(() => {
    if (tradeType === 'EXACT_INPUT') {
      const amountOut = quote?.details?.currencyOut?.amount ?? ''
      setAmountOutputValue(
        amountOut !== ''
          ? formatUnits(
              BigInt(amountOut),
              Number(quote?.details?.currencyOut?.currency?.decimals ?? 18)
            )
          : ''
      )
    } else if (tradeType === 'EXPECTED_OUTPUT') {
      const amountIn = quote?.details?.currencyIn?.amount ?? ''
      setAmountInputValue(
        amountIn !== ''
          ? formatUnits(
              BigInt(amountIn),
              Number(quote?.details?.currencyIn?.currency?.decimals ?? 18)
            )
          : ''
      )
    }
    debouncedAmountInputControls.flush()
    debouncedAmountOutputControls.flush()
  }, [quote, tradeType])

  const feeBreakdown = useMemo(() => {
    const chains = relayClient?.chains
    const fromChain = chains?.find((chain) => chain.id === fromToken?.chainId)
    const toChain = chains?.find((chain) => chain.id === toToken?.chainId)
    return fromToken && toToken && fromChain && toChain && quote
      ? parseFees(toChain, fromChain, quote)
      : null
  }, [quote, fromToken, toToken, relayClient])

  const totalAmount = BigInt(quote?.details?.currencyIn?.amount ?? 0n)

  const hasInsufficientBalance = Boolean(
    !fromBalanceErrorFetching &&
      totalAmount &&
      address &&
      (fromBalance ?? 0n) < totalAmount &&
      !hasAuxiliaryFundsSupport &&
      fromChainWalletVMSupported
  )

  const fetchQuoteErrorMessage = error
    ? error?.message
      ? (error?.message as string)
      : 'Unknown Error'
    : null
  const fetchQuoteDataErrorMessage = error
    ? (error as any)?.response?.data?.message
      ? ((error as any)?.response?.data.message as string)
      : 'Unknown Error'
    : null
  const isInsufficientLiquidityError = Boolean(
    fetchQuoteErrorMessage?.includes('No quotes available')
  )
  const isCapacityExceededError =
    fetchQuoteDataErrorMessage?.includes(
      'Amount is higher than the available liquidity'
    ) || fetchQuoteDataErrorMessage?.includes('Insufficient relayer liquidity')
  const isCouldNotExecuteError =
    fetchQuoteDataErrorMessage?.includes('Could not execute')
  const highRelayerServiceFee = isHighRelayerServiceFeeUsd(quote)
  const relayerFeeProportion = calculateRelayerFeeProportionUsd(quote)
  const timeEstimate = calculatePriceTimeEstimate(quote?.details)

  const recipientWalletSupportsChain = useIsWalletCompatible(
    toChain?.id,
    recipient,
    linkedWallets
  )

  const isSameCurrencySameRecipientSwap =
    fromToken?.address === toToken?.address &&
    fromToken?.chainId === toToken?.chainId &&
    address === recipient

  const { data: atlasWalletState, refetch: refetchAtlasWalletState } =
    useAtlasWalletState(fromChain, address)
  // A funded Atlas wallet that hasn't accepted the Atlas Terms of Use can't send
  const isAtlasAccountPending =
    fromChain?.vmType === 'atlasvm' && atlasWalletState === 'pending'

  const swapButtonCta = useSwapButtonCta({
    fromToken,
    toToken,
    multiWalletSupportEnabled,
    isValidFromAddress,
    fromChainWalletVMSupported,
    isValidToAddress,
    toChainWalletVMSupported,
    fromChain,
    toChain,
    isSameCurrencySameRecipientSwap,
    debouncedInputAmountValue,
    debouncedOutputAmountValue,
    hasInsufficientBalance,
    isInsufficientLiquidityError,
    isAtlasAccountPending,
    quote,
    operation: quote?.details?.operation
  })
  const ctaCopy = tokenRestriction
    ? tokenRestriction.token
      ? `${tokenRestriction.token.symbol} unavailable in your region`
      : 'Unavailable in your region'
    : swapButtonCta

  usePreviousValueChange(
    isCapacityExceededError,
    !isFetchingQuote,
    (capacityExceeded) => {
      if (capacityExceeded) {
        onAnalyticEvent?.(EventNames.CTA_MAX_CAPACITY_PROMPTED, {
          inputAmount: debouncedInputAmountValue,
          outputAmount: debouncedOutputAmountValue
        })
      }
    }
  )

  const swap = useCallback(async () => {
    let submittedEvents: string[] = []

    const swapErrorHandler = (
      error: any,
      currentSteps?: Execute['steps'] | null
    ) => {
      const errorMessage = errorToJSON(
        error?.response?.data?.message
          ? new Error(error?.response?.data?.message)
          : error
      )
      if (
        error &&
        ((typeof error.message === 'string' &&
          error.message.toLowerCase().includes('reject')) ||
          (typeof error === 'string' &&
            error.toLowerCase().includes('reject')) ||
          (typeof error === 'string' && error.includes('Approval Denied')) ||
          (typeof error === 'string' && error.includes('denied transaction')) ||
          (typeof error.message === 'string' &&
            error.message.includes('Approval Denied')) ||
          (typeof error.message === 'string' &&
            error.message.includes('Plugin Closed')) ||
          (typeof error.message === 'string' &&
            error.message.includes('denied transaction')))
      ) {
        // Close the transaction modal if the user rejects the tx
        setTransactionModalOpen(false)
        onAnalyticEvent?.(EventNames.USER_REJECTED_WALLET, {
          error_message: errorMessage
        })
        return
      }

      const { step, stepItem } = getCurrentStep(currentSteps)
      const swapEventData = {
        ...getSwapEventData(
          quote?.details,
          quote?.fees,
          currentSteps ?? null,
          linkedWallet?.connector,
          quoteParameters,
          quote?.requestId
        ),
        error_message: errorMessage
      }
      const isApproval = step?.id === 'approve'
      const errorEvent = isApproval
        ? EventNames.APPROVAL_ERROR
        : EventNames.DEPOSIT_ERROR

      //Filter out receipt/deposit transaction errors, those are approval/deposit errors
      const isTransactionConfirmationError =
        (error &&
          typeof error.message === 'string' &&
          error.message.includes('TransactionConfirmationError')) ||
        (error.name && error.name.includes('TransactionConfirmationError'))
      if (
        stepItem?.receipt &&
        stepItem.check &&
        !isTransactionConfirmationError &&
        (typeof stepItem.receipt === 'object' && 'status' in stepItem.receipt
          ? stepItem.receipt.status !== 'reverted'
          : true) &&
        (!stepItem.checkStatus || stepItem.checkStatus !== 'unknown')
      ) {
        //In some cases there's a race condition where an error is thrown before the steps get a chance to call
        //the callback which triggers the success event. This is a workaround to ensure the success event is triggered when
        //we have a receipt and require a fill check if we haven't already send the success event.
        const successEvent = isApproval
          ? EventNames.APPROVAL_SUCCESS
          : EventNames.DEPOSIT_SUCCESS
        if (!submittedEvents.includes(successEvent)) {
          onAnalyticEvent?.(successEvent, swapEventData)
          submittedEvents.push(successEvent)
          //To preserve the order of events we need to delay sending the fill error event but mark that we did send it to avoid duplicates
          setTimeout(() => {
            onAnalyticEvent?.(EventNames.FILL_ERROR, swapEventData)
          }, 20)
        } else {
          onAnalyticEvent?.(EventNames.FILL_ERROR, swapEventData)
        }
      } else if (
        !stepItem?.receipt ||
        (typeof stepItem.receipt === 'object' &&
          'status' in stepItem.receipt &&
          stepItem.receipt.status === 'reverted')
      ) {
        onAnalyticEvent?.(errorEvent, swapEventData)
      } else {
        onAnalyticEvent?.(EventNames.SWAP_ERROR, swapEventData)
      }

      haptic('error')
      setSwapError(errorMessage)
      onSwapError?.(errorMessage, { ...quote, steps: currentSteps } as Execute)
    }

    try {
      const swapEventData = getSwapEventData(
        quote?.details,
        quote?.fees,
        quote?.steps ? normalizeSteps(quote.steps, quote.requestId) : null,
        linkedWallet?.connector,
        quoteParameters,
        quote?.requestId
      )
      onAnalyticEvent?.(EventNames.SWAP_CTA_CLICKED, swapEventData)
      setWaitingForSteps(true)

      if (!executeSwap || !quote?.steps?.length) {
        throw new Error('Missing a quote')
      }

      if (!wallet && !walletClient.data) {
        throw new Error('Missing a wallet')
      }

      if (recipientMatchesKnownToken) {
        throw new Error('Recipient address is a token contract, not a wallet')
      }

      if (
        recipientIsSolanaTokenAccount ||
        (await checkSolanaTokenAccount(queryClient, toChain, customToAddress))
      ) {
        throw new Error('Recipient address is a token account, not a wallet')
      }

      const quoteSteps = normalizeSteps(quote.steps, quote.requestId)
      setSteps(quoteSteps)
      setQuoteInProgress({ ...quote, steps: quoteSteps })
      setTransactionModalOpen(true)

      const _wallet =
        wallet ?? adaptViemWallet(walletClient.data as WalletClient)

      const activeWalletChainId = await _wallet?.getChainId()
      const activeWalletChain = relayClient?.chains?.find(
        (chain) => chain.id === activeWalletChainId
      )
      let targetChainId = fromToken?.chainId
      //Special case for Hyperliquid, to sign txs on an evm chain
      if (fromToken?.chainId === 1337) {
        targetChainId =
          activeWalletChain?.vmType !== 'evm' ? 1 : activeWalletChainId
      }

      if (fromToken && targetChainId && targetChainId !== activeWalletChainId) {
        onAnalyticEvent?.(EventNames.SWAP_SWITCH_NETWORK, {
          activeWalletChainId,
          ...swapEventData
        })
        await _wallet?.switchChain(targetChainId)
      }

      let _currentSteps: Execute['steps'] | undefined = undefined

      const execPromise = executeSwap(({ steps: currentSteps }) => {
        setSteps(currentSteps)
        _currentSteps = currentSteps

        const { step, stepItem } = getCurrentStep(currentSteps)
        const swapEventData = getSwapEventData(
          quote?.details,
          quote?.fees,
          currentSteps,
          linkedWallet?.connector,
          quoteParameters,
          quote?.requestId
        )
        if (step && stepItem) {
          //@ts-ignore
          const isApproval = step.id === 'approve' || step.id === 'approval'
          let submittedEvent = isApproval
            ? EventNames.APPROVAL_SUBMITTED
            : EventNames.DEPOSIT_SUBMITTED
          const successEvent = isApproval
            ? EventNames.APPROVAL_SUCCESS
            : EventNames.DEPOSIT_SUCCESS
          const isBatchTransaction = Boolean(
            Array.isArray(step.items) &&
              step.items.length > 1 &&
              wallet?.handleBatchTransactionStep
          )
          if (!isApproval && isBatchTransaction) {
            submittedEvent = EventNames.BATCH_TX_SUBMITTED
          }
          if (
            !submittedEvents.includes(submittedEvent) &&
            !stepItem.receipt &&
            stepItem?.txHashes &&
            stepItem?.txHashes?.length > 0
          ) {
            submittedEvents.push(submittedEvent)
            onAnalyticEvent?.(submittedEvent, swapEventData)
          } else if (
            !submittedEvents.includes(successEvent) &&
            ((stepItem.receipt &&
              !(
                typeof stepItem.receipt === 'object' &&
                'status' in stepItem.receipt &&
                stepItem.receipt.status === 'reverted'
              )) ||
              stepItem.checkStatus === 'pending')
          ) {
            onAnalyticEvent?.(successEvent, swapEventData)
            submittedEvents.push(successEvent)
          }

          if (
            stepItem.status === 'complete' &&
            stepItem.check &&
            !submittedEvents.includes(EventNames.FILL_SUCCESS)
          ) {
            //Sometimes a fill may be quicker than the tx receipt is available, so we need to handle this scenario
            if (
              !submittedEvents.includes(EventNames.DEPOSIT_SUCCESS) &&
              !isBatchTransaction
            ) {
              onAnalyticEvent?.(EventNames.DEPOSIT_SUCCESS, swapEventData)
              submittedEvents.push(EventNames.DEPOSIT_SUCCESS)
              //To preserve the order of events we need to delay sending the fill success event but mark that we did send it to avoid duplicates
              setTimeout(() => {
                onAnalyticEvent?.(EventNames.FILL_SUCCESS, swapEventData)
              }, 20)
            } else {
              onAnalyticEvent?.(EventNames.FILL_SUCCESS, swapEventData)
            }
            submittedEvents.push(EventNames.FILL_SUCCESS)
          }
        } else if (
          currentSteps?.every((step) =>
            step.items?.every((item) => item.status === 'complete')
          ) &&
          !submittedEvents.includes(EventNames.FILL_SUCCESS)
        ) {
          //Sometimes a fill may be quicker than the tx receipt is available, so we need to handle this scenario
          if (
            !submittedEvents.includes(EventNames.DEPOSIT_SUCCESS) &&
            !submittedEvents.includes(EventNames.BATCH_TX_SUBMITTED)
          ) {
            onAnalyticEvent?.(EventNames.DEPOSIT_SUCCESS, swapEventData)
            submittedEvents.push(EventNames.DEPOSIT_SUCCESS)
            //To preserve the order of events we need to delay sending the fill success event but mark that we did send it to avoid duplicates
            setTimeout(() => {
              onAnalyticEvent?.(EventNames.FILL_SUCCESS, swapEventData)
            }, 20)
          } else {
            onAnalyticEvent?.(EventNames.FILL_SUCCESS, swapEventData)
          }
          submittedEvents.push(EventNames.FILL_SUCCESS)
        }
      })

      // Store the AbortController for potential cancellation immediately
      if (
        execPromise &&
        typeof execPromise === 'object' &&
        'abortController' in execPromise
      ) {
        setAbortController((execPromise as any).abortController)
      }

      execPromise
        ?.catch((error: any) => {
          swapErrorHandler(error, _currentSteps)
        })
        .finally(() => {
          setWaitingForSteps(false)
          setAbortController(null)
          invalidateBalanceQueries()
        })
    } catch (error: any) {
      swapErrorHandler(error)
      setWaitingForSteps(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    relayClient,
    address,
    connector,
    wallet,
    walletClient,
    fromToken,
    toToken,
    customToAddress,
    recipient,
    debouncedInputAmountValue,
    debouncedOutputAmountValue,
    tradeType,
    waitingForSteps,
    executeSwap,
    setSteps,
    setQuoteInProgress,
    invalidateBalanceQueries,
    linkedWallet,
    abortController,
    recipientMatchesKnownToken,
    recipientIsSolanaTokenAccount,
    queryClient,
    toChain
  ])

  return (
    <>
      {children({
        quote,
        steps,
        setSteps,
        swap,
        transactionModalOpen,
        feeBreakdown,
        fromToken,
        setFromToken,
        toToken,
        setToToken,
        swapError,
        error,
        toDisplayName,
        address,
        recipient,
        customToAddress,
        setCustomToAddress,
        tradeType,
        setTradeType,
        details,
        isSameCurrencySameRecipientSwap,
        debouncedInputAmountValue,
        debouncedAmountInputControls,
        setAmountInputValue,
        amountInputValue,
        amountOutputValue,
        debouncedOutputAmountValue,
        debouncedAmountOutputControls,
        setAmountOutputValue,
        toBalance,
        toBalancePending,
        isLoadingToBalance,
        isFetchingQuote,
        isLoadingFromBalance,
        fromBalance,
        fromBalancePending,
        highRelayerServiceFee,
        relayerFeeProportion,
        hasInsufficientBalance,
        isInsufficientLiquidityError,
        isCapacityExceededError,
        isCouldNotExecuteError,
        ctaCopy,
        isAtlasAccountPending,
        refetchAtlasWalletState,
        isFromNative,
        slippageTolerance: currentSlippageTolerance,
        timeEstimate,
        isSvmSwap,
        isBvmSwap,
        isValidFromAddress,
        isValidToAddress,
        supportedWalletVMs,
        fromChainWalletVMSupported,
        toChainWalletVMSupported,
        isRecipientLinked,
        recipientWalletSupportsChain,
        gasTopUpEnabled,
        setGasTopUpEnabled,
        gasTopUpBalance,
        gasTopUpRequired,
        gasTopUpAmount,
        gasTopUpAmountUsd,
        invalidateBalanceQueries,
        invalidateQuoteQuery,
        setDetails,
        setSwapError,
        quoteInProgress,
        setQuoteInProgress,
        linkedWallet,
        quoteParameters,
        abortController,
        fromTokenPriceData,
        toTokenPriceData,
        isLoadingFromTokenPrice,
        isLoadingToTokenPrice,
        tokenRestriction
      })}
    </>
  )
}

export default SwapWidgetRenderer
