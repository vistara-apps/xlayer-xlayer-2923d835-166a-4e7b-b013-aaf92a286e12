'use client'

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi'
import { useEffect } from 'react'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()

  useEffect(() => {
    if (isConnected && chainId !== 196) {
      switchChain({ chainId: 196 })
    }
  }, [isConnected, chainId, switchChain])

  if (isConnected) {
    return (
      <div className="flex items-center space-x-4">
        {chainId !== 196 && (
          <div className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Wrong Network
          </div>
        )}
        <div className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
          {address?.slice(0, 6)}...{address?.slice(-4)}
        </div>
        <button
          onClick={() => disconnect()}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="flex space-x-3">
      {connectors.map((connector) => (
        <button
          key={connector.id}
          onClick={() => connect({ connector })}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg"
        >
          Connect {connector.name}
        </button>
      ))}
    </div>
  )
}
