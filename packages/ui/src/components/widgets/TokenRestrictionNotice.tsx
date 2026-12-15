import { type FC } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfoCircle } from '@fortawesome/free-solid-svg-icons/faInfoCircle'
import { Anchor, Box, Flex, Text } from '../primitives/index.js'
import type { TokenRestriction } from '../../types/index.js'
import { cn } from '../../utils/cn.js'

type Props = {
  restriction: TokenRestriction
  className?: string
}

export const TokenRestrictionNotice: FC<Props> = ({
  restriction,
  className
}) => (
  <Flex
    align="center"
    className={cn(
      'relay:gap-2 relay:p-3 relay:bg-[var(--relay-colors-gray2)] relay:border relay:border-solid relay:border-[var(--relay-colors-gray4)] relay:rounded-[12px]',
      className
    )}
    id="widget-token-restriction-section"
  >
    <Box className="relay:text-[color:var(--relay-colors-gray9)] relay:shrink-0">
      <FontAwesomeIcon icon={faInfoCircle} width={16} />
    </Box>
    <Text style="subtitle3" color="subtle">
      {restriction.message}
      {restriction.learnMoreUrl ? (
        <>
          {' '}
          <Anchor
            href={restriction.learnMoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relay:text-[12px]"
          >
            Learn more
          </Anchor>
        </>
      ) : null}
    </Text>
  </Flex>
)
