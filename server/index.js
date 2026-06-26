require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const PORT = process.env.PORT || 4000;

let pool;
async function initDb() {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'lychee_app',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  });
  // simple ping
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    console.log('Connected to MySQL');
  } catch (err) {
    console.error('MySQL connection failed:', err.message);
  }
}

function authMiddleware(req, res, next) {
  const auth = req.headers['authorization'] || req.headers['x-access-token'];
  if (!auth) return res.status(401).json({ error: 'missing_authorization' });
  const token = (typeof auth === 'string' && auth.startsWith('Bearer ')) ? auth.split(' ')[1] : auth;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'please_change_this_secret');
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'invalid_token' });
  }
}

// Auth endpoint to exchange admin credentials for a JWT
app.post('/api/login', async (req, res) => {
  const { user, pass } = req.body || {};
  const adminUser = process.env.ADMIN_USER || 'admin';
  const adminPass = process.env.ADMIN_PASS || 'changeme';
  if (!user || !pass) return res.status(400).json({ error: 'missing_credentials' });
  if (user !== adminUser || pass !== adminPass) return res.status(401).json({ error: 'invalid_credentials' });
  const token = jwt.sign({ user }, process.env.JWT_SECRET || 'please_change_this_secret', { expiresIn: '8h' });
  return res.json({ token });
});

// Create COA record (protected)
app.post('/api/coa', authMiddleware, async (req, res) => {
  const { serial, artistName, artworkTitle, year, medium, dimensions, provenance, issueDate } = req.body;
  if (!serial) return res.status(400).json({ error: 'serial required' });
  try {
    const sql = `INSERT INTO coa_records (serial, artist_name, artwork_title, year, medium, dimensions, provenance, issue_date, created_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`;
    const params = [serial, artistName || null, artworkTitle || null, year || null, medium || null, dimensions || null, provenance || null, issueDate || null];
    const [result] = await pool.execute(sql, params);
    return res.json({ ok: true, id: result.insertId });
  } catch (err) {
    console.error('Insert COA failed', err);
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'duplicate' });
    }
    return res.status(500).json({ error: 'db_error' });
  }
});

// Verify COA
app.get('/api/verify', async (req, res) => {
  const { serial } = req.query;
  if (!serial) return res.status(400).json({ error: 'serial required' });
  try {
    const [rows] = await pool.execute('SELECT * FROM coa_records WHERE serial = ? LIMIT 1', [serial]);
    if (!rows || rows.length === 0) return res.status(404).json({ found: false });
    const row = rows[0];
    return res.json({ found: true, record: row });
  } catch (err) {
    console.error('Verify failed', err);
    return res.status(500).json({ error: 'db_error' });
  }
});

// simple health
app.get('/api/health', (req, res) => res.json({ ok: true }));

initDb().then(() => {
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
});
