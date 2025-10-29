import { Connection, PublicKey, Transaction, VersionedTransaction } from '@solana/web3.js'
import axios from 'axios'

const JUPITER_API = 'https://quote-api.jup.ag/v6'

export interface JupiterQuote {
  inputMint: string
  inAmount: string
  outputMint: string
  outAmount: string
  otherAmountThreshold: string
  swapMode: string
  slippageBps: number
  priceImpactPct: string
  routePlan: any[]
}

export interface SwapResult {
  txid: string
  inputAmount: number
  outputAmount: number
  signature: string
}

export class JupiterService {
  private connection: Connection

  constructor(rpcUrl: string) {
    this.connection = new Connection(rpcUrl, 'confirmed')
  }

  /**
   * Get a quote for swapping tokens
   */
  async getQuote(
    inputMint: string,
    outputMint: string,
    amount: number,
    slippageBps: number = 50
  ): Promise<JupiterQuote | null> {
    try {
      const params = {
        inputMint,
        outputMint,
        amount: amount.toString(),
        slippageBps,
        onlyDirectRoutes: false,
        asLegacyTransaction: false,
      }

      const response = await axios.get(`${JUPITER_API}/quote`, { params })
      return response.data
    } catch (error) {
      console.error('Error fetching Jupiter quote:', error)
      return null
    }
  }

  /**
   * Get swap transaction from Jupiter
   */
  async getSwapTransaction(
    quote: JupiterQuote,
    userPublicKey: string,
    wrapUnwrapSOL: boolean = true,
    prioritizationFeeLamports?: number
  ): Promise<string | null> {
    try {
      const response = await axios.post(`${JUPITER_API}/swap`, {
        quoteResponse: quote,
        userPublicKey,
        wrapUnwrapSOL,
        prioritizationFeeLamports,
        asLegacyTransaction: false,
      })

      return response.data.swapTransaction
    } catch (error) {
      console.error('Error getting swap transaction:', error)
      return null
    }
  }

  /**
   * Execute a swap
   */
  async executeSwap(
    swapTransaction: string,
    signTransaction: (transaction: VersionedTransaction) => Promise<VersionedTransaction>
  ): Promise<string | null> {
    try {
      // Deserialize the transaction
      const swapTransactionBuf = Buffer.from(swapTransaction, 'base64')
      const transaction = VersionedTransaction.deserialize(swapTransactionBuf)

      // Sign the transaction
      const signedTransaction = await signTransaction(transaction)

      // Send the transaction
      const rawTransaction = signedTransaction.serialize()
      const txid = await this.connection.sendRawTransaction(rawTransaction, {
        skipPreflight: false,
        maxRetries: 3,
      })

      // Confirm the transaction
      await this.connection.confirmTransaction(txid, 'confirmed')

      return txid
    } catch (error) {
      console.error('Error executing swap:', error)
      return null
    }
  }

  /**
   * Get token price in USDC
   */
  async getTokenPrice(tokenMint: string): Promise<number | null> {
    try {
      const USDC_MINT = 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'
      
      // Get a quote for 1 token to USDC
      const quote = await this.getQuote(
        tokenMint,
        USDC_MINT,
        1_000_000, // 1 token with 6 decimals
        50
      )

      if (!quote) return null

      const price = parseInt(quote.outAmount) / 1_000_000
      return price
    } catch (error) {
      console.error('Error fetching token price:', error)
      return null
    }
  }

  /**
   * Validate that a swap meets safety requirements
   */
  validateSwap(
    quote: JupiterQuote,
    maxSlippageBps: number,
    maxPriceImpactPct: number
  ): { valid: boolean; reason?: string } {
    // Check slippage
    if (quote.slippageBps > maxSlippageBps) {
      return {
        valid: false,
        reason: `Slippage ${quote.slippageBps / 100}% exceeds maximum ${maxSlippageBps / 100}%`,
      }
    }

    // Check price impact
    const priceImpact = parseFloat(quote.priceImpactPct)
    if (priceImpact > maxPriceImpactPct) {
      return {
        valid: false,
        reason: `Price impact ${priceImpact}% exceeds maximum ${maxPriceImpactPct}%`,
      }
    }

    return { valid: true }
  }

  /**
   * Simulate a swap to check if it will succeed
   */
  async simulateSwap(
    swapTransaction: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const swapTransactionBuf = Buffer.from(swapTransaction, 'base64')
      const transaction = VersionedTransaction.deserialize(swapTransactionBuf)

      const simulation = await this.connection.simulateTransaction(transaction)

      if (simulation.value.err) {
        return {
          success: false,
          error: JSON.stringify(simulation.value.err),
        }
      }

      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.message,
      }
    }
  }
}
