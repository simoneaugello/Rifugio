const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(process.cwd(), 'database', 'rifugio.db');
const db = new sqlite3.Database(dbPath);

db.all("SELECT name FROM sqlite_master WHERE type='table' AND name='products'", (err, rows) => {
  if (err) {
    console.error('Error check:', err);
    process.exit(1);
  }
  console.log('Tables found:', rows);
  db.close();
});
