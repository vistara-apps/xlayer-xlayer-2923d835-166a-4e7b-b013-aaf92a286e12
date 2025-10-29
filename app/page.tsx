'use client'

import { useState } from 'react'
import { WalletConnect } from '@/components/WalletConnect'
import { StrategyForm } from '@/components/StrategyForm'
import { StrategyList } from '@/components/StrategyList'
import { useAccount } from 'wagmi'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'create' | 'strategies'>('create')
  const { isConnected } = useAccount()

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">X</span>
              </div>
              <div>
                <h1 className="text-white text-xl font-bold">XLayer AutoSwap</h1>
                <p className="text-gray-400 text-sm">Automated Token Swapping</p>
              </div>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-white text-3xl font-bold mb-4">Welcome to XLayer AutoSwap</h2>
              <p className="text-gray-400 text-lg mb-8">
                Automate your token swaps with precision and security on X Layer. Connect your wallet to get started.
              </p>
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 text-left">
                <h3 className="text-white font-semibold mb-3">Key Features:</h3>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Event-driven automated swaps</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Cross-chain asset orchestration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Granular rule configuration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Low gas fees on X Layer</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex space-x-4 mb-8 border-b border-gray-800">
              <button
                onClick={() => setActiveTab('create')}
                className={`px-6 py-3 font-semibold transition-colors ${
                  activeTab === 'create'
                    ? 'text-blue-500 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Create Strategy
              </button>
              <button
                onClick={() => setActiveTab('strategies')}
                className={`px-6 py-3 font-semibold transition-colors ${
                  activeTab === 'strategies'
                    ? 'text-blue-500 border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                My Strategies
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'create' ? <StrategyForm /> : <StrategyList />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-3">About</h3>
              <p className="text-gray-400 text-sm">
                XLayer AutoSwap provides advanced, rule-based automated token swapping on X Layer with minimal gas fees.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Network</h3>
              <div className="space-y-2 text-sm">
                <p className="text-gray-400">Chain ID: <span className="text-white">196</span></p>
                <p className="text-gray-400">Gas Token: <span className="text-white">OKB</span></p>
                <p className="text-gray-400">TPS: <span className="text-white">5,000</span></p>
              </div>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-3">Resources</h3>
              <div className="space-y-2">
                <a href="https://www.okx.com/explorer/xlayer" target="_blank" rel="noopener noreferrer" className="block text-blue-500 hover:text-blue-400 text-sm">
                  Block Explorer
                </a>
                <a href="https://docs.xlayer.tech" target="_blank" rel="noopener noreferrer" className="block text-blue-500 hover:text-blue-400 text-sm">
                  Documentation
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            © 2024 XLayer AutoSwap. Built on X Layer (OKX L2).
          </div>
        </div>
      </footer>
    </div>
  )
}
