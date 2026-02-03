# Project Structure

Complete file organization for the Design & Build platform.

```
design-build-complete/
│
├── 📄 README.md                  # Main documentation
├── 📄 QUICKSTART.md              # Quick start guide
├── 📄 PROJECT_STRUCTURE.md       # This file
├── 🔧 package.json               # Dependencies
├── ⚙️  .env.example              # Environment template
├── 🚫 .gitignore                 # Git ignore rules
├── 🚀 deploy.sh                  # Quick deployment script
│
├── 📁 server.js                  # Main backend server
│   ├── Express.js app
│   ├── Socket.io for live chat
│   ├── PostgreSQL database
│   ├── Authentication (JWT)
│   ├── Payment APIs
│   └── Admin APIs
│
├── 📁 public/                    # Frontend files
│   └── index.html                # Complete website
│       ├── Landing page
│       ├── 4-step wizard
│       ├── Payment UI
│       ├── Admin dashboard
│       └── Live chat widget
│
├── 📁 scripts/                   # Database scripts
│   ├── migrate.js                # Creates tables
│   └── seed.js                   # Creates admin user
│
└── 📁 docs/                      # Documentation
    ├── DEPLOYMENT.md             # Platform-specific deployment
    ├── API.md                    # API documentation
    └── LIVE-CHAT.md              # Chat implementation guide
```

---

## Key Files Explained

### Backend
- **server.js** - Main application server
  - 500+ lines
  - Handles all APIs
  - WebSocket for chat
  - Database connections

### Frontend
- **public/index.html** - Complete website
  - 1500+ lines
  - All HTML, CSS, JS in one file
  - Responsive design
  - Admin panel included

### Database
- **scripts/migrate.js** - Database setup
  - Creates 7 tables
  - Sets up indexes
  - PostgreSQL specific

- **scripts/seed.js** - Initial data
  - Creates admin user
  - Configurable credentials

### Configuration
- **.env.example** - Environment template
  - Database connection
  - API keys
  - Secrets

- **package.json** - Dependencies
  - Express, Socket.io
  - PostgreSQL client
  - Authentication

---

## Database Tables

1. **leads** - Customer leads
2. **payment_transactions** - Payment records
3. **admin_users** - Admin accounts
4. **activity_log** - Audit trail
5. **email_queue** - Email notifications
6. **chat_sessions** - Live chat sessions
7. **chat_messages** - Chat history

---

## API Endpoints

### Public APIs
- POST /api/v1/fees/calculate
- POST /api/v1/leads
- POST /api/v1/payments/initiate

### Admin APIs (Auth Required)
- POST /api/v1/admin/login
- GET /api/v1/admin/leads
- PATCH /api/v1/admin/leads/:id
- GET /api/v1/admin/analytics
- GET /api/v1/admin/leads/export

### WebSocket Events
- client_join
- admin_join
- send_message
- typing
- receive_message

---

## File Sizes

- server.js: ~15 KB
- public/index.html: ~50 KB
- scripts/migrate.js: ~5 KB
- scripts/seed.js: ~2 KB
- package.json: ~1 KB

**Total: ~75 KB** (without node_modules)

---

## Dependencies

### Production
- express (4.18.2)
- socket.io (4.5.4)
- pg (8.11.3)
- bcrypt (5.1.1)
- jsonwebtoken (9.0.2)
- cors (2.8.5)
- helmet (7.1.0)
- dotenv (16.3.1)
- express-rate-limit (7.1.5)

### Development
- nodemon (3.0.2)

---

## Environment Variables

Required:
- DATABASE_URL
- JWT_SECRET
- NODE_ENV

Optional:
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET
- SENDGRID_API_KEY
- FROM_EMAIL
- ADMIN_EMAIL
- ADMIN_PASSWORD

---

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server
- `npm run db:migrate` - Setup database
- `npm run db:seed` - Create admin user

---

**Everything you need is in this folder!** 🎉
