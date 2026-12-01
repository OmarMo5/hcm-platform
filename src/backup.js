'use strict';
/*
 * Daily backups of the database (VACUUM INTO) and uploaded files.
 * Runs inside the server (once a day), from Admin → System, and from `node scripts/backup.js`
 * (for a cron job, so backups happen even while the host has the app stopped).
 * Every new backup is opened and checked; a damaged copy is deleted and reported as a failure.
 */
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const { DATA_DIR, UPLOAD_DIR } = require('./paths');

const DIR = path.resolve(process.env.BACKUP_DIR || path.join(DATA_DIR, 'backups'));
const KEEP = Math.max(1, Number(process.env.BACKUP_KEEP || 14));
const NAME = /^platform-\d{4}-\d{2}-\d{2}_\d{4,6}\.db$/;
const pad = n => String(n).padStart(2, '0');
const localDay = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const stamp = d => localDay(d) + '_' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());

function list() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter(f => NAME.test(f)).sort().reverse()
    .map(f => { const st = fs.statSync(path.join(DIR, f)); return { name: f, size: st.size, at: st.mtime.toISOString() }; });
}
const hasToday = () => list().some(b => b.name.startsWith('platform-' + localDay(new Date())));

// Opens the copy and runs SQLite's own check on it.
function verify(file) {
  const d = new DatabaseSync(file, { readOnly: true });
  try {
    const r = Object.values(d.prepare('PRAGMA quick_check').get())[0];
    const users = d.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    if (r !== 'ok') throw new Error('quick_check: ' + r);
    return { users };
  } finally { d.close(); }
}

/** Makes a backup now. `source` is an open database (defaults to the server's). */
function run(source) {
  const db = source || require('./db').db;
  fs.mkdirSync(DIR, { recursive: true });
  const name = 'platform-' + stamp(new Date()) + '.db', file = path.join(DIR, name);
  if (fs.existsSync(file)) fs.unlinkSync(file);
  db.exec(`VACUUM INTO '${file.replace(/'/g, "''")}'`);
  try { verify(file); }
  catch (e) { try { fs.unlinkSync(file); } catch (_) {} throw new Error('the new backup failed its check (' + e.message + ')'); }
  if (fs.existsSync(UPLOAD_DIR)) fs.cpSync(UPLOAD_DIR, path.join(DIR, 'uploads'), { recursive: true, force: true });
  for (const old of list().slice(KEEP)) fs.unlinkSync(path.join(DIR, old.name));
  console.log('[backup] saved', file);
  return list()[0];
}
function daily() {
  if (!hasToday()) {
    try { run(); } catch (e) { console.error('[backup] failed:', e.message); }
  }
}
function startScheduler() {
  setTimeout(daily, 5000).unref();
  setInterval(daily, 3600000).unref();
}
const fileOf = name => NAME.test(name) ? path.join(DIR, name) : null;

/* ---------- copies outside the server ----------
   Backups sit on the same server as the data. Downloading one keeps a copy elsewhere; the platform
   remembers when that last happened so Admin → System (and a weekly reminder) can flag it. */
const OFFSITE_DAYS = 7;
function markDownloaded(userId) {
  require('./db').db.prepare('INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
    .run('backup.lastDownload', JSON.stringify({ at: new Date().toISOString(), by: userId || null }));
}
function lastDownload() {
  const r = require('./db').db.prepare("SELECT value FROM kv WHERE key = 'backup.lastDownload'").get();
  try { return r ? JSON.parse(r.value) : null; } catch (_) { return null; }
}
const offsiteDue = () => { const l = lastDownload(); return !l || Date.now() - new Date(l.at) > OFFSITE_DAYS * 86400000; };
// Files of a full download: the database (named platform.db, ready to restore) plus uploaded logos.
function fullFiles(name) {
  const file = fileOf(name);
  if (!file || !fs.existsSync(file)) return null;
  const up = fs.existsSync(UPLOAD_DIR) ? fs.readdirSync(UPLOAD_DIR).filter(f => /^[a-f0-9]{32}$/.test(f)) : [];
  return [{ name: 'platform.db', file }, ...up.map(f => ({ name: 'uploads/' + f, file: path.join(UPLOAD_DIR, f) }))];
}
module.exports = { DIR, KEEP, OFFSITE_DAYS, list, run, verify, hasToday, startScheduler, fileOf, fullFiles, markDownloaded, lastDownload, offsiteDue };
