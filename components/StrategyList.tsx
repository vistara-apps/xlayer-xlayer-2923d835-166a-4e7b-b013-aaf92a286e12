'use client'

import { useState } from 'react'

interface Strategy {
  id: string
  sourceToken: string
  targetToken: string
  status: 'active' | 'paused' | 'completed'
  minPrice: string
  maxPrice: string
  executions: number
  lastExecution: string
}

export function StrategyList() {
  // Mock data - will be replaced with actual blockchain data
  const [strategies] = useState<Strategy[]>([
    {
      id: '1',
      sourceToken: 'USDC',
      targetToken: 'OKB',
      status: 'active',
      minPrice: '0.95',
      maxPrice: '1.05',
      executions: 5,
      lastExecution: '2024-01-15 14:30:00',
    },
    {
      id: '2',
      sourceToken: 'WETH',
      targetToken: 'USDC',
      status: 'paused',
      minPrice: '2000',
      maxPrice: '2500',
      executions: 12,
      lastExecution: '2024-01-14 09:15:00',
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'paused':
        return 'bg-gray-500'
      case 'completed':
        return 'bg-blue-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-green-500'
      case 'paused':
        return 'text-gray-400'
      case 'completed':
        return 'text-blue-500'
      default:
        return 'text-gray-400'
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl font-bold">My Strategies</h2>
        <div className="flex items-center space-x-4">
          <select className="bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>All Strategies</option>
            <option>Active</option>
            <option>Paused</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      {strategies.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 text-center">
          <div className="text-gray-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-white text-xl font-semibold mb-2">No Strategies Yet</h3>
          <p className="text-gray-400 mb-6">Create your first automated swap strategy to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {strategies.map((strategy) => (
            <div key={strategy.id} className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-800 rounded-lg p-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">
                      {strategy.sourceToken} → {strategy.targetToken}
                    </h3>
                    <p className="text-gray-400 text-sm">Strategy #{strategy.id}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`${getStatusColor(strategy.status)} w-2 h-2 rounded-full`}></span>
                  <span className={`${getStatusTextColor(strategy.status)} text-sm font-medium capitalize`}>
                    {strategy.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Min Price</p>
                  <p className="text-white font-medium">{strategy.minPrice}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Max Price</p>
                  <p className="text-white font-medium">{strategy.maxPrice}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Executions</p>
                  <p className="text-white font-medium">{strategy.executions}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Last Execution</p>
                  <p className="text-white font-medium text-sm">{strategy.lastExecution}</p>
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-gray-800">
                <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  View Details
                </button>
                {strategy.status === 'active' ? (
                  <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Pause
                  </button>
                ) : (
                  <button className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Resume
                  </button>
                )}
                <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-1">Total Strategies</p>
          <p className="text-white text-3xl font-bold">{strategies.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-1">Active Strategies</p>
          <p className="text-green-500 text-3xl font-bold">
            {strategies.filter(s => s.status === 'active').length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-1">Total Executions</p>
          <p className="text-blue-500 text-3xl font-bold">
            {strategies.reduce((acc, s) => acc + s.executions, 0)}
          </p>
        </div>
      </div>
    </div>
  )
}
