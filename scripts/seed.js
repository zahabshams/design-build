// scripts/seed.js - Database Seed
require('dotenv').config();
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

async function seed() {
  const client = await pool.connect();
  
  try {
    console.log('🌱 Seeding database...\n');

    // Create admin user
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@designbuild.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    await client.query(`
      INSERT INTO admin_users (email, password_hash, full_name, role)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (email) DO NOTHING
    `, [adminEmail, passwordHash, 'Admin User', 'super_admin']);
    
    console.log('✅ Created admin user');
    console.log(`   Email: ${adminEmail}`);
    console.log(`   Password: ${adminPassword}`);
    console.log('   ⚠️  CHANGE PASSWORD IN PRODUCTION!\n');

    console.log('✅ Seeding completed!\n');
    console.log('You can now:');
    console.log('1. Run: npm start');
    console.log('2. Open: http://localhost:3000');
    console.log('3. Login with admin credentials\n');
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
