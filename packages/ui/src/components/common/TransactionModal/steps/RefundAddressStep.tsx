import { type FC, useState } from 'react'
import { isDeadAddress, type RelayChain } from '@relayprotocol/relay-sdk'
import { Button, Flex, Input, Text } from '../../../primitives/index.js'
import { isValidAddress } from '../../../../utils/address.js'
import useKnownTokenContract from '../../../../hooks/useKnownTokenContract.js'

type RefundAddressStepProps = {
  chain?: RelayChain
  onSubmit: (address: string) => void
}

export const RefundAddressStep: FC<RefundAddressStepProps> = ({
  chain,
  onSubmit
}) => {
  const [input, setInput] = useState('')
  const address = input.trim()
  const isValid =
    isValidAddress(chain?.vmType, address, chain?.id) && !isDeadAddress(address)
  const { tokenContract, isChecking } = useKnownTokenContract(
    chain,
    address,
    isValid
  )

  return (
    <Flex direction="column" className="relay:w-full relay:gap-4">
      <Text style="body2" color="subtle">
        If this order cannot be completed, funds will be returned to your
        address on {chain?.displayName}. Use an address you control and can sign
        with.
      </Text>
      <Flex direction="column" className="relay:gap-2">
        <Input
          type="text"
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="ph-no-capture relay:w-full relay:h-12"
          placeholder={`Enter ${chain?.displayName} address`}
          value={input}
          onChange={(e) => setInput((e.target as HTMLInputElement).value)}
        />
        {address.length > 0 && !isValid ? (
          <Text color="red" style="subtitle2">
            Enter a valid {chain?.displayName} address
          </Text>
        ) : tokenContract ? (
          <Text color="red" style="subtitle2">
            {`This address is the contract for ${tokenContract.symbol ?? 'a token'}, not a wallet. Enter a wallet address.`}
          </Text>
        ) : null}
      </Flex>
      <Button
        cta={true}
        disabled={!isValid || isChecking || Boolean(tokenContract)}
        className="relay:justify-center"
        onClick={() => onSubmit(address)}
      >
        Continue
      </Button>
    </Flex>
  )
}
