# ShopSphere - Deployment Guide

## 🚀 Production Deployment

This guide covers deploying ShopSphere to production environments.

## Pre-Deployment Checklist

- [ ] All environment variables are secure and not committed
- [ ] Database backups configured
- [ ] Email service verified
- [ ] Payment gateway credentials obtained
- [ ] SSL/TLS certificates ready
- [ ] CDN configured for images
- [ ] Monitoring and logging setup
- [ ] API rate limits configured
- [ ] CORS properly configured
- [ ] All tests passing

## Backend Deployment

### Option 1: Render.com (Recommended for Beginners)

1. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

2. **Deploy Backend Service**
   - New → Web Service
   - Connect to your GitHub repository
   - Select the `server` directory
   - Build command: `npm install`
   - Start command: `npm start`
   - Choose free or paid plan

3. **Configure Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=your_production_mongodb_uri
   FRONTEND_URL=https://your-frontend-domain.com
   
   JWT_SECRET=generate_secure_secret_key
   JWT_REFRESH_SECRET=generate_another_secret_key
   
   SMTP_HOST=smtp.gmail.com
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   
   CLOUDINARY_NAME=your_name
   CLOUDINARY_API_KEY=your_key
   CLOUDINARY_API_SECRET=your_secret
   
   RAZORPAY_KEY_ID=your_key
   RAZORPAY_KEY_SECRET=your_secret
   
   STRIPE_SECRET_KEY=your_key
   ```

4. **Deploy**
   - Click Deploy
   - Wait for build completion
   - Get your backend URL: `https://shopsphere-backend.onrender.com`

### Option 2: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create Heroku App**
   ```bash
   cd server
   heroku create shopsphere-backend
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_uri
   # ... set all other variables
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

### Option 3: DigitalOcean App Platform

1. Go to DigitalOcean and create new App
2. Connect GitHub repository
3. Select `server` directory
4. Configure build and run commands
5. Add environment variables
6. Deploy

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

2. **Deploy Frontend**
   - New Project → Import your repository
   - Select `client` as root directory
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

3. **Environment Variables**
   ```
   VITE_API_URL=https://your-backend-url/api
   VITE_RAZORPAY_KEY_ID=your_key
   VITE_STRIPE_PUBLISHABLE_KEY=your_key
   ```

4. **Deploy**
   - Click Deploy
   - Get frontend URL: `https://shopsphere.vercel.app`

### Option 2: Netlify

1. Go to https://netlify.com
2. New site from Git → Select repository
3. Base directory: `client`
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Set environment variables in Netlify dashboard
7. Deploy

### Option 3: GitHub Pages (Static Hosting)

```bash
cd client

# Build
npm run build

# Deploy to GitHub Pages
npm install --save-dev gh-pages

# Update package.json
# Add to scripts: "deploy": "gh-pages -d dist"

npm run deploy
```

## Database Setup

### MongoDB Atlas (Recommended)

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create free M0 cluster

2. **Create Database**
   - Cluster Name: shopsphere-prod
   - Choose AWS or your preferred provider
   - Select region closest to your users

3. **Get Connection String**
   - Click Connect button
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database password

4. **Set in Environment**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopsphere?retryWrites=true&w=majority
   ```

5. **Enable Backups**
   - Go to Backup section
   - Enable automated backups

### Backup Strategy
```bash
# Backup MongoDB to local
mongodump --uri "your_mongodb_uri" --out ./backups

# Restore from backup
mongorestore --uri "your_mongodb_uri" ./backups
```

## Email Service Setup

### Gmail (Free Option)

1. Enable 2-factor authentication on Gmail
2. Create App Password: https://myaccount.google.com/apppasswords
3. Use in environment variables:
   ```
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   ```

### SendGrid (Production Recommended)

1. Create SendGrid account at https://sendgrid.com
2. Create API key
3. Update environment:
   ```
   SMTP_HOST=smtp.sendgrid.net
   SMTP_USER=apikey
   SMTP_PASS=your_sendgrid_api_key
   ```

## Payment Gateway Setup

### Razorpay

1. Go to https://razorpay.com
2. Create account and complete KYC
3. Get API keys from Dashboard
4. Update environment variables

### Stripe

1. Go to https://stripe.com
2. Create account
3. Get API keys from Dashboard
4. Setup webhooks for payment verification

## Domain & SSL

### Custom Domain

1. Purchase domain from registrar (GoDaddy, Namecheap, etc.)
2. On Vercel/Render, add custom domain
3. Update DNS records as instructed

### SSL Certificate

Most platforms (Vercel, Render, Heroku) provide free SSL automatically.

## Monitoring & Analytics

### Application Monitoring

```bash
# Sentry for error tracking
npm install @sentry/node

# Configure in server.js
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "your_sentry_dsn" });
```

### Performance Monitoring

```bash
# New Relic
npm install newrelic
```

## Security Hardening

1. **Update Security Headers**
   ```javascript
   // In server.js
   app.use(helmet({
     contentSecurityPolicy: {
       directives: {
         defaultSrc: ["'self'"],
         styleSrc: ["'self'", "'unsafe-inline'"],
         scriptSrc: ["'self'", "'unsafe-inline'"],
         imgSrc: ["'self'", "data:", "https:"],
       },
     },
   }));
   ```

2. **Rate Limiting for Production**
   ```javascript
   // Stricter limits in production
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: process.env.NODE_ENV === 'production' ? 50 : 100
   });
   ```

3. **Database Security**
   - Enable authentication
   - Enable encryption at rest
   - Setup IP whitelist
   - Enable SSL connection

4. **API Security**
   - Use HTTPS only
   - Implement CORS properly
   - Validate all inputs
   - Sanitize outputs
   - Use secure headers

## Scaling

### Horizontal Scaling

```bash
# Use PM2 for process management
npm install -g pm2

# Start with cluster mode
pm2 start server.js -i max

# Save config
pm2 save
```

### Database Optimization

```javascript
// Add indexes for frequently queried fields
db.products.createIndex({ category: 1, price: 1 });
db.users.createIndex({ email: 1 });
db.orders.createIndex({ user: 1, createdAt: -1 });
```

### Caching Strategy

```javascript
// Redis caching
npm install redis
const redis = require('redis');
const client = redis.createClient();

// Cache frequently accessed data
app.get('/api/products', async (req, res) => {
  const cacheKey = `products:${JSON.stringify(req.query)}`;
  const cached = await client.get(cacheKey);
  if (cached) return res.json(JSON.parse(cached));
  
  // ... fetch from DB
});
```

## Maintenance

### Regular Tasks

- [ ] Monitor error logs weekly
- [ ] Check database backups
- [ ] Review security alerts
- [ ] Update dependencies monthly
- [ ] Performance optimization quarterly
- [ ] Security audit annually

### Health Checks

```javascript
// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date(),
    uptime: process.uptime()
  });
});
```

## Troubleshooting Production Issues

### High Database Response Time
```bash
# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log

# Add indexes
db.products.createIndex({ category: 1, price: 1 })
```

### Out of Memory
```bash
# Increase Node.js memory
NODE_OPTIONS=--max-old-space-size=2048 npm start

# Or in Render/Heroku configs
```

### CORS Issues in Production
```javascript
// Ensure CORS allows production URLs
app.use(cors({
  origin: [
    'https://your-frontend-domain.com',
    'https://www.your-frontend-domain.com'
  ],
  credentials: true
}));
```

## Rollback Plan

```bash
# Save deployment version
git tag v1.0.0-prod
git push origin v1.0.0-prod

# To rollback
git checkout v1.0.0-prod
# Redeploy through CI/CD
```

## Cost Optimization

- Use MongoDB Atlas free tier for development
- Use Vercel free tier for frontend
- Use Render free tier for backend (with limits)
- Optimize image delivery with CDN
- Use serverless functions for heavy computations

## CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Render
        run: |
          curl https://api.render.com/deploy/srv-${{ secrets.RENDER_SERVICE_ID }}?key=${{ secrets.RENDER_API_KEY }}
```

## Support & Resources

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.mongodb.com/atlas)
- [Express.js Production Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)

---

**Deployment Status:** Ready for Production ✅
**Last Updated:** 2024
**Maintained by:** ShopSphere Team
