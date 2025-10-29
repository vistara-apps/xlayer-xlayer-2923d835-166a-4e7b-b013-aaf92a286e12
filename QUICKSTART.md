# Quick Start Guide ⚡

Get Solana AutoSwap running in 5 minutes!

## Step 1: Install Dependencies (2 minutes)

```bash
npm install
```

## Step 2: Configure Environment (1 minute)

```bash
# Copy environment template
cp .env.example .env.local

# Edit with your settings (optional for testing)
nano .env.local
```

**Default settings work fine for testing!** The app will use:
- Solana Mainnet
- Public RPC endpoint (free)

## Step 3: Start Development Server (30 seconds)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 4: Connect Wallet (1 minute)

1. Install [Phantom Wallet](https://phantom.app/) if you haven't already
2. Click "Connect Wallet" button in the app
3. Select Phantom
4. Approve connection

## Step 5: Create Your First Strategy (1 minute)

### Simple Example: Buy SOL if price drops

```
Source Token Mint: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
Source Symbol: USDC

Target Token Mint: So11111111111111111111111111111111111111112
Target Symbol: SOL

Min Price: 0
Max Price: 100

Slippage: 50 bps
Max Amount: 10 (start with just $10 for testing!)
Cooldown: 3600 seconds
```

Click "Create Strategy"

## Step 6: Activate & Monitor

1. Go to "My Strategies" tab
2. Click "Activate" on your strategy
3. Click "▶ Start Monitoring" in the header
4. Watch the magic happen! 🎉

## Next Steps

- Check "Execution Logs" tab to see swap history
- Read [EXAMPLES.md](./EXAMPLES.md) for more strategy ideas
- Review [README.md](./README.md) for detailed documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) when ready to deploy

## Popular Token Addresses

Copy-paste these for quick testing:

**SOL (Native)**
```
So11111111111111111111111111111111111111112
```

**USDC**
```
EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

**USDT**
```
Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB
```

**RAY (Raydium)**
```
4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R
```

## Testing on Devnet (Optional)

Want to test without real money?

1. Edit `.env.local`:
```bash
NEXT_PUBLIC_SOLANA_NETWORK=devnet
```

2. Get devnet SOL:
```bash
solana airdrop 2 YOUR_WALLET_ADDRESS --url devnet
```

3. Use devnet token addresses (find on Solana Explorer)

## Troubleshooting

**"Wallet not connected"**
- Install Phantom wallet extension
- Refresh page
- Try connecting again

**"Failed to get quote"**
- Make sure you have USDC in your wallet
- Check token addresses are correct
- Ensure amounts are reasonable

**"Transaction failed"**
- Need SOL for transaction fees (~0.0001 SOL)
- Try increasing slippage
- Check wallet has enough tokens

## Support

- 📖 Full docs: [README.md](./README.md)
- 💡 Examples: [EXAMPLES.md](./EXAMPLES.md)
- 🚀 Deploy: [DEPLOYMENT.md](./DEPLOYMENT.md)
- 🐛 Issues: [GitHub Issues](https://github.com/vistara-apps/xlayer-xlayer-2923d835-166a-4e7b-b013-aaf92a286e12/issues)

## Safety Tips

- ⚠️ Start with SMALL amounts ($5-10)
- ✅ Test on devnet first if unsure
- 🔒 Never share your private keys
- 📊 Monitor execution logs regularly
- 🎯 Use realistic price ranges

---

**That's it! You're ready to automate your trades! 🎉**

Have fun and trade safely! 🚀
