const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(process.cwd(), 'database', 'rifugio.db');
const db = new sqlite3.Database(dbPath);

db.run("INSERT INTO products (name, price, description) VALUES ('Test Product', '10.00 €', 'Test Description')", function(err) {
  if (err) {
    console.error(err.message);
  } else {
    console.log(`Inserted product with ID: ${this.lastID}`);
  }
  db.close();
});
