// ============================================================
// database.js — SQLite Database Setup
// ============================================================
const sqlite3 = require('sqlite3').verbose();
const bcrypt  = require('bcryptjs');
const path    = require('path');

const DB_PATH = path.join(__dirname, 'portfolio.db');
const db      = new sqlite3.Database(DB_PATH);

db.serialize(() => {

  // ── Photos table ───────────────────────────────────────────
  db.run(`CREATE TABLE IF NOT EXISTS photos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    title       TEXT    NOT NULL,
    description TEXT,
    category    TEXT    DEFAULT 'General',
    filename    TEXT    NOT NULL,
    featured    INTEGER DEFAULT 0,
    created_at  TEXT    DEFAULT (datetime('now'))
  )`);

  // ── Users table ────────────────────────────────────────────
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    username   TEXT    UNIQUE NOT NULL,
    password   TEXT    NOT NULL,
    created_at TEXT    DEFAULT (datetime('now'))
  )`);

  // ── Contact messages table ─────────────────────────────────
  db.run(`CREATE TABLE IF NOT EXISTS messages (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    message    TEXT NOT NULL,
    read       INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  )`);

  // ── Seed admin user (only if not exists) ───────────────────
  db.get(`SELECT id FROM users WHERE username = 'admin'`, (err, row) => {
    if (!row) {
      const hash = bcrypt.hashSync('admin123', 10);
      db.run(`INSERT INTO users (username, password) VALUES ('admin', ?)`, [hash]);
      console.log('✅ Admin user created: admin / admin123');
    }
  });

  // ── Seed sample photos ─────────────────────────────────────
  db.get(`SELECT COUNT(*) as count FROM photos`, (err, row) => {
    if (row && row.count === 0) {
      const samples = [
        ['Golden Hour Portrait', 'Warm light during sunset', 'Portrait',   'sample1.svg', 1],
        ['Urban Geometry',       'City lines and shadows',   'Urban',      'sample2.svg', 0],
        ['Forest Mist',          'Morning fog in the woods', 'Nature',     'sample3.svg', 1],
        ['Blue Hour Skyline',    'City at dusk',             'Urban',      'sample4.svg', 0],
        ['Macro Drops',          'Water droplets on leaves', 'Macro',      'sample5.svg', 0],
        ['Desert Dunes',         'Sand patterns at sunrise', 'Landscape',  'sample6.svg', 1],
      ];
      samples.forEach(s => {
        db.run(`INSERT INTO photos (title,description,category,filename,featured)
                VALUES (?,?,?,?,?)`, s);
      });
      console.log('✅ Sample photos seeded');
    }
  });
});

module.exports = db;
