'use strict';
const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite'); // built into Node.js — nothing to compile

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const crypto = require('crypto');
const DB_FILE = path.join(DATA_DIR, 'platform.db');
const WAL = DB_FILE + '-wal', SHM = DB_FILE + '-shm', STATE = path.join(DATA_DIR, '.db-state.json');

/*
 * SQLite keeps recent changes in platform.db-wal next to the database. If platform.db is replaced
 * (restoring a backup, copying in another data folder) while an old -wal file is left behind,
 * SQLite would apply those old changes to the new file and damage it. To prevent that we record a
 * fingerprint of platform.db every time the -wal file is emptied, and at startup set aside any
 * -wal/-shm files that do not belong to the current platform.db.
 */
const fingerprint = () => {
  try {
    const fd = fs.openSync(DB_FILE, 'r'), head = Buffer.alloc(100);
    fs.readSync(fd, head, 0, 100, 0); fs.closeSync(fd);
    return crypto.createHash('sha256').update(head).update(String(fs.statSync(DB_FILE).size)).digest('hex');
  } catch (_) { return null; }
};
const saveState = () => { try { fs.writeFileSync(STATE, JSON.stringify({ fp: fingerprint(), at: new Date().toISOString() })); } catch (_) {} };
if (fs.existsSync(DB_FILE) && fs.existsSync(WAL) && fs.statSync(WAL).size > 0) {
  let state = null;
  try { state = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch (_) {}
  if (state && state.fp && state.fp !== fingerprint()) {
    const tag = new Date().toISOString().replace(/[:.]/g, '-');
    for (const f of [WAL, SHM]) if (fs.existsSync(f)) fs.renameSync(f, f + '.stale-' + tag);
    console.warn('[db] platform.db was replaced; leftover platform.db-wal/-shm from the previous database were moved aside (*.stale-' + tag + ').');
  }
}

const db = new DatabaseSync(DB_FILE);
try {
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA wal_autocheckpoint = 0;');
  const ok = db.prepare('PRAGMA quick_check').get();
  if (Object.values(ok)[0] !== 'ok') throw new Error('quick_check: ' + Object.values(ok)[0]);
} catch (e) {
  console.error('\n[db] The database file is damaged: ' + e.message);
  console.error('     ملف قاعدة البيانات تالف. أوقف المنصة، واحذف الملفات platform.db و platform.db-wal و platform.db-shm من مجلد data،');
  console.error('     ثم انسخ مكانها آخر نسخة من مجلد data/backups وسمّها platform.db، أو ضع مجلد data كاملًا من نسخة سليمة.\n');
  process.exit(1);
}

// Fold the -wal file back into platform.db regularly and on shutdown, so it stays empty.
const checkpoint = () => { try { db.exec('PRAGMA wal_checkpoint(TRUNCATE)'); saveState(); } catch (_) {} };
checkpoint();
setInterval(checkpoint, 30000).unref();
let closed = false;
const shutdown = () => { if (closed) return; closed = true; checkpoint(); try { db.close(); } catch (_) {} saveState(); };
process.on('exit', shutdown);
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK']) process.on(sig, () => { shutdown(); process.exit(0); });

// Run fn inside a transaction; roll back if it throws.
db.transaction = fn => (...args) => {
  db.exec('BEGIN IMMEDIATE');
  try { const result = fn(...args); db.exec('COMMIT'); return result; }
  catch (e) { db.exec('ROLLBACK'); throw e; }
};

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id            TEXT PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('owner','user')),
  disabled      INTEGER NOT NULL DEFAULT 0,
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS docs (
  path       TEXT PRIMARY KEY,
  collection TEXT NOT NULL,
  company    TEXT,
  data       TEXT NOT NULL,
  version    INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL,
  updated_by TEXT
);
CREATE INDEX IF NOT EXISTS docs_collection ON docs(collection, company);
CREATE TABLE IF NOT EXISTS assets (
  id           TEXT PRIMARY KEY,
  content_type TEXT NOT NULL,
  size         INTEGER NOT NULL,
  created_by   TEXT,
  created_at   TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
`);

db.exec(`
CREATE TABLE IF NOT EXISTS notifications (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL,
  title      TEXT NOT NULL,
  body       TEXT NOT NULL DEFAULT '',
  link       TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  read_at    TEXT
);
CREATE INDEX IF NOT EXISTS notifications_user ON notifications(user_id, id);
CREATE TABLE IF NOT EXISTS notif_keys (key TEXT PRIMARY KEY, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS password_resets (
  token_hash TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  used       INTEGER NOT NULL DEFAULT 0
);
`);

// Migrations for databases created by earlier versions.
const userCols = db.prepare('PRAGMA table_info(users)').all().map(c => c.name);
if (!userCols.includes('title')) db.exec("ALTER TABLE users ADD COLUMN title TEXT NOT NULL DEFAULT ''");
if (!userCols.includes('prefs')) db.exec("ALTER TABLE users ADD COLUMN prefs TEXT NOT NULL DEFAULT '{}'");
db.exec(`CREATE TABLE IF NOT EXISTS digest_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL, body TEXT NOT NULL DEFAULT '', link TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL)`);

module.exports = { db, DATA_DIR, UPLOAD_DIR };
