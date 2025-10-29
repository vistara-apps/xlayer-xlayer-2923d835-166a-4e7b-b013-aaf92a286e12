# XLayer AutoSwap

Automate SPL token swaps on X Layer with precision and security.

## Features

- 🔄 **Event-Driven Execution Engine**: Automated swaps based on price triggers and conditions
- 🌉 **Cross-Chain Asset Orchestration**: Seamless Solana ↔ X Layer integration
- ⚙️ **Granular Rule Configuration**: Precise control over swap parameters
- 🔒 **Integrated Safety & Simulation**: Non-custodial with pre-swap simulations
- ⚡ **Low Gas Fees**: Optimized for X Layer's minimal transaction costs

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS (standard classes only)
- **Icons**: Heroicons

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Edit `.env.local` and add your WalletConnect Project ID.

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## X Layer Network Details

- **Chain ID**: 196
- **RPC Endpoint**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000
- **Gas Fees**: Negligible compared to Ethereum

## Usage

1. **Connect Wallet**: Click "Connect Wallet" and select OKX Wallet or WalletConnect
2. **Create Strategy**: Define your automated swap rules with price thresholds, slippage, and time windows
3. **Simulate**: Test your strategy to see estimated gas costs and outcomes
4. **Deploy**: Activate your strategy on X Layer
5. **Monitor**: Track executions and performance in "My Strategies"

## Smart Contract Integration

The dApp is designed to integrate with X Layer smart contracts for:
- Strategy configuration storage
- Event-driven swap execution
- Non-custodial asset management
- Swap logging and transparency

## Security

- ✅ Non-custodial design (no private key storage)
- ✅ User-controlled spending limits
- ✅ Pre-swap simulations
- ✅ Real-time transaction logging
- ✅ Manual override capabilities

## Business Model

- **Micro-transactions**: 0.1-0.2% fee on successful swaps
- **Fixed OKB fee**: Minimal per-execution cost
- **Optimized for X Layer**: Low gas costs enable profitable micro-fees

## License

MIT

## Support

For issues and questions, please visit our [GitHub repository](https://github.com/xlayer-autoswap).
