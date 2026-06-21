# EduVerse Deployment Guide

## Table of Contents
1. [Environment Setup](#environment-setup)
2. [Frontend Deployment](#frontend-deployment)
3. [Backend Deployment](#backend-deployment)
4. [Database Setup](#database-setup)
5. [CI/CD Pipeline](#cicd-pipeline)
6. [Monitoring & Logging](#monitoring--logging)
7. [Security Checklist](#security-checklist)

## Environment Setup

### Production Environment Variables

**Frontend (.env.production)**
```
REACT_APP_API_URL=https://api.eduverse.com
REACT_APP_STRIPE_KEY=pk_live_...
REACT_APP_GOOGLE_CLIENT_ID=...
REACT_APP_ANALYTICS_ID=...
```

**Backend (.env.production)**
```
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/eduverse
JWT_SECRET=your_strong_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=https://eduverse.com
STRIPE_SECRET_KEY=sk_live_...
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## Frontend Deployment

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd frontend
netlify deploy --prod
```

### Option 3: AWS S3 + CloudFront

```bash
# Build the application
cd frontend
npm run build

# Upload to S3
aws s3 sync build/ s3://eduverse-bucket --delete

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

## Backend Deployment

### Option 1: Railway (Recommended)

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
cd backend
railway up
```

### Option 2: Heroku

```bash
# Install Heroku CLI
brew install heroku/brew/heroku

# Create Procfile
echo "web: node server.js" > Procfile

# Deploy
heroku create eduverse
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=...
git push heroku main
```

### Option 3: DigitalOcean

```bash
# SSH into server
ssh root@your_server_ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/Tiger-Boss345/EduMaster.git
cd EduMaster/backend

# Install dependencies
npm install --production

# Start with PM2
sudo npm install -g pm2
pm2 start server.js --name "eduverse-backend"
pm2 startup
pm2 save
```

## Database Setup

### MongoDB Atlas

1. Create cluster at mongodb.com/cloud/atlas
2. Create database user
3. Add IP whitelist
4. Get connection string
5. Update MONGODB_URI in environment

### Local MongoDB

```bash
# Using Docker
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password \
  mongo:6.0
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy EduVerse

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to Vercel
        run: |
          npm i -g vercel
          vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## Monitoring & Logging

### Application Monitoring
- Use New Relic or DataDog
- Setup alerts for critical metrics
- Monitor response times and error rates

### Log Aggregation
- Use LogRocket for frontend
- Use Winston/Morgan for backend
- Aggregate with ELK Stack or Papertrail

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Setup firewall rules
- [ ] Enable rate limiting
- [ ] Implement CORS properly
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication
- [ ] Setup backups
- [ ] Enable API key rotation
- [ ] Use security headers (helmet.js)
- [ ] Regular security audits