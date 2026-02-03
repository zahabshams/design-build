// scripts/migrate.js - Database Migration
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

async function migrate() {
  const client = await pool.connect();
  
  try {
    console.log('🔄 Starting database migration...\n');

    // Leads table
    await client.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id VARCHAR(50) UNIQUE NOT NULL,
        office_area VARCHAR(20) NOT NULL,
        office_area_label VARCHAR(100),
        business_type VARCHAR(50) NOT NULL,
        business_type_label VARCHAR(100),
        site_status VARCHAR(50) NOT NULL,
        site_status_label VARCHAR(100),
        timeline VARCHAR(50) NOT NULL,
        timeline_label VARCHAR(100),
        estimated_fee DECIMAL(10,2) NOT NULL,
        gst_amount DECIMAL(10,2),
        total_amount DECIMAL(10,2),
        payment_method VARCHAR(50),
        payment_status VARCHAR(20) DEFAULT 'pending',
        payment_id VARCHAR(100),
        payment_timestamp TIMESTAMP,
        status VARCHAR(20) DEFAULT 'lead',
        contact_name VARCHAR(200),
        contact_email VARCHAR(200),
        contact_phone VARCHAR(20),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Created leads table');

    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_leads_lead_id ON leads(lead_id);
      CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
    `);
    console.log('✅ Created indexes');

    await client.query(`
      CREATE TABLE IF NOT EXISTS payment_transactions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id UUID REFERENCES leads(id),
        transaction_id VARCHAR(100) UNIQUE,
        amount DECIMAL(10,2) NOT NULL,
        status VARCHAR(20) DEFAULT 'initiated',
        gateway_transaction_id VARCHAR(200),
        completed_at TIMESTAMP
      )
    `);
    console.log('✅ Created payment_transactions table');

    await client.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(200) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        full_name VARCHAR(200),
        role VARCHAR(50) DEFAULT 'viewer',
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Created admin_users table');

    await client.query(`
      CREATE TABLE IF NOT EXISTS activity_log (
        id BIGSERIAL PRIMARY KEY,
        lead_id UUID REFERENCES leads(id),
        action VARCHAR(100) NOT NULL,
        metadata JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Created activity_log table');

    await client.query(`
      CREATE TABLE IF NOT EXISTS email_queue (
        id BIGSERIAL PRIMARY KEY,
        lead_id UUID REFERENCES leads(id),
        email_type VARCHAR(50) NOT NULL,
        recipient_email VARCHAR(200) NOT NULL,
        status VARCHAR(20) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Created email_queue table');

    await client.query(`
      CREATE TABLE IF NOT EXISTS chat_sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        lead_id VARCHAR(50),
        admin_user_id UUID REFERENCES admin_users(id),
        status VARCHAR(20) DEFAULT 'active',
        started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Created chat_sessions table');

    await client.query(`
      CREATE TABLE IF NOT EXISTS chat_messages (
        id BIGSERIAL PRIMARY KEY,
        lead_id VARCHAR(50),
        sender VARCHAR(20) NOT NULL,
        sender_name VARCHAR(200),
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Created chat_messages table');

    console.log('\n✅ Migration completed!\n');
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
