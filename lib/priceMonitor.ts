import { Connection, PublicKey } from '@solana/web3.js'
import { JupiterService } from './jupiter'

export interface PriceAlert {
  tokenMint: string
  currentPrice: number
  targetPrice: number
  condition: 'above' | 'below'
  timestamp: number
}

export interface SwapStrategy {
  id: string
  sourceMint: string
  targetMint: string
  sourceSymbol: string
  targetSymbol: string
  minPrice: number
  maxPrice: number
  slippageBps: number
  maxAmount: number
  timeWindowStart?: number
  timeWindowEnd?: number
  cooldownSeconds: number
  lastExecutionTime?: number
  isActive: boolean
  executions: number
}

export class PriceMonitor {
  private jupiter: JupiterService
  private strategies: Map<string, SwapStrategy> = new Map()
  private priceCache: Map<string, { price: number; timestamp: number }> = new Map()
  private monitorInterval: NodeJS.Timeout | null = null
  private readonly CACHE_TTL = 10000 // 10 seconds
  private readonly MONITOR_INTERVAL = 5000 // 5 seconds

  constructor(rpcUrl: string) {
    this.jupiter = new JupiterService(rpcUrl)
  }

  /**
   * Add a strategy to monitor
   */
  addStrategy(strategy: SwapStrategy): void {
    this.strategies.set(strategy.id, strategy)
    console.log(`Strategy ${strategy.id} added to monitor`)
  }

  /**
   * Remove a strategy from monitoring
   */
  removeStrategy(strategyId: string): void {
    this.strategies.delete(strategyId)
    console.log(`Strategy ${strategyId} removed from monitor`)
  }

  /**
   * Update strategy status
   */
  updateStrategy(strategyId: string, updates: Partial<SwapStrategy>): void {
    const strategy = this.strategies.get(strategyId)
    if (strategy) {
      this.strategies.set(strategyId, { ...strategy, ...updates })
    }
  }

  /**
   * Get current price with caching
   */
  async getPrice(tokenMint: string, forceRefresh: boolean = false): Promise<number | null> {
    const cached = this.priceCache.get(tokenMint)
    const now = Date.now()

    if (!forceRefresh && cached && now - cached.timestamp < this.CACHE_TTL) {
      return cached.price
    }

    const price = await this.jupiter.getTokenPrice(tokenMint)
    if (price !== null) {
      this.priceCache.set(tokenMint, { price, timestamp: now })
    }

    return price
  }

  /**
   * Check if a strategy should execute based on conditions
   */
  async shouldExecuteStrategy(strategy: SwapStrategy): Promise<{
    shouldExecute: boolean
    reason?: string
    currentPrice?: number
  }> {
    // Check if strategy is active
    if (!strategy.isActive) {
      return { shouldExecute: false, reason: 'Strategy is not active' }
    }

    // Check cooldown period
    if (strategy.lastExecutionTime) {
      const timeSinceLastExecution = Date.now() - strategy.lastExecutionTime
      if (timeSinceLastExecution < strategy.cooldownSeconds * 1000) {
        return {
          shouldExecute: false,
          reason: `Cooldown period active (${Math.ceil((strategy.cooldownSeconds * 1000 - timeSinceLastExecution) / 1000)}s remaining)`,
        }
      }
    }

    // Check time window
    const now = Date.now()
    if (strategy.timeWindowStart && now < strategy.timeWindowStart) {
      return { shouldExecute: false, reason: 'Before time window start' }
    }
    if (strategy.timeWindowEnd && now > strategy.timeWindowEnd) {
      return { shouldExecute: false, reason: 'After time window end' }
    }

    // Check price conditions
    const currentPrice = await this.getPrice(strategy.sourceMint)
    if (currentPrice === null) {
      return { shouldExecute: false, reason: 'Unable to fetch current price' }
    }

    // Price must be within min/max range
    if (currentPrice < strategy.minPrice || currentPrice > strategy.maxPrice) {
      return {
        shouldExecute: false,
        reason: `Price ${currentPrice} outside range [${strategy.minPrice}, ${strategy.maxPrice}]`,
        currentPrice,
      }
    }

    return {
      shouldExecute: true,
      currentPrice,
    }
  }

  /**
   * Start monitoring all strategies
   */
  startMonitoring(
    onTrigger: (strategy: SwapStrategy, currentPrice: number) => Promise<void>
  ): void {
    if (this.monitorInterval) {
      console.warn('Monitoring already started')
      return
    }

    console.log('Starting price monitoring...')

    this.monitorInterval = setInterval(async () => {
      for (const [id, strategy] of this.strategies) {
        try {
          const result = await this.shouldExecuteStrategy(strategy)

          if (result.shouldExecute && result.currentPrice !== undefined) {
            console.log(
              `Strategy ${id} triggered! Price: ${result.currentPrice}, executing swap...`
            )
            await onTrigger(strategy, result.currentPrice)
          }
        } catch (error) {
          console.error(`Error checking strategy ${id}:`, error)
        }
      }
    }, this.MONITOR_INTERVAL)
  }

  /**
   * Stop monitoring
   */
  stopMonitoring(): void {
    if (this.monitorInterval) {
      clearInterval(this.monitorInterval)
      this.monitorInterval = null
      console.log('Stopped price monitoring')
    }
  }

  /**
   * Get all strategies
   */
  getStrategies(): SwapStrategy[] {
    return Array.from(this.strategies.values())
  }

  /**
   * Get a specific strategy
   */
  getStrategy(id: string): SwapStrategy | undefined {
    return this.strategies.get(id)
  }
}
