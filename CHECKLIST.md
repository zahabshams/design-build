# Deployment Checklist

Complete checklist for deploying Design & Build platform.

---

## ✅ Pre-Deployment

### Local Setup
- [ ] Node.js 18+ installed
- [ ] Git installed
- [ ] Code downloaded/cloned
- [ ] Dependencies installed (`npm install`)
- [ ] .env file created from .env.example
- [ ] DATABASE_URL added to .env
- [ ] Database migrations run (`npm run db:migrate`)
- [ ] Admin user created (`npm run db:seed`)
- [ ] App runs locally (`npm run dev`)
- [ ] Tested at http://localhost:3000

### Testing
- [ ] Landing page loads
- [ ] Wizard completes all 4 steps
- [ ] Fee calculation works
- [ ] Admin login successful
- [ ] Admin dashboard shows data
- [ ] Live chat connects
- [ ] Mobile responsive works

---

## 🌐 Cloud Deployment

### Code Preparation
- [ ] Pushed to GitHub
- [ ] All files committed
- [ ] .env NOT committed (in .gitignore)
- [ ] package.json included
- [ ] README.md included

### Platform Setup (Choose One)
#### DigitalOcean
- [ ] Account created
- [ ] App created from GitHub
- [ ] **Region: Bangalore selected** (India users)
- [ ] PostgreSQL database added
- [ ] Environment variables configured
- [ ] App deployed successfully

#### Railway
- [ ] Railway CLI installed
- [ ] Logged in to Railway
- [ ] Project initialized
- [ ] PostgreSQL added
- [ ] App deployed
- [ ] Migrations run on cloud

#### AWS
- [ ] AWS account created
- [ ] EB CLI installed
- [ ] Region: ap-south-1 selected (India users)
- [ ] Environment created
- [ ] RDS database provisioned
- [ ] App deployed

### Post-Deployment
- [ ] Database migrations run on cloud
- [ ] Seed data created on cloud
- [ ] App URL accessible
- [ ] HTTPS working (auto-enabled)
- [ ] Admin login works on cloud
- [ ] Test wizard flow on cloud
- [ ] Live chat connects on cloud

---

## 🔐 Security

### Credentials
- [ ] Admin password changed from default
- [ ] JWT_SECRET is random/secure
- [ ] Database password is strong
- [ ] API keys not in code

### Configuration
- [ ] NODE_ENV=production set
- [ ] CORS configured correctly
- [ ] Rate limiting enabled
- [ ] Helmet security enabled

---

## 🔧 Configuration

### Payment Gateway (Razorpay)
- [ ] Razorpay account created
- [ ] KYC completed
- [ ] API keys obtained
- [ ] Keys added to environment
- [ ] Tested in sandbox mode
- [ ] Switched to live mode

### Email Service (SendGrid)
- [ ] SendGrid account created
- [ ] API key generated
- [ ] Sender verified
- [ ] FROM_EMAIL configured
- [ ] Test email sent

---

## 📱 Features Check

### Frontend
- [ ] Landing page loads
- [ ] Navigation works
- [ ] Wizard opens
- [ ] All 4 steps work
- [ ] Fee displays correctly
- [ ] Payment UI shows
- [ ] Mobile responsive
- [ ] Chat widget visible

### Backend APIs
- [ ] /api/health returns 200
- [ ] /api/v1/fees/calculate works
- [ ] /api/v1/leads creates lead
- [ ] /api/v1/admin/login returns token
- [ ] /api/v1/admin/leads lists data

### Live Chat
- [ ] Socket.io connects
- [ ] Messages send/receive
- [ ] Typing indicator works
- [ ] Admin can join chat
- [ ] Chat history loads

---

## 🚀 Production Ready

### Performance
- [ ] Page load < 2 seconds
- [ ] API response < 500ms
- [ ] Database queries optimized
- [ ] Images optimized (if any)

### Monitoring
- [ ] Error logging enabled
- [ ] Uptime monitoring setup
- [ ] Database backup configured
- [ ] Analytics tracking added (optional)

### Domain & SSL
- [ ] Custom domain added (optional)
- [ ] DNS records updated
- [ ] SSL certificate active
- [ ] HTTPS redirect working

---

## 📊 Go-Live Checklist

### Final Tests
- [ ] Create test lead
- [ ] Complete payment flow
- [ ] Login as admin
- [ ] View lead in dashboard
- [ ] Export CSV
- [ ] Test chat widget
- [ ] Test on mobile device
- [ ] Test different browsers

### Business Setup
- [ ] Contact info updated
- [ ] Email templates ready
- [ ] Payment gateway activated
- [ ] Support team trained
- [ ] Documentation shared with team

### Marketing
- [ ] Website URL shared
- [ ] Social media updated
- [ ] Google Analytics added (optional)
- [ ] SEO meta tags added (optional)

---

## 🎉 Launch Day

- [ ] All systems tested
- [ ] Team briefed
- [ ] Backup plan ready
- [ ] Monitoring active
- [ ] Support available
- [ ] **LAUNCH!** 🚀

---

## 📞 Post-Launch

### Week 1
- [ ] Monitor errors daily
- [ ] Check user feedback
- [ ] Fix critical bugs
- [ ] Verify payments working
- [ ] Check database growth

### Month 1
- [ ] Review analytics
- [ ] Optimize performance
- [ ] Add requested features
- [ ] Scale if needed
- [ ] Backup and disaster recovery tested

---

**Print this checklist and check off as you go!** ✅
