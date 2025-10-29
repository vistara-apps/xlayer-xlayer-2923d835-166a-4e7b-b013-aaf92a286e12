# Solana AutoSwap 🚀

An advanced, production-ready automated token swapping application for Solana. Monitor token prices and execute automated swaps using Jupiter aggregator with customizable strategies, safety checks, and real-time logging.

## 🌟 Features

- **🔗 Phantom Wallet Integration**: Seamless connection with Phantom and other Solana wallets
- **📊 Price Monitoring**: Real-time price tracking with customizable thresholds
- **⚡ Jupiter Aggregator**: Best swap rates across all Solana DEXs (Raydium, Orca, Serum, etc.)
- **🛡️ Safety First**: 
  - Transaction simulation before execution
  - Slippage protection
  - Price impact validation
  - Cooldown periods between swaps
- **⏰ Time Windows**: Execute swaps only during specific time periods
- **📝 Execution Logs**: Complete history of all swap attempts and results
- **🎯 Manual Override**: Execute swaps manually when needed
- **💾 Persistent Storage**: Strategies and logs saved to browser localStorage
- **🔐 Secure**: No private keys stored - all transactions signed through wallet

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ StrategyForm │  │ StrategyList │  │  SwapLogs    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            ▼
            ┌───────────────────────────────┐
            │   AutoSwapContext (State)     │
            └───────────────┬───────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌───────────────┐  ┌─────────────────┐  ┌──────────────┐
│ PriceMonitor  │  │  SwapExecutor   │  │   Jupiter    │
│   Service     │  │    Service      │  │   Service    │
└───────────────┘  └─────────────────┘  └──────────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            ▼
                ┌───────────────────────┐
                │   Solana Blockchain   │
                │  (via Wallet Adapter) │
                └───────────────────────┘
```

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Phantom wallet browser extension (or Solflare)
- SOL tokens for transaction fees

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone https://github.com/vistara-apps/xlayer-xlayer-2923d835-166a-4e7b-b013-aaf92a286e12.git
cd xlayer-xlayer-2923d835-166a-4e7b-b013-aaf92a286e12

# Install dependencies
npm install
```

### 2. Configure Environment

```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local with your settings
nano .env.local
```

**Environment Variables:**

```bash
# Network: mainnet-beta (production) or devnet (testing)
NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta

# RPC URL (optional - uses public RPC by default)
# For production, use a dedicated RPC provider
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Connect Wallet

1. Click "Connect Wallet" in the header
2. Select your wallet (Phantom recommended)
3. Approve the connection

## 📖 Usage Guide

### Creating a Strategy

1. Navigate to the "Create Strategy" tab
2. Fill in the required fields:
   - **Source Token**: Mint address of token to swap FROM (e.g., SOL: `So11111111111111111111111111111111111111112`)
   - **Target Token**: Mint address of token to swap TO (e.g., USDC: `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`)
   - **Min/Max Price**: Price range in USDC (swap triggers when price is within this range)
   - **Slippage**: Maximum acceptable slippage in basis points (50 = 0.5%)
   - **Max Amount**: Maximum tokens to swap per execution
   - **Cooldown**: Minimum seconds between swap executions
3. Click "Create Strategy"

### Popular Token Addresses

```javascript
// Native SOL
So11111111111111111111111111111111111111112

// USDC
EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v

// USDT
Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB

// RAY (Raydium)
4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R

// BONK
DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263
```

Find more token addresses on [Solana Explorer](https://explorer.solana.com/).

### Managing Strategies

1. Go to "My Strategies" tab
2. **Activate**: Click "Activate" to enable price monitoring
3. **Pause**: Click "Pause" to temporarily disable
4. **Delete**: Remove a strategy permanently

### Starting Auto-Monitoring

1. Ensure at least one strategy is **Active**
2. Click "▶ Start Monitoring" in the header
3. The system will check prices every 5 seconds
4. Swaps execute automatically when conditions are met

### Viewing Logs

1. Navigate to "Execution Logs" tab
2. View all swap attempts with:
   - Success/failure status
   - Transaction signatures (click to view on explorer)
   - Input/output amounts
   - Error messages (if failed)

## 🔒 Security Best Practices

### Private Key Handling

- **NEVER** store private keys in code or environment variables
- All transactions are signed through your wallet (Phantom/Solflare)
- The app never has access to your private keys
- Always verify transactions before approving in your wallet

### Recommended Safety Measures

1. **Start with small amounts** when testing strategies
2. **Use devnet first** for testing (`NEXT_PUBLIC_SOLANA_NETWORK=devnet`)
3. **Set reasonable slippage** (0.5% - 1% for most tokens)
4. **Use cooldown periods** to prevent rapid successive swaps
5. **Monitor execution logs** regularly
6. **Use a dedicated RPC** for production to avoid rate limits

### RPC Provider Recommendations

For production use, consider these RPC providers:

- **Helius** (https://helius.dev) - Recommended, generous free tier
- **QuickNode** (https://quicknode.com) - Reliable, good performance
- **Alchemy** (https://alchemy.com) - Enterprise-grade infrastructure
- **GenesysGo** (https://genesysgo.com) - Solana-focused

## 🧪 Testing

### Testing on Devnet

1. Set network to devnet:
```bash
NEXT_PUBLIC_SOLANA_NETWORK=devnet
```

2. Get devnet SOL from faucet:
```bash
solana airdrop 2 YOUR_WALLET_ADDRESS --url devnet
```

3. Use devnet token addresses for testing

### Simulating Swaps

All swaps are simulated before execution. Check logs for simulation results.

## 🏭 Production Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub

2. Import project to Vercel:
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

3. Configure environment variables in Vercel dashboard

4. Deploy:
```bash
vercel --prod
```

### Deploy to Other Platforms

The app is a standard Next.js application and can be deployed to:
- **Netlify**: `npm run build` + deploy `out/` directory
- **AWS Amplify**: Connect GitHub repo
- **Cloudflare Pages**: Connect GitHub repo
- **Railway**: Deploy with one click

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📊 Configuration Examples

### Example 1: Buy SOL when price drops

```javascript
Source: USDC (EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)
Target: SOL (So11111111111111111111111111111111111111112)
Min Price: 0
Max Price: 100  // Buy when SOL < $100
Slippage: 50 bps (0.5%)
Max Amount: 100 USDC
Cooldown: 3600 seconds (1 hour)
```

### Example 2: Sell SOL when price rises

```javascript
Source: SOL (So11111111111111111111111111111111111111112)
Target: USDC (EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)
Min Price: 150  // Sell when SOL > $150
Max Price: 999999
Slippage: 50 bps (0.5%)
Max Amount: 1 SOL
Cooldown: 1800 seconds (30 minutes)
```

### Example 3: Time-based trading

```javascript
Source: RAY (4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R)
Target: USDC (EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)
Min Price: 0.5
Max Price: 2.0
Time Window Start: 2024-01-01 09:00:00  // Only trade during market hours
Time Window End: 2024-12-31 17:00:00
Cooldown: 900 seconds (15 minutes)
```

## 🛠️ Troubleshooting

### Common Issues

**"Wallet not connected"**
- Install Phantom or Solflare wallet extension
- Refresh page after installation
- Click "Connect Wallet" and approve connection

**"Failed to get quote"**
- Check token addresses are valid
- Ensure you have enough tokens in your wallet
- Try increasing slippage tolerance
- Verify RPC connection

**"Simulation failed"**
- Insufficient SOL for transaction fees
- Token account doesn't exist (need to create ATA)
- Slippage too low for current market conditions
- Check token balance

**"Transaction failed"**
- Network congestion - try again
- Increase priority fee
- Check wallet approval

### Getting Help

- Check execution logs for detailed error messages
- View transaction on [Solana Explorer](https://explorer.solana.com/)
- Verify wallet has sufficient SOL for fees
- Test with smaller amounts first

## 📝 API Reference

### Jupiter Aggregator

This app uses Jupiter V6 API for swaps:
- Docs: https://station.jup.ag/docs/apis/swap-api
- Aggregates liquidity from all major Solana DEXs
- Smart routing for best prices
- No API key required

### Supported DEXs (via Jupiter)

- Raydium
- Orca
- Serum
- Saber  
- Mercurial
- Aldrin
- Cropper
- Stepn
- Penguin
- Lifinity
- Cykura

## 🔄 System Requirements

### Minimum

- 2 GB RAM
- Modern web browser (Chrome, Firefox, Brave)
- Internet connection
- Phantom wallet

### Recommended for Production

- 4 GB RAM
- Dedicated Solana RPC endpoint
- Server/VPS for 24/7 monitoring
- Backup RPC endpoints

## 📜 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⚠️ Disclaimer

This software is provided "as is" without warranty of any kind. Cryptocurrency trading carries risk. Always do your own research and never invest more than you can afford to lose. The developers are not responsible for any financial losses incurred while using this software.

## 📞 Support

- **GitHub Issues**: Report bugs or request features
- **Documentation**: Check this README
- **Solana Discord**: General Solana questions

## 🎯 Roadmap

- [ ] Advanced charting and analytics
- [ ] Multiple strategy templates
- [ ] Telegram/Discord notifications
- [ ] Portfolio tracking
- [ ] Advanced order types (limit, stop-loss)
- [ ] Multi-wallet support
- [ ] Strategy backtesting
- [ ] Mobile app

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Jupiter Aggregator](https://jup.ag/)
- Wallet integration via [@solana/wallet-adapter](https://github.com/solana-labs/wallet-adapter)
- UI styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Happy Trading! 🚀**

Built with ❤️ for the Solana ecosystem
