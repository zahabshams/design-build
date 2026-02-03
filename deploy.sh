#!/bin/bash
# Quick Deploy Script

echo "🚀 Design & Build - Quick Deploy"
echo "================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node --version) found"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Setup environment
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ Created .env file"
    echo "⚠️  IMPORTANT: Edit .env and add your DATABASE_URL"
    echo ""
    read -p "Press Enter when you've updated .env..."
fi

# Run migrations
echo "🗄️  Setting up database..."
npm run db:migrate

if [ $? -ne 0 ]; then
    echo "❌ Migration failed. Check your DATABASE_URL in .env"
    exit 1
fi

echo "✅ Database tables created"
echo ""

# Seed database
echo "🌱 Creating admin user..."
npm run db:seed

echo ""
echo "✅ Setup complete!"
echo ""
echo "🎉 You can now run:"
echo "   npm run dev    # Development mode"
echo "   npm start      # Production mode"
echo ""
echo "📱 Then open: http://localhost:3000"
echo ""
echo "🔐 Default admin login:"
echo "   Email: admin@designbuild.com"
echo "   Password: Admin@123"
echo ""
echo "⚠️  Remember to change the admin password!"
echo ""
