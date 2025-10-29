'use client'

import { useAutoSwap } from '@/contexts/AutoSwapContext'

export function StrategyList() {
  const { strategies, removeStrategy, toggleStrategy } = useAutoSwap()

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'bg-green-500' : 'bg-gray-500'
  }

  const getStatusTextColor = (isActive: boolean) => {
    return isActive ? 'text-green-500' : 'text-gray-400'
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl font-bold">My Strategies</h2>
        <div className="text-gray-400 text-sm">
          {strategies.filter(s => s.isActive).length} active / {strategies.length} total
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
                      {strategy.sourceSymbol} → {strategy.targetSymbol}
                    </h3>
                    <p className="text-gray-400 text-sm">ID: {strategy.id}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`${getStatusColor(strategy.isActive)} w-2 h-2 rounded-full`}></span>
                  <span className={`${getStatusTextColor(strategy.isActive)} text-sm font-medium capitalize`}>
                    {strategy.isActive ? 'Active' : 'Paused'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Min Price</p>
                  <p className="text-white font-medium">${strategy.minPrice}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Max Price</p>
                  <p className="text-white font-medium">${strategy.maxPrice}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Executions</p>
                  <p className="text-white font-medium">{strategy.executions}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Max Amount</p>
                  <p className="text-white font-medium">{strategy.maxAmount}</p>
                </div>
              </div>

              <div className="mb-4 space-y-2">
                <div className="text-xs">
                  <span className="text-gray-400">Source: </span>
                  <span className="text-gray-300 font-mono text-xs">{strategy.sourceMint.slice(0, 8)}...{strategy.sourceMint.slice(-6)}</span>
                </div>
                <div className="text-xs">
                  <span className="text-gray-400">Target: </span>
                  <span className="text-gray-300 font-mono text-xs">{strategy.targetMint.slice(0, 8)}...{strategy.targetMint.slice(-6)}</span>
                </div>
                {strategy.lastExecutionTime && (
                  <div className="text-xs">
                    <span className="text-gray-400">Last Execution: </span>
                    <span className="text-gray-300">{new Date(strategy.lastExecutionTime).toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="flex space-x-3 pt-4 border-t border-gray-800">
                {strategy.isActive ? (
                  <button 
                    onClick={() => toggleStrategy(strategy.id)}
                    className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Pause
                  </button>
                ) : (
                  <button 
                    onClick={() => toggleStrategy(strategy.id)}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Activate
                  </button>
                )}
                <button 
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this strategy?')) {
                      removeStrategy(strategy.id)
                    }
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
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
            {strategies.filter(s => s.isActive).length}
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
