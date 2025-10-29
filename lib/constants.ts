/**
 * Common Solana token addresses for easy reference
 */

export const TOKENS = {
  SOL: {
    mint: 'So11111111111111111111111111111111111111112',
    symbol: 'SOL',
    decimals: 9,
    name: 'Wrapped SOL',
  },
  USDC: {
    mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
    symbol: 'USDC',
    decimals: 6,
    name: 'USD Coin',
  },
  USDT: {
    mint: 'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB',
    symbol: 'USDT',
    decimals: 6,
    name: 'USDT',
  },
  RAY: {
    mint: '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R',
    symbol: 'RAY',
    decimals: 6,
    name: 'Raydium',
  },
  BONK: {
    mint: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
    symbol: 'BONK',
    decimals: 5,
    name: 'Bonk',
  },
  ORCA: {
    mint: 'orcaEKTdK7LKz57vaAYr9QeNsVEPfiu6QeMU1kektZE',
    symbol: 'ORCA',
    decimals: 6,
    name: 'Orca',
  },
} as const

/**
 * Default slippage values in basis points
 */
export const DEFAULT_SLIPPAGE = {
  STABLECOINS: 10, // 0.1%
  MAJOR_TOKENS: 50, // 0.5%
  MID_CAP: 100, // 1.0%
  MEME_COINS: 300, // 3.0%
} as const

/**
 * Recommended cooldown periods in seconds
 */
export const COOLDOWN_PERIODS = {
  LONG_TERM_DCA: 86400, // 24 hours
  SWING_TRADING: 14400, // 4 hours
  ACTIVE_TRADING: 3600, // 1 hour
  SCALPING: 600, // 10 minutes
} as const

/**
 * RPC endpoint URLs
 */
export const RPC_ENDPOINTS = {
  MAINNET_PUBLIC: 'https://api.mainnet-beta.solana.com',
  DEVNET_PUBLIC: 'https://api.devnet.solana.com',
  TESTNET_PUBLIC: 'https://api.testnet.solana.com',
} as const

/**
 * Explorer URLs
 */
export const EXPLORER_URLS = {
  TRANSACTION: (signature: string, cluster: string = 'mainnet') =>
    `https://explorer.solana.com/tx/${signature}${cluster !== 'mainnet' ? `?cluster=${cluster}` : ''}`,
  ADDRESS: (address: string, cluster: string = 'mainnet') =>
    `https://explorer.solana.com/address/${address}${cluster !== 'mainnet' ? `?cluster=${cluster}` : ''}`,
} as const

/**
 * Safety limits
 */
export const SAFETY_LIMITS = {
  MAX_SLIPPAGE_BPS: 500, // 5% maximum
  MAX_PRICE_IMPACT_PCT: 10, // 10% maximum price impact
  MIN_COOLDOWN_SECONDS: 60, // 1 minute minimum
  MAX_SWAP_AMOUNT_TOKENS: 1000000, // Maximum tokens per swap
} as const
