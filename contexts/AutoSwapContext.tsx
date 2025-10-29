'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { PriceMonitor, SwapStrategy } from '@/lib/priceMonitor'
import { SwapExecutor, SwapLog } from '@/lib/swapExecutor'
import { VersionedTransaction } from '@solana/web3.js'

interface AutoSwapContextType {
  strategies: SwapStrategy[]
  logs: SwapLog[]
  isMonitoring: boolean
  addStrategy: (strategy: Omit<SwapStrategy, 'id' | 'executions' | 'isActive'>) => void
  removeStrategy: (id: string) => void
  toggleStrategy: (id: string) => void
  startMonitoring: () => void
  stopMonitoring: () => void
  executeManualSwap: (
    sourceMint: string,
    targetMint: string,
    amount: number,
    slippageBps: number
  ) => Promise<SwapLog | null>
}

const AutoSwapContext = createContext<AutoSwapContextType | null>(null)

export function AutoSwapProvider({ children }: { children: React.ReactNode }) {
  const { publicKey, signTransaction } = useWallet()
  const { connection } = useConnection()
  const [strategies, setStrategies] = useState<SwapStrategy[]>([])
  const [logs, setLogs] = useState<SwapLog[]>([])
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [priceMonitor] = useState(() => new PriceMonitor(connection.rpcEndpoint))
  const [swapExecutor] = useState(() => new SwapExecutor(connection.rpcEndpoint))

  // Load strategies from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('autoswap-strategies')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setStrategies(parsed)
        // Re-add to price monitor
        parsed.forEach((s: SwapStrategy) => priceMonitor.addStrategy(s))
      } catch (error) {
        console.error('Failed to load strategies:', error)
      }
    }
  }, [priceMonitor])

  // Save strategies to localStorage
  useEffect(() => {
    localStorage.setItem('autoswap-strategies', JSON.stringify(strategies))
  }, [strategies])

  // Load logs from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('autoswap-logs')
    if (saved) {
      try {
        setLogs(JSON.parse(saved))
      } catch (error) {
        console.error('Failed to load logs:', error)
      }
    }
  }, [])

  // Save logs to localStorage
  useEffect(() => {
    localStorage.setItem('autoswap-logs', JSON.stringify(logs))
  }, [logs])

  const addStrategy = useCallback(
    (strategyData: Omit<SwapStrategy, 'id' | 'executions' | 'isActive'>) => {
      const newStrategy: SwapStrategy = {
        ...strategyData,
        id: `strategy-${Date.now()}`,
        executions: 0,
        isActive: false, // Start paused for safety
      }
      setStrategies((prev) => [...prev, newStrategy])
      priceMonitor.addStrategy(newStrategy)
    },
    [priceMonitor]
  )

  const removeStrategy = useCallback(
    (id: string) => {
      setStrategies((prev) => prev.filter((s) => s.id !== id))
      priceMonitor.removeStrategy(id)
    },
    [priceMonitor]
  )

  const toggleStrategy = useCallback(
    (id: string) => {
      setStrategies((prev) =>
        prev.map((s) =>
          s.id === id ? { ...s, isActive: !s.isActive } : s
        )
      )
      const strategy = strategies.find((s) => s.id === id)
      if (strategy) {
        priceMonitor.updateStrategy(id, { isActive: !strategy.isActive })
      }
    },
    [strategies, priceMonitor]
  )

  const startMonitoring = useCallback(() => {
    if (!publicKey || !signTransaction) {
      console.error('Wallet not connected')
      return
    }

    priceMonitor.startMonitoring(async (strategy, currentPrice) => {
      // Execute the swap
      const log = await swapExecutor.executeSwap(
        strategy,
        publicKey,
        signTransaction as (tx: VersionedTransaction) => Promise<VersionedTransaction>,
        currentPrice
      )

      // Update logs
      setLogs((prev) => [log, ...prev].slice(0, 100))

      // Update strategy execution count and last execution time
      if (log.status === 'success') {
        setStrategies((prev) =>
          prev.map((s) =>
            s.id === strategy.id
              ? {
                  ...s,
                  executions: s.executions + 1,
                  lastExecutionTime: Date.now(),
                }
              : s
          )
        )
        priceMonitor.updateStrategy(strategy.id, {
          executions: strategy.executions + 1,
          lastExecutionTime: Date.now(),
        })
      }
    })

    setIsMonitoring(true)
  }, [publicKey, signTransaction, priceMonitor, swapExecutor])

  const stopMonitoring = useCallback(() => {
    priceMonitor.stopMonitoring()
    setIsMonitoring(false)
  }, [priceMonitor])

  const executeManualSwap = useCallback(
    async (
      sourceMint: string,
      targetMint: string,
      amount: number,
      slippageBps: number
    ): Promise<SwapLog | null> => {
      if (!publicKey || !signTransaction) {
        console.error('Wallet not connected')
        return null
      }

      const log = await swapExecutor.manualSwap(
        sourceMint,
        targetMint,
        amount,
        slippageBps,
        publicKey,
        signTransaction as (tx: VersionedTransaction) => Promise<VersionedTransaction>
      )

      setLogs((prev) => [log, ...prev].slice(0, 100))
      return log
    },
    [publicKey, signTransaction, swapExecutor]
  )

  // Stop monitoring on unmount
  useEffect(() => {
    return () => {
      priceMonitor.stopMonitoring()
    }
  }, [priceMonitor])

  return (
    <AutoSwapContext.Provider
      value={{
        strategies,
        logs,
        isMonitoring,
        addStrategy,
        removeStrategy,
        toggleStrategy,
        startMonitoring,
        stopMonitoring,
        executeManualSwap,
      }}
    >
      {children}
    </AutoSwapContext.Provider>
  )
}

export function useAutoSwap() {
  const context = useContext(AutoSwapContext)
  if (!context) {
    throw new Error('useAutoSwap must be used within AutoSwapProvider')
  }
  return context
}
