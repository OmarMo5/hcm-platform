'use strict';
// Daily backups of the database (VACUUM INTO) and uploaded files.
const fs = require('fs');
const path = require('path');
const { db, DATA_DIR, UPLOAD_DIR } = require('./db');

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
function run() {
  fs.mkdirSync(DIR, { recursive: true });
  const name = 'platform-' + stamp(new Date()) + '.db', file = path.join(DIR, name);
  if (fs.existsSync(file)) fs.unlinkSync(file);
  db.exec(`VACUUM INTO '${file.replace(/'/g, "''")}'`);
  if (fs.existsSync(UPLOAD_DIR)) fs.cpSync(UPLOAD_DIR, path.join(DIR, 'uploads'), { recursive: true, force: true });
  for (const old of list().slice(KEEP)) fs.unlinkSync(path.join(DIR, old.name));
  console.log('[backup] saved', file);
  return list()[0];
}
function daily() {
  const today = localDay(new Date());
  if (!list().some(b => b.name.startsWith('platform-' + today))) {
    try { run(); } catch (e) { console.error('[backup] failed:', e.message); }
  }
}
function startScheduler() {
  setTimeout(daily, 5000).unref();
  setInterval(daily, 3600000).unref();
}
const fileOf = name => NAME.test(name) ? path.join(DIR, name) : null;
module.exports = { DIR, KEEP, list, run, startScheduler, fileOf };
