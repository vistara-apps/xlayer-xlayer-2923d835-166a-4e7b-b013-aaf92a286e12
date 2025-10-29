'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useConnection } from '@solana/wallet-adapter-react'
import { LAMPORTS_PER_SOL } from '@solana/web3.js'
import { useEffect, useState } from 'react'

export function WalletConnect() {
  const { publicKey, connected } = useWallet()
  const { connection } = useConnection()
  const [balance, setBalance] = useState<number | null>(null)

  useEffect(() => {
    if (connected && publicKey) {
      // Fetch SOL balance
      connection.getBalance(publicKey).then((bal) => {
        setBalance(bal / LAMPORTS_PER_SOL)
      })
    } else {
      setBalance(null)
    }
  }, [connected, publicKey, connection])

  if (connected && publicKey) {
    return (
      <div className="flex items-center space-x-4">
        {balance !== null && (
          <div className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
            {balance.toFixed(4)} SOL
          </div>
        )}
        <div className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
          {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}
        </div>
        <WalletMultiButton className="!bg-red-500 hover:!bg-red-600 !text-white !px-4 !py-2 !rounded-lg !text-sm !font-medium !transition-colors" />
      </div>
    )
  }

  return (
    <WalletMultiButton className="!bg-blue-500 hover:!bg-blue-600 !text-white !px-6 !py-2 !rounded-lg !font-medium !transition-colors !shadow-lg" />
  )
}
