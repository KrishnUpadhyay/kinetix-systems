const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'kinetix_leads.db');
const db = new DatabaseSync(dbPath);

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    business_name TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT NOT NULL,
    budget TEXT,
    description TEXT NOT NULL,
    status TEXT DEFAULT 'New',
    ip_address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
`);

console.log(`[Database] SQLite connected at ${dbPath}`);

module.exports = {
  db,
  createInquiry: (data) => {
    const stmt = db.prepare(`
      INSERT INTO inquiries (
        reference_code, full_name, business_name, email, phone, service, budget, description, status, ip_address
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      data.referenceCode,
      data.fullName,
      data.businessName || '',
      data.email,
      data.phone || '',
      data.service,
      data.budget || 'Not specified',
      data.description,
      'New',
      data.ipAddress || 'unknown'
    );

    return {
      id: Number(result.lastInsertRowid),
      referenceCode: data.referenceCode,
    };
  },

  getInquiries: (limit = 100) => {
    const stmt = db.prepare(`
      SELECT 
        id, reference_code AS referenceCode, full_name AS fullName, business_name AS businessName,
        email, phone, service, budget, description, status, ip_address AS ipAddress, created_at AS createdAt
      FROM inquiries 
      ORDER BY id DESC 
      LIMIT ?
    `);
    return stmt.all(limit);
  },

  updateInquiryStatus: (id, status) => {
    const stmt = db.prepare(`UPDATE inquiries SET status = ? WHERE id = ?`);
    stmt.run(status, id);
    return true;
  },

  deleteInquiry: (id) => {
    const stmt = db.prepare(`DELETE FROM inquiries WHERE id = ?`);
    stmt.run(id);
    return true;
  }
};
