# Complete Deployment Guide

Step-by-step instructions for deploying to different platforms.

---

## 🇮🇳 Option 1: DigitalOcean App Platform (Bangalore)

**Best for: India users, live chat, ease of use**
**Cost: $27/month | Setup Time: 10 minutes | India Latency: 15-25ms**

### Step-by-Step:

#### 1. Prepare Your Code
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Create GitHub repository at github.com
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/design-build.git
git push -u origin main
```

#### 2. Create DigitalOcean Account
- Go to https://digitalocean.com
- Sign up (get $200 free credit!)
- Verify email

#### 3. Create App
1. Click **"Create"** → **"Apps"**
2. Choose **"GitHub"**
3. Authorize DigitalOcean
4. Select your repository
5. Branch: `main`
6. Click **"Next"**

#### 4. Configure App
1. **Region**: **SELECT BANGALORE (BLR1)** ⚠️ This is critical!
2. **Build Command**: `npm install`
3. **Run Command**: `npm start`
4. **HTTP Port**: `3000`
5. Click **"Next"**

#### 5. Add Database
1. Click **"Add Database"**
2. Choose **PostgreSQL**
3. **Region**: **Bangalore**
4. **Plan**: Basic ($15/month)
5. Click **"Create Resources"**

#### 6. Set Environment Variables
In App Platform dashboard → Settings → Environment Variables:

```
NODE_ENV=production
DATABASE_URL=${db.DATABASE_URL}
JWT_SECRET=GENERATE_RANDOM_SECRET_HERE
FRONTEND_URL=https://your-app.ondigitalocean.app
ADMIN_EMAIL=admin@yourcompany.com
ADMIN_PASSWORD=SecurePassword123!
```

**Generate JWT_SECRET:**
```bash
openssl rand -base64 32
```

#### 7. Deploy
- App Platform will auto-deploy
- Wait 5-10 minutes
- Check logs for any errors

#### 8. Run Database Migrations
1. Go to **Console** tab
2. Click **"Run Command"**
3. Enter: `npm run db:migrate`
4. Run
5. Enter: `npm run db:seed`
6. Run

#### 9. Get Your URL
- Find in **Settings** → **Domains**
- Default: `https://your-app-name.ondigitalocean.app`

#### 10. Add Custom Domain (Optional)
1. In DigitalOcean dashboard → **Domains**
2. Add your domain
3. Update DNS records:
```
Type: CNAME
Name: www
Value: your-app-name.ondigitalocean.app
```

### Cost Breakdown:
- App (Basic): $12/month
- PostgreSQL: $15/month
- **Total: $27/month**

### ✅ Done!
Your app is live in Bangalore with 15-25ms latency for India users!

---

## 🚂 Option 2: Railway

**Best for: Quick testing, global users**
**Cost: $10-15/month | Setup Time: 5 minutes | India Latency: 200-300ms**

### Step-by-Step:

#### 1. Install Railway CLI
```bash
npm install -g @railway/cli
```

#### 2. Login
```bash
railway login
# Browser will open - authorize
```

#### 3. Initialize Project
```bash
cd design-build-complete
railway init
```

#### 4. Add PostgreSQL
```bash
railway add postgresql
```

#### 5. Deploy
```bash
railway up
```

#### 6. Set Environment Variables
```bash
railway variables set NODE_ENV=production
railway variables set JWT_SECRET=$(openssl rand -base64 32)
railway variables set ADMIN_EMAIL=admin@yourcompany.com
railway variables set ADMIN_PASSWORD=YourPassword123
```

#### 7. Run Migrations
```bash
railway run npm run db:migrate
railway run npm run db:seed
```

#### 8. Get URL
```bash
railway domain
```

### ⚠️ Note for India Users:
Railway servers are in US - expect 200-300ms latency. Live chat will be slower. **Not recommended for India users.**

---

## ☁️ Option 3: AWS Elastic Beanstalk (Mumbai)

**Best for: Production, scalability, India users**
**Cost: $35-60/month | Setup Time: 1 hour | India Latency: 10-20ms**

### Prerequisites:
- AWS account
- AWS CLI installed
- EB CLI installed

### Step-by-Step:

#### 1. Install AWS CLI
```bash
# macOS
brew install awscli

# Ubuntu
sudo apt install awscli

# Configure
aws configure
# Enter: Access Key ID, Secret Key
# Region: ap-south-1 (Mumbai)
```

#### 2. Install EB CLI
```bash
pip3 install awsebcli
```

#### 3. Initialize EB
```bash
cd design-build-complete
eb init

# Selections:
# Region: 10) ap-south-1 (Mumbai)
# Application name: design-build
# Platform: Node.js 18
# SSH: Yes
```

#### 4. Create Environment
```bash
eb create production \
  --region ap-south-1 \
  --database \
  --database.engine postgres \
  --database.instance db.t3.micro

# Wait 10-15 minutes
```

#### 5. Set Environment Variables
```bash
eb setenv \
  NODE_ENV=production \
  JWT_SECRET=$(openssl rand -base64 32) \
  ADMIN_EMAIL=admin@yourcompany.com \
  ADMIN_PASSWORD=YourPassword123
```

#### 6. Get Database URL
```bash
eb console
# Go to Configuration → Database
# Copy endpoint details
# Format: postgresql://username:password@endpoint:5432/dbname
```

#### 7. Set Database URL
```bash
eb setenv DATABASE_URL="postgresql://..."
```

#### 8. Deploy
```bash
eb deploy
```

#### 9. Run Migrations
```bash
eb ssh
cd /var/app/current
npm run db:migrate
npm run db:seed
exit
```

#### 10. Get URL
```bash
eb open
```

### Cost Breakdown:
- EC2 (t3.small): $15/month
- RDS PostgreSQL: $15/month
- Load Balancer: $16/month
- **Total: ~$46/month**

With Reserved Instances: ~$35/month

---

## 🐳 Option 4: Docker (Any Platform)

**Best for: Flexibility, self-hosting**
**Cost: Depends on host | Setup Time: 30 minutes**

### Step-by-Step:

#### 1. Create Dockerfile
Already included in package! (`Dockerfile`)

#### 2. Create docker-compose.yml
Already included! (`docker-compose.yml`)

#### 3. Build and Run
```bash
# Start everything
docker-compose up -d

# Wait for database
sleep 10

# Run migrations
docker-compose exec app npm run db:migrate
docker-compose exec app npm run db:seed
```

#### 4. Access
- App: http://localhost:3000
- Database: localhost:5432

#### 5. Deploy to Any Cloud
Can deploy to:
- AWS ECS
- Google Cloud Run
- Azure Container Instances
- Any VPS with Docker

---

## 🔒 Security Setup

After deploying to ANY platform:

### 1. Change Admin Password
```bash
# Login to admin panel
# Go to settings
# Change password immediately
```

### 2. Setup Environment Variables
Never commit `.env` to git!

### 3. Enable HTTPS
Most platforms auto-enable. For custom:
```bash
# Use Let's Encrypt
certbot --nginx -d yourdomain.com
```

### 4. Setup Firewall
```bash
# Allow only necessary ports
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 22/tcp
ufw enable
```

---

## 📊 Performance Comparison

| Platform | India Latency | Setup | Cost/mo | Best For |
|----------|--------------|-------|---------|----------|
| DigitalOcean BLR | 15-25ms | Easy | $27 | India users ⭐ |
| AWS Mumbai | 10-20ms | Hard | $35-60 | Production |
| Railway | 200-300ms | Very Easy | $10-15 | Testing only |
| Heroku | 200-300ms | Easy | $16-30 | Global users |

---

## 🐛 Common Deployment Issues

### Issue: Build Fails
```
Error: Module not found
```
**Fix:**
```bash
# Ensure package.json is committed
git add package.json
git commit -m "Add package.json"
git push
```

### Issue: Database Connection Fails
```
Error: ECONNREFUSED
```
**Fix:**
- Check DATABASE_URL is correct
- Ensure database is in same region
- Check firewall allows connection

### Issue: Port Conflict
```
Error: EADDRINUSE
```
**Fix:**
```bash
# Use environment PORT
# Railway/DigitalOcean set this automatically
```

### Issue: WebSocket Not Working
```
Socket.io connection failed
```
**Fix:**
- Ensure platform supports WebSockets
- Check CORS settings
- Verify HTTP (not HTTPS) locally

---

## ✅ Post-Deployment Checklist

After deploying:

- [ ] App loads correctly
- [ ] Database connected
- [ ] Admin login works
- [ ] Wizard flow works
- [ ] Live chat connects
- [ ] Payment initiation works
- [ ] HTTPS enabled
- [ ] Custom domain added (if applicable)
- [ ] Environment variables set
- [ ] Admin password changed
- [ ] Database backup configured
- [ ] Monitoring setup
- [ ] Tested on mobile

---

## 🎯 Recommended Deployment Path

### For India Users:
1. **Start**: DigitalOcean App Platform (Bangalore)
2. **Why**: Easy + Fast + Affordable
3. **Time**: 10 minutes
4. **Cost**: $27/month

### For Global Users:
1. **Start**: Railway
2. **Why**: Easiest deployment
3. **Time**: 5 minutes
4. **Cost**: $10-15/month

### For Enterprise:
1. **Start**: AWS Mumbai
2. **Why**: Most scalable
3. **Time**: 1 hour
4. **Cost**: $35-60/month

---

## 📞 Need Help?

If stuck:
1. Check error logs: `railway logs` or platform console
2. Verify environment variables
3. Test database connection
4. Check region selection (India users!)

---

**Ready to deploy? Choose your platform and follow the guide!** 🚀
