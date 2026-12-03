export class TransactionFailedError extends Error {
  txHash: string

  constructor(txHash: string, message: string) {
    super(message)
    this.name = 'TransactionFailedError'
    this.txHash = txHash
  }
}
