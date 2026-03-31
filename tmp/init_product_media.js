const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('rifugio.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS product_media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER NOT NULL,
      url TEXT NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) {
      console.error('Error creating table:', err.message);
    } else {
      console.log('Table product_media created successfully (or already exists).');
    }
  });
});

db.close();
