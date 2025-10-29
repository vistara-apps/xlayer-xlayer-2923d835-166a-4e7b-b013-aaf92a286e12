'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { parseEther } from 'viem'

interface StrategyFormData {
  sourceToken: string
  targetToken: string
  minPrice: string
  maxPrice: string
  slippage: string
  maxAmount: string
  timeWindowStart: string
  timeWindowEnd: string
  cooldown: string
}

export function StrategyForm() {
  const { address } = useAccount()
  const [formData, setFormData] = useState<StrategyFormData>({
    sourceToken: '',
    targetToken: '',
    minPrice: '',
    maxPrice: '',
    slippage: '0.5',
    maxAmount: '',
    timeWindowStart: '',
    timeWindowEnd: '',
    cooldown: '300',
  })
  const [showSimulation, setShowSimulation] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Strategy creation logic will be implemented with smart contract integration
    console.log('Creating strategy:', formData)
    alert('Strategy creation will be implemented with smart contract integration')
  }

  const handleSimulate = () => {
    setShowSimulation(true)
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
                Source Token
              </label>
              <input
                type="text"
                placeholder="0x... (Token Address)"
                value={formData.sourceToken}
                onChange={(e) => setFormData({ ...formData, sourceToken: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Target Token
              </label>
              <input
                type="text"
                placeholder="0x... (Token Address)"
                value={formData.targetToken}
                onChange={(e) => setFormData({ ...formData, targetToken: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Price Thresholds */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Min Price Threshold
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
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Max Price Threshold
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
            </div>
          </div>

          {/* Slippage and Amount */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Slippage Tolerance (%)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="0.5"
                value={formData.slippage}
                onChange={(e) => setFormData({ ...formData, slippage: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Max Swap Amount
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="0.0"
                value={formData.maxAmount}
                onChange={(e) => setFormData({ ...formData, maxAmount: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Time Windows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Time Window Start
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
                Time Window End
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
              Cooldown Period (seconds)
            </label>
            <input
              type="number"
              placeholder="300"
              value={formData.cooldown}
              onChange={(e) => setFormData({ ...formData, cooldown: e.target.value })}
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={handleSimulate}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Simulate Strategy
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-lg"
            >
              Create Strategy
            </button>
          </div>
        </form>

        {/* Simulation Modal */}
        {showSimulation && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 max-w-md w-full shadow-xl">
              <h3 className="text-white text-xl font-bold mb-4">Strategy Simulation</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Estimated Gas (OKB):</span>
                  <span className="text-white font-medium">~0.0001</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Expected Slippage:</span>
                  <span className="text-white font-medium">{formData.slippage}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Platform Fee:</span>
                  <span className="text-white font-medium">0.1%</span>
                </div>
                <div className="border-t border-gray-800 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Cost:</span>
                    <span className="text-green-500 font-bold">~0.0001 OKB</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowSimulation(false)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="text-blue-500 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Low Gas Fees</h3>
          <p className="text-gray-400 text-sm">Execute strategies with minimal OKB gas costs on X Layer</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="text-green-500 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Secure & Non-Custodial</h3>
          <p className="text-gray-400 text-sm">Your assets remain in your wallet until swap execution</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <div className="text-blue-500 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold mb-2">Fast Execution</h3>
          <p className="text-gray-400 text-sm">5,000 TPS ensures rapid strategy execution</p>
        </div>
      </div>
    </div>
  )
}
