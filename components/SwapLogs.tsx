'use client'

import { useAutoSwap } from '@/contexts/AutoSwapContext'

export function SwapLogs() {
  const { logs } = useAutoSwap()

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-500'
      case 'failed':
        return 'bg-red-500'
      case 'pending':
        return 'bg-yellow-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-500'
      case 'failed':
        return 'text-red-500'
      case 'pending':
        return 'text-yellow-500'
      default:
        return 'text-gray-400'
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl font-bold">Execution Logs</h2>
        <div className="text-gray-400 text-sm">
          {logs.filter(l => l.status === 'success').length} successful / {logs.length} total
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 text-center">
          <div className="text-gray-500 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-white text-xl font-semibold mb-2">No Execution Logs Yet</h3>
          <p className="text-gray-400 mb-6">Logs will appear here when strategies execute swaps</p>
        </div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <div 
              key={log.id} 
              className={`bg-gray-900 border rounded-lg p-6 ${
                log.status === 'success' ? 'border-green-800' : 
                log.status === 'failed' ? 'border-red-800' : 
                'border-gray-800'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className={`${getStatusColor(log.status)} w-3 h-3 rounded-full`}></div>
                  <div>
                    <h3 className="text-white font-semibold">
                      {log.inputToken} → {log.outputToken}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className={`${getStatusTextColor(log.status)} text-sm font-medium uppercase`}>
                  {log.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Input Amount</p>
                  <p className="text-white font-medium">{log.inputAmount.toFixed(6)}</p>
                </div>
                {log.outputAmount && (
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Output Amount</p>
                    <p className="text-white font-medium">{log.outputAmount.toFixed(6)}</p>
                  </div>
                )}
                {log.txSignature && (
                  <div className="col-span-2">
                    <p className="text-gray-400 text-xs mb-1">Transaction</p>
                    <a 
                      href={`https://explorer.solana.com/tx/${log.txSignature}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-400 text-sm font-mono"
                    >
                      {log.txSignature.slice(0, 8)}...{log.txSignature.slice(-8)}
                    </a>
                  </div>
                )}
              </div>

              {log.error && (
                <div className="mt-4 p-3 bg-red-900/20 border border-red-800 rounded-lg">
                  <p className="text-red-400 text-sm">
                    <span className="font-semibold">Error: </span>
                    {log.error}
                  </p>
                </div>
              )}

              {log.strategyId !== 'manual' && (
                <div className="mt-4 text-xs text-gray-500">
                  Strategy ID: {log.strategyId}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-1">Total Swaps</p>
          <p className="text-white text-3xl font-bold">{logs.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-1">Successful</p>
          <p className="text-green-500 text-3xl font-bold">
            {logs.filter(l => l.status === 'success').length}
          </p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
          <p className="text-gray-400 text-sm mb-1">Failed</p>
          <p className="text-red-500 text-3xl font-bold">
            {logs.filter(l => l.status === 'failed').length}
          </p>
        </div>
      </div>
    </div>
  )
}
