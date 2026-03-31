const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(process.cwd(), 'database', 'rifugio.db');
const db = new sqlite3.Database(dbPath);

const sql = `
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`;

db.run(sql, (err) => {
  if (err) {
    console.error('Error creating table:', err);
    process.exit(1);
  }
  console.log('✅ Products table created or already existed.');
  db.close();
});
