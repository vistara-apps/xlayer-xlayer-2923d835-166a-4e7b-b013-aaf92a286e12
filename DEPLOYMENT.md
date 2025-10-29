# Deployment Guide 🚀

Complete guide for deploying Solana AutoSwap to production.

## Pre-Deployment Checklist

- [ ] Test all features on devnet
- [ ] Set up dedicated Solana RPC endpoint
- [ ] Configure environment variables
- [ ] Test with small amounts on mainnet
- [ ] Set up monitoring and alerts
- [ ] Review security settings
- [ ] Backup strategy configurations

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

Vercel offers the best experience for Next.js applications with automatic deployments and preview environments.

#### Steps:

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project settings

3. **Environment Variables**

Add these in Vercel dashboard (Settings → Environment Variables):

```bash
NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta
NEXT_PUBLIC_SOLANA_RPC_URL=https://YOUR-RPC-ENDPOINT
```

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Visit your production URL

5. **Automatic Deployments**
   - Every push to `main` triggers production deployment
   - Pull requests get preview deployments
   - Instant rollbacks available

**Cost:** Free for personal projects

---

### Option 2: Netlify

1. **Build Configuration**

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

2. **Deploy**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify init
netlify deploy --prod
```

3. **Environment Variables**
   - Add in Netlify dashboard under Site Settings → Environment Variables

**Cost:** Free for personal projects

---

### Option 3: Railway

1. **Connect Repository**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"

2. **Environment Variables**
   - Click on service → Variables tab
   - Add your environment variables

3. **Deploy**
   - Railway auto-detects Next.js
   - Automatic deployments on git push

**Cost:** $5/month (includes $5 credit)

---

### Option 4: Self-Hosted (VPS/Cloud)

For maximum control and 24/7 monitoring.

#### Requirements:
- Ubuntu 20.04+ or similar
- Node.js 18+
- PM2 or similar process manager
- Nginx (optional, for reverse proxy)
- SSL certificate

#### Steps:

1. **Server Setup**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx (optional)
sudo apt install -y nginx
```

2. **Deploy Application**
```bash
# Clone repository
git clone YOUR_REPO_URL
cd YOUR_PROJECT

# Install dependencies
npm install

# Create .env.local
cp .env.example .env.local
nano .env.local

# Build application
npm run build
```

3. **Configure PM2**

Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'solana-autoswap',
    script: 'npm',
    args: 'start',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    instances: 1,
    autorestart: true,
    max_memory_restart: '1G'
  }]
}
```

Start with PM2:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

4. **Configure Nginx** (Optional)

Create `/etc/nginx/sites-available/solana-autoswap`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/solana-autoswap /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **SSL Certificate** (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

**Cost:** $5-20/month depending on provider

---

### Option 5: Docker

1. **Create Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

2. **Create docker-compose.yml**
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta
      - NEXT_PUBLIC_SOLANA_RPC_URL=${SOLANA_RPC_URL}
    restart: unless-stopped
```

3. **Deploy**
```bash
docker-compose up -d
```

---

## RPC Endpoint Setup

### Recommended Providers

#### 1. Helius (Recommended)

**Pros:**
- Generous free tier (100k requests/day)
- Low latency
- Excellent reliability
- Webhooks support

**Setup:**
1. Sign up at [helius.dev](https://helius.dev)
2. Create new project
3. Copy API key
4. Use URL: `https://rpc.helius.xyz/?api-key=YOUR_API_KEY`

**Pricing:**
- Free: 100k requests/day
- Developer: $49/month - 1M requests/day
- Professional: $249/month - 10M requests/day

#### 2. QuickNode

**Pros:**
- Fast global infrastructure
- 24/7 support
- Detailed analytics

**Setup:**
1. Sign up at [quicknode.com](https://quicknode.com)
2. Create Solana endpoint
3. Copy HTTP URL

**Pricing:**
- Build: Free - 25M credits/month
- Scale: $49/month - 100M credits/month
- Enterprise: Custom pricing

#### 3. Alchemy

**Pros:**
- Enterprise-grade infrastructure
- Enhanced APIs
- Free tier available

**Setup:**
1. Sign up at [alchemy.com](https://alchemy.com)
2. Create Solana app
3. Copy HTTPS URL

**Pricing:**
- Free: 300M compute units/month
- Growth: $49/month - 1.5B compute units/month
- Scale: Custom pricing

---

## Environment Variables Reference

### Required

```bash
# Solana Network
NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta
```

### Optional (Recommended for Production)

```bash
# Dedicated RPC Endpoint
NEXT_PUBLIC_SOLANA_RPC_URL=https://your-rpc-endpoint
```

---

## Monitoring & Maintenance

### Application Monitoring

1. **Server Monitoring** (for self-hosted)
```bash
# View logs
pm2 logs solana-autoswap

# Monitor resources
pm2 monit

# Check status
pm2 status
```

2. **Error Tracking**
   - Set up Sentry or similar service
   - Monitor browser console errors
   - Track failed transactions

3. **Performance Monitoring**
   - Use Vercel Analytics (if on Vercel)
   - Monitor RPC endpoint performance
   - Track swap success rates

### Backup Strategy

1. **Code Backups**
   - Git repository (GitHub/GitLab)
   - Regular commits
   - Tag releases

2. **User Data**
   - Strategies stored in localStorage (client-side)
   - Users responsible for their own backups
   - Provide export/import functionality (future feature)

### Updates

```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Rebuild
npm run build

# Restart (if using PM2)
pm2 restart solana-autoswap
```

---

## Security Checklist

- [ ] Use HTTPS in production
- [ ] Set up rate limiting
- [ ] Enable CORS properly
- [ ] Use environment variables for sensitive data
- [ ] Keep dependencies updated
- [ ] Monitor for security vulnerabilities
- [ ] Use Content Security Policy headers
- [ ] Implement proper error handling
- [ ] Regular security audits

---

## Performance Optimization

### 1. RPC Optimization
```javascript
// Use dedicated RPC endpoints
// Implement retry logic
// Cache token metadata
```

### 2. Build Optimization
```bash
# Analyze bundle size
npm run build

# Check lighthouse score
npx lighthouse https://your-domain.com
```

### 3. Caching Strategy
- Static assets cached by CDN (Vercel/Netlify)
- Token prices cached (10 seconds TTL)
- Strategy data in localStorage

---

## Scaling Considerations

### For High Traffic

1. **CDN**: Use Vercel/Cloudflare CDN
2. **Database**: Consider moving from localStorage to:
   - PostgreSQL for user strategies
   - Redis for caching
3. **Load Balancing**: Multiple instances behind load balancer
4. **RPC Pool**: Multiple RPC endpoints with failover

### For Multiple Users

1. **Authentication**: Add user accounts
2. **Database**: Migrate to PostgreSQL/MongoDB
3. **API Layer**: Separate backend service
4. **Rate Limiting**: Prevent abuse

---

## Troubleshooting Deployment

### Build Failures

**Issue:** `npm run build` fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Environment Variables Not Working

**Issue:** Variables undefined in production
- Ensure variables prefixed with `NEXT_PUBLIC_`
- Redeploy after adding variables
- Check provider-specific syntax

### RPC Connection Issues

**Issue:** Cannot connect to RPC
- Verify RPC URL is correct
- Check API key is valid
- Test endpoint with curl:
```bash
curl -X POST YOUR_RPC_URL \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"getHealth"}'
```

---

## Cost Estimates

### Minimal Setup (Personal Use)
- **Hosting**: Free (Vercel/Netlify)
- **RPC**: Free tier (Helius)
- **Domain**: $12/year (optional)
- **Total**: $0-12/year

### Production Setup
- **Hosting**: $0-20/month
- **RPC**: $49/month (recommended)
- **Monitoring**: $0-29/month
- **Total**: $49-98/month

### Enterprise Setup
- **Hosting**: $50-200/month
- **RPC**: $249+/month
- **Database**: $25-100/month
- **Monitoring**: $29-99/month
- **Total**: $353-648/month

---

## Support

Need help with deployment?
- Check GitHub Issues
- Review Vercel/Netlify documentation
- Contact your RPC provider support
- Join Solana Discord for general questions

---

**Good luck with your deployment! 🚀**
