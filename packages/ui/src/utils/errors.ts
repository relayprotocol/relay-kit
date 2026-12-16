export const errorToJSON = (error: any) => {
  if (!(error instanceof Error)) {
    return error
  }
  try {
    return JSON.stringify({
      //@ts-expect-error
      name: error.name,
      //@ts-expect-error
      message: error.message,
      stack: error.stack,
      ...error
    })
  } catch (e) {
    return error
  }
}

const USER_REJECTION_CODES = [4001, 'ACTION_REJECTED']
const USER_REJECTION_MESSAGE =
  /\breject|user denied|denied (transaction|request)|approval denied|declined by (the )?user|transaction declined|disapproved|cancel+ed by (the )?user|user cancel+ed|plugin closed/i

/**
 * True when the wallet reports that the user declined or dismissed its prompt.
 * Wallets nest the original error under `cause` (viem) or `error` (Solana
 * wallet adapters), and some only say it in words, so this checks codes and
 * messages through the chain.
 */
export const isUserRejection = (error: any, depth = 0): boolean => {
  if (!error || depth > 5) {
    return false
  }
  if (typeof error === 'string') {
    return USER_REJECTION_MESSAGE.test(error)
  }
  if (
    USER_REJECTION_CODES.includes(error.code) ||
    error.name === 'UserRejectedRequestError' ||
    error.reason === 'REJECTED' ||
    [error.message, error.shortMessage, error.details, error.description].some(
      (message) =>
        typeof message === 'string' && USER_REJECTION_MESSAGE.test(message)
    )
  ) {
    return true
  }
  return (
    isUserRejection(error.cause, depth + 1) ||
    isUserRejection(error.error, depth + 1)
  )
}

export const JSONToError = <T>(json?: T): Error | T | undefined => {
  if (!json || typeof json !== 'string') {
    return json
  }

  try {
    const parsed = JSON.parse(json)
    const error = new Error(parsed.message)
    error.name = parsed.name
    error.stack = parsed.stack
    // Restore any additional properties from the original error
    Object.assign(error, parsed)
    return error
  } catch (e) {
    return json
  }
}
