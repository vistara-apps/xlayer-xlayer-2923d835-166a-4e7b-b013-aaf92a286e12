'use client'

import { useState } from 'react'
import { useAutoSwap } from '@/contexts/AutoSwapContext'

export function StrategyForm() {
  const { addStrategy } = useAutoSwap()
  const [formData, setFormData] = useState({
    sourceMint: '',
    targetMint: '',
    sourceSymbol: '',
    targetSymbol: '',
    minPrice: '',
    maxPrice: '',
    slippageBps: '50',
    maxAmount: '',
    timeWindowStart: '',
    timeWindowEnd: '',
    cooldownSeconds: '300',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      addStrategy({
        sourceMint: formData.sourceMint,
        targetMint: formData.targetMint,
        sourceSymbol: formData.sourceSymbol || 'Token',
        targetSymbol: formData.targetSymbol || 'Token',
        minPrice: parseFloat(formData.minPrice),
        maxPrice: parseFloat(formData.maxPrice),
        slippageBps: parseInt(formData.slippageBps),
        maxAmount: parseFloat(formData.maxAmount),
        timeWindowStart: formData.timeWindowStart ? new Date(formData.timeWindowStart).getTime() : undefined,
        timeWindowEnd: formData.timeWindowEnd ? new Date(formData.timeWindowEnd).getTime() : undefined,
        cooldownSeconds: parseInt(formData.cooldownSeconds),
      })

      alert('Strategy created successfully! Activate it from the Strategies tab to start monitoring.')
      
      // Reset form
      setFormData({
        sourceMint: '',
        targetMint: '',
        sourceSymbol: '',
        targetSymbol: '',
        minPrice: '',
        maxPrice: '',
        slippageBps: '50',
        maxAmount: '',
        timeWindowStart: '',
        timeWindowEnd: '',
        cooldownSeconds: '300',
      })
    } catch (error) {
      console.error('Error creating strategy:', error)
      alert('Failed to create strategy. Please check the console for details.')
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 shadow-xl">
        <h2 className="text-white text-2xl font-bold mb-6">Create Automated Swap Strategy</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Token Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Source Token Mint Address *
              </label>
              <input
                type="text"
                placeholder="e.g., So11111111111111111111111111111111111111112 (SOL)"
                value={formData.sourceMint}
                onChange={(e) => setFormData({ ...formData, sourceMint: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
              <input
                type="text"
                placeholder="Symbol (e.g., SOL)"
                value={formData.sourceSymbol}
                onChange={(e) => setFormData({ ...formData, sourceSymbol: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm mt-2"
              />
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Target Token Mint Address *
              </label>
              <input
                type="text"
                placeholder="e.g., EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v (USDC)"
                value={formData.targetMint}
                onChange={(e) => setFormData({ ...formData, targetMint: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
              <input
                type="text"
                placeholder="Symbol (e.g., USDC)"
                value={formData.targetSymbol}
                onChange={(e) => setFormData({ ...formData, targetSymbol: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm mt-2"
              />
            </div>
          </div>

          {/* Price Thresholds */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Min Price Threshold (USDC) *
              </label>
              <input
                type="number"
                step="0.000001"
                placeholder="0.0"
                value={formData.minPrice}
                onChange={(e) => setFormData({ ...formData, minPrice: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-gray-500 text-xs mt-1">Swap will trigger when price is above this</p>
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Max Price Threshold (USDC) *
              </label>
              <input
                type="number"
                step="0.000001"
                placeholder="0.0"
                value={formData.maxPrice}
                onChange={(e) => setFormData({ ...formData, maxPrice: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-gray-500 text-xs mt-1">Swap will trigger when price is below this</p>
            </div>
          </div>

          {/* Slippage and Amount */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Slippage Tolerance (bps) *
              </label>
              <input
                type="number"
                placeholder="50 = 0.5%"
                value={formData.slippageBps}
                onChange={(e) => setFormData({ ...formData, slippageBps: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-gray-500 text-xs mt-1">100 bps = 1%</p>
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Max Swap Amount (tokens) *
              </label>
              <input
                type="number"
                step="0.000001"
                placeholder="0.0"
                value={formData.maxAmount}
                onChange={(e) => setFormData({ ...formData, maxAmount: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-gray-500 text-xs mt-1">Maximum amount per swap</p>
            </div>
          </div>

          {/* Time Windows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Time Window Start (Optional)
              </label>
              <input
                type="datetime-local"
                value={formData.timeWindowStart}
                onChange={(e) => setFormData({ ...formData, timeWindowStart: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Time Window End (Optional)
              </label>
              <input
                type="datetime-local"
                value={formData.timeWindowEnd}
                onChange={(e) => setFormData({ ...formData, timeWindowEnd: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Cooldown */}
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Cooldown Period (seconds) *
            </label>
            <input
              type="number"
              placeholder="300"
              value={formData.cooldownSeconds}
              onChange={(e) => setFormData({ ...formData, cooldownSeconds: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="text-gray-500 text-xs mt-1">Time to wait between executions</p>
          </div>

          {/* Submit Button */}
          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
            >
              Create Strategy
            </button>
          </div>
        </form>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="text-blue-500 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Best Prices</h3>
          <p className="text-gray-400 text-sm">Jupiter aggregator finds the best rates across all Solana DEXs</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="text-green-500 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Safety First</h3>
          <p className="text-gray-400 text-sm">All swaps are simulated before execution to prevent failures</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="text-purple-500 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Automated</h3>
          <p className="text-gray-400 text-sm">Set it and forget it - strategies execute automatically</p>
        </div>
      </div>
    </div>
  )
}
