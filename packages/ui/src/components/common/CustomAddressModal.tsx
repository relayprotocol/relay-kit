import { type FC, useState, useEffect, useMemo, useContext } from 'react'
import { Text, Flex, Button, Input, Pill } from '../primitives/index.js'
import { Modal } from '../common/Modal.js'
import { type Address, isAddress } from 'viem'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  useENSAddress,
  useWalletAddress,
  useLighterAccount,
  useKnownTokenContract,
  useSolanaTokenAccount
} from '../../hooks/index.js'
import { isENSName } from '../../utils/ens.js'
import { LoadingSpinner } from '../common/LoadingSpinner.js'
import { EventNames } from '../../constants/events.js'
import type { Token } from '../../types/index.js'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons/faCircleCheck'
import { faCheck } from '@fortawesome/free-solid-svg-icons/faCheck'
import { faTriangleExclamation } from '@fortawesome/free-solid-svg-icons/faTriangleExclamation'
import { faClipboard } from '@fortawesome/free-solid-svg-icons/faClipboard'
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons/faCircleXmark'
import { AnchorButton } from '../primitives/Anchor.js'
import type {
  AdaptedWallet,
  ChainVM,
  RelayChain
} from '@relayprotocol/relay-sdk'
import type { LinkedWallet } from '../../types/index.js'
import { truncateAddress } from '../../utils/truncate.js'
import { addressesEqual, isValidAddress } from '../../utils/address.js'
import { isDeadAddress } from '@relayprotocol/relay-sdk'
import {
  ProviderOptionsContext,
  useHapticEvent
} from '../../providers/RelayKitProvider.js'
import {
  addCustomAddress,
  getCustomAddresses
} from '../../utils/localStorage.js'
import { isLighterAddress } from '../../utils/lighter.js'

// Lighter account IDs are excluded: they only mean something on a known Lighter chain
const destinationVmTypes: ChainVM[] = [
  'evm',
  'svm',
  'bvm',
  'tvm',
  'tonvm',
  'xrpvm'
]

type Props = {
  open: boolean
  toToken?: Token
  toAddress?: string
  toChain?: RelayChain
  isConnected?: boolean
  multiWalletSupportEnabled?: boolean
  linkedWallets: LinkedWallet[]
  wallet?: AdaptedWallet
  onAnalyticEvent?: (eventName: string, data?: any) => void
  onOpenChange: (open: boolean) => void
  onConfirmed: (address: Address | string) => void
  onClear: () => void
}

export const CustomAddressModal: FC<Props> = ({
  open,
  toToken,
  toAddress,
  toChain,
  linkedWallets,
  isConnected,
  multiWalletSupportEnabled,
  wallet,
  onAnalyticEvent,
  onOpenChange,
  onConfirmed,
  onClear
}) => {
  const haptic = useHapticEvent()
  const connectedAddress = useWalletAddress(wallet, linkedWallets)
  const [address, setAddress] = useState('')
  const [input, setInput] = useState('')
  const [recentCustomAddresses, setRecentCustomAddresses] = useState<string[]>(
    []
  )
  const providerOptionsContext = useContext(ProviderOptionsContext)
  const connectorKeyOverrides = providerOptionsContext.vmConnectorKeyOverrides

  // Until a destination token sets the chain, accept an address any destination
  // VM can receive; the swap checks it against the chain once one is picked
  const isValidRecipient = (value?: string, connector?: string) =>
    toChain
      ? isValidAddress(
          toChain.vmType,
          value,
          toChain.id,
          connector,
          connectorKeyOverrides
        )
      : destinationVmTypes.some((vmType) => isValidAddress(vmType, value))

  // Lighter: allow resolving EVM address to Lighter account ID (and vice versa)
  const isLighterChain = toChain?.vmType === 'lvm'
  const isEvmInput = isAddress(input)
  const isLighterIndexInput = isLighterAddress(input)

  const {
    data: lighterAccount,
    isLoading: isResolvingLighter,
    isError: isLighterError
  } = useLighterAccount(
    isLighterChain && (isEvmInput || isLighterIndexInput) ? input : undefined,
    undefined,
    toChain?.id
  )

  const resolvedLighterIndex = lighterAccount?.index?.toString()

  const didResolveLighterFromEvm =
    isLighterChain &&
    isEvmInput &&
    !!resolvedLighterIndex &&
    isLighterAddress(resolvedLighterIndex)

  const availableWallets = useMemo(
    () =>
      linkedWallets.filter((wallet) =>
        isValidRecipient(wallet.address, wallet.connector)
      ),
    [toChain, linkedWallets]
  )

  const filteredRecentCustomAddresses = useMemo(
    () =>
      recentCustomAddresses.filter(
        (address) => isValidRecipient(address) && !isDeadAddress(address)
      ),
    [recentCustomAddresses, toChain]
  )

  // For Lighter: check if the EVM address (input or resolved) matches connected wallet
  const isLighterConnectedWallet =
    isLighterChain &&
    !!lighterAccount &&
    // User entered EVM address - check if it matches connected wallet
    ((isEvmInput && input.toLowerCase() === connectedAddress?.toLowerCase()) ||
      // User entered Lighter index - check if resolved l1_address matches connected wallet
      (isLighterIndexInput &&
        lighterAccount.l1_address?.toLowerCase() ===
          connectedAddress?.toLowerCase()))

  const connectedAddressSet =
    (!address && !toAddress) ||
    (toAddress === connectedAddress && address === connectedAddress) ||
    availableWallets.some((wallet) => wallet.address === toAddress) ||
    isLighterConnectedWallet

  useEffect(() => {
    if (!open) {
      setAddress('')
      setInput('')
    } else {
      if (isValidRecipient(toAddress ?? '')) {
        setAddress(toAddress ? toAddress : '')
        setInput(toAddress ? toAddress : '')
      }
      // Load custom addresses when modal opens
      setRecentCustomAddresses(getCustomAddresses())
      onAnalyticEvent?.(EventNames.ADDRESS_MODAL_OPEN)
    }
  }, [open])

  const {
    data: ensAddress,
    isFetching: isFetchingENS,
    isError: isENSError
  } = useENSAddress(isENSName(input) ? input : undefined)
  const resolvedENSAddress =
    ensAddress &&
    !isDeadAddress(ensAddress.toLowerCase()) &&
    isValidRecipient(ensAddress)
      ? ensAddress
      : undefined

  // Synchronously block the selected destination token's contract address
  const matchesToToken = Boolean(
    toToken &&
      toChain &&
      toToken.chainId === toChain.id &&
      addressesEqual(toChain.vmType ?? 'evm', address, toToken.address)
  )

  // Asynchronously check if the address is a known token contract on the
  // destination chain
  const { tokenContract: knownCurrencyMatch, isChecking: isCheckingTokenContract } =
    useKnownTokenContract(toChain, address, !matchesToToken)

  const knownTokenContract = matchesToToken ? toToken : knownCurrencyMatch

  const isKnownTokenContract = Boolean(knownTokenContract)

  const {
    isTokenAccount: isSolanaTokenAccount,
    isChecking: isCheckingSolanaTokenAccount,
    isUnverified: isUnverifiedSolanaAccount
  } = useSolanaTokenAccount(toChain, address, !isKnownTokenContract)

  const [confirmedUnverifiedAddress, setConfirmedUnverifiedAddress] =
    useState<string>()

  const isUnverifiedAddressConfirmed = confirmedUnverifiedAddress === address

  const needsUnverifiedConfirmation =
    isUnverifiedSolanaAccount && !isUnverifiedAddressConfirmed

  const isBlockedAddress =
    isKnownTokenContract || isSolanaTokenAccount || needsUnverifiedConfirmation

  const isLoading =
    isFetchingENS ||
    isResolvingLighter ||
    isCheckingTokenContract ||
    isCheckingSolanaTokenAccount

  useEffect(() => {
    if (isLighterChain && isEvmInput) {
      setAddress(resolvedLighterIndex ?? '')
    } else if (isValidRecipient(input) && !isDeadAddress(input)) {
      setAddress(input)
    } else if (resolvedENSAddress) {
      setAddress(resolvedENSAddress)
    } else {
      setAddress('')
    }
  }, [
    input,
    resolvedENSAddress,
    resolvedLighterIndex,
    isLighterChain,
    isEvmInput,
    toChain
  ])

  return (
    <Modal
      trigger={null}
      open={open}
      onOpenChange={onOpenChange}
      className="relay:overflow-hidden"
    >
      <Flex
        direction="column"
        className="relay:w-full relay:h-full relay:gap-4 relay:sm:w-[386px]"
      >
        <Text style="h6">To Address</Text>
        <Flex direction="column" className="relay:gap-2 relay:relative">
          <Flex
            className="relay:relative relay:w-full"
          >
            <Input
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCorrect="off"
              className="ph-no-capture relay:w-full relay:h-12"
              inputStyle={{
                paddingRight: input.length > 0 ? '42px' : '16px'
              }}
              placeholder={
                !toChain
                  ? 'Enter address'
                  : toChain.vmType === 'evm'
                    ? 'Address or ENS'
                    : isLighterChain
                      ? `${toChain.displayName} address or EVM address`
                      : `Enter ${toChain.displayName} address`
              }
              value={input}
              onChange={(e) => {
                setInput((e.target as HTMLInputElement).value)
              }}
            />
            {input.length > 0 && !isLoading && (
              <Button
                color="ghost"
                size="none"
                className="relay:absolute relay:right-[8px] relay:top-1/2 relay:-translate-y-1/2 relay:!w-[24px] relay:!h-[24px] relay:!min-w-0 relay:!min-h-0 relay:!leading-none relay:p-0 relay:rounded relay:flex relay:items-center relay:justify-center relay:bg-[var(--relay-colors-gray3)] relay:!text-[color:var(--relay-colors-gray8)]"
                onMouseDown={(e) => {
                  e.preventDefault() // Prevent input from losing focus
                }}
                onClick={() => {
                  setInput('')
                }}
              >
                <FontAwesomeIcon icon={faCircleXmark} width={16} height={16} />
              </Button>
            )}
            {isLoading && (
              <div className="relay:absolute relay:right-2 relay:top-[12px]">
                <LoadingSpinner />
              </div>
            )}
          </Flex>
          {isKnownTokenContract ? (
            <Text color="red" style="subtitle2">
              This address is the contract for{' '}
              {knownTokenContract?.symbol ?? 'a token'}, not a wallet. To
              continue, enter a wallet address or use the token selector.
            </Text>
          ) : isSolanaTokenAccount ? (
            <Text color="red" style="subtitle2">
              This address is a token account, not a wallet. Enter the wallet
              address that owns it.
            </Text>
          ) : isLighterError ? (
            <Text color="red" style="subtitle2">
              Failed to resolve Lighter address
            </Text>
          ) : isLighterChain &&
            isEvmInput &&
            !isResolvingLighter &&
            !resolvedLighterIndex ? (
            <Text color="red" style="subtitle2">
              No Lighter account found for this EVM address
            </Text>
          ) : isENSName(input) && isENSError ? (
            <Text color="red" style="subtitle2">
              Could not resolve this ENS name
            </Text>
          ) : !address && input.length && !isLoading ? (
            <Text color="red" style="subtitle2">
              Not a valid address
            </Text>
          ) : null}

          {isUnverifiedSolanaAccount ? (
            <>
              <Flex
                className="relay:bg-[var(--relay-colors-amber2)] relay:p-2 relay:rounded-lg relay:gap-2"
                align="center"
              >
                <FontAwesomeIcon
                  icon={faTriangleExclamation}
                  color="#FFA01C"
                  width={16}
                  height={16}
                  className="relay:shrink-0"
                />
                <Text style="subtitle3" color="warning">
                  We couldn't verify this address is a wallet. Funds sent to a
                  token account are lost permanently.
                </Text>
              </Flex>
              <label className="relay:flex relay:items-center relay:gap-2 relay:cursor-pointer">
                <span className="relay:relative relay:flex relay:shrink-0">
                  <input
                    type="checkbox"
                    className="relay:appearance-none relay:m-0 relay:w-4 relay:h-4 relay:rounded relay:border relay:border-solid relay:border-[var(--relay-colors-gray8)] relay:bg-[var(--relay-colors-gray1)] relay:cursor-pointer relay:checked:bg-[var(--relay-colors-primary-button-background)] relay:checked:border-[var(--relay-colors-primary-button-background)]"
                    checked={isUnverifiedAddressConfirmed}
                    onChange={(e) => {
                      haptic('light')
                      setConfirmedUnverifiedAddress(
                        e.target.checked ? address : undefined
                      )
                    }}
                  />
                  {isUnverifiedAddressConfirmed ? (
                    <FontAwesomeIcon
                      icon={faCheck}
                      width={10}
                      height={10}
                      className="relay:absolute relay:inset-0 relay:m-auto relay:pointer-events-none relay:text-[color:var(--relay-colors-primary-button-color)]"
                    />
                  ) : null}
                </span>
                <Text style="subtitle3">
                  I confirm this is a wallet address
                </Text>
              </label>
            </>
          ) : null}

          {didResolveLighterFromEvm && resolvedLighterIndex ? (
            <Flex
              className="relay:bg-[var(--relay-colors-green2)] relay:p-2 relay:rounded-lg relay:gap-2"
              align="center"
            >
              <FontAwesomeIcon
                icon={faCircleCheck}
                color="#30A46C"
                width={16}
                height={16}
              />
              <Text style="subtitle3">
                Lighter Account ID: {resolvedLighterIndex}
              </Text>
            </Flex>
          ) : null}

          {isENSName(input) &&
          resolvedENSAddress &&
          address === resolvedENSAddress ? (
            <Flex
              className="relay:bg-[var(--relay-colors-green2)] relay:p-2 relay:rounded-lg relay:gap-2"
              align="center"
            >
              <FontAwesomeIcon
                icon={faCircleCheck}
                color="#30A46C"
                width={16}
                height={16}
                className="relay:shrink-0"
              />
              <Flex direction="column">
                <Text style="subtitle3" color="subtle">
                  Resolved address
                </Text>
                <Text style="subtitle3" className="relay:break-all">
                  {resolvedENSAddress}
                </Text>
              </Flex>
            </Flex>
          ) : null}

          {!connectedAddressSet &&
          address &&
          isConnected &&
          !isUnverifiedSolanaAccount ? (
            <Flex
              className="relay:bg-[var(--relay-colors-amber2)] relay:p-2 relay:rounded-lg relay:gap-2"
              align="center"
            >
              <FontAwesomeIcon
                icon={faTriangleExclamation}
                color="#FFA01C"
                width={16}
                height={16}
                className="relay:shrink-0"
              />
              <Text style="subtitle3" color="warning">
                This isn't the connected wallet address. Please ensure that the
                address provided is accurate.{' '}
              </Text>
            </Flex>
          ) : null}

          {!multiWalletSupportEnabled && isConnected ? (
            connectedAddressSet ? (
              <Flex
                className="relay:bg-[var(--relay-colors-green2)] relay:p-2 relay:rounded-lg relay:gap-2"
                align="center"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  color="#30A46C"
                  width={16}
                  height={16}
                />
                <Text style="subtitle3">Connected Wallet</Text>
              </Flex>
            ) : (
              <AnchorButton
                onClick={() => {
                  onClear()
                  onOpenChange(false)
                }}
              >
                Use connected wallet address
              </AnchorButton>
            )
          ) : null}

          {filteredRecentCustomAddresses.length > 0 ? (
            <>
              <Text style="subtitle2">Recent addresses</Text>
              <Flex className="relay:gap-2 relay:flex-wrap" align="center">
                {filteredRecentCustomAddresses.map((address) => (
                  <Pill
                    key={address}
                    color="transparent"
                    bordered
                    radius="squared"
                    className="relay:flex relay:items-center relay:gap-[6px] relay:cursor-pointer relay:px-2"
                    onClick={() => {
                      haptic('light')
                      // Route recent addresses through input validation
                      setInput(address)
                      onAnalyticEvent?.(
                        EventNames.ADDRESS_MODAL_RECENT_SELECTED,
                        {
                          address: address,
                          context: 'custom_address'
                        }
                      )
                    }}
                  >
                    <FontAwesomeIcon
                      icon={faClipboard}
                      width={16}
                      height={16}
                      color="#9CA3AF"
                    />
                    <Text style="subtitle2">{truncateAddress(address)}</Text>
                  </Pill>
                ))}
              </Flex>
            </>
          ) : null}
        </Flex>
        <Button
          cta={true}
          disabled={isLoading || isBlockedAddress || !isValidRecipient(address)}
          className="relay:justify-center"
          onClick={() => {
            if (!isLoading && !isBlockedAddress && isValidRecipient(address)) {
              // Save the address to custom addresses if it's not a connected wallet address
              const isConnectedWallet = availableWallets.some(
                (wallet) => wallet.address === address
              )
              if (!isConnectedWallet && address !== connectedAddress) {
                addCustomAddress(address)
                setRecentCustomAddresses(getCustomAddresses())
              }

              haptic('light')
              onConfirmed(address)
              onAnalyticEvent?.(EventNames.ADDRESS_MODAL_CONFIRMED, {
                address: address,
                context: 'input'
              })
            }
            onOpenChange(false)
          }}
          data-testid="save-button"
        >
          Save
        </Button>
      </Flex>
    </Modal>
  )
}
