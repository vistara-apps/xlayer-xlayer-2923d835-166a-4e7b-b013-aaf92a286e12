import { Connection, PublicKey, VersionedTransaction } from '@solana/web3.js'
import { JupiterService } from './jupiter'
import { SwapStrategy } from './priceMonitor'

export interface SwapLog {
  id: string
  strategyId: string
  timestamp: number
  status: 'success' | 'failed' | 'pending'
  txSignature?: string
  inputToken: string
  outputToken: string
  inputAmount: number
  outputAmount?: number
  error?: string
  gasFee?: number
}

export class SwapExecutor {
  private jupiter: JupiterService
  private logs: SwapLog[] = []
  private maxLogs: number = 100

  constructor(rpcUrl: string) {
    this.jupiter = new JupiterService(rpcUrl)
  }

  /**
   * Execute a swap based on strategy
   */
  async executeSwap(
    strategy: SwapStrategy,
    userPublicKey: PublicKey,
    signTransaction: (transaction: VersionedTransaction) => Promise<VersionedTransaction>,
    currentPrice: number
  ): Promise<SwapLog> {
    const logId = `${strategy.id}-${Date.now()}`
    const log: SwapLog = {
      id: logId,
      strategyId: strategy.id,
      timestamp: Date.now(),
      status: 'pending',
      inputToken: strategy.sourceSymbol,
      outputToken: strategy.targetSymbol,
      inputAmount: strategy.maxAmount,
    }

    try {
      // Calculate amount in lamports/smallest unit (assuming 6 decimals for SPL tokens)
      const amountInSmallestUnit = Math.floor(strategy.maxAmount * 1_000_000)

      // Get quote from Jupiter
      console.log('Fetching quote from Jupiter...')
      const quote = await this.jupiter.getQuote(
        strategy.sourceMint,
        strategy.targetMint,
        amountInSmallestUnit,
        strategy.slippageBps
      )

      if (!quote) {
        throw new Error('Failed to get quote from Jupiter')
      }

      // Validate the swap
      const validation = this.jupiter.validateSwap(quote, strategy.slippageBps, 5) // Max 5% price impact
      if (!validation.valid) {
        throw new Error(validation.reason || 'Swap validation failed')
      }

      console.log('Quote received:', {
        inputAmount: quote.inAmount,
        outputAmount: quote.outAmount,
        priceImpact: quote.priceImpactPct,
      })

      // Get swap transaction
      const swapTransaction = await this.jupiter.getSwapTransaction(
        quote,
        userPublicKey.toBase58(),
        true,
        1000 // 0.000001 SOL priority fee
      )

      if (!swapTransaction) {
        throw new Error('Failed to get swap transaction')
      }

      // Simulate the swap first
      console.log('Simulating swap...')
      const simulation = await this.jupiter.simulateSwap(swapTransaction)
      if (!simulation.success) {
        throw new Error(`Simulation failed: ${simulation.error}`)
      }

      // Execute the swap
      console.log('Executing swap...')
      const txSignature = await this.jupiter.executeSwap(swapTransaction, signTransaction)

      if (!txSignature) {
        throw new Error('Failed to execute swap')
      }

      log.status = 'success'
      log.txSignature = txSignature
      log.outputAmount = parseInt(quote.outAmount) / 1_000_000

      console.log(`Swap executed successfully! Tx: ${txSignature}`)
    } catch (error: any) {
      log.status = 'failed'
      log.error = error.message || 'Unknown error'
      console.error('Swap execution failed:', error)
    }

    // Add log and trim if necessary
    this.logs.unshift(log)
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs)
    }

    return log
  }

  /**
   * Get all swap logs
   */
  getLogs(): SwapLog[] {
    return [...this.logs]
  }

  /**
   * Get logs for a specific strategy
   */
  getStrategyLogs(strategyId: string): SwapLog[] {
    return this.logs.filter((log) => log.strategyId === strategyId)
  }

  /**
   * Clear all logs
   */
  clearLogs(): void {
    this.logs = []
  }

  /**
   * Manually trigger a swap (for manual override)
   */
  async manualSwap(
    sourceMint: string,
    targetMint: string,
    amount: number,
    slippageBps: number,
    userPublicKey: PublicKey,
    signTransaction: (transaction: VersionedTransaction) => Promise<VersionedTransaction>
  ): Promise<SwapLog> {
    const log: SwapLog = {
      id: `manual-${Date.now()}`,
      strategyId: 'manual',
      timestamp: Date.now(),
      status: 'pending',
      inputToken: 'Unknown',
      outputToken: 'Unknown',
      inputAmount: amount,
    }

    try {
      const amountInSmallestUnit = Math.floor(amount * 1_000_000)

      const quote = await this.jupiter.getQuote(
        sourceMint,
        targetMint,
        amountInSmallestUnit,
        slippageBps
      )

      if (!quote) {
        throw new Error('Failed to get quote')
      }

      const swapTransaction = await this.jupiter.getSwapTransaction(
        quote,
        userPublicKey.toBase58(),
        true,
        1000
      )

      if (!swapTransaction) {
        throw new Error('Failed to get swap transaction')
      }

      const txSignature = await this.jupiter.executeSwap(swapTransaction, signTransaction)

      if (!txSignature) {
        throw new Error('Failed to execute swap')
      }

      log.status = 'success'
      log.txSignature = txSignature
      log.outputAmount = parseInt(quote.outAmount) / 1_000_000
    } catch (error: any) {
      log.status = 'failed'
      log.error = error.message || 'Unknown error'
    }

    this.logs.unshift(log)
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(0, this.maxLogs)
    }

    return log
  }
}
