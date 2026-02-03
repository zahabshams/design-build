# ⚡ Quick Start Guide

Get your Design & Build website running in 5 minutes!

---

## 🚀 Local Development (2 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env

# 3. Edit .env - add your database URL
# Get free database from:
# - Railway: https://railway.app
# - Supabase: https://supabase.com

# 4. Setup database
npm run db:migrate
npm run db:seed

# 5. Start server
npm run dev

# 6. Open browser
# http://localhost:3000
```

**Default Login:**
- Email: admin@designbuild.com
- Password: Admin@123

---

## ☁️ Deploy to Cloud (5 minutes)

### Option A: DigitalOcean (Recommended for India)

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/design-build.git
git push -u origin main

# 2. Go to digitalocean.com
# 3. Click "Create" → "Apps"
# 4. Select GitHub repo
# 5. Choose "Bangalore" region
# 6. Add PostgreSQL database
# 7. Deploy!
```

### Option B: Railway (Global)

```bash
# 1. Install CLI
npm install -g @railway/cli

# 2. Deploy
railway login
railway init
railway add postgresql
railway up

# 3. Setup database
railway run npm run db:migrate
railway run npm run db:seed

# 4. Get URL
railway domain
```

---

## 📋 Checklist

Before going live:

- [ ] npm install worked
- [ ] Database connected
- [ ] Migrations ran successfully
- [ ] Admin login works
- [ ] Wizard completes
- [ ] Changed admin password
- [ ] Added payment keys (Razorpay)
- [ ] Added email keys (SendGrid)

---

## 🆘 Troubleshooting

**Database connection failed?**
- Check DATABASE_URL in .env
- Make sure database is running

**Port already in use?**
- Kill other process or change PORT in .env

**Module not found?**
- Run `npm install` again

---

## 📚 Next Steps

1. Read `README.md` for detailed info
2. See `docs/DEPLOYMENT.md` for cloud deployment
3. Customize design in `public/index.html`
4. Add your payment gateway keys
5. Setup email service

---

**You're ready to go! 🎉**
