import path from 'path';
import sqlite3 from 'sqlite3';

// Singleton pattern to reuse DB connection in Next.js dev (hot reload safe)
const DB_PATH = path.resolve(process.cwd(), 'database', 'rifugio.db');

declare global {
  // eslint-disable-next-line no-var
  var __db: sqlite3.Database | undefined;
}

function getDb(): sqlite3.Database {
  if (!global.__db) {
    global.__db = new sqlite3.Database(DB_PATH, (err) => {
      if (err) {
        console.error('❌ DB connection error:', err.message);
      } else {
        console.log('✅ Connected to SQLite database.');
        initDb(global.__db!);
      }
    });
  }
  return global.__db;
}

function initDb(db: sqlite3.Database) {
  db.serialize(() => {
    db.run('PRAGMA foreign_keys = ON');

    db.run(`
      CREATE TABLE IF NOT EXISTS animals (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        species TEXT NOT NULL,
        breed TEXT,
        age TEXT,
        birth_date TEXT,
        sex TEXT,
        sterilized BOOLEAN DEFAULT 0,
        health_booklet BOOLEAN DEFAULT 0,
        microchip BOOLEAN DEFAULT 0,
        health_issues TEXT,
        diet TEXT,
        past_history TEXT,
        status TEXT DEFAULT 'Disponibile',
        size TEXT,
        cover_image TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS media (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        animal_id INTEGER NOT NULL,
        url TEXT NOT NULL,
        sort_order INTEGER DEFAULT 0,
        type TEXT DEFAULT 'image',
        FOREIGN KEY (animal_id) REFERENCES animals(id) ON DELETE CASCADE
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS contact_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL,
        telefono TEXT,
        messaggio TEXT NOT NULL,
        tipo TEXT DEFAULT 'info',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        price TEXT NOT NULL,
        description TEXT,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS product_media (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL,
        url TEXT NOT NULL,
        sort_order INTEGER DEFAULT 0,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
      )
    `);

    // Lightweight migration for existing databases.
    db.run(`ALTER TABLE media ADD COLUMN sort_order INTEGER DEFAULT 0`, () => {});
    db.run(`ALTER TABLE product_media ADD COLUMN sort_order INTEGER DEFAULT 0`, () => {});

    db.run(`
      CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        date TEXT NOT NULL,
        time TEXT,
        location TEXT,
        activities TEXT,
        booking_info TEXT,
        booking_phone TEXT,
        cover_image TEXT,
        is_past INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.run(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        date TEXT NOT NULL,
        time TEXT,
        location TEXT,
        activities TEXT,
        booking_info TEXT,
        booking_phone TEXT,
        cover_image TEXT,
        is_past INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
  });
}

const db = getDb();

// Run safe migrations also when reusing an existing DB connection (dev hot reload).
db.serialize(() => {
  db.run(`ALTER TABLE media ADD COLUMN sort_order INTEGER DEFAULT 0`, () => {});
  db.run(`ALTER TABLE product_media ADD COLUMN sort_order INTEGER DEFAULT 0`, () => {});
  db.run(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      time TEXT,
      location TEXT,
      activities TEXT,
      booking_info TEXT,
      booking_phone TEXT,
      cover_image TEXT,
      is_past INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

export default db;

// Promisified helpers for use in API routes
export function dbAll<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows as T[]);
    });
  });
}

export function dbGet<T>(sql: string, params: unknown[] = []): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row as T);
    });
  });
}

export function dbRun(sql: string, params: unknown[] = []): Promise<{ lastID: number; changes: number }> {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}
