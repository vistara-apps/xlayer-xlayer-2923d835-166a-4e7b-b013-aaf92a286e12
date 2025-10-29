# Strategy Examples & Use Cases

This guide provides real-world examples of automated swap strategies for various trading scenarios.

## Table of Contents

1. [Basic Examples](#basic-examples)
2. [Advanced Strategies](#advanced-strategies)
3. [Token-Specific Strategies](#token-specific-strategies)
4. [Risk Management](#risk-management)
5. [Best Practices](#best-practices)

---

## Basic Examples

### Example 1: Dollar-Cost Averaging (DCA)

**Scenario:** Gradually accumulate SOL by buying dips

```javascript
Strategy Configuration:
├─ Source Token: USDC (EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)
├─ Target Token: SOL (So11111111111111111111111111111111111111112)
├─ Min Price: $0
├─ Max Price: $100 (buy when SOL is under $100)
├─ Slippage: 50 bps (0.5%)
├─ Max Amount: 50 USDC
├─ Cooldown: 86400 seconds (24 hours)
└─ Time Window: None
```

**How it works:**
- Swaps 50 USDC for SOL once per day
- Only executes when SOL price is below $100
- Builds SOL position gradually
- Low slippage for stable execution

---

### Example 2: Take Profit Strategy

**Scenario:** Sell SOL when price reaches target

```javascript
Strategy Configuration:
├─ Source Token: SOL (So11111111111111111111111111111111111111112)
├─ Target Token: USDC (EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v)
├─ Min Price: $150 (sell when SOL is above $150)
├─ Max Price: $999999
├─ Slippage: 50 bps (0.5%)
├─ Max Amount: 1 SOL
├─ Cooldown: 3600 seconds (1 hour)
└─ Time Window: None
```

**How it works:**
- Automatically sells 1 SOL when price exceeds $150
- Cooldown prevents over-selling
- Locks in profits at target price

---

### Example 3: Swing Trading Range

**Scenario:** Buy low, sell high within a range

**Buy Strategy:**
```javascript
├─ Source: USDC
├─ Target: RAY (4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R)
├─ Min Price: $0
├─ Max Price: $1.50 (buy zone)
├─ Max Amount: 100 USDC
└─ Cooldown: 1800 seconds (30 min)
```

**Sell Strategy:**
```javascript
├─ Source: RAY
├─ Target: USDC
├─ Min Price: $2.00 (sell zone)
├─ Max Price: $999999
├─ Max Amount: 50 RAY
└─ Cooldown: 1800 seconds (30 min)
```

**How it works:**
- Creates two strategies: one for buying, one for selling
- Buys when RAY drops to $1.50 or below
- Sells when RAY rises to $2.00 or above
- Profits from price oscillations

---

## Advanced Strategies

### Example 4: Time-Based Trading (Market Hours Only)

**Scenario:** Only trade during high liquidity hours (9 AM - 5 PM EST)

```javascript
Strategy Configuration:
├─ Source Token: SOL
├─ Target Token: USDC
├─ Min Price: $120
├─ Max Price: $999999
├─ Slippage: 30 bps (0.3%)
├─ Max Amount: 2 SOL
├─ Cooldown: 7200 seconds (2 hours)
├─ Time Window Start: 2024-01-01 14:00:00 (9 AM EST = 2 PM UTC)
└─ Time Window End: 2024-12-31 22:00:00 (5 PM EST = 10 PM UTC)
```

**Benefits:**
- Trades during high liquidity periods
- Reduces slippage risk
- Avoids weekend volatility
- Better price execution

---

### Example 5: Gradual Position Building

**Scenario:** Build a position over time with decreasing buy prices

**Strategy 1 (Aggressive):**
```javascript
├─ Max Price: $95
├─ Max Amount: 100 USDC
└─ Cooldown: 3600 seconds
```

**Strategy 2 (Moderate):**
```javascript
├─ Max Price: $90
├─ Max Amount: 200 USDC
└─ Cooldown: 3600 seconds
```

**Strategy 3 (Conservative):**
```javascript
├─ Max Price: $85
├─ Max Amount: 300 USDC
└─ Cooldown: 3600 seconds
```

**How it works:**
- Three strategies with different price targets
- Larger amounts at better prices
- Automatically scales into position
- Maximizes entry at optimal levels

---

### Example 6: Volatility Protection

**Scenario:** Only trade when price is stable (low slippage)

```javascript
Strategy Configuration:
├─ Source Token: BONK (DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263)
├─ Target Token: USDC
├─ Min Price: $0.00001
├─ Max Price: $0.00005
├─ Slippage: 100 bps (1.0%) ← Higher for meme coins
├─ Max Amount: 1000000 BONK
├─ Cooldown: 600 seconds (10 min)
└─ Time Window: None
```

**Considerations for meme/volatile tokens:**
- Higher slippage tolerance required
- Shorter cooldown to catch opportunities
- Smaller position sizes
- Monitor closely

---

## Token-Specific Strategies

### SOL Strategies

**Conservative SOL Accumulation:**
```javascript
├─ Target: SOL
├─ Max Price: $80 (deep dip)
├─ Max Amount: 1000 USDC
├─ Cooldown: 86400 (daily)
└─ Low risk, long-term focus
```

**Aggressive SOL Trading:**
```javascript
├─ Max Price: $120 (moderate dip)
├─ Max Amount: 100 USDC
├─ Cooldown: 3600 (hourly)
└─ Higher frequency, higher risk
```

---

### USDC Stablecoin Strategies

**Rebalancing Strategy:**
```javascript
// When portfolio is too heavy in SOL
├─ Source: SOL
├─ Target: USDC
├─ Min Price: $130 (take profit)
├─ Max Amount: 5 SOL
└─ Maintain target portfolio allocation
```

---

### DeFi Token Strategies (RAY, ORCA, etc.)

**Yield Farming Preparation:**
```javascript
├─ Source: USDC
├─ Target: RAY
├─ Max Price: $1.20 (accumulation zone)
├─ Max Amount: 500 USDC
├─ Cooldown: 21600 (6 hours)
└─ Build position for farming
```

---

## Risk Management

### Position Sizing

**Conservative (5% of portfolio):**
```javascript
Max Amount: 50 USDC (if portfolio = 1000 USDC)
Cooldown: 86400 (daily)
```

**Moderate (10% of portfolio):**
```javascript
Max Amount: 100 USDC
Cooldown: 43200 (12 hours)
```

**Aggressive (20% of portfolio):**
```javascript
Max Amount: 200 USDC
Cooldown: 14400 (4 hours)
```

### Slippage Guidelines

| Token Type | Recommended Slippage |
|-----------|---------------------|
| Stablecoins (USDC/USDT) | 10-20 bps (0.1-0.2%) |
| Major tokens (SOL, RAY) | 30-50 bps (0.3-0.5%) |
| Mid-cap tokens | 50-100 bps (0.5-1.0%) |
| Meme coins | 100-300 bps (1-3%) |
| Low liquidity | 300-500 bps (3-5%) |

### Cooldown Best Practices

| Trading Style | Recommended Cooldown |
|--------------|---------------------|
| Long-term DCA | 86400 sec (24 hours) |
| Swing trading | 14400 sec (4 hours) |
| Active trading | 3600 sec (1 hour) |
| Scalping | 600 sec (10 minutes) |

---

## Best Practices

### 1. Start Small

```javascript
// First strategy - test the waters
Max Amount: 10 USDC
Cooldown: 3600 seconds
// Increase after successful executions
```

### 2. Multiple Strategies

Create complementary strategies:
- **Strategy A**: Buy at $90 (aggressive)
- **Strategy B**: Buy at $85 (moderate)
- **Strategy C**: Buy at $80 (conservative)

### 3. Monitor Regularly

- Check execution logs daily
- Review strategy performance weekly
- Adjust parameters monthly
- Archive old strategies

### 4. Emergency Procedures

**If strategy is executing too frequently:**
1. Pause the strategy
2. Increase cooldown period
3. Narrow price range
4. Reduce max amount

**If strategy never executes:**
1. Check price range is realistic
2. Verify token addresses
3. Ensure wallet has funds
4. Review time windows

### 5. Testing Workflow

**Before going live on mainnet:**

1. **Test on Devnet:**
```bash
NEXT_PUBLIC_SOLANA_NETWORK=devnet
```

2. **Small amounts first:**
```javascript
Max Amount: 1 USDC (minimal risk)
```

3. **Gradual increase:**
```
Day 1-3: $1-10 per trade
Day 4-7: $10-50 per trade
Week 2+: Full strategy
```

---

## Common Patterns

### Pattern 1: The Ladder

Buy in stages at decreasing prices:
```javascript
Ladder Step 1: Max Price $100, Amount $50
Ladder Step 2: Max Price $95, Amount $75
Ladder Step 3: Max Price $90, Amount $100
Ladder Step 4: Max Price $85, Amount $150
```

### Pattern 2: The Pyramid

Sell in stages at increasing prices:
```javascript
Pyramid Step 1: Min Price $150, Amount 0.5 SOL
Pyramid Step 2: Min Price $175, Amount 1.0 SOL
Pyramid Step 3: Min Price $200, Amount 1.5 SOL
Pyramid Step 4: Min Price $225, Amount 2.0 SOL
```

### Pattern 3: The Range

Trade within a tight range:
```javascript
Buy:  Max Price $98-100
Sell: Min Price $102-105
Result: Profit from oscillations
```

---

## Strategy Templates

### Template: Conservative Long-Term

```javascript
├─ Slippage: 30 bps
├─ Max Amount: 5-10% of portfolio
├─ Cooldown: 24-48 hours
├─ Time Window: None
└─ Focus: Accumulation
```

### Template: Active Trader

```javascript
├─ Slippage: 50-100 bps
├─ Max Amount: 2-5% of portfolio
├─ Cooldown: 1-4 hours
├─ Time Window: Market hours
└─ Focus: Quick profits
```

### Template: DCA Bot

```javascript
├─ Slippage: 30 bps
├─ Max Amount: Fixed $ amount
├─ Cooldown: 7 days
├─ Time Window: None
└─ Focus: Regular accumulation
```

---

## Monitoring & Optimization

### Key Metrics to Track

1. **Success Rate**
   - Target: >95% successful swaps
   - If lower: Increase slippage or adjust price range

2. **Average Slippage**
   - Target: <50% of max allowed
   - If higher: Reduce max amount or avoid low liquidity periods

3. **Execution Frequency**
   - Match your expectations
   - Adjust price range or cooldown if needed

4. **Average Entry/Exit Price**
   - Compare to market average
   - Optimize ranges for better prices

### Monthly Review Checklist

- [ ] Review all execution logs
- [ ] Calculate total profit/loss
- [ ] Check success rate
- [ ] Analyze slippage patterns
- [ ] Verify cooldown periods are optimal
- [ ] Update price ranges based on market conditions
- [ ] Archive completed strategies
- [ ] Plan new strategies

---

## Disclaimer

These examples are for educational purposes only. Always:
- Do your own research
- Start with small amounts
- Monitor strategies closely
- Understand the risks
- Never invest more than you can afford to lose

**Cryptocurrency trading carries significant risk. Past performance does not guarantee future results.**

---

Happy Trading! 🎯
