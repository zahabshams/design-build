// server.js - Complete Design & Build Backend with Live Chat
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Pool } = require('pg');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Create HTTP server for Socket.io
const server = http.createServer(app);

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || '*',
    methods: ["GET", "POST"],
    credentials: true
  },
  pingTimeout: 60000,
  pingInterval: 25000
});

// Middleware
app.use(helmet({
  contentSecurityPolicy: false
}));
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());
app.use(express.static('public'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// Logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================================================
// FEE CONFIGURATION
// ============================================================================
const feeStructure = {
  'under1000': { bare: 15000, partial: 12000, renovation: 10000 },
  '1000-3000': { bare: 30000, partial: 25000, renovation: 20000 },
  '3000-10000': { bare: 75000, partial: 60000, renovation: 50000 },
  'over10000': { bare: 150000, partial: 120000, renovation: 100000 }
};

const GST_PERCENTAGE = 18;

function calculateFee(area, site) {
  const siteKey = site === 'bare' ? 'bare' : site === 'partial' ? 'partial' : 'renovation';
  const baseFee = feeStructure[area]?.[siteKey] || 0;
  const gstAmount = Math.round((baseFee * GST_PERCENTAGE) / 100);
  const totalAmount = baseFee + gstAmount;
  return { base_fee: baseFee, gst_percentage: GST_PERCENTAGE, gst_amount: gstAmount, total_amount: totalAmount, currency: 'INR' };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function generateLeadId() {
  return 'DB-' + Date.now().toString(36).toUpperCase() + '-' + crypto.randomBytes(2).toString('hex').toUpperCase();
}

function generateTransactionId() {
  return 'TXN-' + Date.now().toString(36).toUpperCase() + '-' + crypto.randomBytes(3).toString('hex').toUpperCase();
}

async function logActivity(leadId, action, metadata = {}) {
  try {
    await pool.query(`INSERT INTO activity_log (lead_id, action, metadata) VALUES ($1, $2, $3)`, [leadId, action, JSON.stringify(metadata)]);
  } catch (error) {
    console.error('Error logging activity:', error);
  }
}

// ============================================================================
// AUTHENTICATION
// ============================================================================
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, error: 'Access token required' });
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) return res.status(403).json({ success: false, error: 'Invalid token' });
    req.user = user;
    next();
  });
}

// ============================================================================
// SOCKET.IO - LIVE CHAT
// ============================================================================
io.on('connection', (socket) => {
  console.log('🔌 Client connected:', socket.id);

  socket.on('client_join', async (data) => {
    const { leadId, contactName } = data;
    try {
      socket.join(leadId);
      socket.leadId = leadId;
      await pool.query(`INSERT INTO chat_sessions (lead_id, status) VALUES ($1, 'waiting') ON CONFLICT DO NOTHING`, [leadId]);
      io.to('admin-room').emit('client_waiting', { leadId, contactName, timestamp: new Date() });
      socket.emit('receive_message', { id: Date.now(), sender: 'system', message: 'Welcome! An agent will be with you shortly.', timestamp: new Date() });
    } catch (error) {
      console.error('Client join error:', error);
    }
  });

  socket.on('admin_join', async (data) => {
    try {
      socket.join('admin-room');
      const activeSessions = await pool.query(`SELECT cs.*, l.lead_id, l.contact_name FROM chat_sessions cs JOIN leads l ON cs.lead_id = l.id WHERE cs.status IN ('active', 'waiting') ORDER BY cs.started_at DESC`);
      socket.emit('active_chats', activeSessions.rows);
    } catch (error) {
      console.error('Admin join error:', error);
    }
  });

  socket.on('send_message', async (data) => {
    const { leadId, message, sender, senderName } = data;
    try {
      const result = await pool.query(`INSERT INTO chat_messages (lead_id, sender, sender_name, message) VALUES ($1, $2, $3, $4) RETURNING id, created_at`, [leadId, sender, senderName, message]);
      const messageData = { id: result.rows[0].id, leadId, sender, senderName, message, timestamp: result.rows[0].created_at };
      io.to(leadId).emit('receive_message', messageData);
      if (sender === 'client') io.to('admin-room').emit('new_message_alert', { leadId, message });
    } catch (error) {
      console.error('Send message error:', error);
    }
  });

  socket.on('typing', (data) => {
    socket.to(data.leadId).emit('user_typing', { isTyping: data.isTyping, userName: data.userName });
  });

  socket.on('disconnect', () => {
    console.log('🔌 Disconnected:', socket.id);
  });
});

// ============================================================================
// ROUTES
// ============================================================================
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

app.post('/api/v1/fees/calculate', (req, res) => {
  const { office_area, site_status } = req.body;
  if (!office_area || !site_status) return res.status(400).json({ success: false, error: 'Missing parameters' });
  res.json({ success: true, data: calculateFee(office_area, site_status) });
});

app.post('/api/v1/leads', async (req, res) => {
  try {
    const { office_area, office_area_label, business_type, business_type_label, site_status, site_status_label, timeline, timeline_label, contact_name, contact_email, contact_phone } = req.body;
    if (!office_area || !business_type || !site_status || !timeline) return res.status(400).json({ success: false, error: 'Missing required fields' });
    
    const leadId = generateLeadId();
    const feeDetails = calculateFee(office_area, site_status);
    const result = await pool.query(
      `INSERT INTO leads (lead_id, office_area, office_area_label, business_type, business_type_label, site_status, site_status_label, timeline, timeline_label, estimated_fee, gst_amount, total_amount, contact_name, contact_email, contact_phone) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) RETURNING id, lead_id, created_at`,
      [leadId, office_area, office_area_label, business_type, business_type_label, site_status, site_status_label, timeline, timeline_label, feeDetails.base_fee, feeDetails.gst_amount, feeDetails.total_amount, contact_name, contact_email, contact_phone]
    );
    
    res.status(201).json({ success: true, data: { id: result.rows[0].id, lead_id: result.rows[0].lead_id, estimated_fee: feeDetails.base_fee, total_amount: feeDetails.total_amount } });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, error: 'Error creating lead' });
  }
});

app.post('/api/v1/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await pool.query('SELECT * FROM admin_users WHERE email = $1 AND is_active = true', [email]);
    if (result.rows.length === 0) return res.status(401).json({ success: false, error: 'Invalid credentials' });
    
    const user = result.rows[0];
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) return res.status(401).json({ success: false, error: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'your-secret-key', { expiresIn: '7d' });
    res.json({ success: true, data: { token, user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role } } });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Login error' });
  }
});

app.get('/api/v1/admin/leads', authenticateToken, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let query = 'SELECT * FROM leads';
    const params = [];
    if (status && status !== 'all') {
      query += ' WHERE status = $1';
      params.push(status);
    }
    query += ` ORDER BY created_at DESC LIMIT ${limit} OFFSET ${(page - 1) * limit}`;
    const result = await pool.query(query, params);
    res.json({ success: true, data: { leads: result.rows } });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error fetching leads' });
  }
});

// ============================================================================
// START SERVER
// ============================================================================
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`💬 WebSocket ready for live chat`);
});

process.on('SIGTERM', () => {
  console.log('Shutting down...');
  pool.end();
  process.exit(0);
});
